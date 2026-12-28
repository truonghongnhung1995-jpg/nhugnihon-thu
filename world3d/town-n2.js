/* Phần N2 của Sakura-machi: thêm tầng trong các nơi sẵn có, cùng khuôn với town-n4.js.
   Soạn cho app, CHƯA được người bản ngữ rà soát. */
(() => {
  const W = window.W3D;
  W.PLACE = W.PLACE || {}; W.TALKS = W.TALKS || {};
  W.PLACE.N2 = `
plaza.info: 開会 閉会 実施 対立 呼びかける 演説 寄付 援助 団結 決意 多数決 会員 募金 臨時 休業 要望 取り組む 節電
plaza.cam: 名所 名物 代表的 思い出 出会い 出会う 観客 応援 投稿 匿名 話題 視聴者
plaza.hana: 丘 川岸 田舎道 虫取り 行楽 観察 照れる 張り切る 思いやり 得意 懐かしむ 打ち明ける 気の毒 憎らしい 心当たり 余興 祝福 記念品 花束 恩師 盛大 名残惜しい はしゃぐ 冷やかす 語り合う
plaza.sora: 天候 霧 夕立 稲妻 予報 温暖化 上昇 低下 太陽光 風力 排出 燃料 観測 衛星 惑星 望遠鏡 重力 蒸発
maingoi.yubin: 挨拶状 返答 返送 至急 添付 ご無沙汰
maingoi.ocha: 作法 礼儀 行儀 敬う 愚痴 悩み 悩む 話し合う 黙り込む
maingoi.kazoku: 夫婦 離婚 別居 家出 行方 先祖 相続 遺産 お年寄り 看病 介護
maingoi.apato: 工事 点検 苦情 騒がしい 狭苦しい 気に入る 故障中 有料 無償 物件 築年数 防音 入居 家主 住み心地 手頃 格安 近隣 評判 名義 契約書 更新 妥当 見極める 欠点
maingoi.kagu: 傘立て 豪華 高価 質素 贅沢 埋める 掘る 穴 内装 使い捨て 詰め替え
maingoi.daidoko: 刃 鈍い 鋭い 手作り 保存 溢れる 塩分 糖分 控える
maingoi.ofuro: 欠かせない 皮膚 浮く 沈む 普段
huongvi.ramen: 売り切れ 混雑 大声 怒鳴る 不満
huongvi.yaoya: 値上げ 値下げ 買い得 物価 品質 田植え 稲 農家 産地 直売 豊富
huongvi.panya: 限定 見本 損 得
huongvi.sakana: 供給 需要 在庫 漁師 網 船 港 潮 砂浜 灯台 養殖
huongvi.okashi: 欲張り 吹き出す ほほ笑む
huongvi.niku: 分割払い 利益 損害
huongvi.super: 消費者 領収書 返金 宣伝 広告 売れ行き 欠陥 大人向け
huongvi.resto: 会計 承る 評価 仕方ない 気に障る 同窓会 幹事 会費 出欠 乾杯 二次会 窓際
ga.kippu: 窓口 有効 無効 問い合わせる 記入 遠回り 途切れる
ga.jikoku: 順調 逆 慌ただしい 年末 振り向く 振る 運休 路線 始発 乗り継ぎ 遅延 再開 停車 通過
ga.bus: 免許 衝突 飛び出す 譲る しゃがむ 慎重 乗り過ごす 見合わせる 踏切 経路 満員 迷子
ga.kuko: 領事館 国籍 身分 証明書 手続き 留学 外出 目的地 足止め 車掌
ga.hotel: 休暇 気分転換 抜群 期待外れ 意外 案外
ga.yubinkyoku: 個人情報 詳細 入力 検索 削除 枠 手数料 所定 省略 該当者 紛失 再発行 不備
ga.obento: 居眠り 見かけ 人目 見捨てる
congso.kaisha: 新入社員 部門 方針 人材 実績 優秀 未熟 技能 引き受ける 退職 早退 徹夜 過労 辞退 承認 提案 指示 司会 議題 作成 修正 端末 設定 充電 通信 接続 共有 復元 遠隔 対処 交渉 譲歩 合意 説得 納得 利害 本音 建前 折り合う 切り出す 引き下がる 見送る
congso.bunbogu: 判子 印 署名
congso.ginko: 資金 収支 赤字 黒字 貯蓄 不景気 倒産 破産 失業 資本 請求書 相場 強気
congso.honya: 解説 傑作 台本 神話 未来 謎
congso.kyoshitsu: 受験 筆記 学期 単位 単語 暗記 学費 奨学金 初歩 応用 基本 欠席 訂正 助言 仕組み 発明 酸素 液体 固体 気体 金属 磁石 圧力 膨らむ
congso.kaiwa: 敬語 名刺入れ 貴社 弊社 お得意様 取引先 謝罪 恐縮 差し支えない 改めて 無口 生意気 図々しい うなずく 黙る うつむく 起動 再生 読み込む 切り替える 自動 手動 機種 障害
congso.yotei: 期間 締切日 納期 見積もり 発注 依頼 対応 対策 改善 効率 目安 割り当てる 適切 契機 郵送 封筒 用紙 控え 複写 並行 締め切る 値引き 前向き
thaoduoc.kusuri: 副作用 頭痛 腹痛 だるい 危険性
thaoduoc.karada: 心臓 胃 呼吸 視力 体力 衰える 骨折
thaoduoc.clinic: 内科 治療 点滴 体温計 包帯 巻く 感染 伝染 悪化 回復 寝不足 疲労 焦る 落ち込む 孤独 健診 血圧 血液 診断 発熱 体質 消化 見直す
thaoduoc.kampo: 記憶 堪える 信念 真剣 のんき 徐々に
thaoduoc.undo: 選手 監督 優勝 引き分け 二度と 震える 肥満 姿勢 運動不足 筋肉 鍛える
thaoduoc.onsen: 気まぐれ 几帳面 臆病 体験 癒やす 息抜き 発散
thaoduoc.kosodate: 幼い 幼稚園 器用 不器用 少子化 飛び込む
thapchu.shinbun: 政府 国会 首相 大臣 裁判 弁護士 世論 支持 批判 討論 領土 要求 拒否 妥協 逮捕 犯罪 目撃 証言 高齢者 増加 減少 発展 普及 傾向 福祉 貧困 差別 平和 取材 報道 発行 購読 見出し 速報 特集 掲載 誤解
thapchu.furuhon: 推測 根拠 真相 手がかり 指紋 足跡 疑い 裏切る 罪 言い分 単なる 単純 信じ難い
thapchu.toshokan: 論文 教授 実験 分析 統計 法則 基準 制度 専門家 素人 矛盾 結論 意図 果たして 幅広い 性別 口論 争う 著者 評論 編集 連載
thapchu.rekishi: 城 塔 年代 世代 宗教 貧乏 貴重 彫刻 絵画
doiden.jinja: 祝う 式 誓う 誠実 哀れ 反省 忠告 悪口 感心 関心 同情 宝くじ 当たる 実現
doiden.matsuri: 太鼓 笛 拍手 主役 劇 劇場 腕前 結婚式 起こる 予測
doiden.miyage: 楽器 整備 想定 判断力 行為 侮辱 強制 約束事 責任感 頼もしい 従う 名産
doiden.doubutsu: 火山 噴火 地震国 崩れる 救助 消防署 非常口 懐中電灯 防ぐ 備える 爆発 生態系 絶滅 共生 廃棄 埋め立て 牧場`;
  W.TALKS.N2 = {
    "plaza.info": `えきまえの あきちを めぐって、 いけんが わかれて いるんです。|Ý kiến đang chia rẽ quanh khu đất trống trước ga.
こうえんに する べきだと おもいます。|Mình nghĩ nên làm công viên.|こどもの あんぜんを かんがえれば、 そう なりますね。|Nghĩ đến an toàn của trẻ thì đúng thế nhỉ.
はんぶんずつに しては どうでしょうか。|Hay chia đôi mỗi bên một nửa?|それなら、 おたがいに だきょうできそうです。|Thế thì hai bên có vẻ thỏa hiệp được.
まず みんなの こえを きこうでは ありませんか。|Trước hết hãy cùng nghe tiếng nói của mọi người.|さんせいです。 らいしゅう かいを ひらきましょう。|Tán thành. Tuần sau mở buổi họp nhé.`,
    "maingoi.apato": `てんけんに さきだって、 でんきを きります。 ごきょうりょく ください。|Trước khi kiểm tra sẽ cắt điện. Mong bạn hợp tác.
なんじごろまで かかりますか。|Khoảng đến mấy giờ ạ?|じゅんちょうなら、 さんじには おわります。|Nếu thuận lợi thì ba giờ xong.
れいぞうこの なかみが しんぱいです。|Tôi lo đồ trong tủ lạnh.|いちじかんに すぎませんから、 だいじょうぶでしょう。|Chỉ một tiếng thôi nên chắc không sao.

じゅうみんから くじょうが きて いるんです。 よるの おとの ことで。|Có người trong nhà phàn nàn về tiếng ồn ban đêm.
もうしわけ ありません。 これから きを つけます。|Thành thật xin lỗi. Từ giờ tôi sẽ để ý.|わかって いただければ けっこうです。|Bạn hiểu cho là được rồi.
わたしの へやでは ないと おもいますが…。|Tôi nghĩ không phải phòng tôi...|そうですか。 もう いちど たしかめて みます。|Vậy à. Để tôi xác nhận lại.`,
    "huongvi.super": `おきゃくさま、 この しょうひんは へんきん いたしかねます。|Thưa quý khách, món này chúng tôi không thể hoàn tiền ạ.
では、 こうかんは できますか。|Vậy đổi được không?|はい、 りょうしゅうしょが あれば うけたまわります。|Vâng, có biên lai thì chúng tôi nhận ạ.
りゆうを おしえて いただけますか。|Cho tôi biết lý do được không?|げんていひんの ため、 きそくじょう できない ことに なって おります。|Vì là hàng giới hạn, về mặt quy định không được ạ.`,
    "huongvi.resto": `ほんじつは こんざつして おり、 おまたせする おそれが あります。|Hôm nay quán đông, e rằng quý khách phải chờ ạ.
どのくらい かかりそうですか。|Có vẻ mất bao lâu ạ?|さんじゅっぷんほど みて いただければ さいわいです。|Mong quý khách chờ khoảng ba mươi phút ạ.
あじは ともかく、 じかんが ないんです。|Vị thì chưa nói, tôi không có thời gian.|それでしたら、 おべんとうも ございます。|Vậy thì quán có cả cơm hộp ạ.`,
    "ga.kippu": `この きっぷは むこうに なって いますね。|Vé này hết hiệu lực rồi ạ.
きげんを みて いませんでした。|Tôi không để ý hạn.|まどぐちで あたらしく つくれますよ。|Làm mới ở quầy được đấy ạ.
かったばかりに しては おかしいですね。|Mới mua mà thế thì lạ nhỉ.|しつれいしました。 すぐ おしらべします。|Xin thất lễ. Tôi kiểm tra ngay ạ.`,
    "ga.kuko": `しゅっぱつに さいして、 みぶんを しょうめいできる ものが ひつようです。|Khi khởi hành cần giấy tờ chứng minh nhân thân ạ.
パスポートで いいですか。|Hộ chiếu được không ạ?|はい、 けっこうです。 こちらに ごきにゅう ください。|Vâng, được ạ. Xin điền vào đây.
かばんの なかを さがして みます。|Để tôi tìm trong túi.|みつかってからで だいじょうぶですよ。|Tìm thấy rồi làm cũng được ạ.`,
    "congso.kaisha": `この しごと、 ひきうけて もらえませんか。 しめきりは きんようびです。|Bạn nhận việc này được không? Hạn chót thứ sáu.
ひきうけたからには、 さいごまで やります。|Đã nhận thì tôi làm đến cùng.|たのもしいですね。 おねがいします。|Đáng tin quá. Nhờ bạn nhé.
すみませんが、 こんしゅうは おひきうけしかねます。|Xin lỗi, tuần này tôi khó nhận được ạ.|しょうじきに いって くれて たすかります。|Bạn nói thật thế là giúp tôi rồi.
ないようを たしかめた うえで、 おへんじします。|Tôi xem nội dung rồi trả lời ạ.|では、 しりょうを おくりますね。|Vậy tôi gửi tài liệu nhé.

かいぎの けつろんは でましたか。|Cuộc họp có kết luận chưa?
ええ、 ながい はなしあいの すえに きまりました。|Rồi, bàn mãi cuối cùng cũng quyết.|おつかれさまでした。 すこし やすみましょう。|Vất vả rồi. Nghỉ chút đi.
いいえ、 いけんが わかれた ままです。|Chưa, ý kiến vẫn chia rẽ.|では、 もういちど ぎだいを せいりしましょう。|Vậy hãy sắp xếp lại đề tài họp.`,
    "congso.kaiwa": `いつも おせわに なって おります。 さくらしょうかいの もりで ございます。|Cảm ơn vì luôn được giúp đỡ. Tôi là Mori, công ty Sakura.
こちらこそ おせわに なって おります。|Chúng tôi cũng rất cảm ơn ạ.|さっそくですが、 のうきの ごそうだんです。|Xin vào việc, tôi muốn bàn hạn giao hàng.
おいそがしい ところ きょうしゅくです。|Thật ngại vì phiền lúc bận ạ.|いいえ、 とんでも ありません。|Không, không có gì đâu ạ.

みつもりは いつごろ いただけますか。|Khoảng khi nào tôi nhận được báo giá ạ?
あすの しょうごまでに おおくりいたします。|Tôi gửi trước trưa mai ạ.|おまちして おります。|Tôi xin chờ ạ.
かくにんして、 あらためて ごれんらくいたします。|Tôi kiểm tra rồi liên lạc lại ạ.|よろしく おねがいいたします。|Trăm sự nhờ bạn.`,
    "congso.kyoshitsu": `しけんの じゅんびは じゅんちょうですか。|Chuẩn bị thi thuận lợi không?
べんきょうした わりに、 てんが あがりません。|Học thế mà điểm không lên ạ.|ながく やれば いいと いう ものでは ありませんよ。|Đâu phải cứ học lâu là tốt.
まちがえて はじめて、 わかる ことが おおいです。|Nhiều điều phải sai rồi em mới hiểu.|それは いい まなびかたですね。|Cách học hay đấy.`,
    "thaoduoc.clinic": `かろうの おそれが ありますね。 やすめませんか。|Có nguy cơ quá sức đấy. Bạn nghỉ được không?
しごとが あるので、 はたらかざるを えないんです。|Có việc nên tôi đành phải làm ạ.|むりを すると、 たおれかねませんよ。|Cố quá có thể ngã bệnh đấy.
わかりました。 いっしゅうかん やすみます。|Vâng. Tôi nghỉ một tuần.|それが いちばんの ちりょうです。|Đó là cách chữa tốt nhất.

この くすりには ふくさようが ありますか。 …しんぱいですか。|Bạn hỏi thuốc có tác dụng phụ không. Bác sĩ hỏi: bạn lo à?
はい、 ねむく なると こまるんです。|Vâng, buồn ngủ thì phiền lắm ạ.|かならず ねむく なる わけでは ありません。|Không hẳn ai cũng buồn ngủ.
まえに あわない くすりが ありました。|Trước đây có thuốc tôi không hợp.|では、 べつの ものに しましょう。|Vậy ta dùng loại khác.`,
    "thaoduoc.undo": `けっかは ともかく、 いい しあいでしたね。|Kết quả khoan nói, trận hay nhỉ.
まけたのは くやしいです。|Thua thì ấm ức lắm.|その きもちが、 つぎの ちからに なります。|Cảm giác đó sẽ thành sức mạnh lần sau.
おうえんの おかげで さいごまで はしれました。|Nhờ cổ vũ mà mình chạy được đến cuối.|また おうえんに いきますよ。|Mình sẽ lại đến cổ vũ.`,
    "thapchu.shinbun": `この きじの いけん、 どう おもいますか。|Bạn thấy ý kiến trong bài báo này thế nào?
こんきょが たりないと おもいます。|Mình thấy thiếu căn cứ.|たしかに、 すうじが ひとつも ありませんね。|Đúng thật, chẳng có con số nào.
きもちは わかりますが、 さんせいしかねます。|Mình hiểu nhưng khó tán thành.|では、 はんたいの いけんも よんで みましょう。|Vậy thử đọc cả ý kiến phản đối nhé.

じんこうは へる いっぽうですね。|Dân số cứ giảm mãi nhỉ.
わかい ひとが もどる たいさくが ひつようです。|Cần đối sách để người trẻ quay lại.|しごとと いえ、 りょうほう いりますね。|Cần cả việc làm lẫn nhà ở nhỉ.
でも、 この まちには みりょくが あります。|Nhưng thị trấn này có sức hút.|ええ、 ひとを ひきつける ものが ありますね。|Vâng, có gì đó cuốn hút người ta.`,
    "thapchu.toshokan": `ろんぶんの テーマは きまりましたか。|Đề tài luận văn đã quyết chưa?
まちの れきしに ついて かく つもりです。|Mình định viết về lịch sử thị trấn.|それなら、 おくの しりょうしつが やくに たちますよ。|Vậy phòng tư liệu phía trong sẽ có ích đấy.
まよった あげく、 まだ なにも かいて いません。|Phân vân mãi rốt cuộc chưa viết gì.|きょうじゅに そうだんして みる ことです。|Bạn nên bàn với giáo sư.`,
    "doiden.jinja": `むかしは、 しょうがつに むらじゅうの ひとが ここへ きた ものです。|Ngày xưa Tết đến cả làng hay lên đây.
いまは ちがうんですか。|Giờ thì khác ạ?|としと ともに、 すくなく なりました。|Theo năm tháng, ít dần đi.
わたしは この しずけさが すきです。|Tôi thích sự yên tĩnh này.|そう いって もらえると うれしいですね。|Nghe bạn nói vậy tôi vui lắm.`,
    "doiden.matsuri": `あめにも かかわらず、 おおぜい きて くれましたね。|Mưa thế mà đông người đến nhỉ.
みんなが じゅんびしただけ ありますね。|Đúng là công mọi người chuẩn bị.|ええ、 なみだが でそうに なりました。|Vâng, tôi suýt khóc.
たいこの おとに ひかれて きました。|Tôi bị tiếng trống cuốn đến đây.|うちの むすこが たたいて いるんですよ。|Con trai tôi đánh đấy.`
  };
})();
