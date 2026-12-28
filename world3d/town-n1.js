/* Phần N1 của Sakura-machi: tầng trên cùng trong các nơi sẵn có, cùng khuôn với town-n4.js.
   Soạn cho app, CHƯA được người bản ngữ rà soát. */
(() => {
  const W = window.W3D;
  W.PLACE = W.PLACE || {}; W.TALKS = W.TALKS || {};
  W.PLACE.N1 = `
plaza.info: 自治体 住民票 平等 公平 共存 多様性 価値観 庶民 貧富 格差 掲示 警備 騒動 行列 振る舞う 装う 欺く 仰ぐ 免れる
plaza.cam: 鑑賞 映像 撮影 光景 絶景 微笑ましい 散策 人混み
plaza.hana: 春めく 香り 鮮やか 木漏れ日 儚い 日ごとに 調和 憩い
plaza.sora: 夜空 輝く 見上げる 夕焼け 吹雪 酷暑 穏やか 漂う 銀河 軌道 探査 打ち上げ 無重力 未知 膨張 壮大 果てしない
maingoi.yubin: 拝啓 敬具 末筆 近況 趣旨 経緯 了承
maingoi.ocha: 縁側 囲炉裏 のどか 情緒 手土産 見舞う 温もり さりげない 茶道 華道 一服 掛け軸 所作 簡素 侘しい
maingoi.kazoku: 孫 絆 支え 支える 恩 恩返し 真心 生き甲斐 宿命 運命 人生 余生 慕う 諭す 促す 戒める 委ねる 携わる 扶養 養子 里親 放任 過保護 しつけ 自立 反抗期 甘やかす 見守る 巣立つ 葬儀 喪服 供養 墓参り 命日 仏壇 故人 遺族 香典 法事 形見 遺言 老衰 悼む 偲ぶ 看取る
maingoi.apato: 立ち退く 騒音 侵入 放置 開けっ放し 幽霊 外観 警戒
maingoi.kagu: 片付け 隅々 細部 漆 陶器 織物 耐久性 機能
maingoi.daidoko: 旬 風味 持ち味 生かす 粗末 買い出し
maingoi.ofuro: 汗 血まみれ 整える 身動き うとうと 耳を澄ます
huongvi.ramen: 老舗 閉店 殺到 立ちっぱなし 散々
huongvi.yaoya: 市場 独占 競合 動向 余儀ない 肥料 土壌 栽培 品種 出荷 豊作 凶作 開拓 開発 過疎 集落 伐採 農耕 担い手 後継者
huongvi.panya: 職人 念入り 素朴 昔ながら 妥協点
huongvi.sakana: 生計 生き物 貯水池 実情 厳重 漁業 恵み
huongvi.okashi: 満喫 気晴らし 誇張 現場 些細
huongvi.niku: 偏る 欲望 余計 省く 今さら
huongvi.super: 売り上げ 弁償 性能 不始末 無難
huongvi.resto: 一流 待遇 言葉遣い 無礼 雰囲気
ga.kippu: 発車 駆け込む 駆け出す 変更 特例 該当
ga.jikoku: 一刻 一瞬 早め 手遅れ 誤差 狂う 途端
ga.bus: 負傷 飲酒 喫煙 とっさに 素早い
ga.kuko: 海外 国内 国外 難民 移民 受け入れる 撤退 飛び立つ
ga.hotel: 手配 下見 貴重品 面目 言うまでもない
ga.yubinkyoku: 暴露 発覚 監視 審査 終了
ga.obento: 道草 寄り道 ぼんやり ふと 忘却
congso.kaisha: 事業 設立 創立 進出 拡大 縮小 着手 昇進 人事 採用 解雇 抜擢 適任 業績 辞任 不祥事 不正 追及 処分 賠償 補償 汚職 御社 社会人 立証 矛先 弁明 見込み 独自 削減 人工知能 解析 代替 革新 駆使 台頭 膨大 画期的
congso.bunbogu: 体裁 緻密 精密 円滑 一新
congso.ginko: 財産 資産 負債 浪費 賭け 賭ける 慰謝料 富裕 財政 税収 歳出 投資 融資 株価 為替 金利 停滞 促進 規制 緩和 打撃 破綻
congso.honya: 脚本 字幕 著名 逸話 伝説 怪談 夢想 想像上 余韻 著作権 倫理 脅威 恩恵 利便性 漏えい 暗号 偽造
congso.kyoshitsu: 博士 模範 手本 素質 教訓 反復 繰り返す こつこつ 根気 飽きっぽい 真理 探る 明白 自明 試行錯誤 暗中模索 言及 示唆 指摘 反論 論点 前提 仮説 概念 抽象的
congso.kaiwa: 謙虚 人柄 軽率 発言 述べる 配慮 謹む 賜る 察する 推察 冷静 口癖 唐突 沈黙 口実
congso.yotei: 見直す 断念 厳守 柔軟 行き詰まる 打開 最善 予期 左右 相乗効果 相性
thaoduoc.kusuri: 依存 用心 油断 一滴 行き来 処方 摂取 蓄積
thaoduoc.karada: 生まれつき 涙もろい 悲鳴 倒れ込む 持ちつ持たれつ 衛生 清潔 飢餓 寿命 老化
thaoduoc.clinic: 救う 使命 尽くす 果たす 妨げる 遺伝 細胞 免疫 治癒 臨床 発症 潜伏 投与 持病
thaoduoc.kampo: 心境 心情 切ない 憂鬱 心細い 心強い くよくよ 諦め 未練 悔い 悔やむ
thaoduoc.undo: 戦う 逆境 困難 克服 粘り強い やり遂げる 挫折 再起 足取り 匹敵 白熱
thaoduoc.onsen: 愉快 痛快 不愉快 感激 歓喜 感無量
thaoduoc.kosodate: 賢い 賢明 嘆く 慈悲 愚か 無責任 意地 見栄 思春期 叱責 絆創膏 いたわる 寄り添う
thapchu.shinbun: 憲法 条約 訴訟 改正 廃止 施行 首脳 外交 指導者 権力 腐敗 統治 非難 懸念 反発 世間 是正 弱者 悲惨 結ぶ 候補 公約 世襲 派閥 任期 議席 与党 野党 改革 有権者 辞職 失言 世論調査 掲げる 覆い隠す 揺らぐ
thapchu.furuhon: 悪習 偏見 独断 過信 怠慢 自惚れ 迷信 失踪 償う 随筆 風刺 比喩 描写 執筆 題材 筆者 叙述 文体 古典 盗作
thapchu.toshokan: 楽観 悲観 没頭 執着 完璧 誇り 誇る 情熱 尊重 認める 価値 複雑さ 寂しさ 唯一 本質 側面 究明 検証 根底
thapchu.rekishi: 由来 発祥 起源 変遷 遺跡 発掘 跡 名残 王 君臨 功績 起伏 化石 地層 隕石 粒子 収縮 微生物 解き明かす
doiden.jinja: 言い伝え 込める 威厳 品格 自覚 立ち入り 看過 孤立 覆す 滞る 紛れる 阻む 募る 潤う 座禅 悟り 静寂 境地 修行 精神 心得 佇まい 厳か
doiden.matsuri: 巡業 公演 継ぐ 存続 伝統工芸 匠 一斉に 騒然 慶事
doiden.miyage: 信頼 称賛 名誉 賞 表彰 見事 卓越 酷評 報いる 光栄
doiden.doubutsu: 及ぶ 迫る 溢れ出す 失う 多岐 尻拭い
doiden.ongaku: 祝辞 弔辞 貢献 尽力 遺憾 転機 踏み切る
thapchu.shodo: 口語 朗読 感受性 創作 簡潔 味わい`;
  W.TALKS.N1 = {
    "plaza.info": `じちたいが あきやを がくせいに かしだす ことに したそうです。|Nghe nói chính quyền quyết định cho sinh viên mượn nhà trống.
おもいきった こころみですね。|Một thử nghiệm mạnh dạn nhỉ.|ええ。 じんこうは ふえないまでも、 にぎやかに なりますよ。|Vâng. Dân số tuy không tăng nhưng sẽ nhộn nhịp.
じゅうみんの はんたいは ありませんでしたか。|Người dân không phản đối ạ?|けねんの こえを ふまえて、 きそくを ととのえました。|Trên cơ sở những lo ngại, họ đã chỉnh lại quy định.`,
    "maingoi.ocha": `この えんがわは、 むかしながらの ままに して あるんですよ。|Hiên nhà này tôi để nguyên như xưa đấy.
こもれびが きれいですね。|Nắng qua kẽ lá đẹp quá.|ええ。 みるともなく にわを みて いると、 こころが やすまります。|Vâng. Bâng quơ ngắm vườn, lòng thấy thư thái.
さんぽがてら、 また よっても いいですか。|Đi dạo cháu ghé nữa được không ạ?|もちろん。 いつでも どうぞ。|Tất nhiên. Lúc nào cũng được.`,
    "maingoi.kazoku": `まごが いればこそ、 まいにち がんばれるんです。|Chính vì có cháu nên ngày nào tôi cũng cố được.
すてきな いきがいですね。|Lẽ sống tuyệt vời ạ.|ええ。 かぞく あっての じんせいですから。|Vâng. Có gia đình mới có cuộc đời mà.
おまごさんは おいくつですか。|Cháu bà mấy tuổi ạ?|いつつです。 じっと して いられない としごろでね。|Năm tuổi. Đang tuổi không ngồi yên được.`,
    "huongvi.ramen": `しにせの あじを まもるのは たいへんでしょう。|Giữ vị của hiệu lâu đời chắc vất vả lắm nhỉ.
この ふうみは ここならではですね。|Hương vị này chỉ ở đây mới có.|ありがとうございます。 おきゃくさま あっての みせです。|Cảm ơn. Có khách mới có tiệm.
あとつぎは いらっしゃるんですか。|Quán có người nối nghiệp chưa ạ?|むすこが つぐと いって くれました。 うれしい かぎりです。|Con trai tôi bảo sẽ nối nghiệp. Vui hết sức.`,
    "huongvi.resto": `ほんじつは おこし いただき、 まことに ありがとうございます。|Hôm nay cảm ơn quý khách đã quang lâm ạ.
ふんいきの いい おみせですね。|Quán có không khí hay quá.|おそれいります。 うつわにも こだわって おります。|Không dám ạ. Bát đĩa quán cũng chăm chút ạ.
しゅんの ものを おねがい できますか。|Cho tôi món đúng mùa được không?|かしこまりました。 きょうは たいが みごとです。|Vâng ạ. Hôm nay cá tráp tuyệt lắm.`,
    "ga.kippu": `ふぶきの ため、 うんてんの へんこうを よぎなく されて おります。|Do bão tuyết, chúng tôi buộc phải đổi lịch chạy tàu ạ.
かえろうにも かえれませんね。|Muốn về cũng không về được nhỉ.|もうしわけ ございません。 まちあいしつを ごりよう ください。|Thành thật xin lỗi. Mời dùng phòng chờ ạ.
てんこう いかんで さいかい するんですか。|Tùy thời tiết mà chạy lại ạ?|はい。 じょうほうが はいりしだい おしらせします。|Vâng. Có tin chúng tôi báo ngay ạ.`,
    "ga.hotel": `おあずかりする きちょうひんは ございますか。|Quý khách có đồ quý cần gửi không ạ?
はい、 これを おねがいします。|Có, nhờ giữ cái này ạ.|かしこまりました。 たしかに おあずかりいたします。|Vâng ạ. Chúng tôi xin giữ cẩn thận.
いいえ、 おきづかい なく。|Không, xin đừng bận tâm.|では、 ごゆっくり おすごし ください。|Vậy xin quý khách nghỉ ngơi thong thả ạ.`,
    "congso.kaisha": `しゃちょうが じにんを はっぴょうしましたね。|Giám đốc đã tuyên bố từ chức nhỉ.
せきにんしゃたる もの、 とうぜんでしょう。|Đã là người chịu trách nhiệm thì đương nhiên thôi.|とはいえ、 かれ ひとりの せきにんでは ありません。|Dù vậy, không phải trách nhiệm của mình ông ấy.
あとを つぐ ひとは きまりましたか。|Đã có người kế nhiệm chưa ạ?|ふくしゃちょうを おいて ほかに いないでしょう。|Ngoài phó giám đốc ra chắc không còn ai.

この きかく、 リスクも さる ことながら、 ひようが かかりますね。|Kế hoạch này rủi ro đã đành, chi phí cũng lớn nhỉ.
まず ちいさく はじめては いかがでしょうか。|Trước hết bắt đầu nhỏ thì sao ạ?|それが けんめいですね。|Thế là sáng suốt đấy.
きょねんの ちょうさを ふまえて、 みなおします。|Tôi sẽ xem lại dựa trên khảo sát năm ngoái.|おねがいします。 らいしゅうまでに。|Nhờ anh. Trước tuần sau nhé.`,
    "congso.kaiwa": `ほんじつは おじかんを たまわり、 ありがとうございます。|Hôm nay cảm ơn quý vị đã dành thời gian ạ.
こちらこそ、 おまねき いただき こうえいです。|Chúng tôi mới vinh hạnh vì được mời.|では さっそく、 しゅしを ごせつめいいたします。|Vậy tôi xin trình bày ngay ý chính.
おんしゃの かつやくは かねがね うかがって おります。|Chúng tôi vẫn hay nghe về thành công của quý công ty.|おそれいります。|Không dám ạ.`,
    "congso.kyoshitsu": `じっけんは また しっぱいですか。|Thí nghiệm lại thất bại à?
はい。 でも、 どこが ちがうかは わかりました。|Vâng. Nhưng em đã biết sai ở đâu.|それなら、 むだでは ありませんよ。|Thế thì không uổng đâu.
もう あきらめようかと おもって います。|Em đang nghĩ hay là bỏ cuộc.|どりょくなくして せいこうは ありません。 もう いちど やって みましょう。|Không nỗ lực thì không thành công. Thử lần nữa nhé.`,
    "thaoduoc.clinic": `かんぺきを めざす きらいが ありますね。 すこし やすみましょう。|Bạn có khuynh hướng cầu toàn đấy. Nghỉ một chút đi.
やすもうにも やすめないんです。|Muốn nghỉ cũng không nghỉ được ạ.|からだ あっての しごとですよ。|Có sức khỏe mới có công việc chứ.
じぶんでも きづいて いました。|Tôi cũng tự nhận ra rồi.|それに きづけたなら、 だいじょうぶです。|Nhận ra được thì ổn thôi.`,
    "thaoduoc.undo": `けがを ものとも せず、 よく はしりましたね。|Chẳng quản chấn thương, bạn chạy giỏi lắm.
なかまの ささえが あったからです。|Vì có đồng đội nâng đỡ.|いい なかまですね。|Đồng đội tốt nhỉ.
くやしい かぎりです。 つぎは かちます。|Ấm ức hết sức. Lần sau tôi sẽ thắng.|その いきです。|Có khí thế đấy.`,
    "thapchu.shinbun": `この しゃせつ、 はんたいの こえを よそに かかれて いますね。|Bài xã luận này viết mà phớt lờ tiếng nói phản đối nhỉ.
こんきょすら しめして いませんね。|Đến căn cứ cũng không nêu.|ええ。 しんじるに たる きじとは いえません。|Vâng. Không thể gọi là bài đáng tin.
でも、 かんがえる きっかけには なります。|Nhưng cũng là dịp để suy nghĩ.|たしかに、 それも いちりあります。|Đúng, cũng có lý.`,
    "thapchu.rekishi": `この いけに まつわる でんせつを ごぞんじですか。|Bạn có biết truyền thuyết gắn với cái ao này không?
いいえ。 ぜひ きかせて ください。|Chưa ạ. Xin kể tôi nghe.|りゅうが ひでりから むらを すくったと いわれて います。|Tương truyền rồng đã cứu làng khỏi hạn hán.
めいしんでは ないんですか。|Không phải mê tín ạ?|みずを まもる ための ちえだったのでしょう。|Có lẽ đó là trí khôn để giữ nước.`,
    "doiden.jinja": `「はいるべからず」と かいて あるでしょう。|Có ghi “Cấm vào” đấy nhỉ.
なにを まもって いるんですか。|Họ gìn giữ điều gì vậy ạ?|せんねんまえの えです。 ひかりにも よわいんですよ。|Bức tranh nghìn năm trước. Ánh sáng cũng làm hỏng.
みられないのは ざんねんです。|Không được xem thật tiếc.|としに いちど、 あきの まつりを きに こうかいします。|Mỗi năm một lần, nhân lễ hội thu sẽ mở cho xem.`,
    "doiden.matsuri": `しょくにんが ひとり、 また ひとりと へって いくんです。|Thợ cứ vơi đi từng người một.
でんとうを のこす ほうほうは ないでしょうか。|Không có cách nào giữ truyền thống ạ?|わかい ひとが きょうみを もって くれれば いい ものを。|Giá mà người trẻ quan tâm thì tốt.
わたしに おしえて いただけませんか。|Cô dạy cháu được không ạ?|それは こころづよい かぎりです。|Thế thì tôi vững dạ quá.`
  };
})();
