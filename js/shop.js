/* ============================================================
   ORGANIC MART — shop.js
   Live filtering by category/price/organic/sale, sorting,
   search, and result count — all client-side over the static grid.
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("productGrid");
  const cards = Array.from(grid.querySelectorAll(".product-card"));
  const resultCount = document.getElementById("resultCount");
  const noResults = document.getElementById("noResults");

  const catBoxes = document.querySelectorAll('input[name="cat"]');
  const priceRange = document.getElementById("priceRange");
  const priceRangeValue = document.getElementById("priceRangeValue");
  const organicOnly = document.getElementById("organicOnly");
  const saleOnly = document.getElementById("saleOnly");
  const sortSelect = document.getElementById("sortSelect");
  const searchInput = document.getElementById("shopSearch");
  const clearBtn = document.getElementById("clearFilters");
  const resetFromEmpty = document.getElementById("resetFromEmpty");

  function applyFilters() {
    const activeCats = Array.from(catBoxes).filter(b => b.checked).map(b => b.value);
    const maxPrice = parseInt(priceRange.value, 10);
    const query = (searchInput.value || "").trim().toLowerCase();

    let visibleCount = 0;
    cards.forEach(card => {
      const price = parseFloat(card.dataset.price);
      const cat = card.dataset.cat;
      const isOrganic = card.dataset.organic === "true";
      const isSale = card.dataset.sale === "true";
      const name = card.dataset.name.toLowerCase();

      let visible = activeCats.includes(cat) && price <= maxPrice;
      if (organicOnly.checked) visible = visible && isOrganic;
      if (saleOnly.checked) visible = visible && isSale;
      if (query) visible = visible && name.includes(query);

      card.style.display = visible ? "" : "none";
      if (visible) visibleCount++;
    });

    resultCount.textContent = `${visibleCount} product${visibleCount !== 1 ? "s" : ""}`;
    noResults.style.display = visibleCount === 0 ? "block" : "none";
    grid.style.display = visibleCount === 0 ? "none" : "grid";
  }

  function applySort() {
    const value = sortSelect.value;
    const sorted = [...cards].sort((a, b) => {
      if (value === "price-asc") return parseFloat(a.dataset.price) - parseFloat(b.dataset.price);
      if (value === "price-desc") return parseFloat(b.dataset.price) - parseFloat(a.dataset.price);
      if (value === "name-asc") return a.dataset.name.localeCompare(b.dataset.name);
      return 0; // featured = original order
    });
    sorted.forEach(card => grid.appendChild(card));
  }

  catBoxes.forEach(b => b.addEventListener("change", applyFilters));
  organicOnly.addEventListener("change", applyFilters);
  saleOnly.addEventListener("change", applyFilters);
  searchInput.addEventListener("input", applyFilters);
  priceRange.addEventListener("input", () => {
    priceRangeValue.textContent = `₹${priceRange.value}`;
    applyFilters();
  });
  sortSelect.addEventListener("change", () => { applySort(); applyFilters(); });

  function clearFilters() {
    catBoxes.forEach(b => b.checked = true);
    priceRange.value = 500;
    priceRangeValue.textContent = "₹500";
    organicOnly.checked = false;
    saleOnly.checked = false;
    searchInput.value = "";
    sortSelect.value = "featured";
    applySort();
    applyFilters();
  }
  clearBtn.addEventListener("click", clearFilters);
  resetFromEmpty?.addEventListener("click", clearFilters);

  applyFilters();
});
