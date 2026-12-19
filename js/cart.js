/* ============================================================
   ORGANIC MART — cart.js
   Handles: quantity steppers with live price recalculation,
   add-to-cart, cart state (localStorage), cart badge count,
   cart page rendering + totals.
   ============================================================ */

const OrganicCart = (() => {
  const STORAGE_KEY = "organicmart_cart";

  function getCart() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    refreshBadges();
    window.dispatchEvent(new CustomEvent("organic-cart-updated"));
  }

  function addItem(item) {
    // item: { id, name, price, image, qty }
    const cart = getCart();
    const existing = cart.find(i => i.id === item.id);
    if (existing) existing.qty += item.qty;
    else cart.push(item);
    saveCart(cart);
  }

  function updateQty(id, qty) {
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty = Math.max(1, qty);
    saveCart(cart);
  }

  function removeItem(id) {
    saveCart(getCart().filter(i => i.id !== id));
  }

  function totalCount() {
    return getCart().reduce((sum, i) => sum + i.qty, 0);
  }

  function totalPrice() {
    return getCart().reduce((sum, i) => sum + i.qty * i.price, 0);
  }

  function refreshBadges() {
    document.querySelectorAll(".cart-badge").forEach(badge => {
      const count = totalCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? "grid" : "none";
      badge.classList.remove("bump");
      requestAnimationFrame(() => badge.classList.add("bump"));
    });
  }

  return { getCart, saveCart, addItem, updateQty, removeItem, totalCount, totalPrice, refreshBadges };
})();
window.OrganicCart = OrganicCart;

/* ============================================================
   Quantity stepper + live price calculation
   Attach to any product card / detail page that has:
   .qty-stepper containing [data-step="-1"], .qty-value, [data-step="1"]
   and a sibling [data-unit-price] + [data-line-total] + [data-add-to-cart]
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {

  document.querySelectorAll("[data-product-card]").forEach(card => {
    const unitPrice = parseFloat(card.dataset.price);
    const qtyValue = card.querySelector(".qty-value");
    const lineTotal = card.querySelector("[data-line-total]");
    const decBtn = card.querySelector('[data-step="-1"]');
    const incBtn = card.querySelector('[data-step="1"]');
    const addBtn = card.querySelector("[data-add-to-cart]");
    const minQty = parseInt(card.dataset.minQty || "1", 10);
    const maxQty = parseInt(card.dataset.maxQty || "20", 10);

    // Inline card quantity pill for FreshMart-style cards without .qty-stepper
    let inlineQtyEl = null;
    if (!qtyValue && addBtn) {
      inlineQtyEl = document.createElement("div");
      inlineQtyEl.className = "fm-card-qty";
      inlineQtyEl.style.display = "none";
      inlineQtyEl.innerHTML = `
        <button type="button" data-card-dec aria-label="Decrease quantity">−</button>
        <span data-card-qty-label>1 in Cart</span>
        <button type="button" data-card-inc aria-label="Increase quantity">+</button>
      `;
      addBtn.insertAdjacentElement("afterend", inlineQtyEl);

      inlineQtyEl.querySelector("[data-card-dec]").addEventListener("click", () => {
        const current = OrganicCart.getCart().find(i => i.id === card.dataset.id);
        if (!current) return;
        if (current.qty <= 1) {
          OrganicCart.removeItem(card.dataset.id);
        } else {
          OrganicCart.updateQty(card.dataset.id, current.qty - 1);
        }
      });

      inlineQtyEl.querySelector("[data-card-inc]").addEventListener("click", () => {
        const current = OrganicCart.getCart().find(i => i.id === card.dataset.id);
        if (!current) return;
        OrganicCart.updateQty(card.dataset.id, Math.min(maxQty, current.qty + 1));
      });
    }

    function syncInlineCardState() {
      if (!inlineQtyEl || !addBtn) return;
      const inCart = OrganicCart.getCart().find(i => i.id === card.dataset.id);
      if (inCart && inCart.qty > 0) {
        addBtn.style.display = "none";
        inlineQtyEl.style.display = "flex";
        inlineQtyEl.querySelector("[data-card-qty-label]").textContent = `${inCart.qty} in Cart`;
      } else {
        addBtn.style.display = "";
        inlineQtyEl.style.display = "none";
      }
    }

    function render() {
      if (!qtyValue) return;
      const qty = parseInt(qtyValue.textContent, 10);
      if (lineTotal) lineTotal.textContent = `₹${(qty * unitPrice).toFixed(0)}`;
    }

    decBtn?.addEventListener("click", () => {
      if (!qtyValue) return;
      const qty = Math.max(minQty, parseInt(qtyValue.textContent, 10) - 1);
      qtyValue.textContent = qty;
      pulse(qtyValue);
      render();
    });

    incBtn?.addEventListener("click", () => {
      if (!qtyValue) return;
      const qty = Math.min(maxQty, parseInt(qtyValue.textContent, 10) + 1);
      qtyValue.textContent = qty;
      pulse(qtyValue);
      render();
    });

    addBtn?.addEventListener("click", () => {
      const qty = qtyValue ? parseInt(qtyValue.textContent, 10) : 1;
      const thumbImg = card.querySelector(".product-thumb img")?.getAttribute("src") || "";
      OrganicCart.addItem({
        id: card.dataset.id,
        name: card.dataset.name,
        price: unitPrice,
        image: card.dataset.image || thumbImg,
        qty
      });
      showToast(`${card.dataset.name} added to cart`, "success");
      addBtn.classList.add("added");
      setTimeout(() => addBtn.classList.remove("added"), 700);
    });

    window.addEventListener("organic-cart-updated", syncInlineCardState);
    syncInlineCardState();
    render();
  });

  function pulse(el) {
    el.classList.remove("pulse");
    requestAnimationFrame(() => el.classList.add("pulse"));
  }

  /* ---------- Cart page rendering ---------- */
  const cartTableBody = document.querySelector("[data-cart-body]");
  if (cartTableBody) renderCartPage();

  function renderCartPage() {
    const cart = OrganicCart.getCart();
    const emptyState = document.querySelector("[data-cart-empty]");
    const tableWrap = document.querySelector("[data-cart-table-wrap]");

    if (cart.length === 0) {
      if (emptyState) emptyState.style.display = "flex";
      if (tableWrap) tableWrap.style.display = "none";
      return;
    }
    if (emptyState) emptyState.style.display = "none";
    if (tableWrap) tableWrap.style.display = "block";

    cartTableBody.innerHTML = cart.map(item => `
      <tr data-row="${item.id}">
        <td class="cart-product">
          <div class="img-frame cart-thumb"><img src="${item.image}" alt="${item.name}"></div>
          <span>${item.name}</span>
        </td>
        <td class="mono">₹${item.price.toFixed(0)}</td>
        <td>
          <div class="qty-stepper" data-row-stepper="${item.id}">
            <button data-cart-step="-1" aria-label="Decrease quantity">−</button>
            <span class="qty-value mono">${item.qty}</span>
            <button data-cart-step="1" aria-label="Increase quantity">+</button>
          </div>
        </td>
        <td class="mono" data-row-total>₹${(item.qty * item.price).toFixed(0)}</td>
        <td><button class="icon-btn" data-cart-remove="${item.id}" aria-label="Remove item">✕</button></td>
      </tr>
    `).join("");

    bindCartRowEvents();
    updateCartTotals();
  }

  function bindCartRowEvents() {
    document.querySelectorAll("[data-cart-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        const row = btn.closest("tr");
        const id = row.dataset.row;
        const qtyEl = row.querySelector(".qty-value");
        const delta = parseInt(btn.dataset.cartStep, 10);
        let qty = parseInt(qtyEl.textContent, 10) + delta;
        qty = Math.max(1, qty);
        qtyEl.textContent = qty;
        OrganicCart.updateQty(id, qty);
        const item = OrganicCart.getCart().find(i => i.id === id);
        row.querySelector("[data-row-total]").textContent = `₹${(qty * item.price).toFixed(0)}`;
        updateCartTotals();
      });
    });
    document.querySelectorAll("[data-cart-remove]").forEach(btn => {
      btn.addEventListener("click", () => {
        const row = btn.closest("tr");
        row.style.transition = "opacity 0.3s, transform 0.3s";
        row.style.opacity = "0";
        row.style.transform = "translateX(20px)";
        setTimeout(() => {
          OrganicCart.removeItem(btn.dataset.cartRemove);
          renderCartPage();
          showToast("Item removed from cart", "error");
        }, 280);
      });
    });
  }

  function updateCartTotals() {
    const subtotal = OrganicCart.totalPrice();
    const deliveryFee = subtotal > 999 || subtotal === 0 ? 0 : 49;
    const grandTotal = subtotal + deliveryFee;
    const subtotalEl = document.querySelector("[data-subtotal]");
    const deliveryEl = document.querySelector("[data-delivery]");
    const grandEl = document.querySelector("[data-grand-total]");
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(0)}`;
    if (deliveryEl) deliveryEl.textContent = deliveryFee === 0 ? "Free" : `₹${deliveryFee}`;
    if (grandEl) grandEl.textContent = `₹${grandTotal.toFixed(0)}`;
  }
});
