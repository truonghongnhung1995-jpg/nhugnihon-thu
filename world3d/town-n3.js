/* Phần N3 của Sakura-machi: thêm tầng trong các nơi sẵn có, cùng khuôn với town-n4.js.
   Soạn cho app, CHƯA được người bản ngữ rà soát. */
(() => {
  const W = window.W3D;
  W.PLACE = W.PLACE || {}; W.TALKS = W.TALKS || {};
  W.PLACE.N3 = `
plaza.info: 祭り 祝日 賑わう 抽選 当選 消防 非常食 飲み水 毛布 高台 川沿い 暖まる
plaza.cam: 観光 記念 髪型 化粧 録画 登場 結末 作者
plaza.hana: 紅葉 森林 流れる 波 親友 友情 仲直り 喧嘩 嘘 尊敬 口調 無視
plaza.sora: 蒸し暑い 涼む 日差し 日焼け 湿る 快晴 梅雨 湿気 震度 余震 大雨 強風 にわか雨 注意報 積もる 乾燥
maingoi.yubin: 招待状 年賀状 贈る お返し
maingoi.kazoku: 親戚 双子 育児 お年玉 新年 大人しい 人見知り 真面目 わがまま 陽気 気まずい 照れくさい 頼る 付き合う 言い返す
maingoi.apato: 大家 間取り 敷金 礼金 隣人 日当たり 新築 不動産 引っ越し 段ボール 不用品 収納 設置 解約 模様替え ほこり 拭き掃除
maingoi.kagu: 居間 天井 大掃除 削る 積む 重ねる 家電 照明 重たい 持ち上げる 取り付ける 詰める 敷く
maingoi.daidoko: 自炊 食欲 空腹 小麦粉 酢 調味料 食器 箸 炊飯器 洗剤 冷凍 味見
maingoi.ofuro: 粗大ごみ 分別 乾かす 干す 濡れる 流す
huongvi.resto: 宴会 忘年会 披露宴 手料理 好き嫌い 濃い 煮る 焦げる 冷める 注ぐ
ga.jikoku: 駅前 徒歩 横切る
ga.kuko: 両替 通訳 訳す
doiden.kimono: 縫う 編む 針 布 畳む 縮む 伸びる 緩い きつい 派手 地味 流行る
doiden.jinja: 初詣 飾り
doiden.matsuri: 相撲 遊園地 水族館 前売り 入場料 満席 指定席 自由席
thaoduoc.karada: 肩 筋肉 骨 血液型 曲げる 老人 若者
thaoduoc.undo: 登山 釣り 決勝 勝利 逆転
thapchu.toshokan: 詩 感想 囲碁 将棋
thapchu.rekishi: 発見 宇宙 砂漠 沖
plaza.info: 地域 参加 協力 募集 活動 団体 申し込む 申込書 締め切り 開催 中止 延期 交流 代表
plaza.cam: 外見 印象 表情 様子 笑顔 似合う 恋人 瞬間
plaza.hana: 自然 種 枯れる 環境 地球 保護
plaza.sora: 嵐 雷 気候 温度 湿度 突然 予想
maingoi.yubin: 宛先 宛名 速達 小包 差出人 受け取る 届く 故郷 離れる 再会
maingoi.ocha: 噂 冗談 正直 素直 秘密 事情 懐かしい
maingoi.kazoku: 愛情 仲 祖先 墓 性格 癖 短気 頑固 我慢 許す
maingoi.apato: 家賃 契約 条件 迷惑 暮らす 漏れる 広さ 埃 染み 汚染
maingoi.kagu: 組み立てる 説明書 手順 部品 掃除機 雑巾 床 拭く 散らかる 整理 外す 外れる
maingoi.daidoko: 混ぜる 温める 茹でる 炒める 揚げる 油 刻む 電子レンジ 冷やす 溶ける
maingoi.ofuro: 爪 泥 傷 息 燃える 燃やす 分ける 空き缶 袋 再利用 資源
huongvi.ramen: 順番 注文 人気 新鮮 材料
huongvi.yaoya: 玉ねぎ 皮 剥く 作物 質 量 種類
huongvi.panya: 重さ 数 数える 合計
huongvi.sakana: 凍る 溺れる
huongvi.okashi: 幸せ 憧れる 夢中 満足
huongvi.niku: 割引 価格 約 余る
huongvi.super: 商品 製品 包装 配達 返品 交換 不良品 保証 偽物 本物 賞味期限 半額
huongvi.resto: 担当 態度 失礼 流行 魅力 個性
ga.kippu: 料金 運賃 往復 片道 改札口 終電 乗客 混む 追い越す
ga.jikoku: 時刻表 到着 慌てる 追いつく 渋滞 車内 座席
ga.bus: 救急車 消防車 転ぶ ぶつかる 避ける 危うい
ga.kuko: 警報 停電 津波 洪水 避難 避難所 被害 助ける 助かる 無事 叫ぶ
ga.hotel: 眺める 余裕 例外 知らん顔
ga.yubinkyoku: 伝言 確認 状況
ga.obento: 忘れ物 気づく 偶然
congso.kaisha: 通勤 給料 上司 部下 同僚 残業 出張 営業 企業 取引 打ち合わせ 担当者 名札 訪問 検討 資料 書類 配る 提出 責任 役割 辞める 勤務 出勤 夜勤 欠勤 転勤 転職 時給 休憩 交代
congso.bunbogu: 貼る 長さ 高さ 破る 破れる 押さえる 印刷
congso.ginko: 貯金 借金 収入 支払う 費用 予算 節約 無駄 増やす 減らす 減る 景気 税金
congso.honya: 作家 作品 物語 主人公 場面 出版 題名 内容 批評 描く 想像力 想像 表現
congso.kyoshitsu: 目標 努力 合格 不合格 集中 答案 記録 結果 実力 才能 計算 平均 仮定 割る 例 退屈 怠ける
congso.kaiwa: 携帯電話 留守番電話 断る 誘う 慰める 励ます 言い訳 誤解 感謝 後悔 面倒
congso.yotei: 期限 決心 決定 選択 不足 人数 制限 面接 履歴書 応募 就職 職業 資格 長所 短所 欠点 能力 得意 苦手 苦労 企画 引き継ぎ 名簿 人手 納品 給与 受け持つ こなす
thaoduoc.kusuri: 効く めまい 吐く 疲れ
thaoduoc.karada: 体重 身長 栄養 睡眠
thaoduoc.clinic: 症状 診察 検査 手術 患者 保険 予防 気絶
thaoduoc.kampo: 健康 不安 緊張 信じる
thaoduoc.undo: 挑戦 諦める 目指す 達成 ついに 完成 自信 成功 勇気 仲間 悔しい
thaoduoc.onsen: 感じる 感情 涙 感動
thaoduoc.kosodate: 真似 乱暴 羨ましい 育つ 隠れる 隠す 追いかける
thapchu.shinbun: 情報 記事 記者 発表 報告 調査 影響 事件 犯人 証拠 怪しい 疑う 真実 解決 選挙 投票 賛成 主張 議論
thapchu.furuhon: 盗み聞き 騙す 嘘つき 信用 見逃す 危機
thapchu.toshokan: 禁止 許可 違反 罰金 権利 義務 常識 当然 判断 国民 方法 年齢
thapchu.rekishi: 変化 都会 土地 農業 畑 田んぼ 収穫 豊か 貧しい 距離 住民 存在
doiden.jinja: 願う 願い 叶う 理想 現実 可能性 期待 完全
doiden.matsuri: 伝統 行事 舞台 演技 演奏 俳優 芸術
doiden.miyage: 機械 電池 操作 画面 動作 修理
maingoi.kinjo: 回覧板 工夫 断水 見回り
doiden.ongaku: 歌手 歌詞 曲 開演 出演 録音 迫力 盛り上がる`;
  W.TALKS.N3 = {
    "plaza.info": `おまつりの ボランティアに さんか して みませんか。|Bạn thử tham gia tình nguyện cho lễ hội không?
はい、 いちど やって みたかったんです。|Vâng, mình muốn thử từ lâu rồi.|では、 こんげつまつまでに もうしこんで ください。|Vậy đăng ký trước cuối tháng này nhé.
けいけんが なくても かまいませんか。|Không có kinh nghiệm có sao không ạ?|ええ、 はじめての ひとも おおいですよ。|Không sao, nhiều người cũng lần đầu mà.
あさは しごとが あるので、 むずかしいです。|Buổi sáng mình có việc nên khó ạ.|ゆうがただけでも たすかります。|Chỉ buổi chiều tối thôi cũng đỡ lắm rồi.

あめが ふったら、 おまつりは どう なりますか。|Mưa thì lễ hội sẽ thế nào nhỉ?
えんきに なるそうですよ。|Nghe nói sẽ hoãn.|そうですか。 はれると いいですね。|Vậy à. Mong trời nắng nhỉ.
ちゅうしに なる ことは ないと おもいます。|Mình nghĩ không đến mức hủy đâu.|それを きいて あんしんしました。|Nghe vậy mình yên tâm rồi.`,
    "maingoi.apato": `となりの へやの おとが うるさくて、 ねむれない そうですね。|Nghe nói phòng bên ồn quá nên bạn không ngủ được nhỉ.
ええ。 どう つたえれば いいでしょうか。|Vâng. Nên nói với họ thế nào ạ?|まず、 わたしから はなして みましょう。|Trước hết để tôi thử nói xem.
いいにくいので、 てがみを かこうと おもって います。|Khó nói quá nên tôi định viết thư.|ていねいに かけば、 わかって くれる はずですよ。|Viết lịch sự thì chắc họ sẽ hiểu thôi.
もう はなしました。 あやまって くれました。|Tôi nói rồi. Họ đã xin lỗi.|それは よかった。 ゆうきが いりましたね。|Tốt quá. Cần can đảm lắm đấy.

けいやくは にねんごとに あたらしく します。|Hợp đồng cứ hai năm ký mới một lần.
やちんは あがりますか。|Tiền nhà có tăng không ạ?|いいえ、 おなじ ままです。|Không, vẫn giữ nguyên.
とちゅうで ひっこす ばあいは どう なりますか。|Nếu chuyển đi giữa chừng thì sao ạ?|いっかげつ まえに しらせて ください。|Xin báo trước một tháng.`,
    "maingoi.yubin": `この てがみ、 きょうじゅうに とどきますか。 …そくたつに しますか。|Bạn hỏi thư này có tới trong hôm nay không. Nhân viên hỏi: gửi nhanh chứ ạ?
はい、 できるだけ はやく とどけたいんです。|Vâng, tôi muốn gửi tới càng sớm càng tốt.|それなら、 あしたの あさに つきます。|Vậy thì sáng mai tới ạ.
ふつうだと なんにち かかりますか。|Gửi thường thì mất mấy ngày ạ?|みっかほど かかります。|Khoảng ba ngày ạ.`,
    "huongvi.super": `おかいあげの しなものに なにか もんだいが ございましたか。|Hàng quý khách mua có vấn đề gì ạ?
ふくろを あけたら、 われて いたんです。|Mở túi ra thì đã vỡ rồi ạ.|もうしわけございません。 すぐに こうかん いたします。|Thành thật xin lỗi. Tôi đổi ngay ạ.
サイズが あわないので、 へんぴん したいんですが。|Không vừa nên tôi muốn trả lại ạ.|レシートが あれば だいじょうぶです。|Có hóa đơn là được ạ.
せつめいしょの とおりに しても、 うごかないんです。|Làm đúng theo hướng dẫn mà nó không chạy ạ.|では、 こちらで たしかめさせて いただきます。|Vậy cho phép chúng tôi kiểm tra ạ.`,
    "huongvi.resto": `おまたせ いたしました。 ごちゅうもんは これで よろしいでしょうか。|Xin lỗi để quý khách chờ. Món gọi thế này đúng chưa ạ?
すみません、 ちゅうもんした ものと ちがいます。|Xin lỗi, không đúng món tôi gọi.|しつれい いたしました。 すぐに おとりかえします。|Xin thứ lỗi. Tôi đổi ngay ạ.
はい。 おもったより りょうが おおいですね。|Vâng. Nhiều hơn tôi tưởng nhỉ.|のこったら、 おもちかえりも できますよ。|Nếu thừa thì mang về được ạ.`,
    "ga.kippu": `たいふうの せいで、 でんしゃが とまって います。|Do bão nên tàu đang ngừng chạy.
いつごろ うごきそうですか。|Khoảng khi nào có vẻ chạy lại ạ?|まだ わかりません。 じょうほうが はいりしだい おしらせします。|Chưa rõ ạ. Có tin là chúng tôi báo ngay.
べつの いきかたは ありますか。|Có cách đi khác không ạ?|バスなら うごいて います。 こんで いますが。|Xe buýt vẫn chạy ạ. Có điều đang đông.
きっぷを あしたに かえる ことは できますか。|Đổi vé sang mai được không ạ?|はい、 おかねは かかりません。|Được ạ, không mất tiền.

しゅうでんまで あと じゅっぷんしか ありませんよ。|Chỉ còn mười phút nữa là chuyến cuối đấy.
いそげば まにあいますか。|Nhanh thì kịp chứ ạ?|ええ。 でも、 あわてて ころばないで ください。|Kịp. Nhưng đừng vội mà ngã nhé.
たいへん。 のりおくれる ところでした。|Chết thật. Suýt nữa lỡ tàu.|かいさつぐちは みぎです。|Cổng soát vé ở bên phải.`,
    "ga.obento": `だれかの さいふが おちて います。 どう しますか。|Có ví của ai đó rơi. Bạn sẽ làm gì?
えきいんさんに とどけます。|Tôi mang nộp nhân viên ga.|ありがとうございます。 もちぬしも よろこぶ はずです。|Cảm ơn bạn. Chủ ví hẳn sẽ vui.
いま おとした ひとを おいかけます。|Tôi đuổi theo người vừa đánh rơi.|あ、 あの ぼうしの ひとです。 まだ まにあいます。|À, người đội mũ kia. Vẫn còn kịp.`,
    "congso.kaisha": `かいぎの しりょうは もう できましたか。|Tài liệu họp xong chưa?
はい、 じゅうにんぶん いんさつして おきました。|Rồi ạ, tôi đã in sẵn mười bản.|たすかります。 つくえの うえに くばって おいて ください。|Đỡ quá. Phát sẵn lên bàn giúp tôi.
すみません、 まだ つくって いる ところです。|Xin lỗi, tôi đang làm dở ạ.|さんじまでに できれば だいじょうぶですよ。|Xong trước ba giờ là được.
ひとつ かくにんしたい ことが あるんですが。|Có một điểm tôi muốn xác nhận ạ.|どうぞ。 なんでも きいて ください。|Cứ hỏi đi, gì cũng được.

おでんわ ありがとう ございます。 たんとうの ものは いま せきを はずして おります。|Cảm ơn đã gọi. Người phụ trách hiện không có tại chỗ ạ.
では、 でんごんを おねがい できますか。|Vậy nhờ nhắn lại được không ạ?|はい、 どうぞ おはなし ください。|Vâng, xin mời nói ạ.
なんじごろ おもどりに なりますか。|Khoảng mấy giờ anh ấy về ạ?|よじには もどる よていです。|Dự kiến bốn giờ sẽ về ạ.`,
    "congso.yotei": `あなたの ちょうしょは なんですか。|Điểm mạnh của bạn là gì?
さいごまで あきらめない ところです。|Là không bỏ cuộc giữa chừng ạ.|なるほど。 れいを ひとつ おしえて ください。|Ra vậy. Cho tôi một ví dụ nhé.
ひとの はなしを よく きく ことです。|Là biết lắng nghe người khác ạ.|それは チームに ひつような ちからですね。|Đó là năng lực đội nhóm cần đấy.

では、 たんしょは なんですか。|Vậy điểm yếu là gì?
きんちょうしやすい ところです。 だから れんしゅうして います。|Là dễ căng thẳng ạ. Vì thế tôi đang tập.|しょうじきで いいですね。|Thành thật, tốt đấy.
じかんを かけすぎる ことが あります。|Có lúc tôi làm mất nhiều thời gian quá ạ.|ていねいだとも いえますね。|Cũng có thể gọi là cẩn thận nhỉ.`,
    "congso.kaiwa": `しけんに おちて しまいました。|Mình thi trượt mất rồi.
ざんねんでしたね。 でも、 どりょくは むだに なりませんよ。|Tiếc nhỉ. Nhưng công sức không uổng đâu.|ありがとう。 すこし げんきに なりました。|Cảm ơn. Mình đỡ buồn hơn chút rồi.
つぎこそ うかりますよ。|Lần sau nhất định đỗ.|うん、 もう いちど ちょうせんして みます。|Ừ, mình sẽ thử sức lần nữa.
はなしを きこうか。|Kể mình nghe nhé?|うん、 きいて もらえると うれしい。|Ừ, được bạn nghe thì vui lắm.`,
    "thaoduoc.clinic": `けんこう ほけんしょうを おもちですか。|Anh chị có mang thẻ bảo hiểm y tế không ạ?
はい、 これです。|Vâng, đây ạ.|おあずかりします。 おかけに なって おまち ください。|Tôi xin giữ. Mời ngồi chờ ạ.
すみません、 わすれて しまいました。|Xin lỗi, tôi quên mất rồi.|きょうは ぜんぶ はらって いただいて、 あとで おかえしします。|Hôm nay xin trả đủ, sau chúng tôi hoàn lại.

しょうじょうは いつから つづいて いますか。|Triệu chứng kéo dài từ khi nào ạ?
せんしゅうから ずっとです。|Suốt từ tuần trước ạ.|では、 ねんの ために けんさを しましょう。|Vậy để chắc chắn mình làm xét nghiệm nhé.
けさ とつぜん いたく なりました。|Sáng nay đột nhiên đau ạ.|いちばん いたい ところを ゆびで おしえて ください。|Chỉ giúp chỗ đau nhất ạ.`,
    "thaoduoc.undo": `もう だめだ。 あきらめようかな。|Thôi hỏng rồi. Hay là bỏ cuộc nhỉ.
あと すこしだよ。 いっしょに がんばろう。|Một chút nữa thôi. Cùng cố nào.|そうだね。 さいごまで やって みる。|Ừ nhỉ. Mình sẽ làm đến cùng.
むりを する ことは ないよ。 すこし やすもう。|Không cần gắng quá đâu. Nghỉ chút đi.|うん。 やすんだら、 また はしれそう。|Ừ. Nghỉ xong chắc lại chạy được.`,
    "thapchu.shinbun": `この きじに よると、 まちの じんこうが へって いるそうです。|Theo bài báo này, dân số thị trấn đang giảm.
わかい ひとが とかいへ いくからでしょうか。|Có phải vì người trẻ lên thành phố không nhỉ?|ええ、 しごとの せいだと かいて あります。|Vâng, bài viết ghi là do công việc.
でも、 かんこうきゃくは ふえて いますよね。|Nhưng khách du lịch thì tăng nhỉ.|そうですね。 いい へんかも ありますね。|Đúng vậy. Cũng có thay đổi tốt.

インターネットの じょうほうを しんじても いいと おもいますか。|Bạn nghĩ có nên tin thông tin trên mạng không?
だれが かいたか たしかめる べきだと おもいます。|Mình nghĩ nên kiểm tra ai viết.|わたしも さんせいです。|Mình cũng đồng ý.
ぜんぶ しんじる わけには いきませんね。|Không thể tin hết được nhỉ.|ええ、 ほかの しんぶんとも くらべましょう。|Ừ, hãy so với báo khác nữa.`,
    "thapchu.toshokan": `ここでは けいたいでんわを つかわない ことに なって います。|Ở đây theo quy định không dùng điện thoại ạ.
すみません、 しりませんでした。 すぐ しまいます。|Xin lỗi, tôi không biết. Tôi cất ngay.|いいえ、 そとの ロビーなら かまいませんよ。|Không sao, ngoài sảnh thì được ạ.
しゃしんも とっては いけませんか。|Chụp ảnh cũng không được ạ?|ええ。 でも、 コピーなら できます。|Vâng. Nhưng sao chụp thì được ạ.`,
    "thapchu.rekishi": `この まちの たんぼは、 むかしは いまの さんばい あったと いわれて います。|Tương truyền ruộng ở thị trấn này ngày xưa gấp ba bây giờ.
どうして へったんですか。|Sao lại giảm ạ?|のうぎょうを する ひとが すくなく なったからです。|Vì ít người làm nông đi.
むかしの しゃしんは のこって いますか。|Còn ảnh ngày xưa không ạ?|ええ、 おくの へやに かざって あります。|Có, treo ở phòng trong.`,
    "doiden.jinja": `この じんじゃは、 まちを みずから まもる ために たてられたそうです。|Nghe nói đền này được dựng để bảo vệ thị trấn khỏi nước lũ.
だから かわの ほうを むいて いるんですね。|Nên mới quay về phía sông nhỉ.|よく きづきましたね。|Bạn tinh ý thật.
ほんとうの はなしですか。|Chuyện thật ạ?|さあ。 でも、 みんな そう しんじて います。|Ai biết. Nhưng mọi người đều tin thế.

ねがいごとは かなうと おもいますか。|Bạn nghĩ điều ước có thành sự thật không?
どりょくすれば、 かなうと しんじて います。|Mình tin nếu nỗ lực thì sẽ thành.|かみさまも おうえんして くれますよ。|Thần linh cũng sẽ ủng hộ bạn.
かなわなくても、 ねがう ことは たいせつです。|Dù không thành thì ước vẫn quan trọng.|いい ことばですね。|Câu nói hay quá.`,
    "doiden.matsuri": `でんとうを まもるのは たいへんでしょう。|Giữ gìn truyền thống chắc vất vả lắm nhỉ.
わかい ひとも てつだって くれるんですか。|Người trẻ cũng giúp chứ ạ?|ええ、 としを とった ひとほど よろこんで います。|Có, càng người lớn tuổi càng vui.
わたしにも なにか できますか。|Mình có làm được gì không ạ?|もちろん。 たいこを たたいて みませんか。|Tất nhiên. Thử đánh trống không?`
  };
})();
