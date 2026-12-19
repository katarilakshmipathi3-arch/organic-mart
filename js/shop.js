/* ============================================================
   ORGANIC MART — shop.js
   Divided category sections matching homepage counts (23, 18, 8, 12, 9, 13)
   with studio white-background cards, filtering, sorting, and search.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const SECTIONS = [
    {
      key: "vegetables",
      title: "Fresh Vegetables",
      items: [
        { id: "cauliflower", name: "Cauliflower — 1 piece", price: 45, img: "images/fp-cauliflower.jpg", sale: true },
        { id: "red-tomatoes", name: "Organic Red Tomatoes — 500g", price: 38, img: "images/fp-tomatoes.jpg", sale: false },
        { id: "carrots", name: "Farm Fresh Carrots — 500g", price: 44, img: "images/fp-carrots.jpg", sale: false },
        { id: "spinach", name: "Fresh Green Spinach — 250g", price: 28, img: "images/fp-spinach.jpg", sale: false },
        { id: "potatoes", name: "Organic Potatoes — 1kg", price: 48, img: "images/fp-potatoes.jpg", sale: false },
        { id: "red-onions", name: "Red Onions — 1kg", price: 52, img: "images/fp-potatoes.jpg", sale: false },
        { id: "lady-finger", name: "Lady Finger (Okra) — 500g", price: 49, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "bell-peppers", name: "Sweet Bell Peppers — 500g", price: 85, img: "images/story-crate.jpg", sale: true },
        { id: "bottle-gourd", name: "Bottle Gourd (Lauki) — 1 pc", price: 35, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "ridge-gourd", name: "Ridge Gourd (Turai) — 500g", price: 42, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "bitter-gourd", name: "Bitter Gourd (Karela) — 500g", price: 46, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "brinjal", name: "Purple Brinjal — 500g", price: 39, img: "images/story-crate.jpg", sale: false },
        { id: "green-peas", name: "Fresh Green Peas — 500g", price: 75, img: "images/fp-spinach.jpg", sale: false },
        { id: "french-beans", name: "French Beans — 500g", price: 58, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "cucumber", name: "English Cucumber — 500g", price: 36, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "broccoli", name: "Broccoli Florets — 300g", price: 79, img: "images/fp-cauliflower.jpg", sale: true },
        { id: "cabbage", name: "Green Cabbage — 1 piece", price: 34, img: "images/fp-cauliflower.jpg", sale: false },
        { id: "beetroot", name: "Organic Beetroot — 500g", price: 42, img: "images/fp-carrots.jpg", sale: false },
        { id: "radish", name: "White Radish (Mooli) — 500g", price: 30, img: "images/fp-carrots.jpg", sale: false },
        { id: "cluster-beans", name: "Cluster Beans (Gawar) — 500g", price: 48, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "drumsticks", name: "Fresh Drumsticks — 250g", price: 32, img: "images/fresh-veg-basket.jpg", sale: false },
        { id: "sweet-corn", name: "Sweet Corn — 2 pieces", price: 50, img: "images/story-crate.jpg", sale: false },
        { id: "coriander", name: "Fresh Coriander — 100g", price: 18, img: "images/fp-spinach.jpg", sale: false }
      ]
    },
    {
      key: "fruits",
      title: "Fruits",
      items: [
        { id: "apple-shimla", name: "Organic Shimla Apples — 1kg", price: 199, img: "images/fp-apple.jpg", sale: true },
        { id: "banana", name: "Fresh Bananas — 1 dozen", price: 59, img: "images/fp-banana.jpg", sale: false },
        { id: "grapes", name: "Seedless Green Grapes — 500g", price: 120, img: "images/fp-grapes.jpg", sale: false },
        { id: "mango", name: "Fresh Alphonso Mangoes — 6 pcs", price: 349, img: "images/cat-seasonal-cutout.jpg", sale: false },
        { id: "strawberries", name: "Organic Strawberries — 250g", price: 149, img: "images/fp-strawberries.jpg", sale: true },
        { id: "oranges", name: "Nagpur Oranges — 1kg", price: 110, img: "images/fp-oranges.jpg", sale: false },
        { id: "pomegranate", name: "Sweet Pomegranates — 1kg", price: 185, img: "images/fp-pomegranate.jpg", sale: false },
        { id: "papaya", name: "Ripe Papaya — 1 piece", price: 65, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "kiwi", name: "Imported Kiwi — 3 pieces", price: 135, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "pineapple", name: "Fresh Pineapple — 1 piece", price: 89, img: "images/fp-pineapple.jpg", sale: false },
        { id: "watermelon", name: "Kiran Watermelon — 1 piece", price: 75, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "muskmelon", name: "Sweet Muskmelon — 1 piece", price: 68, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "guava", name: "Allahabad Guava — 500g", price: 55, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "custard-apple", name: "Custard Apple — 500g", price: 95, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "sapota", name: "Sapota (Chikoo) — 500g", price: 62, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "mosambi", name: "Sweet Lime (Mosambi) — 1kg", price: 90, img: "images/fp-oranges.jpg", sale: false },
        { id: "fresh-figs", name: "Fresh Figs (Anjeer) — 250g", price: 165, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "dragon-fruit", name: "Pink Dragon Fruit — 1 piece", price: 129, img: "images/cat-fruits-cutout.jpg", sale: true }
      ]
    },
    {
      key: "dairy",
      title: "Dairy & Eggs",
      items: [
        { id: "cow-milk", name: "Fresh A2 Cow Milk — 1L", price: 89, img: "images/fp-milk.jpg", sale: false },
        { id: "eggs", name: "Farm Eggs (Tray of 12)", price: 110, img: "images/fp-eggs.jpg", sale: false },
        { id: "paneer", name: "Fresh Malai Paneer — 200g", price: 115, img: "images/cat-dairy-cutout.jpg", sale: false },
        { id: "a2-ghee", name: "A2 Cultured Ghee — 250ml", price: 420, img: "images/cat-dairy-cutout.jpg", sale: true },
        { id: "curd", name: "Farm Fresh Curd — 400g", price: 55, img: "images/fp-milk.jpg", sale: false },
        { id: "white-butter", name: "Unsalted White Butter — 200g", price: 165, img: "images/cat-dairy-cutout.jpg", sale: false },
        { id: "buttermilk", name: "Spiced Buttermilk — 500ml", price: 40, img: "images/fp-milk.jpg", sale: false },
        { id: "brown-eggs-6", name: "Free-Range Eggs (Pack of 6)", price: 62, img: "images/fp-eggs.jpg", sale: false }
      ]
    },
    {
      key: "grains",
      title: "Grains & Pulses",
      items: [
        { id: "brown-rice", name: "Organic Brown Rice — 1kg", price: 135, img: "images/cat-grains-cutout.jpg", sale: false },
        { id: "moong-dal", name: "Organic Moong Dal — 1kg", price: 145, img: "images/fp-moongdal.jpg", sale: true },
        { id: "sonamasuri", name: "Sonamasuri Rice — 1kg", price: 98, img: "images/cat-grains-cutout.jpg", sale: false },
        { id: "toor-dal", name: "Unpolished Toor Dal — 1kg", price: 168, img: "images/fp-moongdal.jpg", sale: false },
        { id: "chana-dal", name: "Organic Chana Dal — 1kg", price: 125, img: "images/fp-moongdal.jpg", sale: false },
        { id: "urad-dal", name: "Whole Urad Dal — 1kg", price: 158, img: "images/cat-grains-cutout.jpg", sale: false },
        { id: "masoor-dal", name: "Red Masoor Dal — 1kg", price: 132, img: "images/fp-moongdal.jpg", sale: false },
        { id: "rolled-oats", name: "Rolled Oats — 500g", price: 115, img: "images/cat-grains-cutout.jpg", sale: false },
        { id: "foxtail-millet", name: "Foxtail Millet — 500g", price: 88, img: "images/cat-grains-cutout.jpg", sale: false },
        { id: "ragi-flour", name: "Stone-Ground Ragi Flour — 1kg", price: 92, img: "images/cat-grains-cutout.jpg", sale: false },
        { id: "besan", name: "Organic Chana Besan — 500g", price: 78, img: "images/fp-moongdal.jpg", sale: false },
        { id: "kabuli-chana", name: "Kabuli Chana — 500g", price: 96, img: "images/cat-grains-cutout.jpg", sale: false }
      ]
    },
    {
      key: "spices",
      title: "Spices & Masala",
      items: [
        { id: "cumin-seeds", name: "Cumin Seeds (Jeera) — 200g", price: 95, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "garlic", name: "Organic Garlic — 250g", price: 65, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "turmeric", name: "Salem Turmeric Powder — 200g", price: 85, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "chilli-powder", name: "Guntur Chilli Powder — 200g", price: 92, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "coriander-seeds", name: "Coriander Seeds — 200g", price: 68, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "black-pepper", name: "Malabar Black Pepper — 100g", price: 145, img: "images/cat-spices-cutout.jpg", sale: true },
        { id: "cardamom", name: "Green Cardamom — 50g", price: 175, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "cinnamon", name: "Ceylon Cinnamon Sticks — 100g", price: 118, img: "images/cat-spices-cutout.jpg", sale: false },
        { id: "mustard-seeds", name: "Black Mustard Seeds — 200g", price: 48, img: "images/cat-spices-cutout.jpg", sale: false }
      ]
    },
    {
      key: "seasonal",
      title: "Seasonal Picks",
      items: [
        { id: "kesar-mango", name: "Gir Kesar Mangoes — 1kg", price: 299, img: "images/cat-seasonal-cutout.jpg", sale: true },
        { id: "jamun", name: "Fresh Black Jamun — 250g", price: 95, img: "images/cat-fruits-cutout.jpg", sale: false },
        { id: "lychee", name: "Muzaffarpur Lychee — 500g", price: 155, img: "images/fp-lychee.jpg", sale: false },
        { id: "amla", name: "Fresh Organic Amla — 500g", price: 52, img: "images/fp-amla.jpg", sale: false },
        { id: "tender-coconut", name: "Tender Coconut — 1 piece", price: 48, img: "images/fp-coconut.jpg", sale: false },
        { id: "raw-mango", name: "Raw Green Mango — 500g", price: 45, img: "images/cat-seasonal-cutout.jpg", sale: false },
        { id: "cherry-tomatoes", name: "Heirloom Cherry Tomatoes — 250g", price: 68, img: "images/fp-tomatoes.jpg", sale: true },
        { id: "baby-spinach", name: "Tender Baby Spinach — 200g", price: 42, img: "images/fp-spinach.jpg", sale: false },
        { id: "baby-carrots", name: "Sweet Baby Carrots — 250g", price: 54, img: "images/fp-carrots.jpg", sale: false },
        { id: "blood-oranges", name: "Seasonal Oranges — 1kg", price: 125, img: "images/fp-oranges.jpg", sale: false },
        { id: "himachal-apples", name: "Kinnaur Apples — 1kg", price: 220, img: "images/fp-apple.jpg", sale: false },
        { id: "yelakki-banana", name: "Yelakki Bananas — 500g", price: 58, img: "images/fp-banana.jpg", sale: false },
        { id: "veg-sampler", name: "Harvest Veg Sampler Box", price: 185, img: "images/story-crate.jpg", sale: false }
      ]
    }
  ];

  const container = document.getElementById("catalogSections");
  const noResults = document.getElementById("noResults");
  const searchInput = document.getElementById("shopSearch");
  const resetFromEmpty = document.getElementById("resetFromEmpty");
  const tabBtns = document.querySelectorAll(".shop-tab");
  const showAllBtn = document.getElementById("showAllTabsBtn");

  // Render divided category sections with studio white-background cards
  SECTIONS.forEach((sec) => {
    const sectionEl = document.createElement("section");
    sectionEl.className = "shop-cat-section";
    sectionEl.dataset.sectionCat = sec.key;

    const head = document.createElement("div");
    head.className = "shop-cat-head";
    head.innerHTML = `<h2>${sec.title}</h2><span class="shop-cat-count">${sec.items.length} Products &rsaquo;</span>`;

    const grid = document.createElement("div");
    grid.className = "shop-cat-grid";

    sec.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "product-card";
      card.setAttribute("data-product-card", "");
      card.dataset.id = item.id;
      card.dataset.name = item.name;
      card.dataset.price = String(item.price);
      card.dataset.cat = sec.key;
      card.dataset.sale = String(item.sale);
      card.dataset.minQty = "1";
      card.dataset.maxQty = "10";

      card.innerHTML = `
        <div class="product-thumb">
          <img src="${item.img}" alt="${item.name}" loading="lazy">
        </div>
        <h3 class="product-name">${item.name}</h3>
        <p class="product-cat">Local Farmers</p>
        <div class="price-row">
          <span class="price-current" data-line-total>₹${item.price}</span>
        </div>
        <button class="btn fm-add-btn add-btn" data-add-to-cart>+ Add to Cart</button>
      `;
      grid.appendChild(card);
    });

    sectionEl.appendChild(head);
    sectionEl.appendChild(grid);
    container.appendChild(sectionEl);
  });

  // Active tab: URL ?cat= param or default to "vegetables" (first category with 23 items)
  const urlCat = new URLSearchParams(window.location.search).get("cat");
  let activeTab = urlCat && SECTIONS.some((s) => s.key === urlCat) ? urlCat : "vegetables";

  function updateTabUI() {
    tabBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === activeTab);
    });
    showAllBtn?.classList.toggle("active", activeTab === "all");
  }

  function applyFilters() {
    const query = (searchInput?.value || "").trim().toLowerCase();
    const activeCats = activeTab === "all" || query ? SECTIONS.map((s) => s.key) : [activeTab];

    let totalVisible = 0;
    const sectionEls = container.querySelectorAll(".shop-cat-section");

    sectionEls.forEach((secEl) => {
      const secCat = secEl.dataset.sectionCat;
      const catEnabled = activeCats.includes(secCat);
      const cards = secEl.querySelectorAll(".product-card");
      let secVisible = 0;

      cards.forEach((card) => {
        const name = card.dataset.name.toLowerCase();
        const visible = catEnabled && (!query || name.includes(query));

        card.style.display = visible ? "" : "none";
        if (visible) {
          secVisible++;
          totalVisible++;
        }
      });

      secEl.style.display = secVisible > 0 ? "" : "none";
      const badge = secEl.querySelector(".shop-cat-count");
      if (badge) badge.innerHTML = `${secVisible} Products &rsaquo;`;
    });

    if (noResults) noResults.style.display = totalVisible === 0 ? "block" : "none";
    updateTabUI();
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.tab;
      applyFilters();
    });
  });

  showAllBtn?.addEventListener("click", () => {
    activeTab = "all";
    applyFilters();
  });

  searchInput?.addEventListener("input", applyFilters);

  resetFromEmpty?.addEventListener("click", () => {
    activeTab = "all";
    if (searchInput) searchInput.value = "";
    applyFilters();
  });

  applyFilters();

  // ---------- RIGHT-SIDE "YOUR BAG" DRAWER ----------
  const bagCountEl = document.getElementById("bagCount");
  const bagItemsEl = document.getElementById("bagItems");
  const bagTotalEl = document.getElementById("bagTotal");
  const bagDrawer = document.getElementById("bagDrawer");
  const bagBackdrop = document.getElementById("bagBackdrop");
  const bagToggleBtn = document.getElementById("bagToggleBtn");
  const bagCloseBtn = document.getElementById("bagCloseBtn");

  function openBag() {
    renderBag();
    bagDrawer?.classList.add("open");
    bagBackdrop?.classList.add("open");
  }

  function closeBag() {
    bagDrawer?.classList.remove("open");
    bagBackdrop?.classList.remove("open");
  }

  bagToggleBtn?.addEventListener("click", openBag);
  bagCloseBtn?.addEventListener("click", closeBag);
  bagBackdrop?.addEventListener("click", closeBag);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeBag();
  });

  function renderBag() {
    if (typeof OrganicCart === "undefined" || !bagItemsEl) return;
    const cart = OrganicCart.getCart();
    const count = cart.reduce((sum, i) => sum + i.qty, 0);
    const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    if (bagCountEl) bagCountEl.textContent = String(count);
    if (bagTotalEl) bagTotalEl.textContent = `₹${total.toLocaleString("en-IN")}`;

    if (cart.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your bag is empty. Add fresh produce to get started.</p>';
      return;
    }

    bagItemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="bag-item">
          <div class="bag-item-info">
            <strong>${item.name}</strong>
            <span>Qty: ${item.qty}</span>
          </div>
          <div class="bag-item-right">
            <strong>₹${(item.price * item.qty).toLocaleString("en-IN")}</strong>
            <button type="button" class="bag-remove-btn" data-bag-remove="${item.id}">Remove</button>
          </div>
        </div>`
      )
      .join("");
  }

  bagItemsEl?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-bag-remove]");
    if (!btn || typeof OrganicCart === "undefined") return;
    OrganicCart.removeItem(btn.dataset.bagRemove);
    renderBag();
  });

  window.addEventListener("organic-cart-updated", renderBag);
  setTimeout(renderBag, 0);
});
