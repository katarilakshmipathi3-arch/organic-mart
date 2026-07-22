/* ============================================================
   ORGANIC MART — contact.js
   Star rating selector + feedback form submit -> success swap.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const stars = document.querySelectorAll("#starRating button");
  const ratingValue = document.getElementById("ratingValue");

  function setStars(value) {
    stars.forEach(s => s.classList.toggle("filled", parseInt(s.dataset.star, 10) <= value));
  }

  stars.forEach(star => {
    star.addEventListener("click", () => {
      const value = parseInt(star.dataset.star, 10);
      ratingValue.value = value;
      setStars(value);
    });
    star.addEventListener("mouseenter", () => setStars(parseInt(star.dataset.star, 10)));
    star.addEventListener("mouseleave", () => setStars(parseInt(ratingValue.value, 10)));
  });

  const form = document.getElementById("feedbackForm");
  const success = document.getElementById("feedbackSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      showToast("Please fill in all required fields", "error");
      return;
    }
    const btn = form.querySelector(".feedback-submit");
    btn.classList.add("loading");
    setTimeout(() => {
      form.style.display = "none";
      success.classList.add("show");
      showToast("Feedback sent — thank you!", "success");
    }, 800);
  });
});
