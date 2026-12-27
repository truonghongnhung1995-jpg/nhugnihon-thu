/* Phần N4 của Sakura-machi: không thêm phố mới mà mở thêm tầng trong các nơi sẵn có.
   PLACE4: từ N4 học ở đâu (theo chữ viết trong giáo trình). TALK4: tình huống N4 của từng nơi, dạng
   câu hỏi|nghĩa rồi các câu đáp|nghĩa|phản ứng|nghĩa; câu đáp nào cũng hợp lẽ. Soạn cho app, CHƯA được người bản ngữ rà soát. */
(() => {
  const W = window.W3D;
  W.PLACE = W.PLACE || {}; W.TALKS = W.TALKS || {};
  W.PLACE.N4 = `
plaza.info: 案内 場所 周り 真ん中 隅 表 裏 遠く 途中 向かう 通る 過ぎる 曲がる ビル 尋ねる 看板
plaza.cam: 両方 似る 格好 形 男性 女性 彼 彼女 彼ら 君 そっと
plaza.hana: 花見 林 草 葉 枝 植える 折る 折れる 拾う 美しい におい 匂う
plaza.sora: 天気予報 光 光る 昼間 今夜 降り出す 止む 冷える ぬれる 暮れる 揺れる もし きっと
maingoi.yubin: 贈り物 お礼 電報 返事 知らせる 伝える 届ける 送り プレゼント 包む
maingoi.ocha: 遠慮 いただく 差し上げる いっぱい 久しぶり お話 都合 ごちそう 沸かす 沸く 伺う
maingoi.kazoku: 親 家内 御主人 お嬢さん 子 赤ん坊 赤ちゃん 亡くなる ちゃん お宅 訪ねる 挨拶
maingoi.apato: 二階建て 下宿 引っ越す 水道 電灯 壁 ガラス 壊れる 故障 直る 建てる 屋上
maingoi.kagu: カーテン 畳 押し入れ 飾る 片付ける 道具 動く 倒れる 壊す 固い 柔らかい 立てる
maingoi.daidoko: 味 味噌 足す 焼ける 熱 塗る 取り替える 足りる 残る 食料品 あげる
maingoi.ofuro: 汚れる 乾く ごみ 下着 木綿 絹 触る 割れる 用意 支度 すっかり
huongvi.ramen: 食事 うまい 噛む すく 込む 特別 もちろん 召し上がる いらっしゃる
huongvi.yaoya: ぶどう 品物 下げる 下がる 上がる 倍 適当 比べる どんどん
huongvi.panya: ジャム サンドイッチ 細かい 普通 十分 割合 できるだけ
huongvi.sakana: 釣る 海岸 砂 舟 深い 浅い 生きる
huongvi.okashi: 苦い うれしい 喜ぶ くれる もらう お祝い
huongvi.niku: ステーキ 以上 以下 おつり 太る 痩せる
huongvi.super: 売り場 レジ エスカレーター 以外 無くなる 決まる サンダル 輸入
huongvi.resto: サラダ アルコール 席 招待 ごらんになる 非常に コンサート ございます なさる
ga.kippu: 乗り換える 急行 特急 汽車 代わり 必要 乗り物 場合
ga.jikoku: 間に合う 遅れる 出発 以内 急 予定 さっき これから もうすぐ 終わり なかなか そろそろ すぐ 間
ga.bus: 運転 運転手 オートバイ 駐車場 交通 坂 通り 下りる 郊外 不便 危険
ga.kuko: 飛行場 国際 西洋 アジア アフリカ スーツケース 迎える 別れる
ga.hotel: 旅館 泊まる 見物 計画 寝坊 起こす 戻る お客様 確か
ga.yubinkyoku: 拝見 ファックス 億 貿易 輸出 線 為
ga.obento: 忘れ物 一度 帰り 寄る 見つける 見つかる とうとう
congso.kaisha: 部長 課長 会議室 工場 工業 産業 生産 新聞社 公務員 スーツ アルバイト パート 仕方 無理 参る 致す 休ませる 待たせる まじめ
congso.bunbogu: 消しゴム 糸 字 点 別 利用 変える 使い方 付く
congso.ginko: 経済 お金持ち 用事 用 済む 承知 申し上げる 増える 後ほど ご存じ
congso.honya: 漫画 小説 文学 科学 数学 医学 地理 複雑 興味 それほど ほとんど
congso.kyoshitsu: テキスト 文法 発音 答え 正しい 間違える 説明 意見 簡単 注意 講義 辞典 はっきり やっと なるべく 例えば 練習 一生懸命 しっかり 理解 上手に 出席 厳しい
congso.kaiwa: 会話 相談 紹介 趣味 申す ああ うん そんな あんな けれど だから すると それに それで または つもり はず やはり くださる おっしゃる おいでになる
congso.yotei: 連絡 約束 さ来週 さ来月 今度 最近 このごろ このあいだ 時代 続ける まず 最初 最後 たいてい 大体 たまに
thaoduoc.kusuri: 治る 具合 気分 熱心 必ず ひどい 役に立つ
thaoduoc.karada: のど 腕 背中 髪 ひげ 毛 血 力 気
thaoduoc.clinic: 看護師 歯医者 入院 退院 けが お見舞い 計る 心配 安心
thaoduoc.kampo: 気持ち 心 自由 しばらく 夢 眠い 眠る 悲しい 生活
thaoduoc.undo: 運動 水泳 柔道 テニス 試合 勝つ 負ける 投げる 打つ 競争 滑る 泳ぎ方 頑張る 運動会 踏む 急げ 進め 集合 止まれ 元気な
thaoduoc.onsen: 楽しみ 楽しむ 静かに ずいぶん 大分 ちっとも 全然
thaoduoc.kosodate: 世話 育てる 泣く 遊び いじめる しかる ほめる おもちゃ 小学校 教育 塾 子どもたち 優しい 怖い 寂しい けんか 謝る 恥ずかしい
thapchu.shinbun: 事故 火事 戦争 政治 社会 市民 放送 番組 アナウンサー 翻訳 警察 泥棒 盗む すり 捕まえる 逃げる 原因 理由 反対 安全 訳
thapchu.furuhon: 昔 日記 思い出す 珍しい 大事 残念 移る 写す 失敗 せっかく だめ
thapchu.toshokan: 研究 研究室 高校 高校生 大学生 中学校 入学 卒業 校長 先輩 講堂 レポート 通う 受ける コンピューター パソコン ソフト
thapchu.rekishi: 歴史 文化 技術 将来 人口 都 市 進む 変わる 経験 機会
doiden.jinja: 祈る 習慣 規則 守る 法律 慣れる おかげ 絶対に 決して
doiden.matsuri: 会場 集まる 集める 踊り 騒ぐ 盛ん 行う ぜひ 邪魔 招く
doiden.kimono: 着物 アクセサリー ハンドバッグ すばらしい すごい 親切 丁寧 よろしい
doiden.miyage: お土産 人形 特に うそ
doiden.doubutsu: 動物園 小鳥 連れる びっくり 驚く
doiden.ongaku: 展覧会 音 変
`;
  W.TALKS.N4 = {
    "plaza.cam": `こんど いっしょに はなみに いきませんか。|Lần tới đi ngắm hoa cùng mình không?
いいですね。 いつに しましょうか。|Hay quá. Mình chọn ngày nào nhỉ?|にちようびなら ひまです。|Chủ nhật thì mình rảnh.
すみません、 こんしゅうは ちょっと…。|Xin lỗi, tuần này thì mình hơi...|そうですか。 じゃあ、 また こんど。|Vậy à. Thế để lần khác nhé.
あめが ふらなければ いきたいです。|Nếu trời không mưa thì mình muốn đi.|てんきよほうを みて おきますね。|Để mình xem trước dự báo thời tiết.

しゃしんを とって もらえませんか。|Bạn chụp giúp mình tấm ảnh được không?
はい、 いいですよ。 ここを おせば いいですか。|Được chứ. Bấm vào đây là được à?|はい、 そこを おすと とれます。|Vâng, bấm chỗ đó là chụp.
すみません、 つかいかたが わからないんですが。|Xin lỗi, mình không biết cách dùng.|だいじょうぶ、 かんたんですよ。|Không sao, dễ lắm.`,
    "maingoi.yubin": `おいわいの てがみを かこうと おもって いるんです。|Mình đang định viết thư chúc mừng.
だれに おくるんですか。|Gửi cho ai thế?|そつぎょうする ともだちに おくります。|Gửi cho bạn mình sắp tốt nghiệp.
プレゼントも いっしょに おくったら どうですか。|Hay là gửi kèm quà luôn?|いい かんがえですね。|Ý hay đấy.

この にもつは いつまでに つけば いいですか。|Gói này cần đến trước khi nào?
きんようびまでに おねがいします。|Trước thứ sáu nhé.|それなら まにあいますよ。|Thế thì kịp đấy.
いそいで いないので、 いつでも いいです。|Mình không gấp, lúc nào cũng được.|じゃあ、 ふつうの ゆうびんで おくりますね。|Vậy mình gửi đường thường nhé.`,
    "maingoi.apato": `へやを さがして いるんですか。|Bạn đang tìm phòng à?
はい、 えきから ちかい へやが いいんですが。|Vâng, mình muốn phòng gần ga.|えきまで あるいて はっぷんの へやが ありますよ。|Có phòng đi bộ ra ga tám phút đấy.
やすければ、 せまくても いいです。|Nếu rẻ thì hẹp cũng được.|じゃあ、 にかいの へやを みて みませんか。|Vậy thử xem phòng tầng hai nhé?
ペットを かっても いいですか。|Nuôi thú cưng được không ạ?|すみません、 ペットは だめなんです。|Rất tiếc, thú cưng thì không được.

ごみは あさ はちじまでに だして くださいね。|Rác nhớ đổ trước tám giờ sáng nhé.
わかりました。 もえる ごみは なんようびですか。|Tôi hiểu rồi. Rác cháy được là thứ mấy ạ?|げつようびと もくようびです。|Thứ hai và thứ năm.
まえの ばんに だしても いいですか。|Đổ từ tối hôm trước được không ạ?|それは やめて ください。 ねこが くるので。|Xin đừng làm thế. Vì mèo hay đến.

エアコンが こわれて いるんですが。|Điều hòa bị hỏng rồi ạ, bạn báo với bác chủ nhà.
いつ なおして もらえますか。|Khi nào thì sửa giúp ạ?|あした しゅうりの ひとが いきます。|Mai thợ sửa sẽ đến.
スイッチを いれても、 つかないんです。|Bật công tắc cũng không lên ạ.|そうですか。 すぐ みに いきます。|Vậy à. Tôi đến xem ngay.`,
    "maingoi.daidoko": `あじは どうですか。 しおが たりないかもしれません。|Vị thế nào? Có thể hơi thiếu muối.
ちょうど いいと おもいます。|Mình thấy vừa rồi.|よかった。 じゃあ、 たべましょう。|May quá. Vậy ăn thôi.
すこし しおを たしたら どうですか。|Hay là thêm chút muối?|そうですね。 いれて みます。|Ừ nhỉ. Để mình cho vào xem.

この りょうりの つくりかたを しって いますか。|Bạn biết cách nấu món này không?
いいえ、 おしえて いただけませんか。|Không, chị dạy em được không ạ?|まず、 やさいを こまかく きって おきます。|Trước hết cắt nhỏ rau để sẵn.
はい、 ははに おしえて もらいました。|Có, mẹ dạy mình rồi.|じゃあ、 いっしょに つくれますね。|Vậy mình nấu cùng nhau được rồi.`,
    "huongvi.ramen": `いま こんで いますが、 おまちに なりますか。|Giờ đang đông, quý khách chờ được không ạ?
どのくらい まちますか。|Chờ khoảng bao lâu ạ?|にじゅっぷんぐらいだと おもいます。|Khoảng hai mươi phút ạ.
はい、 まちます。|Vâng, tôi chờ.|ありがとうございます。 おなまえを おかき ください。|Cảm ơn ạ. Xin ghi tên giúp.
じゃあ、 また あとで きます。|Vậy lát nữa tôi quay lại.|すみません。 おまちして います。|Xin lỗi ạ. Quán chờ quý khách.

たべられない ものは ありますか。|Quý khách có món nào không ăn được không ạ?
たまごの アレルギーが あるんです。|Tôi bị dị ứng trứng.|わかりました。 たまごを いれないで つくります。|Tôi hiểu rồi. Tôi sẽ làm không có trứng.
からい ものは たべられません。|Tôi không ăn được cay.|では、 からくない スープに しますね。|Vậy tôi làm nước dùng không cay nhé.
なんでも たべられます。|Tôi ăn được mọi thứ.|それは うれしいですね。|Thế thì vui quá.`,
    "huongvi.resto": `ごよやくは なさいましたか。|Quý khách đã đặt bàn chưa ạ?
はい、 しちじに よやくした リンです。|Rồi, tôi là Linh, đặt lúc bảy giờ.|おまちして いました。 こちらへ どうぞ。|Quán chờ quý khách đây ạ. Mời lối này.
いいえ、 して いません。 せきは ありますか。|Chưa. Còn chỗ không ạ?|まどの ちかくの せきが あいて います。|Còn chỗ gần cửa sổ ạ.

なにを めしあがりますか。|Quý khách dùng gì ạ?
おすすめは なんですか。|Món nào quán hay giới thiệu ạ?|きょうは さかなが おいしいですよ。|Hôm nay cá ngon ạ.
もう すこし かんがえても いいですか。|Cho tôi nghĩ thêm chút được không?|はい、 ごゆっくり どうぞ。|Vâng, xin cứ thong thả ạ.`,
    "huongvi.super": `いらっしゃいませ。 なにか おさがしですか。|Kính chào quý khách. Quý khách tìm gì ạ?
この シャツを とりかえたいんですが。|Tôi muốn đổi cái áo này.|レシートを おもちですか。|Quý khách có mang hóa đơn không ạ?
みそは どこに ありますか。|Tương miso ở đâu ạ?|にばんめの たなに ございます。|Ở kệ thứ hai ạ.
もう すこし やすいのは ありませんか。|Có loại nào rẻ hơn chút không ạ?|こちらは いかがですか。 はんぶんの ねだんです。|Loại này thì sao ạ? Bằng nửa giá.`,
    "ga.kippu": `どう しましたか。|Có chuyện gì thế ạ?
でんしゃに のりおくれて しまいました。|Tôi lỡ chuyến tàu mất rồi.|つぎの きゅうこうなら まにあいますよ。|Đi chuyến tàu nhanh kế tiếp thì kịp đấy.
ていきけんを つくりたいんですが。|Tôi muốn làm vé tháng.|この かみに なまえを かいて ください。|Xin ghi tên vào giấy này.
きっぷを なくして しまったんです。|Tôi làm mất vé rồi.|どこから のりましたか。|Quý khách lên từ ga nào ạ?

どこで のりかえれば いいですか。 ひとつめの えきですよ。|Đổi tàu ở đâu thì được? Ở ga thứ nhất nhé.
のりかえるのは むずかしいですか。|Đổi tàu có khó không ạ?|いいえ、 むかいの ホームに でんしゃが きます。|Không, tàu đến ở sân ga đối diện.
ありがとうございます。 やって みます。|Cảm ơn ạ. Tôi sẽ thử.|おきを つけて。|Đi cẩn thận nhé.`,
    "ga.obento": `わすれものですか。 どんな ものですか。|Quý khách để quên đồ à? Đồ thế nào ạ?
くろくて ながい かさです。|Ô dài màu đen.|これじゃ ないですか。|Có phải cái này không ạ?
あおい かばんです。 なかに ほんが はいって います。|Cặp màu xanh. Bên trong có sách.|すこし まって ください。 さがして みます。|Xin chờ chút. Để tôi tìm thử.
でんしゃの なかに さいふを おとした ようです。|Hình như tôi làm rơi ví trên tàu.|すぐ つぎの えきに れんらくします。|Tôi liên lạc ngay với ga kế.`,
    "ga.hotel": `おへやは さんがいです。 あさごはんは なんじに なさいますか。|Phòng ở tầng ba ạ. Quý khách dùng bữa sáng lúc mấy giờ?
しちじに おねがいします。|Bảy giờ nhé.|かしこまりました。 いっかいの しょくどうへ おいで ください。|Vâng ạ. Xin mời đến phòng ăn tầng một.
はやく でかけるので、 いりません。|Tôi đi sớm nên không cần ạ.|では、 おべんとうを ごよういしましょうか。|Vậy để tôi chuẩn bị cơm hộp nhé?

まどから うみが みえますよ。|Từ cửa sổ nhìn thấy biển đấy ạ.
わあ、 すばらしいですね。|Ôi, tuyệt vời quá.|よるは ほしも きれいに みえます。|Ban đêm còn thấy sao rất đẹp.
なみの おとも きこえますね。|Nghe cả tiếng sóng nữa nhỉ.|ええ、 よく ねむれると おもいます。|Vâng, tôi nghĩ quý khách sẽ ngủ ngon.`,
    "congso.kaisha": `どうして この みせで はたらきたいんですか。|Vì sao bạn muốn làm việc ở đây?
にほんごを つかう しごとが したいからです。|Vì tôi muốn làm việc dùng tiếng Nhật ạ.|なるほど。 にほんごが じょうずですね。|Ra vậy. Tiếng Nhật của bạn tốt nhỉ.
ひとと はなすのが すきなんです。|Vì tôi thích nói chuyện với mọi người ạ.|それは だいじな ことですね。|Đó là điều quan trọng.

しゅうに なんにち はたらけますか。|Mỗi tuần bạn làm được mấy ngày?
みっか はたらけます。|Tôi làm được ba ngày ạ.|どようびも だいじょうぶですか。|Thứ bảy cũng được chứ?
しけんの まえは すこし むずかしいです。|Trước kỳ thi thì hơi khó ạ.|わかりました。 はやめに おしえて くださいね。|Tôi hiểu rồi. Nhớ báo sớm nhé.

すみません、 あした やすませて いただけませんか。 …どうしましたか。|Bạn vừa xin nghỉ ngày mai. Quản lý hỏi: có chuyện gì thế?
ねつが あって、 びょういんへ いきたいんです。|Tôi bị sốt, muốn đi bệnh viện ạ.|それは いけませんね。 ゆっくり やすんで ください。|Thế thì không ổn rồi. Nghỉ ngơi đi nhé.
だいがくの しけんが あるんです。|Tôi có kỳ thi ở trường ạ.|そうですか。 がんばって ください。|Vậy à. Cố lên nhé.`,
    "congso.kaiwa": `しゅみは なんですか。|Sở thích của bạn là gì?
しゃしんを とる ことです。|Là chụp ảnh.|こんど みせて ください。|Lần tới cho mình xem nhé.
にほんの うたを うたう ことです。|Là hát bài tiếng Nhật.|じゃあ、 カラオケに いこう。|Vậy đi karaoke đi.
とくに ありませんが、 ねるのが すきです。|Không có gì đặc biệt, nhưng mình thích ngủ.|ははは、 わたしも おなじです。|Haha, mình cũng thế.

にほんごが ずいぶん じょうずに なりましたね。|Tiếng Nhật của bạn giỏi lên nhiều nhỉ.
いいえ、 まだまだです。|Không, mình còn kém lắm.|そんな こと ないですよ。|Làm gì có chuyện đó.
まいにち にっきを かくように して います。|Mình cố viết nhật ký mỗi ngày.|それは いい しゅうかんですね。|Thói quen tốt đấy.

これから どう する つもりですか。|Sắp tới bạn định thế nào?
にほんで はたらこうと おもって います。|Mình định làm việc ở Nhật.|おうえんして います。|Mình ủng hộ bạn.
もっと べんきょうを つづける つもりです。|Mình định học tiếp.|いっしょに がんばりましょう。|Cùng cố gắng nhé.`,
    "thaoduoc.kusuri": `どう なさいましたか。|Quý khách bị sao ạ?
きのうから のどが いたいんです。|Tôi đau họng từ hôm qua.|ねつは はかりましたか。|Quý khách đã đo nhiệt độ chưa?
せきが でて、 よる ねむれないんです。|Tôi ho, đêm không ngủ được.|この くすりを のむと らくに なりますよ。|Uống thuốc này sẽ dễ chịu hơn.
かふんしょうの ようです。|Hình như tôi bị dị ứng phấn hoa.|では、 ねむく ならない くすりに しましょう。|Vậy dùng loại không gây buồn ngủ nhé.

この くすりは ごはんの あとで のんで ください。|Thuốc này uống sau bữa ăn nhé.
いちにちに なんかい のめば いいですか。|Mỗi ngày uống mấy lần ạ?|さんかいです。 なおっても ぜんぶ のんで ください。|Ba lần. Dù khỏi cũng uống hết nhé.
のむのを わすれたら どう すれば いいですか。|Quên uống thì làm thế nào ạ?|つぎの じかんに いつもと おなじだけ のんで ください。|Đến giờ sau thì uống đúng lượng như mọi khi.`,
    "thaoduoc.clinic": `よやくは いつが よろしいですか。|Anh chị muốn hẹn khi nào ạ?
あしたの あさは あいて いますか。|Sáng mai còn trống không ạ?|くじはんなら だいじょうぶです。|Chín rưỡi thì được ạ.
できるだけ はやく みて もらいたいんですが。|Tôi muốn được khám càng sớm càng tốt.|では、 きょうの ごご さんじは いかがですか。|Vậy ba giờ chiều nay được không ạ?

にゅういんした ことが ありますか。|Anh chị từng nằm viện chưa?
はい、 こどもの ときに いちど あります。|Rồi, hồi nhỏ một lần ạ.|どんな びょうきでしたか。|Bệnh gì vậy ạ?
いいえ、 ありません。|Chưa ạ.|わかりました。 では、 うでを だして ください。|Tôi hiểu rồi. Vậy xin đưa cánh tay ra.`,
    "thaoduoc.undo": `しあいに かつために まいにち れんしゅうして いるんです。|Mình tập mỗi ngày để thắng trận đấu.
すごいですね。 いつ しあいが あるんですか。|Giỏi quá. Khi nào thi đấu thế?|らいしゅうです。 みに きて くれませんか。|Tuần sau. Bạn đến xem được không?
わたしも いっしょに はしって みたいです。|Mình cũng muốn chạy thử cùng.|じゃあ、 むりを しないで ゆっくり はしろう。|Vậy đừng quá sức, chạy từ từ thôi.

どのくらい およげますか。|Bạn bơi được bao xa?
ごじゅうメートルしか およげません。|Mình chỉ bơi được năm mươi mét.|つづければ もっと およげるように なりますよ。|Cứ tập tiếp là bơi được xa hơn.
ぜんぜん およげないんです。|Mình hoàn toàn không biết bơi.|だいじょうぶ、 おしえて あげるよ。|Không sao, mình dạy cho.`,
    "thapchu.toshokan": `としょかんの カードを つくりたいんですか。|Bạn muốn làm thẻ thư viện à?
はい、 どう すれば いいですか。|Vâng, phải làm thế nào ạ?|ここに じゅうしょと おなまえを おかき ください。|Xin ghi địa chỉ và tên vào đây.
なにが ひつようですか。|Cần gì ạ?|じゅうしょが わかる ものが ひつようです。|Cần giấy tờ có địa chỉ ạ.

ほんは にしゅうかん かりられます。|Sách mượn được hai tuần ạ.
なんさつまで かりられますか。|Mượn được tối đa mấy quyển ạ?|ひとり じゅっさつまでです。|Mỗi người mười quyển.
かえす ひを わすれそうです。|Có vẻ tôi sẽ quên ngày trả mất.|メールで おしらせしますから、 だいじょうぶです。|Thư viện sẽ báo qua thư điện tử nên không sao ạ.`,
    "thapchu.rekishi": `この まちは むかし どんな ところだったと おもいますか。|Bạn nghĩ ngày xưa thị trấn này thế nào?
しずかな むらだったと おもいます。|Mình nghĩ là một làng yên tĩnh.|そうなんです。 かわの まわりに いえが すこししか ありませんでした。|Đúng vậy. Quanh sông chỉ có vài ngôi nhà.
いまより にぎやかだったかもしれません。|Có thể nhộn nhịp hơn bây giờ.|じつは、 はんたいです。 とても しずかだったそうですよ。|Thật ra ngược lại. Nghe nói rất yên tĩnh.

あの はしは だれが つくったか しって いますか。|Bạn biết ai đã xây cây cầu kia không?
いいえ、 おしえて ください。|Không, cho mình biết với.|ひゃくねんまえに まちの ひとたちに よって つくられました。|Được người dân thị trấn xây một trăm năm trước.
ゆうめいな ひとが つくったんですか。|Do người nổi tiếng xây à?|いいえ、 ふつうの ひとたちが みんなで つくったんです。|Không, những người bình thường cùng nhau xây đấy.`,
    "doiden.matsuri": `おまつりの じゅんびを てつだって もらえませんか。|Bạn giúp chuẩn bị lễ hội được không?
もちろんです。 なにを すれば いいですか。|Tất nhiên rồi. Mình phải làm gì?|ちょうちんを もんの まえに かざって ください。|Treo đèn lồng trước cổng giúp mình.
はい。 くらく なるまでに おわらせましょう。|Vâng. Làm xong trước khi trời tối nhé.|たすかります。 ありがとう。|Đỡ cho mình quá. Cảm ơn nhé.

ぼんおどりを おどった ことが ありますか。|Bạn từng múa Bon chưa?
いいえ。 おどりかたを おしえて ください。|Chưa. Dạy mình cách múa với.|まえの ひとの まねを すれば だいじょうぶです。|Cứ bắt chước người phía trước là được.
はい、 きょねん おどって みました。|Rồi, năm ngoái mình múa thử.|じゃあ、 ことしも いっしょに おどろう。|Vậy năm nay cũng múa cùng nhau nhé.`,
    "doiden.jinja": `しょうがつには ここに おおぜい ひとが きます。|Tết đến đây đông người lắm.
なにを おねがいするんですか。|Mọi người cầu gì vậy ạ?|けんこうや しけんの ことが おおいです。|Phần nhiều là sức khỏe và thi cử.
どうやって おねがいすれば いいですか。|Cầu thế nào thì đúng ạ?|おかねを いれて、 てを にかい たたきます。|Bỏ tiền vào rồi vỗ tay hai lần.

おまもりを もらいました。 だれに あげますか。|Bạn được tặng một chiếc bùa. Bạn sẽ tặng ai?
しけんを うける おとうとに あげます。|Tặng em trai sắp đi thi.|きっと よろこびますよ。|Chắc chắn em sẽ vui.
じぶんで もって おきたいです。|Mình muốn tự giữ.|かばんに つけて おくと いいですよ。|Gắn vào cặp là tốt đấy.`,
    "doiden.miyage": `だれに おみやげを かうんですか。|Bạn mua quà cho ai thế?
いつも おしえて くれる せんせいに あげたいです。|Mình muốn tặng cô giáo vẫn dạy mình.|それなら、 この おかしが よろこばれますよ。|Vậy thì loại bánh này sẽ được thích đấy.
かぞくに あげようと おもって います。|Mình định tặng gia đình.|みんなで たべられる ものが いいですね。|Món cả nhà cùng ăn được thì hay.

つつみましょうか。|Tôi gói lại nhé?
はい、 プレゼントなので きれいに つつんで ください。|Vâng, quà tặng nên gói đẹp giúp mình.|かしこまりました。 すこし おまち ください。|Vâng ạ. Xin chờ một chút.
いいえ、 そのままで いいです。|Không, để nguyên cũng được.|では、 ふくろに いれて おきますね。|Vậy tôi cho vào túi nhé.`
  };
})();
