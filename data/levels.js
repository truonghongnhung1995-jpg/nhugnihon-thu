/* Khung cấp độ dùng chung một Sakura-machi. Cấp có status "open" đã có nội dung; cấp "planned" là khung có sẵn, CHƯA có nội dung.
   support: mức hỗ trợ mặc định của cấp (romaji, nghĩa tiếng Việt, gợi ý). Người học luôn bật lại được.
   areas: phần mở rộng dự kiến của từng khu; nơi mới khai báo trong world3d/places.js bằng trường cấp độ, không tạo thế giới mới. */
JP.data.levels = [
  {id: "N5", status: "open", support: {romaji: "always", vi: "tap", hint: true}, talk: "Câu ngắn, thể lịch sự です, ます, nói chậm.", areas: {}},
  {id: "N4", status: "open", support: {romaji: "new", vi: "tap", hint: true}, talk: "Câu nối bằng て, たら, から; bắt đầu có thể thường với bạn bè.",
    areas: {plaza: "Hẹn bạn, rủ rê, từ chối khéo", maingoi: "Thuê nhà, đổ rác đúng ngày, sửa đồ hỏng", huongvi: "Đặt bàn, dị ứng món ăn, đổi trả hàng", ga: "Lỡ tàu, quên đồ, mua vé tháng", congso: "Phỏng vấn làm thêm, xin nghỉ", thaoduoc: "Kể triệu chứng, đặt lịch khám", thapchu: "Đọc thông báo ngắn, làm thẻ thư viện", doiden: "Chuẩn bị lễ hội, tục lệ năm mới"}},
  {id: "N3", status: "planned", support: {romaji: "off", vi: "tap", hint: true}, talk: "Tốc độ gần tự nhiên, có nói tắt và lảng tránh.",
    areas: {plaza: "Hoạt động tình nguyện", maingoi: "Phàn nàn hàng xóm một cách lịch sự", huongvi: "Phục vụ khách khó tính", ga: "Đổi lịch trình vì bão", congso: "Họp nhóm, nhận việc qua điện thoại", thaoduoc: "Bảo hiểm và giấy tờ viện", thapchu: "Đọc báo có furigana", doiden: "Chuyện cổ và di tích"}},
  {id: "N2", status: "planned", support: {romaji: "off", vi: "ask", hint: false}, talk: "Tốc độ tự nhiên, kính ngữ trong công việc.",
    areas: {congso: "Thư công việc, thương lượng", thapchu: "Bài xã luận, so sánh ý kiến", plaza: "Tranh luận việc của thị trấn"}},
  {id: "N1", status: "planned", support: {romaji: "off", vi: "ask", hint: false}, talk: "Ẩn ý, thành ngữ, phương ngữ nhẹ của cư dân.",
    areas: {thapchu: "Văn chương và phê bình", doiden: "Lịch sử, tư tưởng", congso: "Thuyết trình, đàm phán"}}
];
JP.levels = (() => {
  const L = JP.data.levels, open = () => L.filter(x => x.status === "open"), rank = id => L.findIndex(x => x.id === id);
  /* Cấp cao nhất đang mở; nội dung không ghi cấp được hiểu là N5 */
  const current = () => open().slice(-1)[0], allows = lv => { const r = rank(lv || "N5"); return r >= 0 && r <= rank(current().id); };
  return {list: L, open, current, rank, allows};
})();
