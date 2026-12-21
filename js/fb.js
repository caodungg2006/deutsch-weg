import { initializeApp } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js';
import { getAuth, signInAnonymously, setPersistence, browserLocalPersistence, inMemoryPersistence } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js';
import { getFirestore, doc, setDoc, collection, onSnapshot, query, where } from 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js';

const firebaseConfig = {
  apiKey: "AIzaSyDDuZx99kHZ3nbpopsnuq-bFK4CzUrkoLI",
  authDomain: "deutsch-weg-eb276.firebaseapp.com",
  projectId: "deutsch-weg-eb276",
  storageBucket: "deutsch-weg-eb276.firebasestorage.app",
  messagingSenderId: "633199963377",
  appId: "1:633199963377:web:9a07ee75163240705acd50"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let authUid = null;
const pendingQueue = [];

function toCloudDoc(u, uid) {
  const name = String(u.name || '').trim().slice(0, 40);
  const last = (typeof u.last === 'string' && u.last.length === 10) ? u.last : null;
  return {
    name,
    normName: name.toLowerCase(),
    ownerUid: uid,
    blocked: false,
    streak: Math.max(0, Math.min(100000, Math.floor(Number(u.streak) || 0))),
    last,
    known: Array.isArray(u.known) ? u.known.slice(0, 3000).map(String) : [],
    quizBest: Math.max(0, Math.min(100, Math.round(Number(u.quizBest) || 0))),
    quizDone: Math.max(0, Math.min(1000000, Math.floor(Number(u.quizDone) || 0))),
    createdAt: Math.max(1, Math.floor(Number(u.createdAt) || Date.now())),
    lastActive: Math.max(1, Math.floor(Number(u.lastActive) || Date.now()))
  };
}

let bridge = null;
async function pushLearner(u) {
  if (!u || !u.id || u.blocked) return;
  if (!authUid) {
    pendingQueue.push(u);
    return;
  }
  try {
    await setDoc(doc(db, 'learners', u.id), toCloudDoc(u, authUid));
    if (bridge) bridge.markSynced(u.id, authUid);
  } catch (err) {
    // If blocked or deleted by Admin on server, listener handles kickout
  }
}

if (typeof window._fbBind === 'function') {
  bridge = window._fbBind(pushLearner);
}

(async function init() {
  try {
    await setPersistence(auth, browserLocalPersistence).catch(() => setPersistence(auth, inMemoryPersistence));
    const cred = await signInAnonymously(auth);
    authUid = cred.user.uid;
    window._fbAuthUid = authUid;

    // 1. Live sync custom vocabulary added by Admin
    onSnapshot(collection(db, 'custom_words'), (snap) => {
      const words = [];
      snap.forEach((d) => words.push(d.data()));
      words.sort((a, b) => (b.addedAt || 0) - (a.addedAt || 0));
      if (bridge) bridge.onRemoteWords(words);
    });

    // 2. Push any unsynced local learner profiles first
    if (bridge) {
      const locals = bridge.allLocalUsers();
      for (const u of locals) {
        if (!u.cloudSynced && !u.blocked) {
          await pushLearner(u);
        }
      }
    }
    while (pendingQueue.length) {
      await pushLearner(pendingQueue.shift());
    }

    // 3. Real-time watch active learner doc for Admin Block or Delete
    const cur = window.Store && window.Store.currentUser();
    if (cur && cur.id) {
      onSnapshot(doc(db, 'learners', cur.id), (snap) => {
        if (!bridge) return;
        if (!snap.exists()) {
          bridge.onRemoteLearner(cur.id, null);
        } else {
          bridge.onRemoteLearner(cur.id, snap.data());
        }
      });
    }

    // 4. Also watch all profiles owned by this browser
    const q = query(collection(db, 'learners'), where('ownerUid', '==', authUid));
    onSnapshot(q, (snap) => {
      if (!bridge) return;
      snap.docChanges().forEach((ch) => {
        if (ch.type === 'removed') {
          bridge.onRemoteLearner(ch.doc.id, null);
        } else {
          bridge.onRemoteLearner(ch.doc.id, ch.doc.data());
        }
      });
    });
  } catch (e) {
    // Offline fallback remains functional via local mirror
  }
})();
