/* ============================================================
   ORGANIC MART — thankyou.js
   Clears the cart (order placed) and fires a small confetti burst.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Order is "placed" — clear the cart
  localStorage.setItem("organicmart_cart", JSON.stringify([]));
  if (window.OrganicCart) OrganicCart.refreshBadges();

  const layer = document.getElementById("confettiLayer");
  const colors = ["#4C7C3F", "#E8A33D", "#D1492F", "#6FA058"];
  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.animationDelay = `${Math.random() * 0.6}s`;
    piece.style.animationDuration = `${2 + Math.random() * 1.5}s`;
    layer.appendChild(piece);
  }
});
