/* Định dạng mỗi dòng: loại|từ|nghĩa|ví dụ|dịch ví dụ
   loại: der / die / das (danh từ), v (động từ), adj (tính từ) */
(function(){
const seen=new Set();window.WORDS=[];window.TOPICS=[];
function B(l,topic,txt){
  if(!TOPICS.includes(topic))TOPICS.push(topic);
  txt.trim().split('\n').forEach(line=>{
    const p=line.trim().split('|');if(p.length<5)return;
    const [k,de,vi,ex,exVi]=p;if(seen.has(de))return;seen.add(de);
    const noun=['der','die','das'].includes(k);
    WORDS.push({id:de,a:noun?k:'',t:noun?'n':k,de,vi,ex,exVi,l,topic});
  });
}

/* ===== A1 ===== */
B('A1','Gia đình & con người',`
die|Familie|gia đình|Meine Familie ist groß.|Gia đình tôi đông người.
die|Mutter|mẹ|Meine Mutter kocht gern.|Mẹ tôi thích nấu ăn.
der|Vater|bố|Mein Vater arbeitet viel.|Bố tôi làm việc nhiều.
der|Bruder|anh/em trai|Mein Bruder ist zehn.|Em trai tôi mười tuổi.
die|Schwester|chị/em gái|Meine Schwester wohnt in Köln.|Chị tôi sống ở Köln.
der|Sohn|con trai|Ihr Sohn ist klein.|Con trai họ còn nhỏ.
die|Tochter|con gái|Die Tochter spielt Klavier.|Con gái chơi piano.
das|Kind|đứa trẻ|Das Kind spielt im Garten.|Đứa trẻ chơi trong vườn.
das|Baby|em bé|Das Baby schläft.|Em bé đang ngủ.
der|Freund|bạn (nam)|Mein Freund wohnt in Berlin.|Bạn tôi sống ở Berlin.
die|Freundin|bạn (nữ)|Meine Freundin ist nett.|Bạn gái tôi dễ mến.
der|Mann|đàn ông, chồng|Der Mann liest die Zeitung.|Người đàn ông đọc báo.
die|Frau|phụ nữ, vợ|Die Frau ist Ärztin.|Người phụ nữ là bác sĩ.
der|Mensch|con người|Jeder Mensch ist anders.|Mỗi người một khác.
der|Name|tên|Wie ist dein Name?|Tên bạn là gì?
der|Lehrer|thầy giáo|Der Lehrer erklärt die Regel.|Thầy giáo giải thích quy tắc.
`);
B('A1','Nhà cửa & đồ vật',`
das|Haus|ngôi nhà|Das Haus hat einen Garten.|Ngôi nhà có một khu vườn.
der|Tisch|cái bàn|Der Tisch ist sehr groß.|Cái bàn rất lớn.
der|Stuhl|cái ghế|Der Stuhl ist bequem.|Cái ghế rất thoải mái.
die|Lampe|cái đèn|Die Lampe steht neben dem Bett.|Cái đèn đặt cạnh giường.
das|Bett|cái giường|Das Bett ist weich.|Giường rất mềm.
das|Sofa|ghế sofa|Die Katze schläft auf dem Sofa.|Con mèo ngủ trên sofa.
der|Schrank|cái tủ|Der Schrank ist voll.|Cái tủ đầy.
die|Tür|cánh cửa|Bitte mach die Tür zu.|Làm ơn đóng cửa lại.
das|Fenster|cửa sổ|Das Fenster ist offen.|Cửa sổ đang mở.
die|Uhr|đồng hồ|Die Uhr zeigt acht.|Đồng hồ chỉ tám giờ.
der|Schlüssel|chìa khóa|Wo ist mein Schlüssel?|Chìa khóa của tôi đâu?
das|Bad|phòng tắm|Das Bad ist klein.|Phòng tắm nhỏ.
der|Garten|khu vườn|Wir sitzen im Garten.|Chúng tôi ngồi trong vườn.
das|Telefon|điện thoại bàn|Das Telefon klingelt.|Điện thoại đang reo.
das|Handy|điện thoại di động|Mein Handy ist neu.|Điện thoại của tôi mới.
der|Computer|máy tính|Der Computer ist schnell.|Máy tính rất nhanh.
die|Tasche|cái túi|Meine Tasche ist schwer.|Túi của tôi nặng.
das|Buch|quyển sách|Ich lese ein Buch.|Tôi đọc một quyển sách.
`);
B('A1','Đồ ăn & thức uống',`
das|Essen|đồ ăn, bữa ăn|Das Essen schmeckt gut.|Đồ ăn ngon.
das|Frühstück|bữa sáng|Das Frühstück ist um sieben.|Bữa sáng lúc bảy giờ.
das|Abendessen|bữa tối|Wir machen das Abendessen.|Chúng tôi nấu bữa tối.
das|Brot|bánh mì|Ich kaufe Brot beim Bäcker.|Tôi mua bánh mì ở tiệm bánh.
der|Apfel|quả táo|Der Apfel ist rot.|Quả táo màu đỏ.
die|Banane|quả chuối|Die Banane ist gelb.|Quả chuối màu vàng.
das|Obst|trái cây|Obst ist gesund.|Trái cây tốt cho sức khỏe.
das|Gemüse|rau|Ich esse viel Gemüse.|Tôi ăn nhiều rau.
das|Fleisch|thịt|Sie isst kein Fleisch.|Cô ấy không ăn thịt.
der|Fisch|cá|Der Fisch ist frisch.|Cá còn tươi.
das|Ei|quả trứng|Ich möchte ein Ei.|Tôi muốn một quả trứng.
der|Käse|phô mai|Der Käse kommt aus der Schweiz.|Phô mai đến từ Thụy Sĩ.
der|Reis|cơm, gạo|Wir essen Reis mit Gemüse.|Chúng tôi ăn cơm với rau.
die|Kartoffel|khoai tây|Die Kartoffel ist gekocht.|Khoai tây đã luộc.
die|Suppe|món súp|Die Suppe ist heiß.|Súp nóng.
der|Kuchen|bánh ngọt|Der Kuchen schmeckt super.|Bánh rất ngon.
das|Wasser|nước|Das Wasser ist kalt.|Nước lạnh.
die|Milch|sữa|Ich trinke Milch zum Frühstück.|Tôi uống sữa vào bữa sáng.
der|Kaffee|cà phê|Ich möchte einen Kaffee.|Tôi muốn một ly cà phê.
der|Tee|trà|Ich trinke gern Tee.|Tôi thích uống trà.
der|Saft|nước ép|Der Saft ist süß.|Nước ép ngọt.
das|Bier|bia|Er bestellt ein Bier.|Anh ấy gọi một cốc bia.
`);
B('A1','Thời gian & nơi chốn',`
der|Tag|ngày|Der Tag beginnt früh.|Ngày bắt đầu sớm.
die|Woche|tuần|Die Woche hat sieben Tage.|Một tuần có bảy ngày.
der|Monat|tháng|Der Monat ist kurz.|Tháng này ngắn.
das|Jahr|năm|Das Jahr hat zwölf Monate.|Một năm có mười hai tháng.
die|Stunde|giờ, tiếng|Der Unterricht dauert eine Stunde.|Giờ học kéo dài một tiếng.
die|Minute|phút|Warte eine Minute.|Đợi một phút.
der|Morgen|buổi sáng|Am Morgen trinke ich Tee.|Buổi sáng tôi uống trà.
der|Abend|buổi tối|Am Abend sehe ich fern.|Buổi tối tôi xem tivi.
die|Nacht|đêm|Die Nacht ist ruhig.|Đêm yên tĩnh.
die|Zeit|thời gian|Ich habe heute keine Zeit.|Hôm nay tôi không có thời gian.
die|Stadt|thành phố|Die Stadt ist sehr schön.|Thành phố rất đẹp.
das|Land|đất nước|Deutschland ist ein Land.|Đức là một đất nước.
die|Straße|con đường|Die Straße ist lang.|Con đường dài.
der|Park|công viên|Wir gehen in den Park.|Chúng tôi đi công viên.
die|Schule|trường học|Die Schule beginnt um acht Uhr.|Trường học bắt đầu lúc tám giờ.
der|Supermarkt|siêu thị|Der Supermarkt ist offen.|Siêu thị đang mở cửa.
das|Auto|xe hơi|Das Auto ist neu.|Xe hơi mới.
der|Bus|xe buýt|Der Bus kommt gleich.|Xe buýt sắp đến.
der|Zug|tàu hỏa|Der Zug fährt um zehn.|Tàu chạy lúc mười giờ.
das|Fahrrad|xe đạp|Ich fahre mit dem Fahrrad.|Tôi đi bằng xe đạp.
`);
B('A1','Cơ thể & thông dụng',`
der|Kopf|cái đầu|Mein Kopf tut weh.|Đầu tôi đau.
die|Hand|bàn tay|Gib mir deine Hand.|Đưa tay bạn cho tôi.
das|Auge|con mắt|Sie hat blaue Augen.|Cô ấy có mắt xanh.
der|Hund|con chó|Der Hund läuft im Park.|Con chó chạy trong công viên.
die|Katze|con mèo|Die Katze schläft.|Con mèo ngủ.
das|Geld|tiền|Ich habe wenig Geld.|Tôi có ít tiền.
die|Arbeit|công việc|Die Arbeit macht mir Spaß.|Công việc làm tôi thấy vui.
der|Beruf|nghề nghiệp|Was ist dein Beruf?|Nghề của bạn là gì?
das|Wort|từ|Dieses Wort ist neu.|Từ này mới.
die|Frage|câu hỏi|Ich habe eine Frage.|Tôi có một câu hỏi.
die|Antwort|câu trả lời|Die Antwort ist richtig.|Câu trả lời đúng.
das|Problem|vấn đề|Das ist kein Problem.|Đó không phải vấn đề.
`);
B('A1','Động từ cơ bản',`
v|trinken|uống|Ich trinke Wasser.|Tôi uống nước.
v|essen|ăn|Wir essen um eins.|Chúng tôi ăn lúc một giờ.
v|spielen|chơi|Die Kinder spielen draußen.|Bọn trẻ chơi ngoài trời.
v|kaufen|mua|Ich kaufe ein Brot.|Tôi mua một ổ bánh mì.
v|sehen|nhìn thấy|Ich sehe einen Vogel.|Tôi thấy một con chim.
v|hören|nghe|Sie hört Musik.|Cô ấy nghe nhạc.
v|schlafen|ngủ|Das Baby schläft.|Em bé đang ngủ.
v|heißen|tên là|Ich heiße Anna.|Tôi tên là Anna.
v|schreiben|viết|Er schreibt eine Karte.|Anh ấy viết một tấm thiệp.
v|sagen|nói|Was sagst du?|Bạn nói gì?
v|fragen|hỏi|Darf ich etwas fragen?|Tôi hỏi một điều được không?
v|helfen|giúp đỡ|Kannst du mir helfen?|Bạn giúp tôi được không?
v|brauchen|cần|Ich brauche Hilfe.|Tôi cần giúp đỡ.
v|nehmen|lấy|Ich nehme den Bus.|Tôi đi xe buýt.
v|geben|cho, đưa|Gib mir bitte das Buch.|Làm ơn đưa tôi quyển sách.
v|öffnen|mở|Bitte öffne das Fenster.|Làm ơn mở cửa sổ.
v|warten|chờ|Ich warte auf den Bus.|Tôi chờ xe buýt.
v|lieben|yêu|Ich liebe meine Familie.|Tôi yêu gia đình mình.
`);
B('A1','Tính từ cơ bản',`
adj|groß|to, lớn, cao|Das Haus ist groß.|Ngôi nhà lớn.
adj|klein|nhỏ|Die Katze ist klein.|Con mèo nhỏ.
adj|gut|tốt|Das Essen ist gut.|Đồ ăn ngon.
adj|schlecht|xấu, tệ|Das Wetter ist schlecht.|Thời tiết xấu.
adj|neu|mới|Mein Handy ist neu.|Điện thoại của tôi mới.
adj|alt|cũ, già|Der Mann ist alt.|Người đàn ông già.
adj|jung|trẻ|Meine Schwester ist jung.|Chị tôi còn trẻ.
adj|schön|đẹp|Die Stadt ist schön.|Thành phố đẹp.
adj|teuer|đắt|Das Auto ist teuer.|Chiếc xe đắt.
adj|billig|rẻ|Das Brot ist billig.|Bánh mì rẻ.
adj|schnell|nhanh|Der Zug ist schnell.|Tàu nhanh.
adj|langsam|chậm|Sprich bitte langsam.|Làm ơn nói chậm thôi.
adj|kalt|lạnh|Das Wasser ist kalt.|Nước lạnh.
adj|warm|ấm|Die Suppe ist warm.|Súp ấm.
adj|heiß|nóng|Der Kaffee ist heiß.|Cà phê nóng.
adj|müde|mệt|Ich bin müde.|Tôi mệt.
adj|glücklich|hạnh phúc|Sie ist glücklich.|Cô ấy hạnh phúc.
adj|freundlich|thân thiện|Der Lehrer ist freundlich.|Thầy giáo thân thiện.
`);

/* ===== A2 ===== */
B('A2','Nhà ở & đời sống',`
die|Wohnung|căn hộ|Wir suchen eine neue Wohnung.|Chúng tôi tìm căn hộ mới.
das|Zimmer|căn phòng|Das Zimmer ist hell und ruhig.|Căn phòng sáng và yên tĩnh.
die|Küche|nhà bếp|Meine Mutter kocht in der Küche.|Mẹ tôi nấu ăn trong bếp.
der|Balkon|ban công|Wir frühstücken auf dem Balkon.|Chúng tôi ăn sáng ngoài ban công.
die|Treppe|cầu thang|Die Treppe ist steil.|Cầu thang dốc.
der|Aufzug|thang máy|Der Aufzug ist kaputt.|Thang máy hỏng.
das|Erdgeschoss|tầng trệt|Ich wohne im Erdgeschoss.|Tôi ở tầng trệt.
die|Miete|tiền thuê nhà|Die Miete ist zu hoch.|Tiền thuê nhà quá cao.
der|Nachbar|hàng xóm|Unser Nachbar ist nett.|Hàng xóm chúng tôi dễ mến.
die|Heizung|hệ thống sưởi|Die Heizung funktioniert nicht.|Sưởi không chạy.
die|Party|bữa tiệc|Die Party beginnt um acht.|Bữa tiệc bắt đầu lúc tám giờ.
die|Einladung|lời mời|Danke für die Einladung.|Cảm ơn vì lời mời.
das|Geschenk|món quà|Das Geschenk ist für dich.|Món quà này dành cho bạn.
das|Wetter|thời tiết|Das Wetter ist heute schlecht.|Hôm nay thời tiết xấu.
der|Urlaub|kỳ nghỉ|Wir machen Urlaub am Meer.|Chúng tôi nghỉ mát ở biển.
`);
B('A2','Công việc & học tập',`
der|Chef|sếp|Der Chef ist heute nicht da.|Hôm nay sếp không có mặt.
der|Kollege|đồng nghiệp|Mein Kollege hilft mir.|Đồng nghiệp giúp tôi.
das|Büro|văn phòng|Das Büro ist im dritten Stock.|Văn phòng ở tầng ba.
die|Firma|công ty|Die Firma sucht neue Leute.|Công ty tuyển người mới.
das|Gehalt|lương|Das Gehalt kommt am Monatsende.|Lương về cuối tháng.
der|Vertrag|hợp đồng|Ich unterschreibe den Vertrag.|Tôi ký hợp đồng.
der|Termin|cuộc hẹn|Ich habe morgen einen Termin.|Ngày mai tôi có cuộc hẹn.
der|Lebenslauf|sơ yếu lý lịch|Mein Lebenslauf ist kurz.|Lý lịch của tôi ngắn.
die|Prüfung|kỳ thi|Die Prüfung ist schwer.|Kỳ thi khó.
der|Kurs|khóa học|Ich besuche einen Deutschkurs.|Tôi học một khóa tiếng Đức.
die|Aufgabe|bài tập, nhiệm vụ|Die Aufgabe ist einfach.|Bài tập đơn giản.
die|Sprache|ngôn ngữ|Deutsch ist eine schöne Sprache.|Tiếng Đức là ngôn ngữ đẹp.
der|Unterricht|giờ học|Der Unterricht fängt an.|Giờ học bắt đầu.
die|Universität|đại học|Sie studiert an der Universität.|Cô ấy học đại học.
der|Student|sinh viên|Der Student lernt viel.|Sinh viên học nhiều.
die|Note|điểm số|Ich habe eine gute Note.|Tôi có điểm tốt.
die|Ausbildung|đào tạo nghề|Er macht eine Ausbildung.|Anh ấy học nghề.
`);
B('A2','Sức khỏe',`
der|Arzt|bác sĩ|Der Arzt hilft dem Patienten.|Bác sĩ giúp bệnh nhân.
das|Krankenhaus|bệnh viện|Er liegt im Krankenhaus.|Anh ấy nằm viện.
die|Apotheke|hiệu thuốc|Die Apotheke ist um die Ecke.|Hiệu thuốc ở góc phố.
die|Medizin|thuốc|Nimm die Medizin dreimal am Tag.|Uống thuốc ba lần một ngày.
die|Krankheit|bệnh|Die Krankheit dauert lange.|Bệnh kéo dài lâu.
die|Gesundheit|sức khỏe|Gesundheit ist wichtig.|Sức khỏe quan trọng.
das|Fieber|sốt|Das Kind hat Fieber.|Đứa trẻ bị sốt.
der|Husten|cơn ho|Ich habe starken Husten.|Tôi ho nhiều.
der|Schmerz|cơn đau|Der Schmerz ist stark.|Cơn đau dữ dội.
der|Bauch|cái bụng|Mein Bauch tut weh.|Bụng tôi đau.
der|Rücken|cái lưng|Mein Rücken schmerzt.|Lưng tôi đau.
das|Bein|cái chân|Er hat sich das Bein gebrochen.|Anh ấy gãy chân.
der|Hals|cổ họng, cổ|Mein Hals ist rot.|Họng tôi đỏ.
`);
B('A2','Du lịch & giao thông',`
der|Bahnhof|nhà ga|Der Bahnhof ist in der Nähe.|Nhà ga ở gần đây.
der|Flughafen|sân bay|Wir fahren zum Flughafen.|Chúng tôi ra sân bay.
das|Flugzeug|máy bay|Das Flugzeug landet um drei.|Máy bay hạ cánh lúc ba giờ.
die|Reise|chuyến đi|Die Reise dauert drei Tage.|Chuyến đi kéo dài ba ngày.
die|Fahrkarte|vé tàu xe|Eine Fahrkarte nach Hamburg, bitte.|Cho một vé đi Hamburg.
das|Gleis|sân ga|Der Zug fährt auf Gleis 5.|Tàu chạy ở sân ga số 5.
die|Haltestelle|trạm dừng|Die Haltestelle ist hier.|Trạm dừng ở đây.
der|Koffer|vali|Mein Koffer ist schwer.|Vali của tôi nặng.
das|Hotel|khách sạn|Das Hotel liegt am Strand.|Khách sạn nằm cạnh bãi biển.
der|Reisepass|hộ chiếu|Ich brauche meinen Reisepass.|Tôi cần hộ chiếu.
die|Verspätung|sự chậm trễ|Der Zug hat Verspätung.|Tàu bị trễ.
der|Strand|bãi biển|Der Strand ist sauber.|Bãi biển sạch.
das|Meer|biển|Wir schwimmen im Meer.|Chúng tôi bơi ở biển.
der|Berg|ngọn núi|Der Berg ist hoch.|Ngọn núi cao.
die|Karte|bản đồ, thẻ|Hast du eine Karte von Berlin?|Bạn có bản đồ Berlin không?
`);
B('A2','Mua sắm & quần áo',`
das|Geschäft|cửa hàng|Das Geschäft öffnet um neun.|Cửa hàng mở lúc chín giờ.
der|Markt|chợ|Wir kaufen auf dem Markt ein.|Chúng tôi mua sắm ở chợ.
die|Bäckerei|tiệm bánh|Die Bäckerei ist neben der Bank.|Tiệm bánh cạnh ngân hàng.
der|Preis|giá|Der Preis ist fair.|Giá hợp lý.
die|Rechnung|hóa đơn|Die Rechnung, bitte.|Cho tôi hóa đơn.
die|Kleidung|quần áo|Die Kleidung ist günstig.|Quần áo giá phải chăng.
die|Hose|quần|Die Hose passt gut.|Cái quần vừa vặn.
das|Hemd|áo sơ mi|Das Hemd ist weiß.|Áo sơ mi màu trắng.
die|Jacke|áo khoác|Zieh die Jacke an.|Mặc áo khoác vào.
das|Kleid|váy|Das Kleid gefällt mir.|Tôi thích chiếc váy.
der|Schuh|chiếc giày|Der Schuh ist zu klein.|Chiếc giày quá nhỏ.
`);
B('A2','Giao tiếp & giải trí',`
der|Brief|lá thư|Ich schreibe einen Brief.|Tôi viết một lá thư.
die|E-Mail|thư điện tử|Ich schicke dir eine E-Mail.|Tôi gửi bạn một email.
die|Nachricht|tin nhắn, tin tức|Ich habe eine Nachricht bekommen.|Tôi nhận được tin nhắn.
die|Zeitung|tờ báo|Er liest die Zeitung.|Anh ấy đọc báo.
das|Foto|bức ảnh|Das Foto ist schön.|Bức ảnh đẹp.
die|Meinung|ý kiến|Das ist meine Meinung.|Đó là ý kiến của tôi.
der|Plan|kế hoạch|Hast du einen Plan?|Bạn có kế hoạch không?
das|Ziel|mục tiêu|Mein Ziel ist B1.|Mục tiêu của tôi là B1.
das|Hobby|sở thích|Mein Hobby ist Lesen.|Sở thích của tôi là đọc sách.
der|Sport|thể thao|Ich mache jeden Tag Sport.|Ngày nào tôi cũng tập thể thao.
das|Spiel|trò chơi, trận đấu|Das Spiel beginnt gleich.|Trận đấu sắp bắt đầu.
die|Musik|âm nhạc|Ich höre gern Musik.|Tôi thích nghe nhạc.
der|Film|bộ phim|Der Film war spannend.|Bộ phim hấp dẫn.
das|Konzert|buổi hòa nhạc|Wir gehen ins Konzert.|Chúng tôi đi xem hòa nhạc.
`);
B('A2','Động từ thông dụng',`
v|besuchen|thăm, tham dự|Ich besuche meine Oma.|Tôi thăm bà.
v|bestellen|đặt, gọi món|Wir bestellen eine Pizza.|Chúng tôi gọi một chiếc pizza.
v|bezahlen|trả tiền|Ich bezahle mit Karte.|Tôi trả bằng thẻ.
v|vergessen|quên|Ich habe den Termin vergessen.|Tôi quên cuộc hẹn.
v|verstehen|hiểu|Ich verstehe dich nicht.|Tôi không hiểu bạn.
v|erklären|giải thích|Kannst du das erklären?|Bạn giải thích được không?
v|erzählen|kể|Sie erzählt eine Geschichte.|Cô ấy kể một câu chuyện.
v|einladen|mời|Ich lade dich ein.|Tôi mời bạn.
v|anrufen|gọi điện|Ich rufe dich morgen an.|Mai tôi gọi cho bạn.
v|aufstehen|thức dậy|Ich stehe um sechs auf.|Tôi dậy lúc sáu giờ.
v|ankommen|đến nơi|Der Zug kommt um zehn an.|Tàu đến lúc mười giờ.
v|abfahren|khởi hành|Der Bus fährt gleich ab.|Xe buýt sắp khởi hành.
v|mitbringen|mang theo|Bring bitte Brot mit.|Làm ơn mang bánh mì theo.
v|bleiben|ở lại|Ich bleibe heute zu Hause.|Hôm nay tôi ở nhà.
v|finden|tìm thấy, thấy rằng|Ich finde den Film gut.|Tôi thấy phim hay.
v|suchen|tìm kiếm|Ich suche meine Brille.|Tôi tìm kính.
v|treffen|gặp|Wir treffen uns am Bahnhof.|Chúng ta gặp nhau ở nhà ga.
v|mögen|thích|Ich mag Schokolade.|Tôi thích sô cô la.
v|wissen|biết|Ich weiß es nicht.|Tôi không biết.
v|passieren|xảy ra|Was ist passiert?|Chuyện gì đã xảy ra?
v|reservieren|đặt chỗ|Ich reserviere einen Tisch.|Tôi đặt một bàn.
v|wechseln|đổi|Ich wechsle Geld.|Tôi đổi tiền.
`);
B('A2','Tính từ thông dụng',`
adj|wichtig|quan trọng|Das ist sehr wichtig.|Điều đó rất quan trọng.
adj|schwierig|khó|Die Prüfung ist schwierig.|Kỳ thi khó.
adj|einfach|đơn giản, dễ|Die Aufgabe ist einfach.|Bài tập dễ.
adj|möglich|có thể|Ist das möglich?|Điều đó có thể không?
adj|krank|ốm|Er ist heute krank.|Hôm nay anh ấy ốm.
adj|gesund|khỏe mạnh|Obst ist gesund.|Trái cây tốt cho sức khỏe.
adj|pünktlich|đúng giờ|Sei bitte pünktlich.|Làm ơn đúng giờ.
adj|leer|trống|Der Raum ist leer.|Căn phòng trống.
adj|voll|đầy|Der Bus ist voll.|Xe buýt đầy.
adj|sauber|sạch|Das Zimmer ist sauber.|Căn phòng sạch.
adj|schmutzig|bẩn|Die Hose ist schmutzig.|Cái quần bẩn.
adj|günstig|giá phải chăng|Das Hotel ist günstig.|Khách sạn giá phải chăng.
adj|bequem|thoải mái|Das Sofa ist bequem.|Sofa thoải mái.
adj|ruhig|yên tĩnh|Die Straße ist ruhig.|Con đường yên tĩnh.
adj|laut|ồn|Die Musik ist zu laut.|Nhạc quá ồn.
adj|offen|mở|Das Geschäft ist offen.|Cửa hàng đang mở.
adj|geschlossen|đóng cửa|Die Bank ist geschlossen.|Ngân hàng đóng cửa.
adj|besonders|đặc biệt|Das ist ein besonderer Tag.|Đó là một ngày đặc biệt.
adj|fertig|xong, sẵn sàng|Ich bin fertig.|Tôi xong rồi.
`);

/* ===== B1 ===== */
B('B1','Xã hội & chính trị',`
die|Gesellschaft|xã hội|Die Gesellschaft verändert sich schnell.|Xã hội thay đổi nhanh.
die|Politik|chính trị|Er interessiert sich für Politik.|Anh ấy quan tâm chính trị.
die|Regierung|chính phủ|Die Regierung plant neue Regeln.|Chính phủ lên kế hoạch quy định mới.
das|Gesetz|luật|Das Gesetz gilt für alle.|Luật áp dụng cho mọi người.
die|Wirtschaft|kinh tế|Die Wirtschaft wächst.|Nền kinh tế tăng trưởng.
die|Freiheit|tự do|Freiheit ist ein hohes Gut.|Tự do là giá trị lớn.
der|Frieden|hòa bình|Alle wünschen sich Frieden.|Ai cũng mong hòa bình.
die|Verantwortung|trách nhiệm|Er trägt die Verantwortung.|Anh ấy chịu trách nhiệm.
die|Zukunft|tương lai|Die Zukunft ist ungewiss.|Tương lai không chắc chắn.
die|Vergangenheit|quá khứ|Wir lernen aus der Vergangenheit.|Chúng ta học từ quá khứ.
die|Kultur|văn hóa|Jedes Land hat seine Kultur.|Mỗi nước có văn hóa riêng.
die|Tradition|truyền thống|Das ist eine alte Tradition.|Đó là truyền thống lâu đời.
die|Werbung|quảng cáo|Ich mag keine Werbung.|Tôi không thích quảng cáo.
die|Wissenschaft|khoa học|Die Wissenschaft macht Fortschritte.|Khoa học tiến bộ.
die|Forschung|nghiên cứu|Die Forschung braucht Geld.|Nghiên cứu cần tiền.
die|Sicherheit|sự an toàn|Sicherheit ist wichtig.|An toàn là quan trọng.
die|Gefahr|mối nguy hiểm|Es besteht keine Gefahr.|Không có nguy hiểm.
der|Unfall|tai nạn|Der Unfall passierte gestern.|Tai nạn xảy ra hôm qua.
der|Einfluss|ảnh hưởng|Medien haben großen Einfluss.|Truyền thông có ảnh hưởng lớn.
die|Umwelt|môi trường|Wir müssen die Umwelt schützen.|Chúng ta phải bảo vệ môi trường.
`);
B('B1','Thiên nhiên & môi trường',`
das|Klima|khí hậu|Das Klima ändert sich.|Khí hậu đang thay đổi.
der|Klimawandel|biến đổi khí hậu|Der Klimawandel ist ein Problem.|Biến đổi khí hậu là vấn đề.
die|Energie|năng lượng|Wir sparen Energie.|Chúng tôi tiết kiệm năng lượng.
der|Müll|rác|Den Müll trennen wir.|Chúng tôi phân loại rác.
die|Natur|thiên nhiên|Ich liebe die Natur.|Tôi yêu thiên nhiên.
die|Landschaft|phong cảnh|Die Landschaft ist wunderschön.|Phong cảnh tuyệt đẹp.
der|Verkehr|giao thông|Der Verkehr ist dicht.|Giao thông đông đúc.
die|Luft|không khí|Die Luft ist sauber.|Không khí sạch.
das|Tier|động vật|Das Tier lebt im Wald.|Con vật sống trong rừng.
die|Pflanze|cây, thực vật|Die Pflanze braucht Wasser.|Cây cần nước.
`);
B('B1','Công việc & sự nghiệp',`
die|Bewerbung|đơn ứng tuyển|Ich schreibe eine Bewerbung.|Tôi viết đơn ứng tuyển.
das|Vorstellungsgespräch|buổi phỏng vấn|Morgen habe ich ein Vorstellungsgespräch.|Mai tôi có buổi phỏng vấn.
der|Arbeitgeber|nhà tuyển dụng|Der Arbeitgeber zahlt pünktlich.|Nhà tuyển dụng trả lương đúng hạn.
die|Kündigung|nghỉ việc, sa thải|Er hat die Kündigung bekommen.|Anh ấy nhận thông báo nghỉ việc.
die|Karriere|sự nghiệp|Sie macht schnell Karriere.|Cô ấy thăng tiến nhanh.
die|Erfahrung|kinh nghiệm|Sie hat viel Erfahrung.|Cô ấy có nhiều kinh nghiệm.
die|Fähigkeit|khả năng, kỹ năng|Teamarbeit ist eine wichtige Fähigkeit.|Làm việc nhóm là kỹ năng quan trọng.
die|Chance|cơ hội|Das ist deine Chance.|Đó là cơ hội của bạn.
die|Möglichkeit|khả năng, lựa chọn|Wir haben zwei Möglichkeiten.|Chúng ta có hai lựa chọn.
die|Rente|lương hưu|Er geht in Rente.|Ông ấy về hưu.
die|Steuer|thuế|Die Steuer steigt.|Thuế tăng.
die|Versicherung|bảo hiểm|Ich brauche eine Versicherung.|Tôi cần một bảo hiểm.
der|Antrag|đơn đề nghị|Ich stelle einen Antrag.|Tôi nộp đơn đề nghị.
das|Formular|biểu mẫu|Füllen Sie das Formular aus.|Hãy điền vào biểu mẫu.
der|Erfolg|thành công|Viel Erfolg!|Chúc thành công!
`);
B('B1','Suy nghĩ & cảm xúc',`
die|Entscheidung|quyết định|Das war eine schwere Entscheidung.|Đó là quyết định khó.
der|Vorschlag|đề xuất|Ich habe einen Vorschlag.|Tôi có một đề xuất.
das|Ergebnis|kết quả|Das Ergebnis überrascht uns.|Kết quả làm chúng tôi bất ngờ.
der|Unterschied|sự khác biệt|Es gibt einen großen Unterschied.|Có sự khác biệt lớn.
das|Verhältnis|mối quan hệ|Wir haben ein gutes Verhältnis.|Chúng tôi có quan hệ tốt.
die|Beziehung|mối quan hệ|Ihre Beziehung ist stabil.|Mối quan hệ của họ vững bền.
das|Angebot|lời đề nghị, ưu đãi|Das Angebot gilt bis Freitag.|Ưu đãi có hiệu lực đến thứ Sáu.
der|Wunsch|mong muốn|Sein größter Wunsch ist ein Haus.|Mong muốn lớn nhất của anh ấy là một ngôi nhà.
die|Lösung|giải pháp|Wir suchen eine Lösung.|Chúng tôi tìm giải pháp.
der|Grund|lý do|Was ist der Grund?|Lý do là gì?
die|Folge|hậu quả, tập phim|Die Folgen sind schlimm.|Hậu quả nghiêm trọng.
die|Absicht|ý định|Das war nicht meine Absicht.|Đó không phải ý định của tôi.
die|Bedingung|điều kiện|Ich akzeptiere die Bedingung.|Tôi chấp nhận điều kiện.
der|Vorteil|lợi thế|Das hat viele Vorteile.|Việc đó có nhiều lợi thế.
der|Nachteil|bất lợi|Ein Nachteil ist der Preis.|Một bất lợi là giá cả.
das|Vertrauen|sự tin tưởng|Vertrauen braucht Zeit.|Sự tin tưởng cần thời gian.
das|Gefühl|cảm giác|Ich habe ein gutes Gefühl.|Tôi có cảm giác tốt.
die|Erinnerung|ký ức|Das ist eine schöne Erinnerung.|Đó là kỷ niệm đẹp.
der|Streit|cuộc cãi vã|Sie hatten einen Streit.|Họ đã cãi nhau.
die|Sorge|nỗi lo|Ich mache mir Sorgen.|Tôi lo lắng.
das|Interesse|sự quan tâm|Ich habe Interesse an Kunst.|Tôi quan tâm đến nghệ thuật.
die|Pflicht|bổn phận|Das ist deine Pflicht.|Đó là bổn phận của bạn.
das|Recht|quyền, luật|Jeder hat das Recht auf Bildung.|Ai cũng có quyền học tập.
der|Stress|căng thẳng|Ich habe viel Stress.|Tôi bị nhiều căng thẳng.
`);
B('B1','Động từ nâng cao',`
v|entscheiden|quyết định|Wir müssen heute entscheiden.|Hôm nay chúng ta phải quyết định.
v|entwickeln|phát triển|Die Firma entwickelt eine App.|Công ty phát triển một ứng dụng.
v|erreichen|đạt được|Er hat sein Ziel erreicht.|Anh ấy đạt mục tiêu.
v|vermeiden|tránh|Wir wollen Streit vermeiden.|Chúng tôi muốn tránh cãi vã.
v|verbessern|cải thiện|Ich möchte mein Deutsch verbessern.|Tôi muốn cải thiện tiếng Đức.
v|verändern|thay đổi|Die Stadt hat sich verändert.|Thành phố đã thay đổi.
v|vergleichen|so sánh|Vergleiche die Preise.|Hãy so sánh giá.
v|bedeuten|có nghĩa|Was bedeutet das Wort?|Từ này nghĩa là gì?
v|behaupten|khẳng định|Er behauptet, er wisse alles.|Anh ta khẳng định biết hết.
v|beschreiben|mô tả|Beschreibe den Weg bitte.|Hãy mô tả đường đi.
v|berichten|báo cáo, kể lại|Sie berichtet über ihre Reise.|Cô ấy kể về chuyến đi.
v|diskutieren|thảo luận|Wir diskutieren über das Thema.|Chúng tôi thảo luận về chủ đề.
v|empfehlen|khuyên, giới thiệu|Ich empfehle dir dieses Buch.|Tôi giới thiệu cho bạn cuốn này.
v|erfahren|biết được|Ich habe es gestern erfahren.|Hôm qua tôi mới biết.
v|ermöglichen|cho phép, tạo điều kiện|Das ermöglicht uns viel.|Điều đó tạo nhiều điều kiện cho chúng tôi.
v|unterstützen|hỗ trợ|Wir unterstützen dich.|Chúng tôi hỗ trợ bạn.
v|überzeugen|thuyết phục|Er konnte mich überzeugen.|Anh ấy đã thuyết phục được tôi.
v|verlieren|mất, thua|Ich habe meinen Schlüssel verloren.|Tôi làm mất chìa khóa.
v|gewinnen|thắng|Unsere Mannschaft hat gewonnen.|Đội chúng tôi thắng.
v|zustimmen|đồng ý|Ich stimme dir zu.|Tôi đồng ý với bạn.
v|ablehnen|từ chối|Sie lehnt das Angebot ab.|Cô ấy từ chối đề nghị.
v|teilnehmen|tham gia|Ich nehme am Kurs teil.|Tôi tham gia khóa học.
v|stattfinden|diễn ra|Das Konzert findet im Park statt.|Buổi hòa nhạc diễn ra ở công viên.
v|sich bewerben|ứng tuyển|Ich bewerbe mich um die Stelle.|Tôi ứng tuyển vị trí này.
v|sich entschuldigen|xin lỗi|Er entschuldigt sich für den Fehler.|Anh ấy xin lỗi vì lỗi.
v|sich beschweren|phàn nàn|Er beschwert sich über den Lärm.|Anh ấy phàn nàn về tiếng ồn.
v|sich erinnern|nhớ lại|Ich erinnere mich an den Tag.|Tôi nhớ lại ngày đó.
v|sich interessieren|quan tâm|Sie interessiert sich für Kunst.|Cô ấy quan tâm nghệ thuật.
`);
B('B1','Tính từ nâng cao',`
adj|wahrscheinlich|có lẽ, có khả năng|Er kommt wahrscheinlich später.|Có lẽ anh ấy đến muộn.
adj|sicher|chắc chắn, an toàn|Bist du sicher?|Bạn chắc chứ?
adj|gefährlich|nguy hiểm|Die Straße ist gefährlich.|Con đường nguy hiểm.
adj|notwendig|cần thiết|Das ist nicht notwendig.|Điều đó không cần thiết.
adj|üblich|thông thường|Das ist hier üblich.|Ở đây điều đó là bình thường.
adj|verschieden|khác nhau|Wir haben verschiedene Meinungen.|Chúng tôi có ý kiến khác nhau.
adj|ähnlich|tương tự|Die Brüder sind sich ähnlich.|Hai anh em giống nhau.
adj|zufrieden|hài lòng|Ich bin mit dem Ergebnis zufrieden.|Tôi hài lòng với kết quả.
adj|enttäuscht|thất vọng|Sie ist enttäuscht.|Cô ấy thất vọng.
adj|selbstständig|tự lập, tự do|Er arbeitet selbstständig.|Anh ấy làm việc tự do.
adj|ehrlich|trung thực|Sei ehrlich zu mir.|Hãy thành thật với tôi.
adj|neugierig|tò mò|Das Kind ist neugierig.|Đứa trẻ tò mò.
adj|bekannt|nổi tiếng, quen biết|Er ist ein bekannter Autor.|Ông ấy là tác giả nổi tiếng.
adj|politisch|thuộc chính trị|Das ist eine politische Frage.|Đó là câu hỏi chính trị.
adj|wirtschaftlich|thuộc kinh tế|Die wirtschaftliche Lage ist schwierig.|Tình hình kinh tế khó khăn.
  adj|umweltfreundlich|thân thiện môi trường|Das Auto ist umweltfreundlich.|Chiếc xe thân thiện môi trường.
`);
Object.defineProperty(window,'_k0',{value:93});
})();

/* Chia động từ: ich, du, er/sie/es, wir, ihr, sie/Sie */
window.VERBS=[
{inf:'sein',vi:'thì, là, ở',f:['bin','bist','ist','sind','seid','sind']},
{inf:'haben',vi:'có',f:['habe','hast','hat','haben','habt','haben']},
{inf:'machen',vi:'làm',f:['mache','machst','macht','machen','macht','machen']},
{inf:'gehen',vi:'đi',f:['gehe','gehst','geht','gehen','geht','gehen']},
{inf:'lernen',vi:'học',f:['lerne','lernst','lernt','lernen','lernt','lernen']},
{inf:'kommen',vi:'đến',f:['komme','kommst','kommt','kommen','kommt','kommen']},
{inf:'wohnen',vi:'sống, cư trú',f:['wohne','wohnst','wohnt','wohnen','wohnt','wohnen']},
{inf:'arbeiten',vi:'làm việc',f:['arbeite','arbeitest','arbeitet','arbeiten','arbeitet','arbeiten']},
{inf:'essen',vi:'ăn',f:['esse','isst','isst','essen','esst','essen']},
{inf:'fahren',vi:'đi (xe)',f:['fahre','fährst','fährt','fahren','fahrt','fahren']},
{inf:'sprechen',vi:'nói',f:['spreche','sprichst','spricht','sprechen','sprecht','sprechen']},
{inf:'lesen',vi:'đọc',f:['lese','liest','liest','lesen','lest','lesen']},
{inf:'werden',vi:'trở thành',f:['werde','wirst','wird','werden','werdet','werden']},
{inf:'können',vi:'có thể',f:['kann','kannst','kann','können','könnt','können']},
{inf:'müssen',vi:'phải',f:['muss','musst','muss','müssen','müsst','müssen']},
{inf:'wollen',vi:'muốn',f:['will','willst','will','wollen','wollt','wollen']},
{inf:'schlafen',vi:'ngủ',f:['schlafe','schläfst','schläft','schlafen','schlaft','schlafen']},
{inf:'nehmen',vi:'lấy',f:['nehme','nimmst','nimmt','nehmen','nehmt','nehmen']},
{inf:'geben',vi:'cho, đưa',f:['gebe','gibst','gibt','geben','gebt','geben']},
{inf:'sehen',vi:'nhìn thấy',f:['sehe','siehst','sieht','sehen','seht','sehen']},
{inf:'trinken',vi:'uống',f:['trinke','trinkst','trinkt','trinken','trinkt','trinken']},
{inf:'spielen',vi:'chơi',f:['spiele','spielst','spielt','spielen','spielt','spielen']},
{inf:'helfen',vi:'giúp đỡ',f:['helfe','hilfst','hilft','helfen','helft','helfen']},
{inf:'wissen',vi:'biết',f:['weiß','weißt','weiß','wissen','wisst','wissen']}
];
window.PRON=['ich','du','er/sie/es','wir','ihr','sie/Sie'];
window.TYPE_LABEL={n:'Danh từ',v:'Động từ',adj:'Tính từ'};
