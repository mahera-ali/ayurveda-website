/* ==========================================================================
   Dr. Veda — Shop Page Functionality (Search, Sort, Cart, Details)
   Uses shared localStorage key for seamless multi-page cart persistence.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const SHOP_PRODUCTS = [
    {
      id: 'swarn-malt',
      featuredRank: 1,
      name: 'Dr. Veda Swarn Malt',
      packSize: '400 gm',
      price: 999,
      originalPrice: 1299,
      discount: '23% Off',
      image: 'images/prod-swarn-malt.jpg',
      shortDesc: 'A traditional Ayurvedic malt formulation for everyday wellness.',
      benefits: [
        'Boosts Energy & Stamina',
        'Supports Immunity',
        'Improves Strength'
      ],
      fullDescription:
        'A traditional Ayurvedic malt formulation crafted with Shilajit, Swarna Bhasma, Ashwagandha, Mukta Bhasma, Abhrak Bhasma, and Loha Bhasma to support everyday energy, stamina, immunity, and strength.',
      highlights: [
        'Net Wt. 400 gm Ayurvedic strength malt jar',
        'Boosts energy, stamina & physical strength',
        'Supports everyday immunity & holistic vitality'
      ],
      keywords: 'swarn malt strength stamina immunity shilajit ashwagandha energy'
    },
    {
      id: 'rudra-beej',
      featuredRank: 2,
      name: 'Dr. Veda Rudra-Beej Capsules',
      packSize: '30 Capsules',
      price: 799,
      originalPrice: 999,
      discount: '20% Off',
      image: 'images/prod-rudra-beej.jpg',
      shortDesc: "An Ayurvedic capsule formulation presented for men's wellness.",
      benefits: [
        'Supports Sperm Count',
        'Improves Motility',
        'Enhances Fertility'
      ],
      fullDescription:
        "An Ayurvedic proprietary capsule formulation presented for men's wellness to help support sperm count, improve motility, and enhance male fertility naturally.",
      highlights: [
        '30 capsules single-bottle Ayurvedic formulation',
        'Supports sperm count & improves motility',
        'Enhances male fertility & daily vitality'
      ],
      keywords: 'rudra beej capsules men wellness fertility sperm count motility'
    }
  ];

  const PRODUCT_MAP = Object.fromEntries(SHOP_PRODUCTS.map((p) => [p.id, p]));
  const CART_KEY = 'ayurveda_medicine_cart';

  function loadStorage(key, fallback) {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStorage(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }

  function formatINR(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  let cart = loadStorage(CART_KEY, []).filter((item) => PRODUCT_MAP[item.id]);
  let searchQuery = '';
  let sortMode = 'featured';
  let activeDetailId = null;
  let activeDetailQty = 1;

  /* ---------- DOM References ---------- */
  const shopProductsGrid = document.getElementById('shopProductsGrid');
  const shopSearchInput = document.getElementById('shopSearchInput');
  const shopSearchClear = document.getElementById('shopSearchClear');
  const shopSortSelect = document.getElementById('shopSortSelect');
  const exploreProductsBtn = document.getElementById('exploreProductsBtn');

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const headerSearchInput = document.getElementById('headerSearchInput');
  const headerSearchResults = document.getElementById('headerSearchResults');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  const accountBtn = document.getElementById('accountBtn');
  const accountModal = document.getElementById('accountModal');
  const accountForm = document.getElementById('accountForm');
  const accountFeedback = document.getElementById('accountFeedback');

  const cartBtn = document.getElementById('cartBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawer = document.getElementById('cartDrawer');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartFooter = document.getElementById('cartFooter');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutFeedback = document.getElementById('checkoutFeedback');

  const productModal = document.getElementById('productModal');
  const productModalImg = document.getElementById('productModalImg');
  const productModalTitle = document.getElementById('productModalTitle');
  const productModalPrice = document.getElementById('productModalPrice');
  const productModalOriginal = document.getElementById('productModalOriginal');
  const productModalDiscount = document.getElementById('productModalDiscount');
  const productModalDesc = document.getElementById('productModalDesc');
  const productModalHighlights = document.getElementById('productModalHighlights');
  const modalQtyMinus = document.getElementById('modalQtyMinus');
  const modalQtyPlus = document.getElementById('modalQtyPlus');
  const modalQtyValue = document.getElementById('modalQtyValue');
  const modalAddToCartBtn = document.getElementById('modalAddToCartBtn');

  /* ---------- Mobile Nav ---------- */
  function setMobileMenuOpen(isOpen) {
    if (!hamburgerBtn || !mobileNav) return;
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const open = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!open);
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) setMobileMenuOpen(false);
  });

  /* ---------- Overlays ---------- */
  function openOverlay(el) {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    [productModal, searchModal, accountModal, cartDrawer].forEach((el) => {
      if (el) el.hidden = true;
    });
    document.body.style.overflow = '';
  }

  /* ---------- Cart Sync ---------- */
  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) cartBadge.textContent = String(totalCount);

    if (!cartItemsContainer || !cartSubtotal || !cartFooter) return;
    if (!cart.length) {
      cartItemsContainer.innerHTML =
        '<p class="cart-empty">Your cart is empty. Add Dr. Veda formulations to begin.</p>';
      cartSubtotal.textContent = '₹0';
      cartFooter.hidden = true;
      return;
    }

    cartFooter.hidden = false;
    let total = 0;

    cartItemsContainer.innerHTML = cart
      .map((item) => {
        const p = PRODUCT_MAP[item.id];
        if (!p) return '';
        total += p.price * item.qty;

        return `
          <div class="cart-item">
            <img src="${p.image}" alt="${p.name}" class="cart-item-img" />
            <div class="cart-item-info">
              <div class="cart-item-title">${p.name}</div>
              <div class="cart-item-price">${formatINR(p.price)} each</div>
              <div class="cart-item-controls">
                <div class="qty-control">
                  <button type="button" class="qty-btn cart-qty-dec" data-id="${p.id}" aria-label="Decrease">&minus;</button>
                  <span class="qty-value">${item.qty}</span>
                  <button type="button" class="qty-btn cart-qty-inc" data-id="${p.id}" aria-label="Increase">+</button>
                </div>
                <button type="button" class="cart-remove-btn" data-id="${p.id}">Remove</button>
              </div>
            </div>
          </div>
        `;
      })
      .join('');

    cartSubtotal.textContent = formatINR(total);
  }

  function addToCart(productId, qty = 1) {
    if (!PRODUCT_MAP[productId]) return;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }
    saveStorage(CART_KEY, cart);
    renderCart();
  }

  /* ---------- Search & Sorting ---------- */
  function getFilteredAndSortedProducts() {
    const q = searchQuery.trim().toLowerCase();
    let list = SHOP_PRODUCTS.filter((p) => {
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.benefits.some((b) => b.toLowerCase().includes(q)) ||
        p.keywords.toLowerCase().includes(q)
      );
    });

    list = [...list];
    if (sortMode === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortMode === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortMode === 'name-asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      list.sort((a, b) => a.featuredRank - b.featuredRank);
    }
    return list;
  }

  function renderShopProducts() {
    if (!shopProductsGrid) return;
    const list = getFilteredAndSortedProducts();

    if (!list.length) {
      shopProductsGrid.innerHTML = `
        <div class="shop-empty-state">
          <p>No Ayurvedic formulations matched your search.</p>
          <button type="button" class="btn btn-primary" id="shopResetSearchBtn">Show All Products</button>
        </div>
      `;
      return;
    }

    shopProductsGrid.innerHTML = list
      .map((p) => {
        const benefitsHtml = p.benefits
          .map(
            (b) => `
              <li class="shop-benefit-item">
                <span class="shop-benefit-check" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <polyline points="4.5 10.5 8.2 14.2 15.5 6.8"></polyline>
                  </svg>
                </span>
                <span>${b}</span>
              </li>
            `
          )
          .join('');

        return `
          <article class="shop-product-card" data-product-id="${p.id}">
            <div class="shop-card-top">
              <button type="button" class="shop-card-media" data-detail-id="${p.id}" aria-label="View ${p.name} details">
                <img src="${p.image}" alt="${p.name}" class="shop-card-img" />
              </button>

              <div class="shop-card-details">
                <button type="button" class="shop-card-title" data-detail-id="${p.id}">${p.name}</button>
                <p class="shop-card-desc">${p.shortDesc}</p>

                <ul class="shop-card-benefits" aria-label="${p.name} key benefits">
                  ${benefitsHtml}
                </ul>

                <div class="shop-card-pricing">
                  <span class="shop-price-current">${formatINR(p.price)}</span>
                  <span class="shop-price-original">${formatINR(p.originalPrice)}</span>
                  <span class="shop-price-badge">${p.discount}</span>
                </div>
              </div>
            </div>

            <div class="shop-card-actions">
              <button type="button" class="btn shop-btn-cart" data-add-id="${p.id}">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                  <circle cx="9" cy="20" r="1.4"></circle>
                  <circle cx="18" cy="20" r="1.4"></circle>
                  <path d="M2.5 3.5h2.7l2.2 11.2a1.2 1.2 0 0 0 1.2 1h9.6a1.2 1.2 0 0 0 1.2-.9l1.6-7.3H6.2"></path>
                </svg>
                <span>Add to Cart</span>
              </button>
              <button type="button" class="btn shop-btn-details" data-detail-id="${p.id}">
                <span>View Details</span>
                <span aria-hidden="true">&rarr;</span>
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  /* ---------- Product Detail Modal ---------- */
  function openProductDetailModal(productId) {
    const p = PRODUCT_MAP[productId];
    if (!p || !productModal) return;

    activeDetailId = p.id;
    activeDetailQty = 1;
    productModalImg.src = p.image;
    productModalImg.alt = p.name;
    productModalTitle.textContent = p.name;
    productModalPrice.textContent = formatINR(p.price);
    productModalOriginal.textContent = formatINR(p.originalPrice);
    productModalDiscount.textContent = p.discount;
    productModalDesc.textContent = p.fullDescription;
    productModalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    modalQtyValue.textContent = '1';

    openOverlay(productModal);
  }

  /* ---------- Event Wiring ---------- */
  if (shopProductsGrid) {
    shopProductsGrid.addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;

      if (btn.id === 'shopResetSearchBtn') {
        searchQuery = '';
        if (shopSearchInput) shopSearchInput.value = '';
        if (shopSearchClear) shopSearchClear.hidden = true;
        renderShopProducts();
        return;
      }

      if (btn.dataset.addId) {
        addToCart(btn.dataset.addId, 1);
        if (checkoutFeedback) checkoutFeedback.textContent = '';
        openOverlay(cartDrawer);
      } else if (btn.dataset.detailId) {
        openProductDetailModal(btn.dataset.detailId);
      }
    });
  }

  if (shopSearchInput) {
    shopSearchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      if (shopSearchClear) shopSearchClear.hidden = !searchQuery.trim();
      renderShopProducts();
    });
  }

  if (shopSearchClear) {
    shopSearchClear.addEventListener('click', () => {
      searchQuery = '';
      if (shopSearchInput) {
        shopSearchInput.value = '';
        shopSearchInput.focus();
      }
      shopSearchClear.hidden = true;
      renderShopProducts();
    });
  }

  if (shopSortSelect) {
    shopSortSelect.addEventListener('change', (e) => {
      sortMode = e.target.value;
      renderShopProducts();
    });
  }

  if (exploreProductsBtn) {
    exploreProductsBtn.addEventListener('click', () => {
      searchQuery = '';
      if (shopSearchInput) shopSearchInput.value = '';
      if (shopSearchClear) shopSearchClear.hidden = true;
      renderShopProducts();
      document.getElementById('shopProductsSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  if (modalQtyMinus) {
    modalQtyMinus.addEventListener('click', () => {
      if (activeDetailQty > 1) {
        activeDetailQty -= 1;
        modalQtyValue.textContent = String(activeDetailQty);
      }
    });
  }

  if (modalQtyPlus) {
    modalQtyPlus.addEventListener('click', () => {
      activeDetailQty += 1;
      modalQtyValue.textContent = String(activeDetailQty);
    });
  }

  if (modalAddToCartBtn) {
    modalAddToCartBtn.addEventListener('click', () => {
      if (!activeDetailId) return;
      addToCart(activeDetailId, activeDetailQty);
      closeAllOverlays();
      openOverlay(cartDrawer);
    });
  }

  /* Cart Drawer Controls */
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      if (checkoutFeedback) checkoutFeedback.textContent = '';
      openOverlay(cartDrawer);
    });
  }

  if (closeCartBtn) closeCartBtn.addEventListener('click', closeAllOverlays);

  if (cartItemsContainer) {
    cartItemsContainer.addEventListener('click', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      const id = target.dataset.id;
      if (!id) return;

      const item = cart.find((c) => c.id === id);
      if (!item) return;

      if (target.classList.contains('cart-qty-inc')) {
        item.qty += 1;
      } else if (target.classList.contains('cart-qty-dec')) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
      } else if (target.classList.contains('cart-remove-btn')) {
        cart = cart.filter((c) => c.id !== id);
      }

      saveStorage(CART_KEY, cart);
      renderCart();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (checkoutFeedback) {
        checkoutFeedback.textContent =
          'Order summary ready. Connect your payment gateway to complete live checkout.';
      }
    });
  }

  /* Header & Mobile Search */
  function buildHeaderSearchMarkup(query) {
    const q = query.trim().toLowerCase();
    const matches = SHOP_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.keywords.toLowerCase().includes(q)
    );

    if (!matches.length) {
      return '<p class="cart-empty" style="padding:12px;">No matching formulations found.</p>';
    }

    return matches
      .map(
        (p) => `
          <button type="button" class="search-result-item" data-product="${p.id}">
            <span class="search-result-left">
              <img src="${p.image}" alt="${p.name}" class="search-result-thumb" />
              <span>
                <strong>${p.name}</strong><br />
                <small style="color:#5A6D5E;">${formatINR(p.price)}</small>
              </span>
            </span>
            <span style="color:#28552B;font-weight:700;">View &rarr;</span>
          </button>
        `
      )
      .join('');
  }

  if (headerSearchInput && headerSearchResults) {
    headerSearchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (!val.trim()) {
        headerSearchResults.hidden = true;
        return;
      }
      headerSearchResults.innerHTML = buildHeaderSearchMarkup(val);
      headerSearchResults.hidden = false;
    });

    headerSearchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-result-item');
      if (!btn) return;
      headerSearchResults.hidden = true;
      headerSearchInput.value = '';
      openProductDetailModal(btn.dataset.product);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.header-search-box')) {
        headerSearchResults.hidden = true;
      }
    });
  }

  if (searchToggleBtn && searchModal) {
    searchToggleBtn.addEventListener('click', () => {
      if (searchResults) searchResults.innerHTML = buildHeaderSearchMarkup('');
      if (searchInput) searchInput.value = '';
      openOverlay(searchModal);
      window.setTimeout(() => searchInput?.focus(), 50);
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      searchResults.innerHTML = buildHeaderSearchMarkup(e.target.value);
    });
    searchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-result-item');
      if (!btn) return;
      closeAllOverlays();
      openProductDetailModal(btn.dataset.product);
    });
  }

  /* Account Modal */
  if (accountBtn && accountModal) {
    accountBtn.addEventListener('click', () => {
      if (accountFeedback) accountFeedback.textContent = '';
      openOverlay(accountModal);
    });
  }

  if (accountForm) {
    accountForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('accountEmail')?.value.trim();
      if (accountFeedback) {
        accountFeedback.textContent = `Welcome back, ${email || 'valued customer'}.`;
      }
      accountForm.reset();
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });

  [productModal, searchModal, accountModal, cartDrawer].forEach((backdrop) => {
    if (!backdrop) return;
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllOverlays();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      setMobileMenuOpen(false);
    }
  });

  /* Support deep links like shop.html?product=swarn-malt */
  const urlParams = new URLSearchParams(window.location.search);
  const requestedProduct = urlParams.get('product');
  if (requestedProduct && PRODUCT_MAP[requestedProduct]) {
    openProductDetailModal(requestedProduct);
  }

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderShopProducts();
  renderCart();
});
