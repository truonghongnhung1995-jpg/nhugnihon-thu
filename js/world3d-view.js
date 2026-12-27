/* Màn hình thế giới 3D: chạy trong khung riêng (world3d/index.html) để rời màn là giải phóng toàn bộ bộ nhớ đồ họa.
   Dữ liệu học dùng chung qua window.JP của trang này, không có kho thứ hai. Thời gian ở đây chỉ là đi chơi, không cộng phút học. */
JP.views.world3d = root => {
  if (JP.timer) JP.timer.set(null);
  root.innerHTML = `<h1 class="muted small">Sakura-machi</h1>`; document.querySelectorAll("iframe.w3d").forEach(x => x.remove());
  const f = document.createElement("iframe"); f.className = "w3d"; f.src = "world3d/index.html"; f.title = "Thế giới 3D Sakura-machi"; f.allow = "microphone; autoplay; fullscreen"; document.body.append(f);
  document.body.classList.add("w3d-on"); f.onload = () => { try { f.contentWindow.focus(); } catch (e) {} };
  const leave = () => { if ((location.hash.replace(/^#\/?/, "") || "home").split("/")[0] === "world3d") return; window.removeEventListener("hashchange", leave); f.remove(); document.body.classList.remove("w3d-on"); };
  window.addEventListener("hashchange", leave);
  /* Nút Thoát trong khung gọi hàm này: chính trang ngoài gỡ khung và đổi trang, vì trình duyệt có thể chặn khung con đổi địa chỉ trang mẹ */
  JP.exit3d = h => setTimeout(() => {
    f.remove(); document.body.classList.remove("w3d-on");
    try { location.hash = "#" + h; } catch (e) {}
    setTimeout(() => { if (/^#\/?world3d/.test(location.hash) && !document.querySelector("iframe.w3d")) { window.removeEventListener("hashchange", leave); JP.views.home(root); } }, 250);
  }, 0);
};
