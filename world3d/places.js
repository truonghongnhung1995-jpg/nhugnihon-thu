/* Các điểm học trong thành phố. Mỗi dòng: khu | mã | x | z | kiểu luyện | tên | biển | câu chào | nghĩa | từ (theo cách đọc).
   Kiểu: mix (từ và câu), money, clock, day, count, way, kanji, gram. Từ chưa thuộc tiệm nào được chia đều theo khu ở cuối tệp,
   nên mọi từ của giáo trình đều gặp được trong thành phố.
   Trường thứ 11 (không bắt buộc) là cấp độ, ví dụ N4: nơi đó chỉ hiện khi cấp ấy đã mở trong data/levels.js. */
(() => {
  const W = window.W3D;
  const RAW = `
plaza|info|-7|28|way|Quầy chỉ đường|あんない|なにか おこまりですか。|Bạn cần giúp gì không?|どこ ここ そこ あそこ こちら そちら あちら どちら こっち そっち あっち どっち みち ちず むこう へん ところ ひがし にし みなみ きた つぎ たてもの
plaza|cam|7|28|mix|Góc chụp ảnh|しゃしん|しゃしんを とりましょうか。|Tôi chụp ảnh giúp nhé?|しゃしん カメラ とる フィルム わらう きれい かわいい みんな みなさん みせる いっしょに いっしょ あなた わたし ぼく ともだち ゆうじん あう
plaza|hana|-24|12|mix|Vườn bốn mùa|はな|はなが さきましたね。|Hoa nở rồi nhỉ.|はな き さく はる なつ あき ふゆ きせつ もり とり むし いけ けしき こうえん まち むら いなか べんり
plaza|sora|24|12|mix|Đài ngắm trời|そら|きょうは いい てんきですね。|Hôm nay thời tiết đẹp nhỉ.|そら ほし たいよう くも はれ はれる くもり くもる あめ ゆき ふる かぜ てんき たいふう きおん じしん かさ さす くうき なる
maingoi|yubin|-2.6|14|mix|Tiệm thư của Mochi|てがみや|てがみを だしますか。|Bạn gửi thư à?|てがみ はがき ふうとう きって じゅうしょ おくる だす かく ペン ボールペン まんねんひつ
maingoi|ocha|2.6|8|mix|Quán trà|おちゃ|おちゃを どうぞ。|Mời dùng trà.|おちゃ こうちゃ ちゃわん カップ コップ のむ のみもの ぬるい つめたい あつい どうぞ どうも けっこう いかが
maingoi|kazoku|-2.6|2|mix|Nhà nhiều thế hệ|かぞく|かぞくは なんにん ですか。|Gia đình bạn có mấy người?|かぞく ちち はは あに あね おとうと いもうと おとうさん おかあさん おにいさん おねえさん おじいさん おばあさん おじさん おばさん きょうだい りょうしん むすこ むすめ おっと つま おくさん そふ そぼ こども けっこん けっこんする るす きんじょ
maingoi|apato|2.6|1.6|mix|Chung cư Hanami|さくらそう|この へやは あかるいですよ。|Căn phòng này sáng lắm.|アパート へや まど ドア と かぎ げんかん かいだん ろうか エレベーター にわ もん うち かてい すむ ひろい せまい あかるい くらい しずか うるさい あける しめる あく しまる はいる でかける
maingoi|kagu|-2.6|-4.4|mix|Tiệm đồ gỗ|かぐや|この いすは じょうぶですよ。|Cái ghế này chắc lắm.|かぐ いす つくえ テーブル ベッド ほんだな たな ひきだし かがみ ふとん まくら かびん カレンダー とけい はこ おく ならべる すわる たつ じょうぶ でんき つける けす きえる リモコン
maingoi|daidoko|2.6|-4.8|mix|Bếp nhà hàng xóm|だいどころ|いっしょに つくりましょう。|Cùng nấu nhé.|だいどころ なべ ほうちょう おさら スプーン フォーク ナイフ れいぞうこ つくる やく きる いれる しお さとう しょうゆ ソース こめ りょうり ガス マッチ グラス てつだう じゅんび
maingoi|ofuro|-2.6|-10.6|mix|Nhà tắm và giặt là|せんたく|くつを ぬいで ください。|Xin hãy cởi giày.|おふろ ふろ シャワー あびる あらう せっけん せんたく そうじ きたない トイレ おてあらい スリッパ ぬぐ みがく ブラシ すてる なおす やる する
huongvi|ramen|-2.9|15.8|count|Quầy gọi món|ごちゅうもん|ごちゅうもんは。|Quý khách gọi gì ạ?|ひとつ ふたつ みっつ よっつ いつつ むっつ ななつ やっつ ここのつ いくつ ください たのむ はし たべる ヌードル
huongvi|yaoya|2.9|13.4|money|Hàng rau quả|やおや|やすいですよ。 いかがですか。|Rẻ lắm. Mời mua ạ!|やおや やさい くだもの りんご もも オレンジ いくら やすい たかい ねだん えん おかね ぜんぶ
huongvi|panya|-2.9|6.6|mix|Lò bánh|パンや|パンが やけました。|Bánh mì vừa ra lò.|パン ケーキ バター チーズ ぎゅうにゅう ミルク たまご あさごはん ちょうしょく あまい おいしい まずい ヨーグルト
huongvi|sakana|-2.9|0|mix|Hàng cá|さかなや|きょうの さかなは おいしいですよ。|Cá hôm nay ngon lắm.|さかな えび すし てんぷら とうふ うみ しま みなと およぐ あたらしい
huongvi|okashi|-2.9|-6.2|mix|Tiệm bánh kẹo|おかし|どれが すきですか。|Bạn thích cái nào?|おかし アイス すき きらい だいすき どれ どの これ それ あれ この その あの ほしい えらぶ なん どう いや
huongvi|niku|2.9|-7.8|money|Hàng thịt|にくや|なんグラム ですか。|Bao nhiêu gam ạ?|にく ぎゅうにく ぶたにく とりにく グラム キログラム キロ おもい かるい はんぶん すこし たくさん もっと からい カレー
huongvi|super|0|-15|money|Siêu thị Sakura|スーパー|レジは こちらです。|Quầy tính tiền ở đây.|スーパー かいもの かう うる みせ てんいん きゃく さいふ はらう むりょう デパート ならぶ おおい すくない ちょっと いちばん
huongvi|resto|2.9|2.4|mix|Nhà hàng buổi tối|レストラン|なんめいさま ですか。|Quý khách mấy người ạ?|レストラン しょくどう きっさてん カフェ ディナー ばんごはん ひるごはん ゆうはん ゆうしょく ちゅうしょく たべもの おさけ ビール ワイン ウイスキー かんぱい ぺこぺこ よやく ピザ ハンバーガー シェフ ひとりで さあ
ga|kippu|-5.4|-9.6|money|Quầy vé|きっぷ|どこまで いきますか。|Bạn đi đến đâu?|きっぷ えき いりぐち でぐち でんしゃ ちかてつ のる おりる つく でる いく くる かえる りょこう にもつ
ga|jikoku|3.4|-8.4|clock|Bảng giờ tàu|じこくひょう|いま なんじ ですか。|Bây giờ là mấy giờ?|いま じかん はん ごぜん ごご はじまる おわる はやい おそい ちょうど すぐに まつ いそぐ つづく はじめる ひるやすみ
ga|bus|5.4|13|mix|Bến xe buýt và taxi|バスのりば|バスは もうすぐ きます。|Xe buýt sắp tới rồi.|バス タクシー くるま じどうしゃ じてんしゃ タイヤ とまる とめる みぎ ひだり まがる まっすぐ こうさてん しんごう かど はし わたる おまわりさん けいかん こうばん あぶない
ga|kuko|5.4|5|mix|Quầy sân bay|くうこう|パスポートを みせて ください。|Cho tôi xem hộ chiếu.|くうこう ひこうき ジェット ヘリコプター とぶ がいこく がいこくじん アメリカ イギリス フランス ちゅうごく かんこく ベトナム ベトナムじん にほん くに せかい たいしかん ツアー
ga|hotel|-5.4|-6.2|day|Khách sạn|ホテル|なんにち とまりますか。|Bạn ở mấy ngày?|ホテル うけつけ なまえ ばんごう いちにち ふつか みっか よっか いつか むいか なのか ようか ここのか とおか ついたち はつか
ga|yubinkyoku|-5.4|15.4|mix|Bưu điện|ゆうびんきょく|きっては なんまい ですか。|Mấy con tem ạ?|ゆうびんきょく ポスト でんわ かける メール にもつ わたす もつ はこぶ なくす おとす おちる こまる
ga|obento|-5.4|5.4|mix|Cơm hộp trên tàu|おべんとう|おべんとうは いかがですか。|Mời mua cơm hộp ạ.|おべんとう ごはん みず ジュース コーヒー おなか とおい ちかい かかる メートル キロメートル
congso|kaisha|-4.2|13|mix|Công ty|かいしゃ|めいしを どうぞ。|Mời nhận danh thiếp.|かいしゃ かいしゃいん しゃちょう めいし しごと はたらく つとめる かいぎ いそがしい ひま じむしょ コピーする せびろ ネクタイ モデル ルール チェック かた
congso|bunbogu|4.2|13|count|Văn phòng phẩm|ぶんぼうぐ|えんぴつは なんぼん ですか。|Mấy cây bút chì ạ?|えんぴつ ノート かみ ファイル テープ つかう いち に さん よん ご ろく なな はち きゅう じゅう ゼロ れい ロボット テープレコーダー
congso|ginko|-4.2|5.6|money|Ngân hàng|ぎんこう|ばんごうを よびます。|Tôi sẽ gọi số.|ぎんこう ひゃく せん いちまん まん よぶ ボタン おす
congso|honya|-4.2|-1.6|mix|Hiệu sách|ほんや|なにを よみますか。|Bạn đọc gì?|ほん ざっし じしょ じびき よむ おもしろい つまらない はなし ページ むずかしい やさしい
congso|kyoshitsu|-4.2|-8.6|gram|Lớp ngữ pháp|きょうしつ|もういちど いって ください。|Hãy nói lại một lần nữa.|きょうしつ がっこう せんせい がくせい せいと じゅぎょう しゅくだい もんだい しつもん こたえる おしえる ならう おぼえる わすれる わかる いみ ことば こくばん きょうかしょ テスト しけん れんしゅうする ふくしゅう よしゅう べんきょうする クラス だいがく りゅうがくせい さくぶん ぶんしょう
congso|kaiwa|4.2|-9|gram|Câu lạc bộ hội thoại|かいわ|にほんごで はなしましょう。|Nói bằng tiếng Nhật nhé.|にほんご えいご はなす いう きく こえ ゆっくり もういちど じょうず へた はい いいえ ええ しる できる なぜ どうして では じゃあ それでは を
congso|yotei|4.2|-3.2|day|Bảng lịch tuần|よてい|らいしゅうの かいぎは いつですか。|Cuộc họp tuần sau là khi nào?|げつようび かようび すいようび もくようび きんようび どようび にちようび いつ せんしゅう こんしゅう らいしゅう まいしゅう しゅうまつ せんげつ こんげつ らいげつ まいつき ひとつき
thaoduoc|kusuri|-2.5|13|mix|Hiệu thuốc|くすりや|くすりは いちにち さんかい です。|Thuốc uống ngày ba lần.|くすり かぜ びょうき いたい だいじょうぶ マスク たばこ すう はいざら はなぢ
thaoduoc|karada|2.5|13|mix|Phòng cơ thể người|からだ|どこが いたいですか。|Bạn đau ở đâu?|からだ あたま め みみ くち は て あし ゆび くび むね こし せ ひざ
thaoduoc|clinic|2.5|6.4|clock|Phòng khám|クリニック|おだいじに。|Chúc mau khỏe.|びょういん いしゃ ちゅうしゃ しんぱいする つかれる やすむ ねる おきる しぬ うまれる
thaoduoc|kampo|-2.5|6.4|mix|Vườn thảo mộc|はーぶ|この くさは からだに いいです。|Loại cỏ này tốt cho cơ thể.|いい よい わるい つよい よわい うすい みどり おなじ ちがう かんがえる おもう
thaoduoc|undo|-2.5|0|mix|Sân thể thao|うんどう|いっしょに はしりましょう。|Cùng chạy nhé.|スポーツ サッカー ゴルフ プール ウォーキング ダンス ボール はしる あるく あるいて さんぽ のぼる げんき ユニフォーム
thaoduoc|onsen|2.5|-0.4|mix|Suối nước nóng|おんせん|おゆは あついですよ。|Nước nóng lắm đấy.|あたたかい あつい さむい すずしい みずうみ かわ みず やすみ なつやすみ ヒーター ストーブ エアコン れいぼう だんぼう
thaoduoc|kosodate|2.5|-7|mix|Nhà trẻ|こども|みんな げんき ですね。|Các bé khỏe cả nhỉ.|おとこのこ おんなのこ おとな わかい あそぶ なく おこる ぬいぐるみ だれ どなた おとこのひと おんなのひと おとこ おんな ひと ひとり ふたり おおぜい こんな あげる
thapchu|shodo|-5.4|4.6|kanji|Phòng thư pháp|しょどう|かんじを かきましょう。|Cùng viết chữ Hán nào.|かんじ え
thapchu|kanban|5.4|4.6|kanji|Phố biển hiệu|かんばん|この かんじが よめますか。|Bạn đọc được chữ này không?|いりぐち ゾーン
thapchu|sekihi|-3|-6.6|kanji|Bia đá Kanji|せきひ|ふるい かんじ ですね。|Chữ Hán cổ nhỉ.|ふるい いし
thapchu|shinbun|5.4|12|gram|Toà soạn báo|しんぶんしゃ|きょうの ニュース です。|Tin tức hôm nay đây.|しんぶん ニュース テレビ ラジオ ラジカセ しらべる ウェブ
thapchu|furuhon|-5.4|12|mix|Sách cũ|ふるほん|この ほんは わたしの たからものです。|Quyển này là báu vật của tôi.|きょう あした あさって きのう おととい けさ あさ ひる ばん よる ゆうがた ゆうべ こんばん まいあさ まいばん まいにち
thapchu|toshokan|-5.4|-2|mix|Thư viện|としょかん|しずかに して ください。|Xin giữ yên lặng.|としょかん かりる かえす かす いつも ときどき よく あまり とても たいへん たぶん だんだん まだ もう また すぐに
thapchu|rekishi|5.4|-2|mix|Phòng lịch sử|れきし|いつ うまれましたか。|Bạn sinh khi nào?|ことし きょねん おととし らいねん さらいねん まいとし とし はたち はじめ はじめて さき あと まえ あとで それから そして しかし でも
doiden|jinja|-3.4|-9|mix|Điện thờ|じんじゃ|おねがいを しましょう。|Cùng cầu nguyện nào.|じんじゃ てら やま たいせつ りっぱ ほんとう きめる じぶん
doiden|matsuri|-5.4|13|mix|Quầy lễ hội|おまつり|おまつりは たのしいですね。|Lễ hội vui nhỉ.|おまつり はなび ハロウィン パーティー たんじょうび たのしい にぎやか うたう おどる うた ゲーム
doiden|kimono|5.4|13|mix|Tiệm quần áo|きもの|きてみて ください。|Bạn mặc thử đi.|ふく ようふく シャツ ワイシャツ セーター コート うわぎ ズボン スカート くつ くつした ぼうし てぶくろ ハンカチ めがね ゆびわ ポケット かばん きる はく
doiden|iro|-5.4|8.6|mix|Quầy lồng đèn màu|いろ|どの いろが いいですか。|Bạn thích màu nào?|いろ あか あお しろ くろ きいろ みどり ちゃいろ あかい あおい しろい くろい きいろい まるい ながい みじかい ふとい ほそい たて ひくい
doiden|miyage|5.4|8.6|count|Quà lưu niệm|おみやげ|おみやげは いくつ かいますか。|Bạn mua mấy món quà?|みやげ もの いろいろ おおきい おおきな ちいさい ちいさな ほか など きれい
doiden|doubutsu|5.4|-1|mix|Góc động vật|どうぶつ|ねこが いますよ。|Có con mèo kìa.|どうぶつ いぬ ねこ ぶた ぞう ペット いる ある うえ した なか そと うしろ となり ちかく そば よこ
doiden|ongaku|-5.4|2|mix|Sân khấu âm nhạc|おんがく|いい おんがく ですね。|Nhạc hay nhỉ.|おんがく ピアノ ギター ヴァイオリン ひく きこえる みえる えいが えいがかん びじゅつかん レコード ゆうめい みる
`;
  const P = {}, all = [];
  RAW.trim().split("\n").forEach(l => { const [a, id, x, z, mode, name, jp, ja, vi, ws, lv] = l.split("|"); const p = {lv: lv || "N5", k: "place", area: a, id: a + "." + id, x: +x, z: +z, mode, name, jp, ja, vi, r: ws.split(" ")}; (P[a] = P[a] || []).push(p); all.push(p); });
  /* Số, tiền, giờ: cách đọc theo quy tắc, có biến âm */
  const D1 = ["", "いち", "に", "さん", "よん", "ご", "ろく", "なな", "はち", "きゅう"];
  const num = n => { let s = ""; const m = n / 10000 | 0, k = n % 10000 / 1000 | 0, h = n % 1000 / 100 | 0, t = n % 100 / 10 | 0, o = n % 10; if (m) s += D1[m] + "まん"; if (k) s += k === 1 ? "せん" : k === 3 ? "さんぜん" : k === 8 ? "はっせん" : D1[k] + "せん"; if (h) s += h === 1 ? "ひゃく" : h === 3 ? "さんびゃく" : h === 6 ? "ろっぴゃく" : h === 8 ? "はっぴゃく" : D1[h] + "ひゃく"; if (t) s += (t > 1 ? D1[t] : "") + "じゅう"; return s + D1[o]; };
  const PRICES = [80, 100, 120, 150, 180, 200, 250, 280, 300, 350, 380, 400, 480, 500, 600, 630, 700, 780, 800, 860, 900, 980, 1000, 1200, 1300, 1500, 1800, 2000, 2600, 3000, 3800, 4000, 5000, 6500, 8000, 9000, 10000, 13000, 20000, 38000];
  const HR = ["", "いちじ", "にじ", "さんじ", "よじ", "ごじ", "ろくじ", "しちじ", "はちじ", "くじ", "じゅうじ", "じゅういちじ", "じゅうにじ"], MN = {0: "", 5: " ごふん", 10: " じゅっぷん", 15: " じゅうごふん", 20: " にじゅっぷん", 30: "はん", 45: " よんじゅうごふん"};
  const CLOCK = []; for (let h = 1; h <= 12; h++) for (const m in MN) CLOCK.push([h, +m, HR[h] + MN[m]]); CLOCK.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const DAYS = [["げつようび", "thứ hai"], ["かようび", "thứ ba"], ["すいようび", "thứ tư"], ["もくようび", "thứ năm"], ["きんようび", "thứ sáu"], ["どようび", "thứ bảy"], ["にちようび", "chủ nhật"], ["ついたち", "ngày 1"], ["ふつか", "ngày 2"], ["みっか", "ngày 3"], ["よっか", "ngày 4"], ["いつか", "ngày 5"], ["むいか", "ngày 6"], ["なのか", "ngày 7"], ["ようか", "ngày 8"], ["ここのか", "ngày 9"], ["とおか", "ngày 10"], ["じゅうよっか", "ngày 14"], ["はつか", "ngày 20"], ["にじゅうよっか", "ngày 24"], ["いちがつ", "tháng 1"], ["しがつ", "tháng 4"], ["しちがつ", "tháng 7"], ["くがつ", "tháng 9"], ["じゅうにがつ", "tháng 12"]];
  const CT = [["えんぴつ", "bút chì", "vật dài: ほん", "いっぽん にほん さんぼん よんほん ごほん ろっぽん"], ["かみ", "tờ giấy", "vật mỏng, phẳng: まい", "いちまい にまい さんまい よんまい ごまい ろくまい"], ["ほん", "quyển sách", "sách vở: さつ", "いっさつ にさつ さんさつ よんさつ ごさつ ろくさつ"], ["ねこ", "con mèo", "con vật nhỏ: ひき", "いっぴき にひき さんびき よんひき ごひき ろっぴき"], ["ひと", "người", "đếm người: にん", "ひとり ふたり さんにん よにん ごにん ろくにん"], ["りんご", "quả táo", "đồ vật nói chung: つ", "ひとつ ふたつ みっつ よっつ いつつ むっつ"], ["コーヒー", "cốc cà phê", "cốc, ly: はい", "いっぱい にはい さんばい よんはい ごはい ろっぱい"], ["くるま", "chiếc ô tô", "máy móc, xe: だい", "いちだい にだい さんだい よんだい ごだい ろくだい"]].map(c => [c[0], c[1], c[2], c[3].split(" ")]);
  const WAY = [["まっすぐ いって ください。", "Đi thẳng.", "↑"], ["みぎに まがって ください。", "Rẽ phải.", "→"], ["ひだりに まがって ください。", "Rẽ trái.", "←"], ["つぎの かどを みぎに まがって ください。", "Rẽ phải ở góc kế tiếp.", "↱"], ["つぎの かどを ひだりに まがって ください。", "Rẽ trái ở góc kế tiếp.", "↰"], ["はしを わたって ください。", "Băng qua cầu.", "cầu"], ["しんごうを わたって ください。", "Băng qua chỗ đèn giao thông.", "đèn"], ["えきは ぎんこうの となりです。", "Nhà ga ở cạnh ngân hàng.", "cạnh"], ["ポストは みせの まえです。", "Hòm thư ở trước cửa hàng.", "trước"], ["トイレは うしろです。", "Nhà vệ sinh ở phía sau.", "sau"], ["ここで とまって ください。", "Dừng ở đây.", "dừng"], ["もうすこし さきです。", "Đi thêm chút nữa phía trước.", "xa hơn"]];
  /* Câu bắt chuyện của khách qua đường */
  const CHAT = [["すみません。 ちょっと いいですか。", "Xin lỗi, cho hỏi chút được không?"], ["こんにちは。 いい てんき ですね。", "Xin chào. Trời đẹp nhỉ."], ["あ、 にほんごを べんきょうして いますか。", "A, bạn đang học tiếng Nhật à?"], ["いそがしい ですか。", "Bạn có bận không?"], ["この まちは はじめて ですか。", "Lần đầu bạn tới thị trấn này à?"], ["いっしょに れんしゅう しませんか。", "Luyện cùng nhau không?"]];
  /* Gắn từ thật của giáo trình; từ còn lại chia cho các tiệm cùng khu chủ đề */
  let bound = false;
  function bind(C, LV) { if (bound) return all; bound = true; if (LV) { for (let i = all.length; i--;) if (!LV.allows(all[i].lv)) { const p = all.splice(i, 1)[0]; P[p.area].splice(P[p.area].indexOf(p), 1); } } const by = {}, used = new Set(), PER = 10, base = C.vocabList.filter(w => C.lv(w) === "N5"), ups = LV ? LV.list.map(x => x.id).filter(l => l !== "N5" && LV.allows(l)) : []; base.forEach(w => (by[w.reading] = by[w.reading] || []).push(w.id));
    all.forEach(p => { p.w = []; p.r.forEach(r => (by[r] || []).forEach(id => { if (!p.w.includes(id)) { p.w.push(id); used.add(id); } })); });
    const rest = base.filter(w => !used.has(w.id)), to = all.filter(p => p.mode !== "kanji" || p.w.length < 6).sort((a, b) => a.w.length - b.w.length); rest.forEach((w, i) => { to.sort((a, b) => a.w.length - b.w.length); to[0].w.push(w.id); }); bind.rest = rest.length;
    all.forEach(p => { p.lvs = [["N5", p.w.slice()]]; });
    /* Cấp trên N5: bảng W.PLACE[cấp] xếp từ vào từng nơi; từ chưa xếp chia cho nơi ít từ của cấp đó nhất. Mỗi cấp là các tầng riêng phía trên. */
    ups.forEach(l => { const V = C.vocabList.filter(w => C.lv(w) === l), jp = {}, put = new Map(all.map(p => [p.id, []])), got = new Set(); V.forEach(w => { jp[w.jp] = w.id; }); ((W.PLACE || {})[l] || "").trim().split("\n").filter(Boolean).forEach(r => { const [id, ws] = r.split(": "), L = put.get(id); if (L) ws.split(" ").forEach(x => { const w = jp[x]; if (w && !got.has(w)) { got.add(w); L.push(w); } }); });
      const rooms = all.filter(p => p.mode !== "kanji"); V.filter(w => !got.has(w.id)).forEach(w => { rooms.sort((a, b) => put.get(a.id).length % PER - put.get(b.id).length % PER || put.get(a.id).length - put.get(b.id).length); const t = rooms.find(p => put.get(p.id).length % PER) || rooms[0]; put.get(t.id).push(w.id); });
      all.forEach(p => { const L = put.get(p.id); if (L.length) { p.lvs.push([l, L]); p.w = p.w.concat(L); } }); });
    const kj = all.filter(p => p.mode === "kanji"), gr = all.filter(p => p.mode === "gram"); kj.forEach((p, i) => p.kj = (LV ? C.kanjiList.filter(k => LV.allows(C.lv(k))) : C.kanjiList).filter((_, k) => k % kj.length === i).map(k => k.id)); gr.forEach((p, i) => p.gr = (LV ? C.grammarList.filter(g => LV.allows(C.lv(g))) : C.grammarList).filter((_, k) => k % gr.length === i).map(k => k.id)); return all; }
  Object.assign(window.W3D, {P, PL: all, bindPlaces: bind, NUM: num, PRICES, CLOCK, DAYS, CT, WAY, CHAT});
})();
