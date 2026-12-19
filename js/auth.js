/* ============================================================
   ORGANIC MART — auth.js
   Login tabs, password visibility toggle, signup password
   strength meter + confirm-match validation, submit animation.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Tabs (login page) ---------- */
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      tabBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
      document.querySelector(`[data-panel="${btn.dataset.tab}"]`)?.classList.add("active");
    });
  });

  /* ---------- Password show/hide ---------- */
  document.querySelectorAll(".toggle-pw").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = btn.previousElementSibling;
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.textContent = show ? "Hide" : "Show";
    });
  });

  /* ---------- Password strength (signup) ---------- */
  const pwInput = document.getElementById("signupPassword");
  const strengthBar = document.querySelector("[data-strength]");
  pwInput?.addEventListener("input", () => {
    const val = pwInput.value;
    let score = 0;
    if (val.length >= 8) score++;
    if (/[A-Z]/.test(val) && /[0-9]/.test(val)) score++;
    if (/[^A-Za-z0-9]/.test(val) && val.length >= 10) score++;
    strengthBar.classList.remove("weak", "medium", "strong");
    if (val.length === 0) return;
    strengthBar.classList.add(score <= 1 ? "weak" : score === 2 ? "medium" : "strong");
  });

  /* ---------- Confirm password match ---------- */
  const confirmInput = document.getElementById("confirmPassword");
  const matchError = document.querySelector("[data-match-error]");
  function checkMatch() {
    if (!confirmInput.value) { matchError?.classList.remove("show"); return; }
    const mismatch = pwInput.value !== confirmInput.value;
    matchError?.classList.toggle("show", mismatch);
    confirmInput.classList.toggle("invalid", mismatch);
  }
  confirmInput?.addEventListener("input", checkMatch);
  pwInput?.addEventListener("input", checkMatch);

  /* ---------- Submit handling (no real backend — demo flow) ---------- */
  function fakeSubmit(form, redirectTo, successMsg) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        showToast("Please fill in all required fields", "error");
        return;
      }
      const btn = form.querySelector(".auth-submit");
      btn.classList.add("loading");
      setTimeout(() => {
        showToast(successMsg, "success");
        window.location.href = redirectTo;
      }, 900);
    });
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) fakeSubmit(loginForm, "index.html", "Welcome back!");

  const signupForm = document.getElementById("signupForm");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      if (pwInput.value !== confirmInput.value) {
        e.preventDefault();
        checkMatch();
        showToast("Passwords don't match", "error");
        return;
      }
    });
    fakeSubmit(signupForm, "index.html", "Account created — welcome to Organic Mart!");
  }
});
