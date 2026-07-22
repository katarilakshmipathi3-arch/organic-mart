/* ============================================================
   ORGANIC MART — product.js
   Gallery thumbnail switching + nutrition/sourcing/reviews tabs.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Gallery ---------- */
  const mainImg = document.getElementById("galleryMain");
  document.querySelectorAll(".thumb").forEach(thumb => {
    thumb.addEventListener("click", () => {
      document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      mainImg.style.opacity = "0";
      setTimeout(() => {
        mainImg.src = thumb.dataset.img;
        mainImg.style.opacity = "1";
      }, 180);
    });
  });

  /* ---------- Info tabs ---------- */
  const tabBtns = document.querySelectorAll(".info-tab-buttons .tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".info-tabs .tab-panel").forEach(p => p.classList.remove("active"));
      document.querySelector(`.info-tabs [data-panel="${btn.dataset.tab}"]`)?.classList.add("active");
    });
  });
});
