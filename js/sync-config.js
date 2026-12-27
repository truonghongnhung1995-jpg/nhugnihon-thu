/* Đồng bộ online (Firebase, gói miễn phí Spark), dùng chung dự án với app cũ nhưng lưu ở ngăn riêng (xem js/sync.js).
   Các giá trị này không phải mật khẩu: Firebase cho phép để công khai trong mã web, dữ liệu được bảo vệ bằng Rules
   (mỗi người chỉ đọc và ghi được dữ liệu của chính mình). */
JP.syncConfig = window.NHUG_PREVIEW ? null : {
  apiKey: "AIzaSyBhH9vviujK9vuD8u3gaVxxkmBUyT13GXU",
  authDomain: "nhugnihon.firebaseapp.com",
  projectId: "nhugnihon",
  appId: "1:315805266373:web:347e10322006df8b975bac"
};
