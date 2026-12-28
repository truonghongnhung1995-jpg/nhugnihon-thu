/* Đời sống ở Sakura-machi: mỗi nơi là một tình huống thật, chạm đồ vật và nói chuyện để học. Không có điểm, không có "sai":
   nói lệch thì người đối diện phản ứng tự nhiên rồi gợi lại. Dữ liệu ở đầu tệp, cách chạy ở cuối tệp. */
(() => {
  const W = window.W3D, rnd = n => Math.random() * n | 0, QT = {"つ": ["ひとつ", "ふたつ", "みっつ"], "まい": ["いちまい", "にまい", "さんまい"], "ほん": ["いっぽん", "にほん", "さんぼん"], "さつ": ["いっさつ", "にさつ", "さんさつ"]};
  /* ---- Mua bán: đồ vật trên kệ. "đọc:đơn vị=nghĩa" ---- */
  const BUY = {
    "huongvi.yaoya": "りんご もも オレンジ トマト=cà chua にんじん:ほん=cà rốt だいこん:ほん=củ cải trắng", "huongvi.panya": "パン ケーキ たまご チーズ ぎゅうにゅう サンドイッチ=bánh mì kẹp", "huongvi.sakana": "さかな えび すし とうふ いか=mực かに=cua", "huongvi.okashi": "おかし アイス チョコレート=sô-cô-la あめ:つ=kẹo だんご=bánh dango クッキー:まい=bánh quy",
    "huongvi.niku": "ぎゅうにく ぶたにく とりにく ハム=giăm bông コロッケ=bánh khoai chiên からあげ=gà rán", "huongvi.super": "みず:ほん ジュース:ほん おにぎり=cơm nắm カップラーメン=mì ly せっけん バナナ=chuối", "congso.bunbogu": "えんぴつ:ほん ペン:ほん ノート:さつ けしゴム=cục tẩy はさみ=kéo ファイル", "congso.honya": "ざっし:さつ じしょ:さつ まんが:さつ=truyện tranh えほん:さつ=truyện tranh thiếu nhi カレンダー ちず:まい",
    "ga.yubinkyoku": "きって:まい はがき:まい ふうとう:まい はこ テープ ペン:ほん", "ga.obento": "おべんとう おにぎり=cơm nắm おちゃ:ほん みず:ほん コーヒー サンドイッチ=bánh mì kẹp", "doiden.kimono": "シャツ:まい ぼうし セーター:まい かばん ハンカチ:まい てぶくろ", "doiden.miyage": "にんぎょう=búp bê せんす:ほん=quạt giấy おまもり=bùa may mắn はなび コップ かさ:ほん", "maingoi.yubin": "てがみ:まい きって:まい はがき:まい ふうとう:まい ペン:ほん ノート:さつ", "thapchu.furuhon": "ほん:さつ まんが:さつ=truyện tranh ざっし:さつ じしょ:さつ レコード:まい え:まい", "thaoduoc.kusuri": "くすり マスク:まい めがね せっけん はブラシ:ほん=bàn chải răng みず:ほん"
  };
  /* ---- Ăn uống tại quán ---- */
  const ORDER = {"huongvi.ramen": ["ラーメン ぎょうざ=há cảo chiên チャーハン=cơm chiên たまご カレー", "みず ビール おちゃ"], "huongvi.resto": ["ピザ ハンバーガー サラダ=xa lát カレー スパゲッティ=mì Ý", "ワイン ジュース こうちゃ"], "maingoi.ocha": ["だんご=bánh dango ケーキ おかし おもち=bánh giầy Nhật アイス", "おちゃ こうちゃ コーヒー"], "doiden.matsuri": ["たこやき=bánh bạch tuộc やきそば=mì xào わたあめ=kẹo bông いか=mực りんごあめ=táo bọc đường", "ジュース みず ビール"]};
  /* ---- Làm việc nhà, chạm đồ vật theo lời nhờ: đồ=nghĩa : động từ dạng て=nghĩa ---- */
  const ACT = {
    "maingoi.apato": "まど:あけて=mở,しめて=đóng ドア:あけて=mở,しめて=đóng でんき:つけて=bật,けして=tắt エアコン:つけて=bật,けして=tắt かぎ:あけて=mở,しめて=khóa テレビ:つけて=bật,けして=tắt",
    "maingoi.kagu": "いす:はこんで=mang đi,ならべて=xếp ngay ngắn テーブル:はこんで=mang đi,ふいて=lau ベッド:はこんで=mang đi,つくって=dọn lại かがみ:ふいて=lau,はこんで=mang đi ほんだな:はこんで=mang đi,ふいて=lau とけい:とめて=tắt chuông,なおして=sửa",
    "maingoi.daidoko": "やさい:あらって=rửa,きって=cắt さかな:やいて=nướng,きって=cắt おさら:あらって=rửa,ならべて=bày ra なべ:あらって=rửa,もって きて=mang lại ガス:つけて=bật,けして=tắt れいぞうこ:あけて=mở,しめて=đóng",
    "maingoi.ofuro": "て:あらって=rửa,ふいて=lau は:みがいて=đánh,みせて=cho xem くつ:ぬいで=cởi,はいて=đi vào シャツ:ぬいで=cởi,せんたくして=giặt まど:あけて=mở,ふいて=lau シャワー:あびて=tắm,とめて=tắt",
    "congso.kyoshitsu": "ほん:あけて=mở,よんで=đọc なまえ:かいて=viết,いって=nói こくばん:みて=nhìn,けして=xóa ノート:だして=lấy ra,みせて=cho xem ドア:あけて=mở,しめて=đóng いす:ならべて=xếp ngay ngắn,はこんで=mang đi",
    "thaoduoc.kampo": "はな:みて=nhìn,きって=cắt みず:のんで=uống,あげて=tưới cho cây き:みて=nhìn,きって=cắt いし:はこんで=mang đi,ならべて=xếp ngay ngắn はこ:あけて=mở,はこんで=mang đi かさ:さして=che,しめて=gập lại"
  };
  /* ---- Trò chuyện: câu hỏi|nghĩa, rồi các câu đáp đều hợp lẽ: đáp|nghĩa|phản ứng|nghĩa ---- */
  const T = s => s.trim().split("\n\n").map(b => { const [h, ...r] = b.split("\n").map(x => x.trim().split("|")); return {ja: h[0], vi: h[1], r}; });
  /* Tình huống của cấp trên (world3d/town-*.js), cùng cách viết */
  const talkUp = (lv, id) => { const s = ((W.TALKS || {})[lv] || {})[id]; return typeof s === "string" ? (W.TALKS[lv][id] = T(s)) : s; };
  const TALK = {
    "maingoi.kazoku": T(`なんにん かぞく ですか。|Nhà bạn có mấy người?
      よにん かぞくです。|Nhà mình bốn người.|いいですね。 にぎやか ですね。|Hay nhỉ. Chắc vui lắm.
      ふたり です。|Hai người.|そうですか。 なかが いい ですね。|Vậy à. Chắc thân nhau lắm.
      ひとりで すんで います。|Mình sống một mình.|じゃあ、 ここで いっしょに たべましょう。|Vậy thì ăn cùng nhà mình nhé.

      きょうだいは いますか。|Bạn có anh chị em không?
      はい、 いもうとが います。|Có, mình có em gái.|かわいい ですか。|Em dễ thương không?
      はい、 あにが います。|Có, mình có anh trai.|うちにも あにが いますよ。|Nhà mình cũng có anh trai đấy.
      いいえ、 いません。|Không, mình không có.|そうですか。 わたしもです。|Vậy à. Mình cũng thế.

      おかあさんは おげんき ですか。|Mẹ bạn có khỏe không?
      はい、 げんきです。|Vâng, mẹ mình khỏe.|よかったです。|Tốt quá.
      ちょっと つかれて います。|Mẹ hơi mệt.|そうですか。 おだいじに。|Vậy à. Chúc bác mau khỏe.
      まいにち でんわを します。|Ngày nào mình cũng gọi điện.|やさしい ですね。|Bạn chu đáo ghê.`),
    "plaza.cam": T(`しゃしんを とっても いいですか。|Mình chụp ảnh được không?
      はい、 どうぞ。|Được, mời bạn.|じゃあ、 わらって ください。|Vậy cười lên nào.
      いっしょに とりましょう。|Cùng chụp nhé.|いいですね。 はい、 チーズ。|Hay đấy. Nào, cười tươi.
      すみません、 ちょっと…|Xin lỗi, mình hơi ngại…|だいじょうぶです。 すみません。|Không sao. Xin lỗi bạn.

      この しゃしんは どうですか。|Tấm ảnh này thế nào?
      とても きれいです。|Đẹp lắm.|ありがとう ございます。|Cảm ơn bạn.
      ちょっと くらいです。|Hơi tối.|じゃあ、 もういちど とりましょう。|Vậy chụp lại lần nữa nhé.
      おもしろい ですね。|Thú vị nhỉ.|ともだちに みせて ください。|Hãy cho bạn bè xem nhé.`),
    "plaza.hana": T(`どの きせつが すきですか。|Bạn thích mùa nào?
      はるが すきです。|Mình thích mùa xuân.|さくらが きれい ですからね。|Vì hoa anh đào đẹp mà nhỉ.
      なつが すきです。|Mình thích mùa hè.|なつは うみへ いきますか。|Mùa hè bạn có đi biển không?
      ふゆが すきです。|Mình thích mùa đông.|ゆきは きれい ですね。|Tuyết đẹp nhỉ.

      ベトナムにも さくらが ありますか。|Việt Nam cũng có hoa anh đào chứ?
      はい、 すこし あります。|Có, một ít.|いつか みたいです。|Mình muốn được xem một lần.
      いいえ、 でも はなが たくさん あります。|Không, nhưng có rất nhiều hoa.|どんな はな ですか。|Hoa gì thế?
      よく わかりません。|Mình không rõ lắm.|こんど しらべましょう。|Lần tới cùng tìm hiểu nhé.`),
    "plaza.sora": T(`きょうは あつい ですね。|Hôm nay nóng nhỉ.
      そうですね。 とても あついです。|Ừ nhỉ. Nóng thật.|つめたい みずを のみましょう。|Uống nước mát đi nào.
      わたしは だいじょうぶです。|Mình thấy bình thường.|つよい ですね。|Bạn khỏe ghê.
      ベトナムも あついです。|Việt Nam cũng nóng.|そうですか。 いま なんど ですか。|Vậy à. Giờ bao nhiêu độ?

      あしたは あめですよ。 かさが ありますか。|Mai mưa đấy. Bạn có ô không?
      はい、 あります。|Có.|よかった。 わすれないで ください。|Tốt rồi. Đừng quên nhé.
      いいえ、 ありません。|Mình không có.|わたしの かさを かしますよ。|Mình cho mượn ô nhé.
      かいに いきます。|Mình sẽ đi mua.|スーパーに ありますよ。|Siêu thị có đấy.`),
    "maingoi.kinjo": T(`はじめまして。|Rất vui được gặp.
      よろしく おねがいします。|Mong được giúp đỡ.|こちらこそ。|Mình cũng vậy.`),
    "ga.jikoku": T(`すみません、 つぎの でんしゃは なんじ ですか。|Xin lỗi, chuyến tàu tới lúc mấy giờ?
      さんじ です。|Ba giờ.|ありがとう。 ちょうど いいです。|Cảm ơn. Vừa kịp.
      もうすぐ きます。|Sắp tới rồi.|じゃあ、 いそぎましょう。|Vậy nhanh lên nào.
      すみません、 わかりません。|Xin lỗi, mình không biết.|だいじょうぶです。 いっしょに みましょう。|Không sao. Mình cùng xem bảng nhé.

      どのくらい かかりますか。|Mất bao lâu?
      さんじゅっぷん ぐらいです。|Khoảng 30 phút.|ちかい ですね。|Gần nhỉ.
      いちじかん かかります。|Mất một tiếng.|じゃあ、 ほんを よみます。|Vậy mình đọc sách.`),
    "ga.bus": T(`この バスは えきへ いきますか。|Xe buýt này có đi ga không?
      はい、 いきます。|Có.|よかった。 のりましょう。|May quá. Lên xe thôi.
      いいえ、 いきません。|Không.|じゃあ、 どの バス ですか。|Vậy xe nào nhỉ?
      うんてんしゅさんに ききましょう。|Hỏi bác tài đi.|そうですね。|Ừ nhỉ.

      どこで おりますか。|Bạn xuống ở đâu?
      つぎで おります。|Mình xuống trạm tới.|じゃあ、 ボタンを おして ください。|Vậy bấm nút đi.
      びょういんで おります。|Mình xuống ở bệnh viện.|だいじょうぶ ですか。|Bạn có sao không?
      さいごまで のります。|Mình đi tới bến cuối.|わたしもです。|Mình cũng vậy.`),
    "ga.kuko": T(`パスポートを みせて ください。|Cho tôi xem hộ chiếu.
      はい、 どうぞ。|Vâng, đây ạ.|ありがとう ございます。|Cảm ơn quý khách.
      すこし まって ください。|Xin chờ một chút.|はい、 ゆっくり どうぞ。|Vâng, cứ từ từ ạ.

      どこから きましたか。|Bạn đến từ đâu?
      ベトナムから きました。|Tôi đến từ Việt Nam.|ようこそ にほんへ。|Chào mừng đến Nhật Bản.
      ハノイから きました。|Tôi đến từ Hà Nội.|いい まち ですね。|Thành phố đẹp nhỉ.

      しごとですか、 りょこう ですか。|Đi công việc hay du lịch?
      りょこうです。|Du lịch.|たのしい りょこうを。|Chúc chuyến đi vui.
      しごとです。|Công việc.|がんばって ください。|Cố lên nhé.
      べんきょうです。|Đi học.|にほんごが じょうず ですね。|Bạn giỏi tiếng Nhật nhỉ.`),
    "ga.hotel": T(`いらっしゃいませ。 おなまえは。|Kính chào quý khách. Quý danh là gì ạ?
      グエン です。|Tôi là Nguyễn.|グエンさま ですね。 おまち しておりました。|Quý khách Nguyễn ạ. Chúng tôi đang chờ quý khách.
      リン です。|Tôi là Linh.|リンさま ですね。 おまち しておりました。|Quý khách Linh ạ. Chúng tôi đang chờ quý khách.

      なんにち とまりますか。|Quý khách ở mấy ngày?
      いちにち です。|Một ngày.|はい、 いちにち ですね。|Vâng, một ngày ạ.
      ふつか です。|Hai ngày.|はい、 ふつか ですね。|Vâng, hai ngày ạ.
      みっか です。|Ba ngày.|はい、 みっか ですね。|Vâng, ba ngày ạ.

      へやは さんかい です。 あさごはんは しちじから です。|Phòng ở tầng ba. Bữa sáng từ 7 giờ.
      ありがとう ございます。|Cảm ơn ạ.|ごゆっくり どうぞ。|Chúc quý khách nghỉ ngơi thoải mái.
      エレベーターは どこですか。|Thang máy ở đâu ạ?|あちらです。 みぎに あります。|Đằng kia, ở bên phải ạ.
      インターネットは ありますか。|Có mạng Internet không ạ?|はい、 あります。|Vâng, có ạ.`),
    "congso.kaisha": T(`おはようございます。 きょうは はやい ですね。|Chào buổi sáng. Hôm nay đến sớm nhỉ.
      おはようございます。|Chào buổi sáng.|きょうも がんばりましょう。|Hôm nay cùng cố gắng nhé.
      かいぎが ありますから。|Vì có cuộc họp ạ.|そうでしたね。 くじから ですね。|À đúng rồi. Từ 9 giờ nhỉ.

      これを コピーして ください。|Hãy photo cái này giúp tôi.
      はい、 なんまい ですか。|Vâng, mấy tờ ạ?|じゅうまい おねがいします。|Mười tờ nhé.
      すみません、 いま いそがしいです。|Xin lỗi, giờ tôi đang bận.|じゃあ、 あとで おねがいします。|Vậy lát nữa nhé.

      おつかれさまでした。|Vất vả rồi.
      おさきに しつれいします。|Tôi xin phép về trước.|おつかれさまでした。|Vất vả rồi.
      いっしょに かえりましょう。|Cùng về nhé.|いいですね。 ごはんを たべましょう。|Hay đấy. Đi ăn đi.`),
    "congso.ginko": T(`いらっしゃいませ。 きょうは なんですか。|Kính chào. Hôm nay quý khách cần gì ạ?
      おかねを だしたいです。|Tôi muốn rút tiền.|はい、 いくら ですか。|Vâng, bao nhiêu ạ?
      おかねを いれたいです。|Tôi muốn gửi tiền.|はい、 ここに なまえを かいて ください。|Vâng, xin viết tên vào đây.
      カードを なくしました。|Tôi làm mất thẻ.|それは たいへん ですね。 すぐに しらべます。|Gay quá. Tôi kiểm tra ngay.

      ここに なまえと じゅうしょを かいて ください。|Xin viết tên và địa chỉ ở đây.
      はい、 わかりました。|Vâng, tôi hiểu rồi.|ありがとう ございます。|Cảm ơn quý khách.
      ペンを かして ください。|Cho tôi mượn bút.|はい、 どうぞ。|Vâng, đây ạ.
      もういちど おねがいします。|Xin nhắc lại ạ.|なまえと じゅうしょ です。|Tên và địa chỉ ạ.`),
    "congso.kaiwa": T(`しゅみは なんですか。|Sở thích của bạn là gì?
      おんがくです。|Âm nhạc.|どんな おんがくを ききますか。|Bạn nghe nhạc gì?
      りょうりです。|Nấu ăn.|こんど たべたいです。|Lần tới mình muốn ăn thử.
      ねる ことです。|Ngủ.|はは、 わたしもです。|Haha, mình cũng thế.

      しゅうまつは なにを しましたか。|Cuối tuần bạn làm gì?
      うちで やすみました。|Mình nghỉ ở nhà.|いいですね。|Hay nhỉ.
      ともだちに あいました。|Mình gặp bạn.|どこへ いきましたか。|Hai bạn đi đâu?
      えいがを みました。|Mình xem phim.|おもしろかった ですか。|Phim có hay không?

      どうして にほんごを べんきょうしますか。|Sao bạn học tiếng Nhật?
      にほんで はたらきたいです。|Mình muốn làm việc ở Nhật.|がんばって ください。|Cố lên nhé.
      アニメが すきですから。|Vì mình thích hoạt hình.|わたしも すきです。|Mình cũng thích.
      りょこうが したいです。|Mình muốn đi du lịch.|いっしょに いきましょう。|Cùng đi nhé.`),
    "congso.yotei": T(`どようび、 ひま ですか。|Thứ bảy bạn rảnh không?
      はい、 ひまです。|Có, mình rảnh.|じゃあ、 えいがを みませんか。|Vậy đi xem phim không?
      すみません、 どようびは ちょっと…|Xin lỗi, thứ bảy thì hơi…|そうですか。 じゃあ、 また こんど。|Vậy à. Hẹn lần khác nhé.
      にちようびは どうですか。|Chủ nhật thì sao?|にちようびも いいですよ。|Chủ nhật cũng được.

      なんじに あいましょうか。|Mấy giờ gặp nhau?
      じゅうじは どうですか。|10 giờ thì sao?|はい、 じゅうじに えきで。|Được, 10 giờ ở ga nhé.
      ごご さんじは どうですか。|3 giờ chiều thì sao?|いいですね。 まって います。|Hay đấy. Mình chờ nhé.
      なんじでも いいです。|Mấy giờ cũng được.|じゃあ、 にじに しましょう。|Vậy chọn 2 giờ nhé.`),
    "thaoduoc.undo": T(`いっしょに サッカーを しませんか。|Chơi bóng đá cùng không?
      はい、 しましょう。|Có, chơi thôi.|じゃあ、 ボールを とって ください。|Vậy lấy bóng giúp mình.
      すみません、 へたです。|Xin lỗi, mình chơi kém.|だいじょうぶ。 わたしも へたです。|Không sao. Mình cũng kém.
      きょうは つかれました。|Hôm nay mình mệt rồi.|じゃあ、 さんぽを しましょう。|Vậy mình đi dạo nhé.

      まいにち うんどうを しますか。|Ngày nào bạn cũng tập à?
      はい、 まいあさ はしります。|Có, sáng nào mình cũng chạy.|すごい ですね。|Giỏi quá.
      ときどき します。|Thỉnh thoảng.|いいですね。|Tốt đấy.
      いいえ、 しません。|Không, mình không tập.|すこし あるきましょう。|Đi bộ một chút nhé.`),
    "thaoduoc.onsen": T(`おんせんは はじめて ですか。|Lần đầu bạn đi suối nước nóng à?
      はい、 はじめてです。|Vâng, lần đầu.|まず、 からだを あらって ください。|Trước hết hãy tắm sạch người đã.
      いいえ、 にかいめ です。|Không, lần thứ hai.|じゃあ、 わかりますね。|Vậy bạn biết rồi nhỉ.

      おゆは どうですか。|Nước thế nào?
      ちょうど いいです。|Vừa đẹp.|ゆっくり して ください。|Cứ thong thả nhé.
      すこし あついです。|Hơi nóng.|みずを いれましょうか。|Mình pha thêm nước nhé?
      きもちが いいです。|Dễ chịu quá.|そうですね。 さいこう です。|Ừ nhỉ. Tuyệt nhất.`),
    "thaoduoc.kosodate": T(`おにいさん、 おねえさん、 あそぼう。|Anh ơi, chị ơi, chơi đi.
      いいよ。 なにを する。|Được. Chơi gì nào?|かくれんぼ。|Trốn tìm.
      ちょっと まってね。|Chờ một chút nhé.|うん、 まってる。|Vâng, em chờ.

      これ、 なに。|Cái này là gì ạ?
      これは ぞう だよ。|Đây là con voi.|おおきいね。|To nhỉ.
      これは ねこ だよ。|Đây là con mèo.|かわいい。|Dễ thương quá.
      なんだと おもう。|Em nghĩ là gì?|うーん、 いぬ。|Ừm, con chó ạ.`),
    "thapchu.toshokan": T(`この ほんを かりたいですか。|Bạn muốn mượn quyển này à?
      はい、 おねがいします。|Vâng, nhờ cô ạ.|にしゅうかんで かえして ください。|Hãy trả trong hai tuần.
      いいえ、 ここで よみます。|Không, em đọc ở đây.|どうぞ、 ごゆっくり。|Mời em cứ thong thả.
      いつまで ですか。|Đến khi nào ạ?|さらいしゅうの げつようび までです。|Đến thứ hai tuần sau nữa.

      しずかに おねがいします。|Xin giữ yên lặng.
      すみません。|Em xin lỗi.|いいえ、 だいじょうぶです。|Không sao đâu.
      はい、 わかりました。|Vâng, em hiểu rồi.|ありがとう。|Cảm ơn em.`),
    "thapchu.rekishi": T(`いつ にほんへ きましたか。|Bạn đến Nhật khi nào?
      きょねん きました。|Mình đến năm ngoái.|もう いちねん ですね。|Đã một năm rồi nhỉ.
      せんげつ きました。|Mình đến tháng trước.|まだ あたらしい ですね。|Vẫn còn mới nhỉ.
      まだ いった ことが ありません。|Mình chưa từng đến.|らいねん きて ください。|Sang năm hãy đến nhé.

      たんじょうびは いつですか。|Sinh nhật bạn khi nào?
      しがつ です。|Tháng tư.|さくらの つき ですね。|Tháng của hoa anh đào nhỉ.
      じゅうにがつ です。|Tháng mười hai.|クリスマスと いっしょ ですね。|Trùng Giáng sinh nhỉ.
      ひみつ です。|Bí mật.|はは、 わかりました。|Haha, mình hiểu rồi.`),
    "thapchu.shinbun": T(`ニュースを よく みますか。|Bạn hay xem tin tức không?
      はい、 まいにち みます。|Có, ngày nào cũng xem.|えらい ですね。|Giỏi quá.
      ときどき よみます。|Thỉnh thoảng mình đọc.|きょうの しんぶんを どうぞ。|Mời bạn đọc báo hôm nay.
      いいえ、 あまり みません。|Không, mình ít xem.|おもしろい ニュースも ありますよ。|Cũng có tin thú vị đấy.`),
    "doiden.jinja": T(`まず、 てを あらいましょう。|Trước hết hãy rửa tay nào.
      はい。 つめたい ですね。|Vâng. Nước lạnh nhỉ.|きもちが いい でしょう。|Dễ chịu đúng không.
      どうやって あらいますか。|Rửa thế nào ạ?|ひだりから あらいます。|Rửa từ tay trái.

      なにを おねがい しましたか。|Bạn cầu điều gì?
      しけんの ことです。|Chuyện thi cử.|きっと だいじょうぶ です。|Chắc chắn sẽ ổn.
      かぞくの けんこう です。|Sức khỏe của gia đình.|やさしい ですね。|Bạn tốt bụng quá.
      ひみつ です。|Bí mật ạ.|そう、 いわない ほうが いいです。|Đúng rồi, không nói ra thì hơn.`),
    "doiden.iro": T(`どの いろが すきですか。|Bạn thích màu nào?
      あかが すきです。|Mình thích màu đỏ.|げんきな いろ ですね。|Màu tươi vui nhỉ.
      あおが すきです。|Mình thích màu xanh.|そらの いろ ですね。|Màu của bầu trời nhỉ.
      しろが すきです。|Mình thích màu trắng.|きれいな いろ ですね。|Màu đẹp nhỉ.

      ちょうちんに なにを かきますか。|Bạn viết gì lên lồng đèn?
      なまえを かきます。|Mình viết tên.|じょうず ですね。|Chữ đẹp nhỉ.
      「ありがとう」と かきます。|Mình viết “cảm ơn”.|いい ことば ですね。|Lời hay nhỉ.`),
    "doiden.doubutsu": T(`あ、 ねこが います。 みえますか。|A, có con mèo. Bạn thấy không?
      はい、 きの したに います。|Có, ở dưới gốc cây.|かわいい ですね。|Dễ thương nhỉ.
      どこ ですか。|Ở đâu?|あそこ、 いすの うえです。|Đằng kia, trên ghế ấy.

      どうぶつが すきですか。|Bạn thích động vật không?
      はい、 いぬが だいすきです。|Có, mình rất thích chó.|うちにも いぬが いますよ。|Nhà mình cũng có chó đấy.
      ねこの ほうが すきです。|Mình thích mèo hơn.|わたしも ねこが すきです。|Mình cũng thích mèo.
      すこし こわいです。|Mình hơi sợ.|この ねこは やさしい ですよ。|Con mèo này hiền lắm.`),
    "doiden.ongaku": T(`なにか うたいませんか。|Bạn hát gì đó không?
      はい、 うたいましょう。|Có, cùng hát nào.|じゃあ、 ピアノを ひきます。|Vậy mình đệm piano.
      はずかしいです。|Mình ngại lắm.|だいじょうぶ、 いっしょに うたいましょう。|Không sao, cùng hát nhé.
      ききたいです。|Mình muốn nghe thôi.|じゃあ、 きいて ください。|Vậy nghe nhé.

      どんな おんがくを ききますか。|Bạn nghe nhạc gì?
      しずかな おんがくです。|Nhạc nhẹ nhàng.|よる ききたい ですね。|Muốn nghe buổi tối nhỉ.
      にぎやかな おんがくです。|Nhạc sôi động.|おどりましょう。|Nhảy nào.`),
    "thapchu.shodo": T(`なにを かきますか。|Bạn viết chữ gì?
      「はな」を かきます。|Mình viết chữ “hoa”.|いい じ ですね。|Chữ đẹp nhỉ.
      なまえを かきます。|Mình viết tên.|ゆっくり かいて ください。|Viết chậm thôi nhé.
      せんせい、 おしえて ください。|Cô ơi, chỉ em với.|はい、 いっしょに かきましょう。|Được, cùng viết nào.`),
    "thapchu.kanban": T(`すみません、 これは なんと よみますか。|Xin lỗi, cái này đọc là gì?
      「いりぐち」です。|“Lối vào”.|ありがとう ございます。|Cảm ơn bạn.
      「でぐち」です。|“Lối ra”.|じゃあ、 あちら ですね。|Vậy là đằng kia nhỉ.
      わたしも わかりません。|Mình cũng không biết.|じゃあ、 いっしょに しらべましょう。|Vậy cùng tra nhé.`),
    "thapchu.sekihi": T(`この いしは とても ふるいです。|Tảng đá này rất cổ.
      なんねん まえ ですか。|Từ bao nhiêu năm trước ạ?|せんねん まえ です。|Một nghìn năm trước.
      りっぱ ですね。|Bề thế thật.|ええ、 まちの たからもの です。|Vâng, báu vật của thị trấn.
      さわっても いいですか。|Chạm vào được không ạ?|すみません、 みるだけ です。|Xin lỗi, chỉ được ngắm thôi.`)
  };
  delete TALK["maingoi.kinjo"];
  /* ---- Chuyện vặt với khách qua đường ---- */
  const STREET = T(`すみません、 トイレは どこですか。|Xin lỗi, nhà vệ sinh ở đâu?
      あそこです。|Đằng kia.|ありがとう ございます。|Cảm ơn bạn.
      まっすぐ いって ください。|Đi thẳng nhé.|まっすぐ ですね。 どうも。|Đi thẳng nhỉ. Cảm ơn.
      すみません、 わかりません。|Xin lỗi, mình không biết.|そうですか。 すみません。|Vậy à. Xin lỗi bạn.

      あ、 ハンカチが おちましたよ。|A, bạn đánh rơi khăn tay này.
      ありがとう ございます。|Cảm ơn bạn.|いいえ、 どういたしまして。|Không có gì.
      わたしの じゃ ありません。|Không phải của mình.|じゃあ、 だれの でしょう。|Vậy của ai nhỉ.

      おはようございます。 どこへ いきますか。|Chào bạn. Bạn đi đâu đấy?
      ちょっと そこまで。|Mình ra đằng kia chút.|いってらっしゃい。|Bạn đi nhé.
      かいものに いきます。|Mình đi mua sắm.|きょうは やさいが やすいですよ。|Hôm nay rau rẻ lắm đấy.
      さんぽです。|Mình đi dạo.|いい てんき ですからね。|Vì trời đẹp mà nhỉ.

      いま なんじ ですか。|Bây giờ là mấy giờ?
      にじ です。|Hai giờ.|あ、 いそがないと。|A, phải nhanh lên thôi.
      とけいが ありません。|Mình không có đồng hồ.|そうですか。 どうも。|Vậy à. Cảm ơn.

      あついですね。 なにか のみませんか。|Nóng nhỉ. Uống gì không?
      いいですね。 のみましょう。|Hay đấy. Uống thôi.|じゃあ、 カフェへ いきましょう。|Vậy ra quán cà phê đi.
      ありがとう。 でも、 だいじょうぶです。|Cảm ơn, nhưng mình ổn.|じゃあ、 また。|Vậy hẹn gặp lại.

      ベトナムから きましたか。|Bạn từ Việt Nam sang à?
      はい、 ハノイから きました。|Vâng, mình từ Hà Nội sang.|ハノイは どんな まち ですか。 いって みたいです。|Hà Nội là thành phố thế nào? Mình muốn tới thử.
      はい、 みなみの ほうから きました。|Vâng, mình ở phía Nam.|じゃあ、 いつも あたたかい ですね。|Vậy quanh năm ấm nhỉ.
      はい。 まだ にほんごが へたです。|Vâng. Tiếng Nhật mình còn kém.|とんでもない。 じょうず ですよ。|Đâu có. Bạn nói giỏi mà.

      ベトナムの おしょうがつは いつ ですか。|Tết Việt Nam vào lúc nào?
      いちがつか にがつ です。|Tháng Một hoặc tháng Hai.|にほんは いちがつ ついたち です。|Nhật thì mùng 1 tháng 1.
      まいとし ちがいます。|Mỗi năm một khác.|へえ、 おもしろい ですね。|Ồ, hay nhỉ.
      かぞくと ごはんを たべます。|Mình ăn cơm với gia đình.|にほんも おなじ です。|Ở Nhật cũng vậy.

      フォーは あさ たべますか。|Phở ăn buổi sáng à?
      はい、 あさ よく たべます。|Vâng, buổi sáng hay ăn.|あさから スープ、 いいですね。|Sáng ra đã có nước dùng, thích nhỉ.
      いつでも たべます。|Lúc nào cũng ăn.|わたしの ラーメンと おなじ です。|Giống mình với mì ramen.
      こんど いっしょに たべましょう。|Hôm nào mình cùng ăn nhé.|ぜひ。 たのしみに して います。|Nhất định rồi. Mình mong lắm.

      きょうは もえる ごみの ひ ですよ。|Hôm nay là ngày đổ rác cháy được đấy.
      あ、 そうですか。 ありがとう ございます。|Ơ, vậy ạ. Cảm ơn bác.|あさ はちじ までに だして ください。|Hãy mang ra trước 8 giờ sáng nhé.
      ペットボトルは いつ ですか。|Chai nhựa thì hôm nào ạ?|すいようび です。 キャップは はずして ください。|Thứ Tư. Nhớ tháo nắp ra nhé.
      どこに だしますか。|Mang ra đâu ạ?|あそこの あみの したです。|Dưới tấm lưới đằng kia.

      しごとは いそがしい ですか。|Công việc bận không?
      はい、 すこし いそがしいです。|Vâng, hơi bận.|むりを しないで くださいね。|Đừng làm quá sức nhé.
      いいえ、 だいじょうぶ です。|Không, vẫn ổn ạ.|それは よかった。|Thế thì tốt.
      きょうは やすみ です。|Hôm nay mình nghỉ.|じゃあ、 ゆっくり して ください。|Vậy cứ thong thả nhé.

      ここで たばこを すっても いいですか。|Hút thuốc ở đây được không?
      いいえ、 ここは だめです。|Không, ở đây không được.|すみません。 しりませんでした。|Xin lỗi, mình không biết.
      あそこに すう ところが あります。|Đằng kia có chỗ hút.|ありがとう。 いって きます。|Cảm ơn. Mình ra đó.

      でんしゃの なかで でんわを しても いいですか。|Trên tàu gọi điện thoại được không?
      でないほうが いいです。|Không nên nghe máy.|わかりました。 メールに します。|Hiểu rồi. Mình nhắn tin vậy.
      ちいさい こえなら。|Nói nhỏ thôi thì…|にほんでは しずかに のります。|Ở Nhật mọi người đi tàu giữ yên lặng.`);
  const BODY = [["あたま", 60, 22, "đầu"], ["め", 49, 34, "mắt"], ["みみ", 82, 38, "tai"], ["は", 60, 49, "răng"], ["くび", 60, 62, "cổ"], ["むね", 60, 84, "ngực"], ["おなか", 60, 110, "bụng"], ["て", 16, 118, "tay"], ["こし", 82, 124, "thắt lưng"], ["ひざ", 48, 158, "đầu gối"], ["あし", 74, 184, "chân"]];
  const DOC = {when: [["きのうから です。", "Từ hôm qua."], ["けさから です。", "Từ sáng nay."], ["せんしゅうから です。", "Từ tuần trước."]], tail: {"あたま": ["きょうは はやく ねて ください。", "Hôm nay hãy đi ngủ sớm."], "め": ["スマホを みないで ください。", "Đừng nhìn điện thoại."], "は": ["あまい ものを たべないで ください。", "Đừng ăn đồ ngọt."], "おなか": ["つめたい ものを のまないで ください。", "Đừng uống đồ lạnh."], "": ["ゆっくり やすんで ください。", "Hãy nghỉ ngơi cho thoải mái."]}};
  const CM = {what: ["どうしましたか。", "Bạn bị sao thế?"], when: ["いつから ですか。", "Từ khi nào?"], heat: ["ねつは ありますか。", "Bạn có sốt không?"], med: ["くすりを だします。 いちにち さんかい のんで ください。", "Tôi kê thuốc. Uống ngày ba lần nhé."], bye: ["おだいじに。", "Chúc bạn mau khỏe."], what2: ["なにに しますか。", "Bạn dùng gì?"], num: ["なんめいさま ですか。", "Quý khách mấy người ạ?"], drink: ["のみものは。", "Đồ uống thì sao ạ?"], here: ["はい、 どうぞ。", "Vâng, mời bạn."], taste: ["おいしいですか。", "Có ngon không?"], thx: ["ありがとう ございました。", "Cảm ơn quý khách."], bag: ["ふくろは いりますか。", "Bạn có cần túi không?"], less: ["すみません、 すこし たりません。", "Xin lỗi, còn thiếu một chút."], change: ["おつりです。", "Tiền thừa đây ạ."], eat: ["いただきます。", "Mình xin phép ăn."], done: ["ごちそうさま でした。", "Cảm ơn vì bữa ăn."], count: ["いくつ ですか。", "Mấy cái ạ?"], huh: ["え、 それは ちがいますよ。", "Ơ, không phải cái đó."], ok: ["ありがとう。 たすかりました。", "Cảm ơn. Đỡ quá."], walk: ["そっちじゃ ないですよ。", "Không phải lối đó đâu."], got: ["つきました。 ありがとう。", "Tới nơi rồi. Cảm ơn."], where: ["すみません、 えきは どこですか。", "Xin lỗi, nhà ga ở đâu?"]};
  const NUMR = [["ひとり です。", "Một người."], ["ふたり です。", "Hai người."], ["さんにん です。", "Ba người."]], TASTE = [["はい、 とても おいしいです。", "Vâng, ngon lắm."], ["ちょっと からいです。", "Hơi cay."], ["すこし あついです。", "Hơi nóng."]], TR = {"はい、 とても おいしいです。": ["よかったです。", "Tốt quá."], "ちょっと からいです。": ["じゃあ、 みずを どうぞ。", "Vậy mời uống nước."], "すこし あついです。": ["ゆっくり たべて ください。", "Ăn từ từ thôi nhé."]};
  const HELLO = {day: ["こんにちは。", "Xin chào."], dusk: ["こんばんは。", "Chào buổi tối."], night: ["こんばんは。", "Chào buổi tối."], am: ["おはようございます。", "Chào buổi sáng."]};
  const items = s => s.split(/ (?=[ぁ-んァ-ヶ一-龯])/).map(x => { const [a, vi] = x.split("="), [r, un] = a.split(":"); return {r, un: un || "つ", vi}; });
  const acts = s => s.split(/ (?=[^\s:=,]+:)/).map(x => { const k = x.indexOf(":"); return {r: x.slice(0, k), a: x.slice(k + 1).split(",").map(y => y.split("="))}; });
  Object.assign(W, {BUY, ORDER, ACT, TALK, STREET, _items: items, _acts: acts, LACT: ACT, _lacts: acts});
  /* Mọi câu có thể được đọc lên, dùng để tạo giọng và để kiểm tra không sót câu nào */
  W.lifeTexts = () => { const o = [], p = x => o.push(x); Object.values(BUY).forEach(s => items(s).forEach(i => { p(i.r); QT[i.un].forEach(q => p(`${i.r}を ${q} ください。`)); })); Object.values(QT).flat().forEach(p); Object.values(ORDER).forEach(a => a.forEach(s => items(s).forEach(i => { p(i.r); p(`${i.r}を おねがいします。`); }))); Object.values(ACT).forEach(s => acts(s).forEach(i => { p(i.r); i.a.forEach(v => p(`${i.r}を ${v[0]} ください。`)); }));
    Object.values(TALK).concat([STREET]).forEach(L => L.forEach(t => { p(t.ja); t.r.forEach(r => { p(r[0]); p(r[2]); }); })); BODY.forEach(b => { p(b[0]); p(`${b[0]}が いたいです。`); }); DOC.when.forEach(x => p(x[0])); Object.values(DOC.tail).forEach(x => p(x[0])); Object.values(CM).forEach(x => p(x[0])); [...NUMR, ...TASTE, ...Object.values(TR), ...Object.values(HELLO)].forEach(x => p(x[0])); W.PRICES.forEach(n => p(W.NUM(n) + "えん です。")); ["はい、 おねがいします。", "いいえ、 けっこうです。", "はい、 あります。", "いいえ、 ありません。", "ありがとう ございます。", "はい。"].forEach(p); W.WAY.forEach(w => p(w[0])); return o; };

  /* ================= Chạy tình huống ================= */
  /* người đang nói là nam hay nữ: dân phố xem dáng, người trông tiệm theo đúng cách game.js dựng mẫu */
  let vn = 0; const MEN = (p, who) => who && who.g ? who.vc || (who.vc = who.g.userData.male ? ["m", "m2"][vn++ % 2] : ["f", "f2", "f3"][vn++ % 3]) : p.id && p.id !== "walk" && W.PL.some(q => q.id === p.id) ? W.kit.voice(p.id) : "f";
  function stage(p, who) {
    const {el, lock, jaHtml, bindJa, say, esc, st, face, unface, save, focus, progress} = W.kit; lock(1); face(who); let dead = false; const met = new Map(), nb = el("card dlg n", ""), yb = el("card dlg y", "");
    const V = {dead: () => dead, met, yb, esc, say, male: MEN(p, who)};
    V.npc = (l, name) => { nb.innerHTML = `<h4><span>${esc(name || p.name)}</span><span class="hb"><button data-s>Nghe</button><button data-v aria-pressed="${st.vi !== false}">Nghĩa</button><button data-q aria-label="Rời đi">✕</button></span></h4>${jaHtml(l[0])}<p class="vi" ${st.vi === false ? "hidden" : ""}>${esc(l[1])}</p>`; bindJa(nb); W.kit.alsoSay(nb, l[0]); say(l[0], V.male); nb.querySelector("[data-s]").onclick = () => say(l[0], V.male); nb.querySelector("[data-v]").onclick = e => { st.vi = st.vi === false; nb.querySelector(".vi").hidden = !st.vi; e.currentTarget.setAttribute("aria-pressed", st.vi); save(); }; nb.querySelector("[data-q]").onclick = V.end; };
    V.end = () => { if (dead) return; dead = true; if (V.S) V.S.close(); nb.remove(); yb.remove(); unface(); lock(-1); focus(); progress(); };
    /* mở cảnh 3D đúng kiểu nơi này; máy không có 3D thì trả về null */
    V.set = kind => { if (!W.show) return null; let S = null; try { S = W.show(p, kind); if (!S) return null; if (kind === "home") { S.home(); S.ready(); innerHeight > innerWidth * 1.15 ? S.who(0, -1.85, 0, .28) : S.who(1.75, -.95, -.35); if (!S.stock(acts(ACT[p.id]), 1)) throw new Error("thiếu mẫu"); } else if (kind === "clinic") { S.clinic(); S.ready(); S.who(.62, -.35, -.35); S.body(BODY.map(b => b[0])); } else { S.shop(); S.ready(); S.who(0, -1.22, 0, .16); S.tray(); if (BUY[p.id]) S.stock(items(BUY[p.id])); else { S.trayShow(false); S.stock(items(ORDER[p.id][0])); } } } catch (e) { console.warn("Cảnh 3D:", e && e.message); if (S) S.close(); return null; } return V.S = S; };
    V.wait = ms => new Promise(r => setTimeout(r, ms));
    /* chọn lời nói: bấm một lần để nói; mọi câu đều đi tiếp */
    V.choose = (title, L) => new Promise(res => { yb.innerHTML = `<h4>${esc(title)}</h4><div data-o></div>`; L.forEach(l => { const b = document.createElement("button"); b.className = "opt"; b.innerHTML = `<b lang="ja">${esc(l[0])}</b><small class="vi" style="display:block">${esc(l[1])}</small>`; b.onclick = () => res(l); yb.querySelector("[data-o]").append(b); }); });
    V.said = (ja, vi, next = "Tiếp") => new Promise(res => { yb.innerHTML = `<h4>Bạn nói</h4>${jaHtml(ja)}<p class="vi">${esc(vi)}</p><div class="row"><button class="mic" data-m>Bấm để nói</button><button data-s>Nghe</button><button class="g" data-n>${next}</button></div><p class="vi" data-h hidden></p>`; bindJa(yb); say(ja); yb.querySelector("[data-s]").onclick = () => say(ja); yb.querySelector("[data-m]").onclick = () => W.kit.shadow(yb, ja); const n = yb.querySelector("[data-n]"); n.onclick = res; n.focus({preventScroll: true}); });
    V.hear = (txt = "Tiếp") => new Promise(res => { yb.innerHTML = `<div class="row" style="margin:0"><button class="g" data-n style="flex:1">${txt}</button></div>`; const n = yb.querySelector("[data-n]"); n.onclick = res; n.focus({preventScroll: true}); });
    V.meet = r => { const w = word(r); met.set(r, w); if (w) { const M = W.kit.st.met = W.kit.st.met || {}, k = W.kit.today(); if (!M[k]) { for (const x in M) delete M[x]; M[k] = []; } if (!M[k].includes(w.reading)) M[k].push(w.reading); } return w; }; V.word = word;
    return V;
  }
  const word = r => { const L = W.kit.JP.C.vocabList; return L.find(w => w.reading === r) || L.find(w => w.jp === r) || null; };
  const EM = {トマト: "🍅", にんじん: "🥕", だいこん: "🥬", サンドイッチ: "🥪", とうふ: "🧊", いか: "🦑", かに: "🦀", おかし: "🍬", チョコレート: "🍫", あめ: "🍭", だんご: "🍡", クッキー: "🍪", ぎゅうにく: "🥩", ぶたにく: "🥓", とりにく: "🍗", ハム: "🍖", コロッケ: "🥔", からあげ: "🍗", ジュース: "🧃", おにぎり: "🍙", カップラーメン: "🍜", ラーメン: "🍜", せっけん: "🧼", バナナ: "🍌", ペン: "🖊️", ノート: "📓", けしゴム: "🧽", はさみ: "✂️", ファイル: "📁", ざっし: "📰", じしょ: "📕", まんが: "📚", えほん: "📖", カレンダー: "📅", きって: "📮", はがき: "💌", ふうとう: "✉️", はこ: "📦", テープ: "📎", おべんとう: "🍱", おちゃ: "🍵", セーター: "🧶", ぼうし: "🧢", ハンカチ: "🧣", てぶくろ: "🧤", かばん: "🎒", にんぎょう: "🪆", せんす: "🪭", おまもり: "🧧", はなび: "🎆", コップ: "🥛", レコード: "💿", え: "🖼️", マスク: "😷", めがね: "👓", はブラシ: "🪥", ぎょうざ: "🥟", チャーハン: "🍛", カレー: "🍛", サラダ: "🥗", スパゲッティ: "🍝", ワイン: "🍷", こうちゃ: "🫖", おもち: "🍘", たこやき: "🐙", やきそば: "🍝", わたあめ: "☁️", りんごあめ: "🍎", でんき: "💡", エアコン: "❄️", テーブル: "🪑", かがみ: "🪞", ほんだな: "📚", やさい: "🥦", おさら: "🍽️", なべ: "🍲", ガス: "🔥", れいぞうこ: "🧊", て: "✋", は: "🦷", くつ: "👟", シャツ: "👕", シャワー: "🚿", なまえ: "✍️", こくばん: "🧑‍🏫", いし: "🪨", ガム: "🍬", しんぶん: "🗞️", ちず: "🗺️"};
  const pic = r => { const w = word(r), im = w && (W.kit.JP.data.vocabImages || {})[w.id]; return im ? `<img src="../images/tw/${im}.svg" alt="" width="46" height="46">` : `<span class="gly" aria-hidden="true">${EM[r] || r.slice(0, 2)}</span>`; };
  const mean = i => i.vi || String((word(i.r) || {}).vi || "").replace(/\s*\([^)]*\)/g, "").split(/[;,]/)[0].trim();
  const bag = (r, n, vi) => { const {st, save} = W.kit; st.bag = st.bag || {}; const b = st.bag[r] || (st.bag[r] = {n: 0, vi}); b.n += n; b.vi = vi; save(); };
  function shelf(V, title, L, btn) { return new Promise(res0 => { const {esc, say} = W.kit; let cur = null; const S = V.S, res = x => { if (S) S.onPick = null; res0(x); };
    /* có cảnh 3D: chạm thẳng vào món trên quầy; "Danh sách" mở kiểu ô chữ cho ai cần */
    if (S && S.on && (S.items.length === L.length && S.items.every((o, i) => o.r === L[i].r) || S.stock(L))) { const show = r => { cur = L.find(x => x.r === r); if (!cur) return; V.meet(r); S.pick(r); say(r); const w0 = word(r); V.yb.innerHTML = `<div class="tip3"><p><b lang="ja" style="font-size:23px">${esc(r)}</b>${w0 && w0.jp !== r ? ` <span lang="ja">${esc(w0.jp)}</span>` : ""} <span class="vi">${esc(mean(cur))}</span></p><button data-s>Nghe</button></div>`; V.yb.querySelector("[data-s]").onclick = () => say(r); const w = document.createElement("div"); w.className = "row"; btn(cur, res).forEach(z => w.append(z)); V.yb.append(w); };
      V.yb.innerHTML = `<div class="tip3"><p><b>${esc(title)}</b></p><button data-l>Danh sách</button></div>`; V.yb.querySelector("[data-l]").onclick = () => { const w = document.createElement("div"); w.className = "shf"; w.style.marginTop = "8px"; L.forEach(x => { const b = document.createElement("button"); b.innerHTML = `<b lang="ja">${esc(x.r)}</b>`; b.style.minHeight = "44px"; b.onclick = () => show(x.r); w.append(b); }); V.yb.append(w); }; S.onPick = show; return; } V.yb.innerHTML = `<h4>${esc(title)}</h4><div class="shf">${L.map((x, i) => `<button data-i="${i}">${pic(x.r)}<b lang="ja">${esc(x.r)}</b></button>`).join("")}</div><div data-c></div>`; const c = V.yb.querySelector("[data-c]"); V.yb.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { cur = L[+b.dataset.i]; V.meet(cur.r); say(cur.r); V.yb.querySelectorAll("[data-i]").forEach(z => z.classList.toggle("on", z === b)); c.innerHTML = `<p class="vi" style="margin:8px 0">${esc(mean(cur))}</p>`; const w = document.createElement("div"); w.className = "row"; w.style.margin = 0; btn(cur, res).forEach(z => w.append(z)); c.append(w); w.scrollIntoView({block: "nearest"}); }); }); }
  const btn = (t, f, c = "p") => { const b = document.createElement("button"); b.className = c; b.innerHTML = t; b.onclick = f; return b; };
  /* trả tiền bằng tờ và xu thật */
  function pay(V, total) { return new Promise(res => { const {esc, say, GC} = W.kit; let sum = 0; const M = [10000, 5000, 1000, 500, 100, 50, 10], line = W.NUM(total) + "えん です。"; let shown = false, tried = 0;
    const paint = () => { V.yb.innerHTML = `<h4>Lấy tiền trong ví</h4><p class="sum"><b>${sum.toLocaleString("vi-VN")}</b> yên ${shown ? `<small class="vi">/ ${total.toLocaleString("vi-VN")}</small>` : ""}</p><div class="mny">${M.map(m => `<button data-m="${m}" class="${m >= 1000 ? "bil" : "coi"}">${m.toLocaleString("vi-VN")}</button>`).join("")}</div><div class="row"><button data-z>Cất lại</button><button data-w>Xem giá</button><button class="g" data-p>Đưa tiền</button></div>`; V.yb.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { sum += +b.dataset.m; if (V.S) V.S.pay(+b.dataset.m); paint(); }); V.yb.querySelector("[data-z]").onclick = () => { sum = 0; if (V.S) V.S.payBack(); paint(); }; V.yb.querySelector("[data-w]").onclick = () => { shown = true; paint(); say(line); }; V.yb.querySelector("[data-p]").onclick = () => { const w = word("えん"); if (!tried++ && !shown && w) GC.record(w.id, sum >= total && sum < total * 1.6 + 1000, "listen", "world3d", "recog", false, null); if (sum < total) { V.npc(CM.less); shown = true; paint(); return; } res(sum - total); }; }; paint(); }); }
  const totalFor = q => { const L = W.PRICES.filter(n => n >= 100 && n <= 3000); return L[rnd(L.length)]; };
  async function payFlow(V) { const t = totalFor(); V.npc([W.NUM(t) + "えん です。", `Hết ${t.toLocaleString("vi-VN")} yên.`]); if (V.S && V.S.meal.length) V.S.trayShow(true); const ch = await pay(V, t); if (V.dead()) return; if (V.S) await V.S.payTake(); if (ch) { if (V.S) V.S.change(ch); V.npc([CM.change[0], `${CM.change[1]} (${ch.toLocaleString("vi-VN")} yên)`]); await V.hear("Nhận tiền thừa"); if (V.S) V.S.payBack(); } }
  const hi = p => { const h = new Date().getHours(), k = h >= 4 && h < 11 ? "am" : h < 17 && h >= 11 ? "day" : "night"; return HELLO[k]; };

  const RUN = {
    async buy(p, V) { const S = V.set("shop"); V.npc([p.ja, p.vi]); let more = true; const got = []; while (more && !V.dead()) { const [it, q] = await shelf(V, "Chạm món bạn thích", items(BUY[p.id]), (x, res) => QT[x.un].map((t, i) => btn(`${i + 1} <small lang="ja">${t}</small>`, () => res([x, i])))); await V.said(`${it.r}を ${QT[it.un][q]} ください。`, `Cho mình ${q + 1} ${mean(it)}.`); got.push([it, q + 1]); V.npc(CM.here); if (S) await S.give(it.r, q + 1); const c = got.length < 3 ? await V.choose("Bạn lấy thêm không?", [["これで おねがいします。", "Tính tiền giúp mình."], ["もうすこし みます。", "Mình xem thêm chút."]]) : [""]; more = c[0].startsWith("もう"); }
      await payFlow(V); if (V.dead()) return; V.npc(CM.bag); const b = await V.choose("Bạn đáp", [["はい、 おねがいします。", "Vâng, cho mình xin."], ["いいえ、 けっこうです。", "Không cần đâu ạ."]]); W.kit.say(b[0]); got.forEach(([it, n]) => bag(it.r, n, mean(it))); if (S) { V.yb.innerHTML = ""; await S.pack(b[0].startsWith("はい")); } if (V.dead()) return; V.npc(CM.thx); if (S) S.act("wave", 3); await V.said("ありがとう ございます。", "Cảm ơn ạ.", "Cầm đồ về"); },
    async order(p, V) { const S = V.set("shop"); V.npc(CM.num); let c = await V.choose("Bạn đáp", NUMR); await V.said(...c); V.npc(CM.what2); const [f, d] = ORDER[p.id].map(items); let x = await shelf(V, "Chỉ món trong thực đơn", f, (i, res) => [btn("Gọi món này", () => res(i))]); await V.said(`${x.r}を おねがいします。`, `Cho mình ${mean(x)}.`); if (S) { S.act("cheer", 1); S.pick(x.r); } V.npc(CM.drink); let y = await shelf(V, "Chọn đồ uống", d, (i, res) => [btn("Gọi món này", () => res(i))]); await V.said(`${y.r}を おねがいします。`, `Cho mình ${mean(y)}.`); V.npc(CM.here); if (S) { S.clearStock(); await S.serve(x.r, 0); await S.serve(y.r, 1); } if (V.dead()) return; await V.said(CM.eat[0], CM.eat[1], "Ăn thử"); if (V.dead()) return;
      if (S && S.meal.length) await new Promise(res => { V.yb.innerHTML = `<div class="tip3"><p><b>Chạm vào món để ăn, chạm cốc để uống</b></p><button data-n>Ăn no rồi</button></div>`; const go = () => { S.onBite = null; res(); }; V.yb.querySelector("[data-n]").onclick = go; S.onBite = all => { if (all) setTimeout(go, 700); }; });
      else if (W.kit.ramen && p.id === "huongvi.ramen" && x.r === "ラーメン") await W.kit.ramen(); V.npc(CM.taste); c = await V.choose("Vị thế nào?", TASTE); await V.said(...c); V.npc(TR[c[0]]); await V.hear(); await V.said(CM.done[0], CM.done[1], "Tính tiền"); await payFlow(V); if (V.dead()) return; V.npc(CM.thx); await V.hear("Ra về"); },
    async act(p, V) { const S = V.set("home"), L = acts(ACT[p.id]), {u, say, GC, esc} = W.kit, on = {}; const todo = u.shuffle(L).slice(0, 4); for (const o of todo) { if (V.dead()) return; const a = o.a[rnd(o.a.length)], line = [`${o.r}を ${a[0]} ください。`, `Hãy ${a[1]} ${mean(o)} giúp mình.`]; let first = true; if (S) S.prep(o.r, a[0]); V.npc(line);
        if (S) { await new Promise(res => { let busy = 0; const tip = () => { V.yb.innerHTML = `<div class="tip3"><p><b>Chạm đồ vật rồi làm giúp</b></p><button data-l>Danh sách</button></div>`; V.yb.querySelector("[data-l]").onclick = () => { const w = document.createElement("div"); w.className = "shf"; w.style.marginTop = "8px"; L.forEach(x => { const b = document.createElement("button"); b.innerHTML = `<b lang="ja">${esc(x.r)}</b>`; b.style.minHeight = "44px"; b.onclick = () => S.onPick(x.r); w.append(b); }); V.yb.append(w); }; };
            S.onPick = r => { if (busy || V.dead()) return; const x = L.find(q => q.r === r); if (!x) return; V.meet(r); S.pick(r); say(r); V.yb.innerHTML = `<p style="margin:0"><b lang="ja" style="font-size:23px">${esc(r)}</b> <span class="vi">${esc(mean(x))}</span></p>`; const w = document.createElement("div"); w.className = "row"; x.a.forEach(v => w.append(btn(`<span lang="ja">${v[0]}</span> <small>${v[1]}</small>`, async () => { if (busy) return; busy = 1; const ok = x === o && v === a, wd = word(o.r); if (first && wd) { GC.record(wd.id, x === o, "listen", "world3d", "recog", false, null); first = false; } V.yb.innerHTML = `<p style="margin:0"><b lang="ja" style="font-size:20px">${esc(r)}を ${esc(v[0])}</b> <span class="vi">${esc(v[1])} ${esc(mean(x))}</span></p>`; await S.does(r, v[0]); busy = 0; if (V.dead()) return; if (ok) { S.act("cheer", 1.4); S.onPick = null; return res(); } V.npc([CM.huh[0], `${CM.huh[1]} Bạn vừa ${v[1]} ${mean(x)}. Mình nhờ: ${line[0]}`]); setTimeout(() => { if (!V.dead()) say(line[0]); }, 2200); tip(); }))); V.yb.append(w); }; tip(); }); if (V.dead()) return; continue; }
        await new Promise(res => { const draw = () => { V.yb.innerHTML = `<h4>Chạm đồ vật rồi làm giúp</h4><div class="shf">${L.map((x, i) => `<button data-i="${i}">${pic(x.r)}<b lang="ja">${esc(x.r)}</b><small class="vi">${on[x.r] ? "đã " + on[x.r] : ""}</small></button>`).join("")}</div><div data-c></div>`; V.yb.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const x = L[+b.dataset.i]; V.meet(x.r); say(x.r); V.yb.querySelectorAll("[data-i]").forEach(z => z.classList.toggle("on", z === b)); const c = V.yb.querySelector("[data-c]"); c.innerHTML = `<p class="vi" style="margin:8px 0">${esc(mean(x))}</p>`; const w = document.createElement("div"); w.className = "row"; w.style.margin = 0; x.a.forEach(v => w.append(btn(`<span lang="ja">${v[0]}</span> <small>${v[1]}</small>`, () => { const ok = x === o && v === a, wd = word(o.r); if (first && wd) { GC.record(wd.id, x === o, "listen", "world3d", "recog", false, null); first = false; } on[x.r] = v[1]; if (ok) return res(); V.npc([CM.huh[0], `${CM.huh[1]} Bạn vừa ${v[1]} ${mean(x)}. Mình nhờ: ${line[0]}`]); setTimeout(() => { if (!V.dead()) say(line[0]); }, 2200); draw(); }))); c.append(w); w.scrollIntoView({block: "nearest"}); }); }; draw(); }); }
      V.npc(CM.ok); await V.hear("Không có gì"); },
    async body(p, V) { const S = V.set("clinic"); V.npc(CM.what); const b = await new Promise(res => { if (S) { V.yb.innerHTML = `<p style="margin:0"><b>Chạm chỗ bạn thấy đau</b></p>`; S.onPick = r => { const q = BODY.find(z => z[0] === r); if (!q) return; V.meet(r); W.kit.say(r); S.items.forEach(z => z.sel = z.r === r); V.yb.innerHTML = `<p style="margin:0"><b lang="ja" style="font-size:23px">${r}</b> <span class="vi">${q[3]}</span></p>`; const w = document.createElement("div"); w.className = "row"; w.append(btn("Đau ở đây", () => { S.onPick = null; S.hurt(r); res(q); })); V.yb.append(w); }; return; } V.yb.innerHTML = `<h4>Chỉ chỗ bạn thấy đau</h4><div class="bdy"><svg viewBox="0 0 120 206" role="img" aria-label="Cơ thể người"><g fill="#ffe0ca" stroke="#c98f78" stroke-width="2"><rect x="44" y="132" width="13" height="64" rx="6"/><rect x="63" y="132" width="13" height="64" rx="6"/><rect x="14" y="70" width="13" height="56" rx="6"/><rect x="93" y="70" width="13" height="56" rx="6"/><rect x="54" y="54" width="12" height="16"/><circle cx="60" cy="34" r="25"/></g><path d="M28 72q32-10 64 0l-6 66H34z" fill="#a983d2"/><path d="M35 30q2-24 25-24t25 24q-14-14-50 0z" fill="#7a5038"/><circle cx="50" cy="35" r="2.6"/><circle cx="70" cy="35" r="2.6"/><path d="M54 45q6 5 12 0" fill="none" stroke="#a8503c" stroke-width="2"/>${BODY.map((q, i) => `<circle data-b="${i}" cx="${q[1]}" cy="${q[2]}" r="9" fill="#e8607c" fill-opacity=".28" stroke="#d8405c" tabindex="0" role="button" aria-label="${q[3]}"/>`).join("")}</svg><div data-c></div></div>`; V.yb.querySelectorAll("[data-b]").forEach(c => c.onclick = () => { const q = BODY[+c.dataset.b]; V.meet(q[0]); W.kit.say(q[0]); V.yb.querySelectorAll("[data-b]").forEach(z => z.setAttribute("fill-opacity", z === c ? ".9" : ".28")); const o = V.yb.querySelector("[data-c]"); o.innerHTML = `<b lang="ja" style="font-size:24px">${q[0]}</b><p class="vi">${q[3]}</p>`; o.append(btn("Đau ở đây", () => res(q))); }); }); await V.said(`${b[0]}が いたいです。`, `Mình đau ${b[3]}.`); V.npc(CM.when); let c = await V.choose("Bạn đáp", DOC.when); await V.said(...c); V.npc(CM.heat); c = await V.choose("Bạn đáp", [["はい、 あります。", "Vâng, có ạ."], ["いいえ、 ありません。", "Không ạ."]]); await V.said(...c); V.npc(DOC.tail[b[0]] || DOC.tail[""]); await V.hear("Vâng ạ"); V.npc(CM.med); await V.said("ありがとう ございます。", "Cảm ơn bác sĩ."); if (V.dead()) return; bag("くすり", 1, "thuốc"); if (S) await S.gift("くすり"); V.npc(CM.bye); await V.hear("Ra về"); },
    async way(p, V) { const {GC, say, u} = W.kit, S = [["まっすぐ いって ください。", "Đi thẳng.", "u"], ["みぎに まがって ください。", "Rẽ phải.", "r"], ["ひだりに まがって ください。", "Rẽ trái.", "l"]]; V.npc([p.ja, p.vi]); await V.said(CM.where[0], CM.where[1], "Nghe chỉ đường"); let x = 3, y = 5, d = 0; const path = [[3, 5]], DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0];
      for (let i = 0; i < 5; i++) { if (V.dead()) return; let L = S.filter(s => { const k = (d + (s[2] === "r" ? 1 : s[2] === "l" ? 3 : 0)) % 4, X = x + DX[k], Y = y + DY[k]; return X > 0 && X < 6 && Y > 0 && Y < 6 && !path.some(q => q[0] === X && q[1] === Y); }); if (!L.length) break; const s = L[rnd(L.length)]; let first = true; V.npc([s[0], s[1]]); await new Promise(res => { const draw = () => { const ang = d * 90; V.yb.innerHTML = `<h4>Đi theo lời chỉ</h4><div class="wy"><svg viewBox="0 0 120 120" role="img" aria-label="Bản đồ phố">${[1, 2, 3, 4, 5].map(k => `<path d="M${k * 20} 12V108M12 ${k * 20}H108" stroke="#e2d3e8" stroke-width="9"/>`).join("")}<polyline points="${path.map(q => q[0] * 20 + "," + q[1] * 20).join(" ")}" fill="none" stroke="#a983d2" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path transform="translate(${x * 20} ${y * 20}) rotate(${ang})" d="M0-9L7 7L0 3L-7 7z" fill="#d8405c"/></svg><div class="ar"><button data-d="l" aria-label="Rẽ trái">←</button><button data-d="u" aria-label="Đi thẳng">↑</button><button data-d="r" aria-label="Rẽ phải">→</button></div></div>`; V.yb.querySelectorAll("[data-d]").forEach(b => b.onclick = () => { const ok = b.dataset.d === s[2], w = word(s[2] === "r" ? "みぎ" : s[2] === "l" ? "ひだり" : "まっすぐ"); if (first && w) { GC.record(w.id, ok, "listen", "world3d", "recog", false, null); V.meet(w.reading); first = false; } if (!ok) { V.npc([CM.walk[0], `${CM.walk[1]} ${s[1]}`]); setTimeout(() => { if (!V.dead()) say(s[0]); }, 1600); return; } d = (d + (s[2] === "r" ? 1 : s[2] === "l" ? 3 : 0)) % 4; x += DX[d]; y += DY[d]; path.push([x, y]); res(); }); }; draw(); }); }
      V.npc(CM.got, "Bạn đã tới ga"); await V.said("ありがとう ございます。", "Cảm ơn ạ.", "Xong"); },
    async talk(p, V, L) { V.npc(hi(p)); await V.said(hi(p)[0], hi(p)[1]); for (const t of L) { if (V.dead()) return; V.npc([t.ja, t.vi]); const r = await V.choose("Bạn muốn nói gì?", t.r); await V.said(r[0], r[1]); V.npc([r[2], r[3]]); await V.hear(); } }
  };
  const kind = id => BUY[id] ? "buy" : ORDER[id] ? "order" : ACT[id] ? "act" : /karada|clinic/.test(id) ? "body" : id === "plaza.info" ? "way" : TALK[id] ? "talk" : id === "ga.kippu" ? "ticket" : null;
  BUY["ga.kippu"] = "きっぷ:まい ちず:まい おべんとう おちゃ:ほん しんぶん:まい ガム=kẹo cao su";
  W.lifeKind = kind;
  W.live = async (p, who, list, trip) => { const MN = trip === "manner", quick = !!list || MN, TP = !list && W.trips && W.trips[p.id]; const {el, lock, esc, known, focus, say, u} = W.kit, V = stage(p, who); W._V = V; const lv = W.kit.JP.lv.cur(), up = !list && lv !== "N5" && talkUp(lv, p.id); let ride = TP && trip; if ((up || TP) && !ride) { V.npc([p.ja, p.vi]); const c = await V.choose("Bạn muốn làm gì?", [...(TP ? [[TP.ja, TP.vi]] : []), ...(up ? [["はなしを する。", `Trò chuyện tình huống ${lv}`]] : []), ["いつもの ように する。", "Làm như thường ngày"]]); if (V.dead()) return; if (TP && c[0] === TP.ja) ride = 1; else if (c[0].startsWith("はなし")) list = u.shuffle(up.slice()).slice(0, 2); }
    if (MN) await W.manner(V); else if (ride) { const r = await W.trip(TP.id, V, p); if (V.dead()) return; const st = W.kit.st; (st.trips = st.trips || {})[TP.id] = (st.trips[TP.id] || 0) + 1; W.kit.save(); if (r && r.go) { V.end(); W.kit.go(r.go); return; } } else { const k = list ? "talk" : kind(p.id); await RUN[k](p, V, list || TALK[p.id]); } if (V.dead()) return; V.end(); if (quick) return; lock(1); const m = [...V.met.keys()].slice(0, 8), d = el("card cen stu", `<h2>${esc(p.name)}</h2>${m.length ? `<p class="vi">Đồ vật bạn vừa chạm. Chạm lại để nghe.</p><div class="shf">${m.map(r => `<button data-r="${esc(r)}">${pic(r)}<b lang="ja">${esc(r)}</b></button>`).join("")}</div>` : "<p>Một cuộc trò chuyện vui.</p>"}<div class="row" style="justify-content:center"><button data-t>Ôn thêm ở đây</button><button data-a>Trải nghiệm lại</button><button class="p" data-x>Đi tiếp</button></div>`); const c = () => { d.remove(); lock(-1); focus(); }; d.querySelectorAll("[data-r]").forEach(b => b.onclick = () => say(b.dataset.r)); d.querySelector("[data-x]").onclick = c; d.querySelector("[data-t]").onclick = () => { c(); W.study(p); }; d.querySelector("[data-a]").onclick = () => { c(); W.live(p, who, null, ride); }; };
  /* Túi đồ: xem, nghe, ăn uống */
  const FOOD = /りんご|もも|オレンジ|トマト|にんじん|だいこん|パン|ケーキ|たまご|チーズ|サンドイッチ|すし|おかし|アイス|チョコ|あめ|だんご|クッキー|ハム|コロッケ|からあげ|おにぎり|ラーメン|バナナ|おべんとう|とうふ|かに|えび|いか/, DR = /ぎゅうにゅう|みず|ジュース|おちゃ|コーヒー/;
  W.bagUI = panel => { const {st, esc, say, save, toast} = W.kit, b = st.bag || {}, L = Object.keys(b).filter(r => b[r].n > 0); const p = panel("Túi đồ của bạn", `<p class="vi">Đồ bạn mua trong thị trấn. Chạm để nghe tên, rồi dùng thử.</p>${L.length ? `<div class="shf">${L.map(r => `<button data-r="${esc(r)}">${pic(r)}<b lang="ja">${esc(r)}</b><small class="vi">${b[r].n} · ${esc(b[r].vi || "")}</small></button>`).join("")}</div><div data-c></div>` : "<p>Túi đang trống. Ghé một tiệm bất kỳ và mua món bạn thích nhé.</p>"}`); p.querySelectorAll("[data-r]").forEach(z => z.onclick = () => { const r = z.dataset.r, f = DR.test(r) ? "のみます" : FOOD.test(r) ? "たべます" : null; say(r); const c = p.querySelector("[data-c]"); c.innerHTML = `<p style="font-size:20px;font-weight:700;margin:10px 0" lang="ja">${esc(r)}</p>`; if (f) c.append(btn(f === "のみます" ? "Uống" : "Ăn", () => { say(`${r}を ${f}。`); b[r].n--; save(); toast(`${r}を ${f}。`); setTimeout(() => W.bagUI(panel), 1400); })); }); };
  const _lt = W.lifeTexts; W.lifeTexts = () => _lt().concat(["はなしを する。", "いつもの ように する。"], ...Object.entries(W.TALKS || {}).map(([lv, o]) => Object.keys(o).flatMap(id => talkUp(lv, id).flatMap(t => [t.ja, ...t.r.flatMap(r => [r[0], r[2]])]))), ["これで おねがいします。", "もうすこし みます。"], W.tripTexts ? W.tripTexts() : [], W.capTexts ? W.capTexts() : [], W.mannerTexts ? W.mannerTexts() : [], [...new Set(Object.values(BUY).flatMap(s => items(s).map(i => i.r)))].filter(r => FOOD.test(r) || DR.test(r)).map(r => `${r}を ${DR.test(r) ? "のみます" : "たべます"}。`));
  /* câu cần thêm giọng nam: lời của người trông tiệm là nam, khách qua đường, ba cư dân nam và tình huống "Nói cho phải" */
  W.voiceTexts = () => { const O = {m: new Set(), f2: new Set(), f3: new Set(), m2: new Set()}, VO = W.kit.voice, add = v => { const o = O[v] || new Set(); return x => x && o.add(x); };
    for (const v in O) { const p = add(v); [...Object.values(CM), ...Object.values(TR), ...Object.values(HELLO)].forEach(x => p(x[0])); W.PRICES.forEach(n => p(W.NUM(n) + "えん です。")); STREET.forEach(t => { p(t.ja); t.r.forEach(r => p(r[2])); }); }
    W.PL.forEach(q => { const p = add(VO(q.id)); p(q.ja); (TALK[q.id] || []).forEach(t => { p(t.ja); t.r.forEach(r => p(r[2])); }); if (ACT[q.id]) acts(ACT[q.id]).forEach(i => i.a.forEach(v => p(`${i.r}を ${v[0]} ください。`))); for (const lv in W.TALKS || {}) (talkUp(lv, q.id) || []).forEach(t => { p(t.ja); t.r.forEach(r => p(r[2])); }); });
    Object.values(W.MANNER || {}).flat().forEach(m => { const p = add(VO("cx" + m.who)); p(m.ja); m.o.forEach(x => p(x.rj)); }); return Object.fromEntries(Object.entries(O).map(([k, v]) => [k, [...v]])); };
  /* lời của từng nhân vật chính, để tạo giọng riêng */
  W.castTexts = () => { const o = {}, p = (id, t) => t && id && (o[id] = o[id] || new Set()).add(t); [...Object.values(W.E || {}), ...Object.values(W.Q || {})].forEach(x => (x.steps || []).forEach(t => p(x.npc || x.to, t[0]))); for (const id in W.PLAZA || {}) p(id, W.PLAZA[id][0]); return Object.fromEntries(Object.entries(o).map(([k, v]) => [k, [...v]])); };
})();
