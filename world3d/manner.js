/* Nói cho phải: cùng một ý, ba cách nói. Chọn xong thì người đối diện phản ứng thật (vui, sững lại, quay đi) và app nói vì sao.
   N5, N4 mỗi cấp 4 tình huống; N3, N2, N1 mỗi cấp 6. Câu do Claude soạn, CHƯA có người bản ngữ rà. Không tính điểm, không ghi vào tiến độ. */
(() => {
  const W = window.W3D, PI = Math.PI;
  /* cảnh ~ người nói ~ bối cảnh; dòng 2: câu của họ; các dòng sau: + hoặc - | câu của bạn | nghĩa | họ đáp | nghĩa | vì sao */
  const RAW = {N5: `
train ~ Hành khách ~ Tàu đông, bạn sắp tới ga cần xuống mà có người đứng chắn cửa.
つぎの えきで ひとが たくさん のります。|Ga sau sẽ có nhiều người lên.
+|すみません、 おります。|Xin lỗi, cho tôi xuống.|あ、 どうぞ。|À, mời bạn.|Mở đầu bằng すみません rồi nói mình xuống. Người ta tự hiểu và tránh ra.
-|どいて。|Tránh ra.|えっ…。|Hả…|どいて là ra lệnh. Chỉ dùng lúc nguy hiểm hoặc với em nhỏ trong nhà.
-|はやく して ください。|Nhanh lên giùm.|あ、 すみません…。|À, xin lỗi…|Có ください nhưng vẫn là thúc người ta. Nghe gắt với người lạ.

home ~ Chủ nhà ~ Bạn được mời món cá sống nhưng không ăn được.
おさしみ、 どうぞ。|Mời bạn dùng cá sống.
+|すみません、 おさしみは ちょっと…。|Xin lỗi, cá sống thì hơi…|そうですか。 じゃ、 たまごは どうですか。|Vậy à. Thế món trứng thì sao?|Bỏ lửng ở ちょっと… là cách từ chối nhẹ nhất. Không cần nói hết câu.
-|おさしみは きらいです。|Tôi ghét cá sống.|あ、 そうですか…。|À, vậy à…|きらい nói thẳng về món người ta vừa mời làm họ ngại. Chê ít thôi.
-|いりません。|Không cần.|…そうですか。|…Vậy à.|いりません đúng ngữ pháp nhưng cụt. Nghe như gạt đi.

shop ~ Người bán ~ Bạn muốn xem chiếc cặp trong tủ kính.
いらっしゃいませ。|Xin mời vào.
+|すみません、 これを みせて ください。|Xin lỗi, cho tôi xem cái này.|はい、 どうぞ。|Vâng, mời bạn.|みせて ください là câu nhờ vừa đủ lịch sự khi mua hàng.
-|おい、 これ。|Ê, cái này.|え、 はい…。|Ơ, vâng…|おい là gọi trống không. Là khách cũng không nên gọi người bán như vậy.
-|これ、 みせろ。|Đưa đây xem.|…しょうしょう おまちください。|…Xin chờ một chút.|みせろ là thể mệnh lệnh. Người ta vẫn phục vụ, nhưng không khí nặng đi.

street ~ Bác hàng xóm ~ Bác hàng xóm khen bạn.
にほんごが じょうずですね。|Bạn giỏi tiếng Nhật nhỉ.
+|ありがとう ございます。 まだまだです。|Cảm ơn bác. Cháu còn kém lắm.|いいえ、 とても きれいですよ。|Đâu có, nói hay lắm.|Cảm ơn rồi khiêm tốn một câu. まだまだです là câu đáp rất tự nhiên.
-|はい、 じょうずです。|Vâng, tôi giỏi.|そ、 そうですか。|V, vậy à.|Không tự nói mình じょうず. Từ này chỉ để khen người khác.
-|しって います。|Tôi biết rồi.|あ…。|À…|しって います là "chuyện đó tôi biết rồi". Đáp lời khen như vậy rất lạnh.`, N4: `
door ~ Người phòng bên ~ Mười một giờ đêm, phòng bên mở nhạc to. Bạn gõ cửa.
はい、 なんでしょうか。|Vâng, có chuyện gì ạ?
+|すみませんが、 すこし おとを ちいさくして いただけませんか。|Xin lỗi, bạn vặn nhỏ một chút giúp tôi được không?|あ、 すみません。 きが つきませんでした。|A, xin lỗi. Tôi không để ý.|すこし và いただけませんか làm lời nhờ mềm đi. Người ta dễ nhận lỗi hơn.
-|うるさいです。 しずかに しなさい。|Ồn quá. Im lặng đi.|えっ、 そんな いいかた…。|Hả, sao lại nói thế…|しなさい là lời bố mẹ, thầy cô ra lệnh cho trẻ.
-|けいさつに でんわしますよ。|Tôi gọi cảnh sát đấy.|ちょっと、 まって ください…。|Khoan, chờ đã…|よ ở đây nghe như dọa. Nên nói nhẹ trước đã.

cafe ~ Bạn hẹn ~ Bạn tới trễ hai mươi phút.
おそかったですね。|Bạn đến muộn nhỉ.
+|おくれて すみません。 でんしゃが とまって しまったんです。|Xin lỗi vì đến muộn. Tàu bị dừng mất.|そうでしたか。 たいへんでしたね。|Ra vậy. Vất vả cho bạn rồi.|Xin lỗi trước, lý do sau. しまった cho thấy bạn cũng tiếc.
-|でんしゃが わるいんです。|Tại tàu cả.|…そうですか。|…Vậy à.|Đổ lỗi trước mà không xin lỗi. Dù tàu trễ thật, người ta vẫn đã chờ.
-|まだ にじゅっぷんだけですよ。|Mới có hai mươi phút thôi mà.|…だけ、 ですか。|…"Thôi" à.|だけ coi nhẹ thời gian của người đã chờ.

street ~ Đồng nghiệp ~ Bạn được rủ đi chơi nhưng chủ nhật bận.
にちようびに いっしょに やまへ いきませんか。|Chủ nhật cùng đi núi không?
+|ありがとう ございます。 でも、 にちようびは ようじが あって…。|Cảm ơn bạn. Nhưng chủ nhật mình có việc…|ざんねんです。 また こんど いきましょう。|Tiếc quá. Lần khác đi nhé.|Cảm ơn lời rủ, nêu lý do rồi bỏ lửng ở あって…. Người ta hiểu ngay là không.
-|いきたくないです。|Tôi không muốn đi.|そ、 そうですか…。|V, vậy à…|Nói thẳng ý muốn làm người rủ thấy bị chối bỏ.
-|にちようびは いやです。|Chủ nhật thì không thích.|…わかりました。|…Mình hiểu rồi.|いや là khó chịu, ghét. Mạnh hơn "không tiện" rất nhiều.

class ~ Cô giáo ~ Bạn muốn nhờ cô xem bài văn lúc cô đang bận.
どう しましたか。|Có chuyện gì thế em?
+|おいそがしい ところ すみません。 さくぶんを みて いただけませんか。|Xin lỗi cô lúc đang bận. Cô xem bài văn giúp em được không ạ?|いいですよ。 あとで みますね。|Được chứ. Lát nữa cô xem nhé.|Nhắc tới việc cô đang bận rồi mới nhờ. いただけませんか hợp với thầy cô.
-|さくぶんを みて ほしいです。|Em muốn cô xem bài văn.|うーん、 いまは ちょっと…。|Ừm, bây giờ thì hơi…|て ほしい chỉ nói điều mình muốn, thiếu phần nhờ vả.
-|わたしの さくぶんを みて あげて ください。|Cô hãy làm ơn cho bài văn của em được xem.|え、 わたしが みて あげるんですか。|Ơ, cô phải "làm ơn cho" à?|あげる là ban cho người khác. Việc người ta làm cho mình thì dùng くれる hoặc いただく.`, N3: `
street ~ Người đứng trước ~ Bạn đang xếp hàng thì có người đứng chen vào.
えっと、 ここで いいのかな。|Ờ, đứng đây được nhỉ.
+|あの、 れつの さいごは あちらの ようですよ。|Dạ, hình như cuối hàng ở đằng kia.|あ、 しつれいしました。 きが つかなくて。|A, xin lỗi. Tôi không để ý.|ようです để ngỏ khả năng người ta chỉ nhầm. Họ giữ được thể diện và tự đi.
-|ちょっと、 わりこまないでよ。|Này, đừng có chen vào.|な、 なんですか、 きゅうに。|G, gì vậy, tự dưng.|ないでよ là giọng cáu với người thân. Với người lạ dễ thành cãi nhau.
-|みんなが ならんで いるのが みえませんか。|Không thấy mọi người đang xếp hàng à?|…そんな いいかたを しなくても。|…Đâu cần nói kiểu đó.|Câu hỏi mà thực ra là mỉa. Đúng lý nhưng mất lòng.

office ~ Đồng nghiệp ~ Bạn đang ngập việc thì được nhờ thêm.
この しりょう、 きょうじゅうに おねがいできますか。|Tài liệu này nhờ bạn trong hôm nay được không?
+|すみません、 いま てが はなせなくて。 あしたの あさなら できますが。|Xin lỗi, giờ tôi đang dở tay. Sáng mai thì được ạ.|たすかります。 じゃ、 あしたで おねがいします。|Đỡ quá. Vậy mai nhờ bạn nhé.|Từ chối kèm phương án khác. が ở cuối để người kia quyết định.
-|むりです。|Không thể.|そうですか…。 わかりました。|Vậy à… Tôi hiểu rồi.|むりです đóng sập cửa. Thiếu lý do và thiếu hướng khác.
-|なんで わたしが やるんですか。|Sao lại là tôi làm?|…じゃ、 けっこうです。|…Thế thì thôi vậy.|なんで… んですか ở đây là chất vấn, không phải hỏi.

home ~ Bạn thân ~ Bạn lỡ tay làm vỡ đĩa ở nhà bạn.
だいじょうぶ? けがは ない?|Có sao không? Có bị thương không?
+|ごめんなさい。 たいせつな おさらを わって しまいました。|Mình xin lỗi. Mình làm vỡ cái đĩa quý của bạn rồi.|いいの、 いいの。 けがが なくて よかった。|Không sao, không sao. Bạn không bị thương là may.|わって しまいました: tự nhận mình là người làm vỡ.
-|おさらが われました。|Cái đĩa vỡ rồi.|あ…うん、 われたね。|À… ừ, vỡ rồi nhỉ.|Tự động từ われる nghe như cái đĩa tự vỡ, không liên quan tới mình.
-|こんな ところに おくからですよ。|Tại để ở chỗ này chứ sao.|えっ…。|Hả…|から đổ nguyên nhân cho chủ nhà. Sai cả lúc lẫn cách.

office ~ Khách gọi tới ~ Bạn nghe điện thoại nhưng không rõ tên khách.
さくらしょうじの たなかと もうします。|Tôi là Tanaka của công ty Sakura.
+|おそれいりますが、 もういちど おなまえを うかがえますか。|Xin lỗi, cho phép tôi hỏi lại tên được không ạ?|はい、 たなかです。|Vâng, tôi là Tanaka.|おそれいりますが là câu đệm chuẩn trên điện thoại công việc.
-|え、 だれですか。|Ơ, ai đấy?|…たなか、 ですが。|…Tanaka, thưa anh chị.|だれ với khách là thất lễ. Nói どちらさま nếu cần hỏi là ai.
-|なまえ、 もういちど いって。|Tên, nói lại đi.|…はあ。|…Ờ.|Thể て trống không chỉ dùng với bạn bè, người nhà.

shop ~ Nhân viên ~ Bạn mua áo hôm qua, về nhà thấy có vết bẩn.
いらっしゃいませ。 どう なさいましたか。|Xin chào quý khách. Có chuyện gì ạ?
+|きのう かったんですが、 よごれが あって…。 こうかんして いただけますか。|Tôi mua hôm qua nhưng có vết bẩn… Đổi giúp tôi được không ạ?|もうしわけ ございません。 すぐに こうかんします。|Thành thật xin lỗi. Chúng tôi đổi ngay ạ.|Kể sự việc trước, bỏ lửng ở あって…, rồi mới nhờ. Người ta xin lỗi ngay mà không bị dồn.
-|よごれた ふくを うらないで ください。|Đừng bán đồ bẩn.|…しつれいしました。|…Xin thất lễ.|Trách người bán trước khi nói mình cần gì. Đúng lý nhưng nặng.
-|かねを かえせ。|Trả tiền đây.|…しょうしょう おまちください。|…Xin chờ một chút.|かえせ là mệnh lệnh cộc cằn. Nói へんきんして いただけますか nếu muốn lấy lại tiền.

home ~ Bạn cùng phòng ~ Bạn cùng phòng hay để bát đĩa bẩn trong bồn.
ただいま。 あー、 つかれた。|Mình về rồi. Ôi, mệt quá.
+|おかえり。 わるいけど、 おさらだけ あらって おいて くれると たすかる。|Về rồi à. Phiền bạn chút, bạn rửa giúp chỗ bát đĩa thì mình đỡ lắm.|あ、 ごめん。 すぐ やるね。|À, xin lỗi. Mình làm ngay.|わるいけど mở đầu nhẹ, 〜と たすかる nói điều mình mong thay vì chê họ.
-|いつも きたないよね。|Lúc nào cũng bẩn nhỉ.|…え、 なに、 きゅうに。|…Ơ, gì vậy, tự dưng.|いつも biến một việc thành tính nết. Người nghe sẽ cãi thay vì rửa.
-|おさら、 あらえよ。|Rửa bát đi.|…わかったよ。|…Biết rồi.|あらえ là thể mệnh lệnh. Chỉ dùng khi đùa với bạn rất thân.`, N2: `
office ~ Khách hàng ~ Khách gọi vì nhận nhầm hàng.
ちゅうもんした ものと ちがうんですけど。|Hàng này khác với hàng tôi đặt.
+|たいへん もうしわけ ございません。 すぐに おとりかえいたします。|Thành thật xin lỗi. Chúng tôi sẽ đổi ngay ạ.|じゃあ、 おねがいします。|Vậy nhờ anh chị.|Xin lỗi về sự bất tiện trước, rồi nói ngay việc sẽ làm.
-|そんな はずは ありません。|Không thể có chuyện đó.|じっさいに ちがうんですよ。|Thực tế là khác đấy.|はずが ない phủ nhận lời khách trước khi kiểm tra.
-|わたしの せいでは ないんですが。|Không phải lỗi của tôi nhưng mà.|だれの せいかを きいて いるんじゃ ありません。|Tôi không hỏi lỗi của ai.|Khách nói với cả công ty. Phân bua cá nhân làm họ bực thêm.

office ~ Trưởng nhóm ~ Trong cuộc họp, bạn thấy bản đề xuất chưa ổn về chi phí.
この あんで すすめたいと おもいますが、 いかがでしょう。|Tôi định tiến hành theo phương án này, mọi người thấy sao?
+|だいたい さんせいですが、 ひようの てんだけ かくにんさせて ください。|Về cơ bản tôi tán thành, chỉ xin được xác nhận phần chi phí.|もちろんです。 ごしてき、 ありがとう ございます。|Tất nhiên rồi. Cảm ơn bạn đã chỉ ra.|Đồng ý phần lớn trước, rồi thu hẹp vào một điểm.
-|それは まちがって います。|Cái đó sai rồi.|…では、 どこが まちがって いるのでしょう。|…Vậy sai ở đâu?|Phủ định cả phương án trước mặt mọi người.
-|べつに いいんじゃ ないですか。|Thì cũng được chứ sao.|…べつに、 ですか。|…"Cũng được" à.|べつに nghe như chẳng quan tâm. Nên nói いいと おもいます.

street ~ Bác hàng xóm ~ Bác hàng xóm mang rác ra nhầm ngày.
あら、 おはよう ございます。|Ồ, chào buổi sáng.
+|おはよう ございます。 あの、 もえない ごみは たしか もくようびだったかと…。|Chào bác. Dạ, rác không cháy hình như là thứ năm thì phải…|あら、 そうだった? おしえて くれて ありがとう。|Ồ, vậy à? Cảm ơn cháu đã báo.|たしか và だったかと… như thể chính mình cũng không chắc. Bác tự sửa, không mất mặt.
-|きょうは ちがう ひですよ。 ルールを まもって ください。|Hôm nay không phải ngày đó. Xin tuân thủ quy định.|…すみませんね。|…Vâng, xin lỗi nhé.|Đúng luật nhưng là giọng nhắc nhở của ban quản lý. Sống cạnh nhau sẽ khó.
-|だれですか、 こんな ごみを だしたのは。|Ai vứt rác thế này?|わ、 わたしですけど…。|T, tôi đây…|こんな mang ý chê. Hỏi trống như vậy là trách người đứng ngay trước mặt.

office ~ Trưởng phòng ~ Trưởng phòng vừa thuyết trình xong và hỏi bạn.
さっきの はっぴょう、 どうでしたか。|Bài thuyết trình vừa rồi thế nào?
+|とても べんきょうに なりました。|Tôi học được rất nhiều ạ.|それは よかったです。|Thế thì tốt quá.|Với cấp trên, nói điều mình nhận được thay vì chấm điểm họ.
-|ぶちょう、 おじょうずですね。|Trưởng phòng giỏi ghê.|…まあ、 ありがとう。|…Ờ, cảm ơn.|Khen じょうず là đánh giá, thường từ trên xuống. Với sếp nghe ngược vai.
-|ごくろうさまでした。|Vất vả cho anh rồi.|…ああ、 どうも。|…À, cảm ơn.|ごくろうさま là lời cấp trên nói với cấp dưới. Nói おつかれさまでした.

office ~ Đồng nghiệp ~ Đồng nghiệp nộp tài liệu trễ, làm chậm phần việc của bạn.
すみません、 しりょう、 まだ できて いなくて。|Xin lỗi, tài liệu tôi vẫn chưa làm xong.
+|おつかれさまです。 なにか てつだえる ことは ありますか。 ごごには ほしいのですが。|Vất vả rồi. Tôi giúp được gì không? Buổi chiều thì tôi cần có.|たすかります。 さんじまでには だします。|Đỡ quá. Ba giờ tôi sẽ nộp.|Hỏi giúp trước rồi nêu hạn cụ thể. Vừa giữ quan hệ vừa giữ tiến độ.
-|また ですか。|Lại nữa à?|…すみません。|…Xin lỗi.|また nhắc lại lỗi cũ. Người nghe chỉ thấy bị mỉa.
-|ひとの めいわくを かんがえて ください。|Hãy nghĩ đến phiền phức của người khác.|…そこまで いわなくても。|…Đâu cần nói đến mức đó.|めいわく nói thẳng mặt là lời buộc tội nặng ở chỗ làm.

shop ~ Khách ngồi bàn bên ~ Trong quán yên tĩnh, người bàn bên gọi điện rất to.
もしもし? うん、 いま カフェ。|A lô? Ừ, đang ở quán cà phê.
+|おそれいりますが、 もう すこし こえを おとして いただけると ありがたいのですが。|Xin lỗi, bạn nói nhỏ hơn một chút thì tôi biết ơn lắm.|あ、 しつれいしました。|A, tôi thất lễ quá.|〜て いただけると ありがたい biến lời nhắc thành lời nhờ. のですが để ngỏ.
-|でんわは そとで おねがいします。|Gọi điện thì xin ra ngoài.|…はあ。|…Ờ.|Có おねがいします nhưng là giọng nhân viên nhắc khách. Khách với khách nghe chướng.
-|うるさくて ほんが よめません。|Ồn quá tôi không đọc sách được.|…すみませんね。|…Xin lỗi nhé.|Nói cảm giác khó chịu của mình trước. Người kia dễ tự ái.`, N1: `
home ~ Khách của gia đình ~ Trong bữa tiệc, người mới gặp hỏi chuyện riêng của bạn.
ごけっこんは まだなんですか。|Bạn vẫn chưa kết hôn à?
+|ごそうぞうに おまかせします。|Tôi để tùy bạn tưởng tượng ạ.|これは しつれいしました。|Tôi thất lễ rồi.|Cười và né bằng câu có sẵn. Người hỏi tự hiểu là không nên hỏi tiếp.
-|よけいな おせわです。|Lo chuyện bao đồng.|…そんな つもりでは。|…Tôi không có ý đó.|Rất nặng. Chỉ dùng khi thật sự muốn cắt đứt.
-|あなたには かんけい ないでしょう。|Không liên quan tới bạn, đúng không.|…すみません。|…Xin lỗi.|あなた với người mới quen đã lạnh, thêm でしょう thành chất vấn.

office ~ Đối tác ~ Bạn cần từ chối một lời đề nghị hợp tác.
ぜひ、 この けんを おひきうけ いただけませんか。|Rất mong bên bạn nhận việc này.
+|せっかくの おはなしですが、 こんかいは みおくらせて いただきます。|Cảm ơn lời đề nghị quý báu, nhưng lần này chúng tôi xin phép không tham gia.|そうですか。 また きかいが あれば、 ぜひ。|Vậy à. Nếu có dịp khác thì rất mong.|せっかく ghi nhận thiện chí. こんかいは để ngỏ lần sau, nhưng ý từ chối vẫn rõ.
-|おことわりします。|Tôi từ chối.|…ずいぶん はっきり おっしゃいますね。|…Bạn nói thẳng quá nhỉ.|Đúng nghĩa nhưng như đóng cửa. Dùng khi bị ép hoặc bị mời chào phiền phức.
-|かんがえて おきます。|Tôi sẽ suy nghĩ.|では、 よい おへんじを おまちして います。|Vậy tôi chờ tin tốt ạ.|Người Nhật thường hiểu đây là từ chối khéo, nhưng cũng có thể hiểu là còn hy vọng. Trong công việc nên nói rõ.

office ~ Trưởng phòng ~ Bạn thấy số liệu sai trong tài liệu sếp vừa làm xong.
よし、 これで しりょうは かんせいだ。|Được, vậy là tài liệu xong.
+|さしでがましいようですが、 さんページの すうじが ことなって いるようです。|Xin phép mạo muội, hình như số liệu ở trang ba bị lệch ạ.|おお、 よく きが ついて くれた。|Ồ, bạn tinh ý đấy.|さしでがましいようですが là câu đệm khi góp ý với cấp trên. ようです giữ thể diện cho họ.
-|ぶちょう、 まちがえて ますよ。|Trưởng phòng, anh nhầm rồi.|…みんなの まえで いわなくても。|…Đâu cần nói trước mặt mọi người.|まちがえて chỉ thẳng vào người. Nên nói về con số, đừng nói về người.
-|ちゃんと かくにんしたんですか。|Anh kiểm tra kỹ chưa đấy?|…ことばに きを つけなさい。|…Cẩn thận lời nói của mình đi.|ちゃんと… したんですか là câu mắng cấp dưới.

home ~ Người nhà ~ Bạn tới lễ tang người thân của đồng nghiệp.
ほんじつは おこし いただき、 ありがとう ございます。|Hôm nay cảm ơn bạn đã tới.
+|この たびは ごしゅうしょうさまで ございます。|Tôi xin chia buồn cùng gia đình.|ごていねいに おそれいります。|Cảm ơn bạn đã chu đáo.|Câu chia buồn chuẩn. Nói nhỏ, ngắn, không hỏi thêm về nguyên nhân.
-|はやく げんきを だして ください。|Mau vui lên nhé.|…はい。|…Vâng.|Có ý tốt, nhưng はやく như giục người ta hết buồn.
-|たびたび たいへんですね。|Liên tục vất vả nhỉ.|…。|…|たびたび, かさねがさね là từ kiêng ở đám tang vì gợi chuyện buồn lặp lại.

office ~ Khách hàng lớn ~ Khách đòi giảm giá quá mức có thể.
もう すこし べんきょうして いただけませんかね。|Bên bạn bớt thêm chút nữa được không?
+|ごようぼうは じゅうぶん りかいして おりますが、 これが せいいっぱいの かかくで ございます。|Chúng tôi rất hiểu yêu cầu của quý khách, nhưng đây là mức giá cố gắng nhất rồi ạ.|そうですか。 では、 その かかくで おねがいします。|Vậy à. Thế thì theo giá đó.|Công nhận yêu cầu rồi mới nêu giới hạn. べんきょうする ở đây là "bớt giá".
-|これいじょうは むりです。|Hơn nữa thì không thể.|…そうですか。 ほかも あたって みます。|…Vậy à. Tôi sẽ hỏi chỗ khác.|むり với khách là đóng cửa. Dùng いたしかねます nếu phải từ chối.
-|うちも あかじなんですよ。|Bên tôi cũng lỗ đây.|…それは そちらの ごじじょうでしょう。|…Đó là chuyện của bên bạn chứ.|Đem khó khăn nội bộ ra than với khách không làm họ thông cảm.

office ~ Cấp dưới ~ Người của bạn vừa mắc lỗi lớn và tự báo với bạn.
わたしの かくにんぶそくで、 ちがう しなものを おくって しまいました。|Do tôi kiểm tra thiếu sót nên đã giao nhầm hàng.
+|すぐに しらせて くれて ありがとう。 まず たいおうを いっしょに かんがえましょう。|Cảm ơn bạn đã báo ngay. Trước hết cùng nghĩ cách xử lý.|…はい。 ありがとうございます。|…Vâng. Tôi cảm ơn ạ.|Ghi nhận việc báo sớm rồi nói bước tiếp theo. Lần sau họ vẫn dám báo.
-|なんで そんな ことに なるんですか。|Sao lại ra nông nỗi đó?|…もうしわけ ありません。|…Tôi xin lỗi.|なんで… んですか nghe như tra hỏi. Người ta chỉ biết xin lỗi, không nói thêm nguyên nhân.
-|もう あなたには まかせられません。|Không thể giao cho bạn được nữa.|…。|…|Phán xét con người ngay lúc nóng. Việc xử lý lỗi bị bỏ quên.`};
  const LV = {}; for (const k in RAW) LV[k] = RAW[k].trim().split("\n\n").map(b => { const L = b.split("\n").map(x => x.trim()), [set, who, ctx] = L[0].split(" ~ "), q = L[1].split("|"); return {set, who, ctx, ja: q[0], vi: q[1], o: L.slice(2).map(x => { const a = x.split("|"); return {ok: a[0] === "+", ja: a[1], vi: a[2], rj: a[3], rv: a[4], why: a[5]}; })}; });
  W.MANNER = LV; W.mannerTexts = () => ["いいかたを くらべる。"].concat(Object.values(LV).flat().flatMap(m => [m.ja, ...m.o.flatMap(x => [x.ja, x.rj])])).filter(t => /[ぁ-んァ-ヶ]/.test(t));
  /* phông nền gọn cho từng nơi */
  const BG = {train: ["#cfe0ea", "#c9ccd0", "#e6e9ea"], home: ["#e3d2b4", "#c6c284", "#ead8b6"], shop: ["#e8d6bc", "#b98a5c", "#f0e2c8"], street: ["#bcd8e6", "#a89a8c", "#c99a72"], door: ["#4a4a68", "#8a8078", "#c8b8a0"], cafe: ["#d9c0a0", "#8a5f42", "#c89a70"], class: ["#dfe6dc", "#b88f62", "#ece4d0"], office: ["#d8e0e6", "#8d9aa4", "#eceff0"]};
  const deco = (S, m) => { const {bx, cy, sp, mx, T, sc} = S, [, fl, wl] = BG[m.set]; sc.add(S.batch((b, D) => { for (let i = 0; i < 10; i++) for (let j = 0; j < 5; j++) bx(b, new T.Color(fl).multiplyScalar(.94 + (i * 3 + j * 5) % 4 * .03), -4.5 + i, -.05, -2.4 + j, .98, .1, .98); bx(b, wl, 0, 2, -2.95, 10, 4.1, .1);
    const win = (x, y, w, h, c) => { bx(b, "#8a6648", x, y, -2.88, w + .14, h + .14, .05); bx(b, c, x, y, -2.85, w, h, .03); bx(b, "#8a6648", x, y, -2.83, .05, h, .03); };
    if (m.set === "train") { for (const x of [-3, 3]) win(x, 1.9, 1.7, 1, "#a9d4ea"); bx(b, "#8f979c", -.62, 1.4, -2.85, 1.18, 2.7, .06); bx(b, "#8f979c", .62, 1.4, -2.85, 1.18, 2.7, .06); bx(b, "#a9d4ea", -.62, 1.9, -2.81, .6, .9, .03); bx(b, "#a9d4ea", .62, 1.9, -2.81, .6, .9, .03); for (const x of [-3, 3]) { bx(b, "#4f8a72", x, .45, -2.5, 1.9, .22, .6); bx(b, "#4f8a72", x, .85, -2.78, 1.9, .6, .14); } cy(b, "#c8ccd0", -1.5, 1.6, -2.1, .03, .03, 3.2, 10); cy(b, "#c8ccd0", 1.5, 1.6, -2.1, .03, .03, 3.2, 10); }
    else if (m.set === "home") { win(-1.9, 1.7, 1.7, 1.3, "#fff6dc"); bx(b, "#7a5236", 1.9, .5, -2.6, 1.7, 1, .5); sp(b, "#d8566a", 1.6, 1.3, -2.6, .13, .13, .13, 10); cy(b, "#6a8a9a", 1.6, 1.12, -2.6, .08, .11, .24, 12); bx(b, "#b8563c", 2.2, 1.2, -2.6, .4, .3, .1); bx(b, "#8a5a38", 0, .36, -1.7, 1.6, .07, .8); for (const s of [-.7, .7]) bx(b, "#6a4028", s, .17, -1.7, .07, .34, .6); }
    else if (m.set === "shop") { for (let r = 0; r < 3; r++) { bx(b, "#8a6040", 0, .7 + r * .7, -2.7, 7, .06, .45); for (let i = 0; i < 14; i++) bx(b, ["#c8503c", "#4f7f9a", "#e0a83c", "#6a8f5c", "#8a5a9a"][(i * 3 + r) % 5], -3.2 + i * .5, .73 + r * .7 + .16, -2.7, .32, .3 + (i + r) % 3 * .05, .26); } }
    else if (m.set === "street") { for (let i = 0; i < 18; i++) for (let j = 0; j < 7; j++) bx(b, new T.Color("#b9805c").multiplyScalar(.86 + (i * 5 + j * 7) % 5 * .05), -4.7 + i * .56 + j % 2 * .28, .15 + j * .28, -2.86, .53, .25, .06); sp(b, "#6a9a58", -2.9, .55, -2.3, .6, .55, .5, 12); sp(b, "#7aa864", 2.9, .5, -2.3, .55, .5, .5, 12); cy(b, "#4a4f55", 2, 1.6, -2.3, .05, .07, 3.2, 10); sp(b, "#ffe9b0", 2, 3.2, -2.3, .17, .17, .17, 12); }
    else if (m.set === "door") { bx(b, "#6a4a34", 0, 1.3, -2.86, 1.3, 2.6, .08); bx(b, "#d8b04a", .48, 1.25, -2.79, .08, .2, .06); D.sg.text("203", .44, .22, mx(0, 2.1, -2.8, 0), {bg: "#f4efe2", fg: "#3a3430"}); win(2.3, 1.7, 1, 1.1, "#ffd890"); win(-2.3, 1.7, 1, 1.1, "#5a6488"); sp(b, "#ffe9b0", 0, 2.85, -2.7, .12, .12, .12, 10); }
    else if (m.set === "cafe") { win(-1.8, 1.8, 2.2, 1.4, "#cfe8f0"); bx(b, "#5e3c26", 1.9, .55, -2.4, 2, 1.1, .6); cy(b, "#3a3432", 2.2, 1.35, -2.4, .18, .2, .5, 14); D.sg.text("カフェ", 1, .36, mx(1.9, 2.4, -2.85, 0), {bg: "#4a2c1c", fg: "#fbe9c8"}); cy(b, "#8a5a38", 0, .74, -1.5, .5, .5, .05, 24); cy(b, "#4a2c1c", 0, .37, -1.5, .05, .05, .74, 10); for (const s of [-.2, .2]) cy(b, "#fbf6ea", s, .81, -1.5, .06, .05, .1, 14); }
    else if (m.set === "class") { bx(b, "#8a6648", 0, 1.9, -2.88, 5, 1.7, .05); bx(b, "#3f6a58", 0, 1.9, -2.85, 4.8, 1.5, .03); D.sg.text("さくぶん", 1.4, .42, mx(-1, 2.2, -2.82, 0), {bg: "#3f6a58", fg: "#fbf6ea"}); bx(b, "#a9744a", 1.7, .55, -2.2, 1.2, 1.1, .6); for (let i = 0; i < 4; i++) bx(b, ["#c8503c", "#4f7f9a", "#e0a83c", "#6a8f5c"][i], 1.6, 1.14 + i * .07, -2.2, .5, .06, .36); }
    else { win(-2.2, 1.9, 2, 1.3, "#bfe0f0"); win(2.2, 1.9, 2, 1.3, "#bfe0f0"); for (const s of [-2.3, 2.3]) { bx(b, "#c9a47a", s, .74, -2, 1.7, .06, .8); bx(b, "#5a6068", s, .37, -2.3, 1.6, .72, .06); bx(b, "#2f3338", s, 1.08, -2.1, .62, .42, .04); bx(b, "#7fb0d0", s, 1.08, -2.07, .56, .36, .01); } bx(b, "#f8f8f4", 0, 1.9, -2.86, 1.6, 1.1, .04); } })); };
  const MOOD = {ok: ["cheer", "#ffe27a"], no: [null, "#8a94a8"]};
  async function one(V, m) { const K = W.kit, {esc, say, u, jaHtml, bindJa} = K, S = W.Stage && W.Stage(V, {bg: BG[m.set][0], sun: [-3, 7, 6], under: "#d0c4b4"}); let him = null, me = null; if (S) { deco(S, m); V.male = K.voice("cx" + m.who); him = S.npc("cx" + m.who, .62, 0, -.6, -.45); me = S.me(-.75, 0, .35, PI * .72); S.shot([.1, 1.75, 5], [0, 1, -.2], innerWidth < innerHeight ? [2.9, 2.2] : [4, 2.3]); }
    const L = u.shuffle(m.o.slice()), used = new Set(); V.yb.innerHTML = `<p style="margin:0 0 10px"><b>${esc(m.ctx)}</b></p><div class="row" style="margin:0"><button class="g" data-n style="flex:1">Bắt đầu</button></div>`; await new Promise(r => V.yb.querySelector("[data-n]").onclick = r); if (V.dead()) return false; if (S) S.do(him, "wave", 1.2);
    for (let first = true; ;) { V.npc([m.ja, m.vi], m.who); let sv = false; const x = await new Promise(res => { V.yb.innerHTML = `<h4><span>${first ? "Bạn nói câu nào?" : "Thử nói cách khác"}</span><span class="hb"><button data-t>Hiện nghĩa</button></span></h4><div data-o></div>`; const box = V.yb.querySelector("[data-o]"); L.forEach(l => { const b = document.createElement("button"); b.className = "opt"; b.disabled = used.has(l); b.innerHTML = `<b lang="ja">${esc(l.ja)}</b><small class="vi" data-m hidden style="display:none">${esc(l.vi)}</small>`; b.onclick = () => res(l); box.append(b); }); V.yb.querySelector("[data-t]").onclick = e => { sv = !sv; e.target.textContent = sv ? "Ẩn nghĩa" : "Hiện nghĩa"; box.querySelectorAll("[data-m]").forEach(z => { z.hidden = !sv; z.style.display = sv ? "block" : "none"; }); }; });
      if (V.dead()) return false; V.yb.innerHTML = `<h4>Bạn nói</h4>${jaHtml(x.ja)}<p class="vi">${esc(x.vi)}</p>`; bindJa(V.yb); say(x.ja); const wait = async () => { for (let i = 0; i < 40 && !V.dead(); i++) { await new Promise(r => setTimeout(r, 200)); if (i > 4 && !(K.JP.speech.busy && K.JP.speech.busy())) break; } }; if (S) S.do(me, "wave", .7); await wait(); if (V.dead()) return false;
      V.npc([x.rj, x.rv], m.who); if (S) { const P = S.V3(.62, 1.75, -.6); if (x.ok) { /office|door|class/.test(m.set) || m.who === "Người nhà" ? S.bow(him, 1) : S.do(him, "cheer", 1.5); if (m.who !== "Người nhà") S.shine(P); W.sfx && W.sfx("arrive"); } else { S.puff(P, MOOD.no[1], {n: 9, r: .22, up: .25, size: .2, op: .5, life: 1.3}); W.sfx && W.sfx("drop"); S.amb(.72); S.face(him, .95, .5); S.slip(him.g, [.86, 0, -.85], .5); } }
      V.yb.innerHTML = `<h4>${x.ok ? "Nói vậy là êm" : "Người ta khựng lại"}</h4><p style="margin:0 0 6px"><b lang="ja">${esc(x.ja)}</b></p><p style="margin:0 0 10px">${esc(x.why)}</p><div class="row" style="margin:0"><button data-s>Nghe lại</button><button class="g" data-n style="flex:1">${x.ok ? "Tiếp" : "Nói lại cách khác"}</button></div>`; V.yb.querySelector("[data-s]").onclick = () => say(x.ja); await new Promise(r => V.yb.querySelector("[data-n]").onclick = r); if (V.dead()) return false; if (x.ok) { await V.said(x.ja, x.vi, "Xong"); break; } used.add(x); first = false; if (S) { S.amb(1); S.face(him, -.45, .5); S.slip(him.g, [.62, 0, -.6], .5); } }
    if (V.dead()) return false; if (S) { S.close(); V.S = null; } return true; }
  /* chơi 2 tình huống của cấp đang học, ưu tiên cái chưa gặp */
  W.manner = async V => { const K = W.kit, lv = K.JP.lv.cur(), L = LV[lv] || LV.N5, st = K.st, seen = st.mn = st.mn || {}, id = m => lv + L.indexOf(m), P = K.u.shuffle(L.slice()).sort((a, b) => (seen[id(a)] || 0) - (seen[id(b)] || 0)).slice(0, 2); for (const m of P) { if (!await one(V, m)) return; seen[id(m)] = (seen[id(m)] || 0) + 1; K.save(); } };
  W.mannerOne = one;
})();
