/* Dữ liệu Piggy World: Café, Detective, Kana Bubble, Khu phố nhỏ. Mã trò chơi chỉ tải khi mở.
   Tiếng Nhật soạn cho app, CHƯA được người bản ngữ rà soát. Mã dạng "w-pan" là mã từ trong kho từ vựng. */
JP.data.piggy = {
  /* Quán: [mã từ, giá] */
  menu: [["w-gohan", 100], ["w-ocha", 100], ["w-mizu", 100], ["w-pan", 200], ["w-tamago", 100], ["w-sakana", 300], ["w-niku", 400], ["w-koohii", 300], ["w-gyuunyuu", 200], ["w-sushi", 600], ["w-keeki", 300], ["w-ringo", 100]],
  counts: ["ひとつ", "ふたつ", "みっつ"],
  guests: [["ねこ", "w-neko"], ["いぬ", "w-inu"]],
  decor: [["flower", "Chậu hoa", "1f33c", 6], ["tree", "Cây nhỏ", "1f333", 12], ["cake", "Tủ bánh", "1f370", 18], ["bloom", "Hoa rừng", "1f33c", 0], ["shell", "Quà biển đảo", "1f30a", 0], ["mlantern", "Quà đền núi", "26f0", 0]], /* giá 0: chỉ nhận được từ kho báu trong các khu phiêu lưu */

  /* Điều tra. objects: [mã từ, x%, y%] · steps: find (tìm đồ), read (đọc), hear (nghe lời khai), solve (kết luận) */
  cases: [
    {id: "K1", name: "Bánh biến mất", intro: "Chiếc bánh trong bếp không còn nữa. Ai đã ăn?",
      objects: [["w-mado", 18, 20], ["w-tokei", 70, 16], ["n5-tegami", 26, 56], ["w-hon", 48, 58], ["n5-isu", 76, 66], ["n5-kaban", 20, 82], ["w-kasa", 90, 46], ["w-keeki", 52, 30]],
      steps: [
        {type: "find", ja: "てがみを さがして ください。", target: "n5-tegami"},
        {type: "read", title: "Lá thư của mẹ", ja: "ケーキは さんじまで ありました。よじには ありませんでした。", vi: "Bánh còn đến 3 giờ. Lúc 4 giờ thì không còn.", clue: "Bánh mất trong khoảng 3 đến 4 giờ."},
        {type: "hear", who: "ねこ", ja: "さんじから よじまで こうえんに いました。", vi: "Từ 3 giờ đến 4 giờ tôi ở công viên.", clue: "Mèo ở công viên suốt từ 3 đến 4 giờ."},
        {type: "hear", who: "いぬ", ja: "さんじはんに だいどころで みずを のみました。", vi: "3 giờ rưỡi tôi uống nước trong bếp.", clue: "Chó có ở trong bếp lúc 3 giờ rưỡi."},
        {type: "solve", ask: "だれが ケーキを たべましたか。", vi: "Ai đã ăn bánh?", options: ["いぬ", "ねこ", "おかあさん"], why: "Bánh mất giữa 3 và 4 giờ; chỉ có Chó ở trong bếp lúc đó."}]},
    {id: "K2", name: "Chiếc ô của ai", intro: "Có một chiếc ô bị bỏ quên. Hãy tìm chủ của nó.",
      objects: [["w-doa", 12, 34], ["w-kasa", 28, 62], ["w-denwa", 56, 24], ["w-terebi", 76, 36], ["w-beddo", 70, 74], ["n5-boushi", 46, 70], ["n5-kutsu", 14, 82], ["n5-shinbun", 48, 46]],
      steps: [
        {type: "find", ja: "ドアの まえの かさを みて ください。", target: "w-kasa"},
        {type: "read", title: "Mảnh giấy buộc ở cán ô", ja: "これは あかくて おおきい かさです。", vi: "Đây là chiếc ô màu đỏ và to.", clue: "Ô màu đỏ, to."},
        {type: "hear", who: "たなかさん", ja: "わたしの かさは あおいです。おおきいです。", vi: "Ô của tôi màu xanh, to.", clue: "Ô của Tanaka màu xanh."},
        {type: "hear", who: "やまださん", ja: "わたしの かさは あかいですが、ちいさいです。", vi: "Ô của tôi màu đỏ nhưng nhỏ.", clue: "Ô của Yamada đỏ nhưng nhỏ."},
        {type: "hear", who: "すずきさん", ja: "わたしの かさは おおきくて、あかいです。", vi: "Ô của tôi to và đỏ.", clue: "Ô của Suzuki to và đỏ."},
        {type: "solve", ask: "これは だれの かさですか。", vi: "Đây là ô của ai?", options: ["すずきさん", "たなかさん", "やまださん"], why: "Chỉ ô của Suzuki vừa đỏ vừa to."}]},
    /* order: xếp các câu theo đúng thứ tự thời gian (items viết sẵn theo thứ tự đúng) · lie: chỉ ra lời khai trái với manh mối (target: tên người nói) */
    {id: "K3", name: "Trang nhật ký rách", intro: "Trang nhật ký của Mochi bị rách thành bốn mảnh. Hôm đó Mochi đã đi đâu?",
      objects: [["w-hon", 24, 60], ["w-mado", 16, 20], ["w-tokei", 52, 16], ["w-pan", 46, 58], ["n5-isu", 78, 68], ["w-pen", 64, 48], ["n5-kaban", 88, 40], ["w-kasa", 12, 84]],
      steps: [
        {type: "find", ja: "ほんの なかを みて ください。ほんは どこですか。", target: "w-hon"},
        {type: "order", ask: "はやい じゅんばんに ならべて ください。", vi: "Xếp các mảnh theo thứ tự từ sớm đến muộn.", items: [["あさ、うちで パンを たべました。", "Sáng ăn bánh mì ở nhà."], ["ひる、えきで ともだちに あいました。", "Trưa gặp bạn ở nhà ga."], ["ゆうがた、としょかんへ いきました。", "Chiều tối đến thư viện."], ["よる、うちへ かえりました。", "Đêm về nhà."]], clue: "Nhà, nhà ga, thư viện, rồi về nhà."},
        {type: "hear", who: "ねこ", ja: "ひる、わたしは モチと えきに いました。", vi: "Buổi trưa tôi ở nhà ga cùng Mochi.", clue: "Mèo gặp Mochi ở ga lúc trưa."},
        {type: "solve", ask: "モチは えきの あとで、どこへ いきましたか。", vi: "Sau nhà ga, Mochi đi đâu?", options: ["としょかん", "うち", "こうえん"], why: "Theo nhật ký, sau buổi trưa ở ga là thư viện."}]},
    {id: "K4", name: "Mèo trốn ở đâu", intro: "Trời mưa to, chú mèo sợ quá trốn mất. Tìm mèo giúp nhé.",
      objects: [["w-beddo", 70, 70], ["n5-isu", 24, 66], ["w-mado", 18, 20], ["w-doa", 90, 34], ["w-terebi", 48, 36], ["w-tokei", 66, 14], ["n5-kutsu", 88, 84], ["n5-boushi", 40, 82]],
      steps: [
        {type: "find", ja: "まどを みて ください。そとは あめです。", target: "w-mado"},
        {type: "hear", who: "とり", ja: "ねこは そとに いません。いえの なかに います。", vi: "Mèo không ở ngoài. Mèo ở trong nhà.", clue: "Mèo ở trong nhà."},
        {type: "hear", who: "いぬ", ja: "いすの うえと したを みました。ねこは いませんでした。", vi: "Tôi đã nhìn trên và dưới ghế. Mèo không có ở đó.", clue: "Không ở chỗ cái ghế."},
        {type: "read", title: "Ghi chú của mẹ", ja: "ねこは くらい ところが すきです。ベッドの したは くらいです。", vi: "Mèo thích chỗ tối. Gầm giường thì tối.", clue: "Mèo thích chỗ tối; gầm giường tối."},
        {type: "solve", ask: "ねこは どこに いますか。", vi: "Mèo ở đâu?", options: ["ベッドの した", "いすの した", "いえの そと"], why: "Trong nhà, không ở ghế, thích chỗ tối: chỉ còn gầm giường."}]},
    {id: "K5", name: "Lá thư không tên", intro: "Có một lá thư mời sinh nhật mà quên ghi tên người gửi.",
      objects: [["w-posuto", 14, 44], ["n5-tegami", 38, 66], ["w-doa", 82, 34], ["w-keeki", 58, 58], ["w-tokei", 48, 16], ["n5-shinbun", 26, 84], ["n5-kagi", 70, 82], ["w-pen", 90, 72]],
      steps: [
        {type: "find", ja: "てがみは どこですか。", target: "n5-tegami"},
        {type: "read", title: "Lá thư mời", ja: "らいしゅうの どようびは わたしの たんじょうびです。うちへ きて ください。", vi: "Thứ bảy tuần sau là sinh nhật tôi. Mời bạn đến nhà.", clue: "Sinh nhật: thứ bảy tuần sau, tại nhà."},
        {type: "hear", who: "たなかさん", ja: "わたしの たんじょうびは らいしゅうの にちようびです。", vi: "Sinh nhật tôi là chủ nhật tuần sau.", clue: "Tanaka: chủ nhật tuần sau."},
        {type: "hear", who: "やまださん", ja: "わたしの たんじょうびは せんしゅうの どようびでした。", vi: "Sinh nhật tôi là thứ bảy tuần trước.", clue: "Yamada: thứ bảy tuần trước."},
        {type: "hear", who: "すずきさん", ja: "らいしゅうの どようび、うちで パーティーを します。", vi: "Thứ bảy tuần sau tôi mở tiệc ở nhà.", clue: "Suzuki: tiệc ở nhà, thứ bảy tuần sau."},
        {type: "solve", ask: "だれの てがみですか。", vi: "Thư của ai?", options: ["すずきさん", "たなかさん", "やまださん"], why: "Đúng cả thứ bảy, tuần sau và ở nhà thì chỉ có Suzuki."}]},
    {id: "K6", name: "Lời khai không khớp", intro: "Ba bạn kể hôm nay đã làm gì. Có một người nhớ nhầm.",
      objects: [["n5-shinbun", 22, 60], ["w-ringo", 50, 62], ["w-tokei", 68, 16], ["w-denwa", 86, 48], ["w-mado", 20, 20], ["n5-isu", 76, 78], ["w-ocha", 40, 40], ["n5-kaban", 14, 86]],
      steps: [
        {type: "find", ja: "しんぶんを よんで ください。どこに ありますか。", target: "n5-shinbun"},
        {type: "read", title: "Tin nhỏ trên báo", ja: "きょうは すいようびです。スーパーは すいようびが やすみです。", vi: "Hôm nay là thứ tư. Siêu thị nghỉ thứ tư.", clue: "Hôm nay siêu thị nghỉ."},
        {type: "hear", who: "ねこ", ja: "きょう、わたしは うちで ほんを よみました。", vi: "Hôm nay tôi đọc sách ở nhà.", clue: "Mèo ở nhà đọc sách."},
        {type: "hear", who: "いぬ", ja: "きょう、わたしは スーパーで りんごを かいました。", vi: "Hôm nay tôi mua táo ở siêu thị.", clue: "Chó nói đã mua táo ở siêu thị."},
        {type: "hear", who: "とり", ja: "きょう、わたしは こうえんで うたいました。", vi: "Hôm nay tôi hát ở công viên.", clue: "Chim hát ở công viên."},
        {type: "lie", ask: "だれの はなしが ちがいますか。", vi: "Lời kể của ai không đúng?", target: "いぬ", clue: "Lời của Chó trái với tin trên báo."},
        {type: "solve", ask: "どうしてですか。", vi: "Vì sao?", options: ["スーパーは やすみですから。", "りんごは たかいですから。", "いぬは うちに いましたから。"], why: "Thứ tư siêu thị nghỉ nên không thể mua táo ở đó."}]},
    {id: "K7", name: "Hộp cơm của ai", intro: "Trên bàn còn một hộp cơm. Ba người đều nói hộp của mình chưa lấy.",
      objects: [["w-gohan", 48, 60], ["w-sakana", 24, 48], ["w-tamago", 74, 50], ["w-ocha", 64, 78], ["n5-isu", 18, 80], ["w-mado", 14, 18], ["w-tokei", 50, 14], ["w-doa", 90, 34]],
      steps: [
        {type: "find", ja: "ごはんを みて ください。", target: "w-gohan"},
        {type: "read", title: "Nhãn trên hộp", ja: "さかなと ごはんです。たまごは ありません。", vi: "Cá và cơm. Không có trứng.", clue: "Có cá, có cơm, không có trứng."},
        {type: "hear", who: "たなかさん", ja: "わたしは さかなが きらいです。", vi: "Tôi ghét cá.", clue: "Tanaka ghét cá."},
        {type: "hear", who: "やまださん", ja: "わたしは まいにち たまごを たべます。きょうも たまごの おべんとうです。", vi: "Ngày nào tôi cũng ăn trứng. Hôm nay cũng là cơm hộp trứng.", clue: "Hộp của Yamada có trứng."},
        {type: "hear", who: "すずきさん", ja: "わたしは さかなが だいすきです。たまごは たべません。", vi: "Tôi rất thích cá. Tôi không ăn trứng.", clue: "Suzuki thích cá, không ăn trứng."},
        {type: "solve", ask: "だれの おべんとうですか。", vi: "Hộp cơm của ai?", options: ["すずきさん", "やまださん", "たなかさん"], why: "Có cá và không có trứng chỉ hợp với Suzuki."}]},
    {id: "K8", name: "Chìa khóa bị quên", intro: "Cả nhà sắp ra ngoài mà không thấy chìa khóa. Lần theo từng người nhé.",
      objects: [["w-denwa", 22, 44], ["n5-kaban", 50, 70], ["w-doa", 88, 36], ["w-tokei", 48, 14], ["w-terebi", 68, 44], ["n5-kutsu", 84, 82], ["n5-boushi", 20, 78], ["w-kuruma", 14, 18]],
      steps: [
        {type: "find", ja: "でんわは どこですか。おかあさんに でんわを かけましょう。", target: "w-denwa"},
        {type: "hear", who: "おかあさん", ja: "けさ、わたしは かぎを かばんに いれました。", vi: "Sáng nay mẹ bỏ chìa khóa vào cặp.", clue: "Sáng: chìa khóa vào trong cặp."},
        {type: "hear", who: "おとうさん", ja: "ひる、わたしは その かばんを くるまに おきました。", vi: "Trưa bố để cái cặp đó trên xe.", clue: "Trưa: cặp ở trên xe."},
        {type: "order", ask: "はやい じゅんばんに ならべて ください。", vi: "Xếp lại việc đã xảy ra với chìa khóa.", items: [["かぎは つくえの うえに ありました。", "Chìa khóa ở trên bàn."], ["おかあさんは かぎを かばんに いれました。", "Mẹ bỏ chìa khóa vào cặp."], ["おとうさんは かばんを くるまに おきました。", "Bố để cặp lên xe."]], clue: "Bàn, cặp, rồi xe."},
        {type: "solve", ask: "かぎは いま どこに ありますか。", vi: "Bây giờ chìa khóa ở đâu?", options: ["くるまの なか", "つくえの うえ", "うちの なか"], why: "Chìa khóa nằm trong cặp, mà cặp đang ở trên xe."}]}
  ],

  /* Kana Bubble. pairs: các cặp cùng âm; script "cross" là nối Hiragana với Katakana (lúc này mới tính là bằng chứng học) */
  bubble: [
    {id: "B1", name: "Nguyên âm", mode: "same", chars: ["あ", "い", "う", "え", "お"], rows: 4},
    {id: "B2", name: "Hàng か và さ", mode: "same", chars: ["か", "き", "く", "さ", "し", "す"], rows: 4},
    {id: "B3", name: "Hiragana gặp Katakana", mode: "cross", chars: ["あ", "い", "う", "え", "お"], rows: 4},
    {id: "B4", name: "Hàng か hai bảng", mode: "cross", chars: ["か", "き", "く", "け", "こ"], rows: 5},
    /* shape: cách xếp bóng · mode "ear": có bóng ♪ phải nghe mới biết chữ, nối đúng thì ghi bằng chứng nghe */
    {id: "B5", name: "Hàng た và な", mode: "same", chars: ["た", "ち", "つ", "な", "に", "ぬ"], rows: 5, shape: "arch"},
    {id: "B6", name: "Bóng nốt nhạc", mode: "ear", chars: ["あ", "え", "お", "か", "け"], rows: 4},
    {id: "B7", name: "Dễ nhầm: は ほ け ま も", mode: "same", chars: ["は", "ほ", "ま", "も", "け"], rows: 5, shape: "zig"},
    {id: "B8", name: "Hàng さ và た hai bảng", mode: "cross", chars: ["さ", "し", "す", "ち", "つ", "て"], rows: 5, shape: "arch"},
    {id: "B9", name: "Nghe âm đục", mode: "ear", chars: ["か", "が", "た", "だ", "き", "ぎ"], rows: 5, shape: "towers"},
    {id: "B10", name: "Dễ nhầm: シ ツ ソ ン", mode: "cross", chars: ["し", "つ", "そ", "ん", "の"], rows: 5, shape: "zig"},
    {id: "B11", name: "Hàng ら, わ, や hai bảng", mode: "cross", chars: ["ら", "り", "る", "れ", "わ", "や"], rows: 5, shape: "towers"},
    {id: "B12", name: "Âm ghép nghe tai", mode: "ear", chars: ["きゃ", "きゅ", "きょ", "しゃ", "しゅ", "しょ"], rows: 6, shape: "arch"}
  ],

  /* Khu phố nhỏ. objects: [mã từ, x%, y%] · talk: hội thoại phân nhánh, mỗi nút {npc, vi, options: [[câu bạn nói, nghĩa, nút kế, tốt?]]} */
  town: [
    {id: "home", name: "うち", vi: "Nhà", bg: "#fde6ee", objects: [["w-hon", 22, 62], ["n5-isu", 40, 72], ["w-beddo", 74, 66], ["w-terebi", 62, 36], ["w-mado", 20, 24], ["w-tokei", 46, 18], ["w-denwa", 84, 42]], npc: ["おかあさん", "w-neko"],
      talk: {start: {npc: "あさごはんを たべましたか。", vi: "Con ăn sáng chưa?", options: [["いいえ、まだです。", "Chưa ạ.", "eat", true], ["はい、たべました。", "Con ăn rồi ạ.", "go", true], ["はい、まだです。", "(câu này mâu thuẫn)", "start", false]]},
        eat: {npc: "パンと ごはんと どちらが いいですか。", vi: "Con thích bánh mì hay cơm?", options: [["パンを おねがいします。", "Cho con bánh mì.", "end", true], ["ごはんの ほうが いいです。", "Con thích cơm hơn.", "end", true], ["どちらが たべます。", "(sai: không thành câu trả lời)", "eat", false]]},
        go: {npc: "じゃ、きをつけて いってらっしゃい。", vi: "Vậy con đi cẩn thận nhé.", options: [["いってきます。", "Con đi đây.", "end", true], ["おかえりなさい。", "(dùng khi đón người về)", "go", false]]},
        end: {npc: "はい、わかりました。", vi: "Được rồi.", options: []}}},
    {id: "shop", name: "みせ", vi: "Cửa hàng", bg: "#e8f3fd", objects: [["w-pan", 20, 40], ["w-ringo", 38, 40], ["w-tamago", 56, 40], ["w-gyuunyuu", 74, 40], ["n5-boushi", 24, 70], ["n5-kutsu", 46, 74], ["n5-kaban", 68, 70], ["n5-okane", 86, 78]], npc: ["てんいん", "w-neko"],
      talk: {start: {npc: "いらっしゃいませ。", vi: "Kính chào quý khách.", options: [["すみません、りんごは いくらですか。", "Táo giá bao nhiêu?", "price", true], ["ぼうしを みせて ください。", "Cho tôi xem cái mũ.", "hat", true], ["いってきます。", "(dùng khi rời nhà)", "start", false]]},
        price: {npc: "ひとつ ひゃくえんです。", vi: "Một quả 100 yên.", options: [["じゃ、みっつ ください。", "Vậy cho tôi ba quả.", "pay", true], ["みっつは ください。", "(sai trợ từ)", "price", false]]},
        hat: {npc: "はい、どうぞ。", vi: "Vâng, mời xem.", options: [["これを ください。", "Tôi lấy cái này.", "pay", true], ["これは どこですか。", "(đang cầm trên tay rồi)", "hat", false]]},
        pay: {npc: "ありがとうございます。", vi: "Cảm ơn quý khách.", options: [["どうも。", "Cảm ơn.", "end", true]]},
        end: {npc: "また どうぞ。", vi: "Mời quý khách lần sau.", options: []}}},
    {id: "cafe", name: "レストラン", vi: "Quán ăn", bg: "#fff3e0", objects: [["w-koohii", 22, 44], ["w-ocha", 38, 44], ["w-mizu", 54, 44], ["w-sushi", 70, 44], ["w-keeki", 30, 72], ["w-sakana", 52, 72], ["w-niku", 74, 72]], npc: ["てんいん", "w-inu"],
      talk: {start: {npc: "ごちゅうもんは。", vi: "Quý khách gọi gì?", options: [["すしを ください。", "Cho tôi sushi.", "drink", true], ["おすすめは なんですか。", "Quán gợi ý món nào?", "tip", true], ["ごちそうさまでした。", "(nói sau khi ăn xong)", "start", false]]},
        tip: {npc: "さかなが おいしいですよ。", vi: "Cá ngon lắm ạ.", options: [["じゃ、さかなを ください。", "Vậy cho tôi cá.", "drink", true], ["さかなは どこですか。", "(đang gọi món, không hỏi chỗ)", "tip", false]]},
        drink: {npc: "おのみものは。", vi: "Quý khách uống gì?", options: [["おちゃを おねがいします。", "Cho tôi trà.", "end", true], ["けっこうです。", "Thôi ạ, tôi không dùng.", "end", true], ["おちゃが のみました。", "(sai trợ từ và thì)", "drink", false]]},
        end: {npc: "しょうしょう おまちください。", vi: "Xin chờ một chút.", options: []}}},
    {id: "station", name: "えき", vi: "Nhà ga", bg: "#e9f6ee", objects: [["n5-densha", 28, 38], ["w-basu", 66, 38], ["n5-jitensha", 20, 72], ["w-kuruma", 44, 74], ["w-tokei", 56, 16], ["n5-shinbun", 70, 70], ["w-kasa", 86, 62]], npc: ["えきいん", "w-inu"],
      talk: {start: {npc: "はい、どうしましたか。", vi: "Vâng, có chuyện gì ạ?", options: [["とうきょうへ いきたいです。", "Tôi muốn đi Tokyo.", "line", true], ["かさを わすれました。", "Tôi bỏ quên ô.", "lost", true], ["とうきょうで いきたいです。", "(sai trợ từ chỉ đích đến)", "start", false]]},
        line: {npc: "にばんせんの でんしゃです。", vi: "Tàu ở đường số 2.", options: [["わかりました。ありがとうございます。", "Tôi hiểu rồi, cảm ơn.", "end", true], ["にばんせんは いくらですか。", "(đường tàu không có giá)", "line", false]]},
        lost: {npc: "どんな かさですか。", vi: "Ô thế nào ạ?", options: [["あかい かさです。", "Ô màu đỏ.", "end", true], ["かさは あかです ください。", "(sai cấu trúc)", "lost", false]]},
        end: {npc: "きをつけて。", vi: "Đi cẩn thận nhé.", options: []}}}
  ]
};
