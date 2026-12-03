/* ==========================================================================
   Dr. Veda — Storefront & Preserved E-Commerce Functionality
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------- Product Catalog (2 Featured Products) ---------- */
  const PRODUCTS = {
    'swarn-malt': {
      id: 'swarn-malt',
      name: 'Dr. Veda Swarn Malt',
      packSize: '400 gm',
      shortDesc: 'Net Wt. 400 gm • Ayurvedic Strength Malt',
      cardDesc: 'Ayurvedic Strength Malt for Energy, Stamina & Vitality.',
      price: 999,
      originalPrice: 1299,
      discount: '23% Off',
      rating: '4.9',
      reviewsCount: 842,
      badge: 'Bestseller',
      badgeIcon: 'star',
      badgeStyle: 'green',
      concern: 'vitality',
      category: 'malt',
      bestsellerRank: 1,
      image: 'images/prod-swarn-malt.jpg',
      benefits: [
        { icon: 'energy', text: 'Boosts Energy' },
        { icon: 'stamina', text: 'Improves Stamina' },
        { icon: 'shield', text: 'Overall Wellness' }
      ],
      description:
        'Ayurvedic Strength Malt crafted with Shilajit, Swarna Bhasma, Ashwagandha, Mukta Bhasma, Abhrak Bhasma, and Loha Bhasma to support stamina, strength, and daily energy.',
      highlights: [
        'Net Wt. 400 gm herbal strength malt jar',
        'Enriched with Shilajit, Ashwagandha & Swarna Bhasma',
        'Supports everyday stamina, energy & vitality'
      ]
    },
    'rudra-beej': {
      id: 'rudra-beej',
      name: 'Dr. Veda Rudra-Beej Capsules',
      packSize: '30 Capsules',
      shortDesc: '30 Capsules • Ayurvedic Formula for Male Vitality',
      cardDesc: 'Supports Sperm Count, Motility & Male Fertility.',
      price: 799,
      originalPrice: 999,
      discount: '20% Off',
      rating: '4.8',
      reviewsCount: 615,
      badge: 'Popular',
      badgeIcon: 'flame',
      badgeStyle: 'green',
      concern: 'vitality',
      category: 'capsules',
      bestsellerRank: 2,
      image: 'images/prod-rudra-beej.jpg',
      benefits: [
        { icon: 'vitality', text: 'Supports Sperm Count' },
        { icon: 'motility', text: 'Improves Motility' },
        { icon: 'leaf', text: 'Enhances Fertility' }
      ],
      description:
        'An Ayurvedic proprietary medicine formulated to support sperm count, motility, male fertility, and stamina with natural botanical extracts.',
      highlights: [
        '30 vegetarian capsules per bottle',
        'Supports reproductive wellness, stamina & vitality',
        'Traditional Ayurvedic proprietary formulation'
      ]
    }
  };

  const CONCERN_LABELS = {
    thyroid: 'Thyroid Care',
    diabetes: 'Diabetes Care',
    joint: 'Joint Care',
    hair: 'Hair Care',
    digestive: 'Digestive Health',
    immunity: 'Immunity',
    sleep: 'Better Sleep',
    women: "Women's Health"
  };

  const CATEGORY_LABELS = {
    juices: 'Juices',
    tablets: 'Tablets & Capsules',
    powders: 'Herbal Powders',
    oils: 'Oils',
    supplements: 'Health Supplements',
    personal: 'Personal Care'
  };

  const BLOG_ARTICLES = [
    {
      title: '5 Ayurvedic Herbs to Boost Immunity Naturally',
      body: 'Classical Rasayana botanicals like Giloy, Tulsi, Amla, Ashwagandha, and Turmeric work gently alongside a mindful daily routine (Dinacharya). Taking standardized herbal extracts with warm water supports steady seasonal resilience without overstimulating the system.'
    },
    {
      title: 'Ayurveda for Thyroid Health: Natural Support & Lifestyle',
      body: 'In Ayurveda, balanced Agni (digestive fire) and calm nervous energy are closely connected to endocrine harmony. Incorporating gentle morning movement, warm freshly prepared meals, and targeted herbs like Kanchnar and Ashwagandha helps nourish daily vitality.'
    },
    {
      title: 'Simple Ayurvedic Tips for Better Sleep & Digestion',
      body: 'Eating dinner at least two hours before rest, sipping warm cumin-fennel water, and unplugging screens 45 minutes prior to sleep help soothe Vata and Pitta doshas for restorative rest and comfortable morning digestion.'
    }
  ];

  /* ---------- 1. Mobile Navigation Drawer ---------- */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setMobileMenuOpen(isOpen) {
    if (!hamburgerBtn || !mobileNav) return;
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.hidden = !isOpen;
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuOpen(!isOpen);
    });
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setMobileMenuOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960) {
      setMobileMenuOpen(false);
    }
  });

  /* ---------- 2. Hero 3-Slide Carousel ---------- */
  const heroSlider = document.getElementById('heroSlider');
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const heroDots = Array.from(document.querySelectorAll('#heroDots .slider-dot'));
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');

  let heroIndex = 0;
  let heroTimer = null;

  function goToHeroSlide(index) {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, idx) => {
      slide.classList.toggle('is-active', idx === heroIndex);
    });

    heroDots.forEach((dot, idx) => {
      const active = idx === heroIndex;
      dot.classList.toggle('is-active', active);
      dot.setAttribute('aria-selected', String(active));
    });
  }

  function startHeroAutoplay() {
    stopHeroAutoplay();
    heroTimer = window.setInterval(() => {
      goToHeroSlide(heroIndex + 1);
    }, 5000);
  }

  function stopHeroAutoplay() {
    if (heroTimer !== null) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  if (heroPrev) {
    heroPrev.addEventListener('click', () => {
      goToHeroSlide(heroIndex - 1);
      startHeroAutoplay();
    });
  }

  if (heroNext) {
    heroNext.addEventListener('click', () => {
      goToHeroSlide(heroIndex + 1);
      startHeroAutoplay();
    });
  }

  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.index);
      if (!Number.isNaN(idx)) {
        goToHeroSlide(idx);
        startHeroAutoplay();
      }
    });
  });

  if (heroSlider) {
    heroSlider.addEventListener('mouseenter', stopHeroAutoplay);
    heroSlider.addEventListener('mouseleave', startHeroAutoplay);

    let touchStartX = 0;
    heroSlider.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    heroSlider.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(diff) > 45) {
          goToHeroSlide(diff < 0 ? heroIndex + 1 : heroIndex - 1);
          startHeroAutoplay();
        }
      },
      { passive: true }
    );
  }

  startHeroAutoplay();

  /* ---------- 3. Product Grid, Filtering & Cart State ---------- */
  const productsGrid = document.getElementById('productsGrid');
  const viewAllProductsBtn = document.getElementById('viewAllProductsBtn');
  const filterStatusBar = document.getElementById('filterStatusBar');
  const filterStatusLabel = document.getElementById('filterStatusLabel');
  const clearFilterBtn = document.getElementById('clearFilterBtn');
  const concernCards = document.querySelectorAll('.concern-card');

  let showAllProducts = false;
  let activeFilter = null; // { type: 'concern'|'category', value: string }

  let cart = loadStorage('ayurveda_medicine_cart', []).filter((item) => PRODUCTS[item.id]);

  const BENEFIT_ICONS = {
    energy:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M13 2 5 14h6l-1 8 9-12h-6l0-8z"/></svg>',
    stamina:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 7v10M18 7v10M3 9v6M21 9v6M6 12h12"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 5 6v6c0 4.5 3 8.1 7 9 4-.9 7-4.5 7-9V6l-7-3z"/><path d="m9.5 12 1.8 1.8 3.4-3.6"/></svg>',
    vitality:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10" cy="14" r="5"/><path d="M19 5l-5.4 5.4M15 5h4v4"/></svg>',
    motility:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19V14M9 19V11M14 19V8M19 19V5"/></svg>',
    leaf:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M12 20c0-5.2-3.7-9-8-10 .6 4.8 3.7 8.4 8 10Zm0 0c0-5.2 3.7-9 8-10-.6 4.8-3.7 8.4-8 10Z"/></svg>'
  };

  const BADGE_ICONS = {
    star: '<svg viewBox="0 0 20 20" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="m10 1.8 2.5 5.1 5.6.8-4 3.9.9 5.6L10 14.6l-5 2.6.9-5.6-4-3.9 5.6-.8L10 1.8z"/></svg>',
    flame:
      '<svg viewBox="0 0 20 20" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M10.7 2c.3 2.5-1.1 4-2.2 5.3-1 1.2-1.9 2.3-1.9 4A4.4 4.4 0 0 0 11 15.8c2.6 0 4.5-2 4.5-4.8 0-3-2.1-5.6-4.8-9Zm-.2 7.2c1.1 1 1.7 2 1.7 3.1a2.1 2.1 0 0 1-2.1 2.1 2.1 2.1 0 0 1-2.1-2.1c0-1.1.8-2 2.5-3.1Z"/></svg>'
  };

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
      // Ignore storage errors
    }
  }

  function formatINR(amount) {
    return `₹${amount.toLocaleString('en-IN')}`;
  }

  function renderProducts() {
    if (!productsGrid) return;

    let list = Object.values(PRODUCTS).sort((a, b) => a.bestsellerRank - b.bestsellerRank);

    if (activeFilter) {
      const matched = list.filter((p) => p[activeFilter.type] === activeFilter.value);
      list = matched.length ? matched : list;
      if (filterStatusBar && filterStatusLabel) {
        const label =
          activeFilter.type === 'concern'
            ? CONCERN_LABELS[activeFilter.value] || activeFilter.value
            : CATEGORY_LABELS[activeFilter.value] || activeFilter.value;
        filterStatusBar.hidden = false;
        filterStatusLabel.textContent = matched.length
          ? `Showing formulations for: ${label}`
          : `Showing curated bestsellers for ${label}`;
      }
    } else {
      if (filterStatusBar) filterStatusBar.hidden = true;
      if (!showAllProducts) {
        list = list.slice(0, 5);
      }
    }

    productsGrid.classList.toggle('is-expanded', showAllProducts && !activeFilter);

    productsGrid.innerHTML = list
      .map((p) => {
        const badgeIconSvg = BADGE_ICONS[p.badgeIcon] || BADGE_ICONS.star;
        const benefitsMarkup = (p.benefits || [])
          .map(
            (b) => `
              <li class="product-benefit-item">
                <span class="product-benefit-icon">${BENEFIT_ICONS[b.icon] || BENEFIT_ICONS.leaf}</span>
                <span>${b.text}</span>
              </li>
            `
          )
          .join('');

        return `
          <article class="product-card" data-product-id="${p.id}">
            <span class="product-badge">${badgeIconSvg}<span>${p.badge}</span></span>

            <div class="product-card-media">
              <button type="button" class="product-thumb-btn" data-quick-view="${p.id}" aria-label="View ${p.name}">
                <img src="${p.image}" alt="${p.name}" class="product-thumb-img" />
              </button>
            </div>

            <div class="product-card-info">
              <button type="button" class="product-card-title" data-quick-view="${p.id}">${p.name}</button>
              <p class="product-card-desc">${p.cardDesc || p.shortDesc}</p>

              <ul class="product-benefits" aria-label="${p.name} key benefits">
                ${benefitsMarkup}
              </ul>

              <div class="product-card-footer">
                <div class="product-pricing">
                  <span class="price-current">${formatINR(p.price)}</span>
                  <span class="price-original">${formatINR(p.originalPrice)}</span>
                  <span class="price-discount">${p.discount}</span>
                </div>
                <button type="button" class="btn add-cart-btn" data-add-id="${p.id}">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <circle cx="9" cy="20" r="1.4"></circle>
                    <circle cx="18" cy="20" r="1.4"></circle>
                    <path d="M2.5 3.5h2.7l2.2 11.2a1.2 1.2 0 0 0 1.2 1h9.6a1.2 1.2 0 0 0 1.2-.9l1.6-7.3H6.2"></path>
                  </svg>
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    observeRenderedProductCards();
  }

  function applyFilter(type, value) {
    activeFilter = { type, value };
    concernCards.forEach((c) => {
      c.classList.toggle('is-selected', type === 'concern' && c.dataset.concern === value);
    });
    renderProducts();
    const target = document.getElementById('bestsellers');
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function resetFilter() {
    activeFilter = null;
    concernCards.forEach((c) => c.classList.remove('is-selected'));
    renderProducts();
  }

  if (viewAllProductsBtn) {
    viewAllProductsBtn.addEventListener('click', () => {
      activeFilter = null;
      concernCards.forEach((c) => c.classList.remove('is-selected'));
      showAllProducts = !showAllProducts;
      viewAllProductsBtn.innerHTML = showAllProducts
        ? 'Show Top 5 <span aria-hidden="true">&uarr;</span>'
        : 'View All Products <span aria-hidden="true">&rarr;</span>';
      renderProducts();
    });
  }

  if (clearFilterBtn) {
    clearFilterBtn.addEventListener('click', resetFilter);
  }

  concernCards.forEach((card) => {
    card.addEventListener('click', () => {
      const val = card.dataset.concern;
      if (val) applyFilter('concern', val);
    });
  });

  document.querySelectorAll('.category-card').forEach((card) => {
    card.addEventListener('click', () => {
      const val = card.dataset.category;
      if (val) applyFilter('category', val);
    });
  });

  document.querySelectorAll('[data-filter-concern]').forEach((btn) => {
    btn.addEventListener('click', () => applyFilter('concern', btn.dataset.filterConcern));
  });

  document.querySelectorAll('[data-filter-category]').forEach((btn) => {
    btn.addEventListener('click', () => applyFilter('category', btn.dataset.filterCategory));
  });

  document.querySelectorAll('[data-filter-reset]').forEach((link) => {
    link.addEventListener('click', resetFilter);
  });

  const viewAllCategoriesBtn = document.getElementById('viewAllCategoriesBtn');
  if (viewAllCategoriesBtn) {
    viewAllCategoriesBtn.addEventListener('click', () => {
      showAllProducts = true;
      resetFilter();
      document.getElementById('bestsellers')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ---------- Concern Grid Gentle Scroll Arrows ---------- */
  const concernGrid = document.getElementById('concernGrid');
  const concernPrevBtn = document.getElementById('concernPrevBtn');
  const concernNextBtn = document.getElementById('concernNextBtn');

  if (concernPrevBtn && concernGrid) {
    concernPrevBtn.addEventListener('click', () => {
      concernGrid.scrollBy({ left: -240, behavior: 'smooth' });
    });
  }
  if (concernNextBtn && concernGrid) {
    concernNextBtn.addEventListener('click', () => {
      concernGrid.scrollBy({ left: 240, behavior: 'smooth' });
    });
  }

  /* ---------- 4. Cart Drawer & Quick View ---------- */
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

  let activeModalProductId = null;
  let activeModalQty = 1;

  function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) cartBadge.textContent = String(count);

    if (!cartItemsContainer || !cartSubtotal || !cartFooter) return;
    if (cart.length === 0) {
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
        const p = PRODUCTS[item.id];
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
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: productId, qty });
    }
    saveStorage('ayurveda_medicine_cart', cart);
    renderCart();
  }

  function openModal(el) {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    [
      productModal,
      searchModal,
      accountModal,
      blogModal,
      cartDrawer
    ].forEach((el) => {
      if (el) el.hidden = true;
    });
    document.body.style.overflow = '';
  }

  function openProductModal(productId) {
    const p = PRODUCTS[productId];
    if (!p || !productModal) return;

    activeModalProductId = p.id;
    activeModalQty = 1;
    productModalImg.src = p.image;
    productModalImg.alt = p.name;
    productModalTitle.textContent = p.name;
    productModalPrice.textContent = formatINR(p.price);
    productModalOriginal.textContent = formatINR(p.originalPrice);
    productModalDiscount.textContent = p.discount;
    productModalDesc.textContent = p.description;
    productModalHighlights.innerHTML = p.highlights.map((h) => `<li>${h}</li>`).join('');
    modalQtyValue.textContent = '1';

    openModal(productModal);
  }

  if (productsGrid) {
    productsGrid.addEventListener('click', (e) => {
      const target = e.target.closest('button');
      if (!target) return;

      if (target.dataset.addId) {
        addToCart(target.dataset.addId, 1);
        if (checkoutFeedback) checkoutFeedback.textContent = '';
        openModal(cartDrawer);
      } else if (target.dataset.quickView) {
        openProductModal(target.dataset.quickView);
      }
    });
  }

  if (modalQtyMinus) {
    modalQtyMinus.addEventListener('click', () => {
      if (activeModalQty > 1) {
        activeModalQty -= 1;
        modalQtyValue.textContent = String(activeModalQty);
      }
    });
  }

  if (modalQtyPlus) {
    modalQtyPlus.addEventListener('click', () => {
      activeModalQty += 1;
      modalQtyValue.textContent = String(activeModalQty);
    });
  }

  if (modalAddToCartBtn) {
    modalAddToCartBtn.addEventListener('click', () => {
      if (!activeModalProductId) return;
      addToCart(activeModalProductId, activeModalQty);
      closeAllOverlays();
      openModal(cartDrawer);
    });
  }

  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      if (checkoutFeedback) checkoutFeedback.textContent = '';
      openModal(cartDrawer);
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

      saveStorage('ayurveda_medicine_cart', cart);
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

  /* ---------- 5. Inline Header Search & Mobile Search Modal ---------- */
  const headerSearchInput = document.getElementById('headerSearchInput');
  const headerSearchResults = document.getElementById('headerSearchResults');
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchModal = document.getElementById('searchModal');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  function buildSearchMarkup(query) {
    const q = query.trim().toLowerCase();
    const matches = Object.values(PRODUCTS).filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.concern.toLowerCase().includes(q)
    );

    if (!matches.length) {
      return '<p class="cart-empty" style="padding:12px;">No matching formulations found.</p>';
    }

    return matches
      .slice(0, 5)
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
      headerSearchResults.innerHTML = buildSearchMarkup(val);
      headerSearchResults.hidden = false;
    });

    headerSearchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-result-item');
      if (!btn) return;
      headerSearchResults.hidden = true;
      headerSearchInput.value = '';
      openProductModal(btn.dataset.product);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.header-search-box')) {
        headerSearchResults.hidden = true;
      }
    });
  }

  if (searchToggleBtn && searchModal) {
    searchToggleBtn.addEventListener('click', () => {
      if (searchResults) searchResults.innerHTML = buildSearchMarkup('');
      if (searchInput) searchInput.value = '';
      openModal(searchModal);
      window.setTimeout(() => searchInput?.focus(), 50);
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      searchResults.innerHTML = buildSearchMarkup(e.target.value);
    });
    searchResults.addEventListener('click', (e) => {
      const btn = e.target.closest('.search-result-item');
      if (!btn) return;
      closeAllOverlays();
      openProductModal(btn.dataset.product);
    });
  }

  /* ---------- 6. Customer Testimonials Carousel ---------- */
  const reviewsCarousel = document.getElementById('reviewsCarousel');
  const reviewsTrack = document.getElementById('reviewsTrack');
  const reviewCards = Array.from(document.querySelectorAll('.testimonial-card'));
  const reviewsPrev = document.getElementById('reviewsPrev');
  const reviewsNext = document.getElementById('reviewsNext');
  const reviewDots = Array.from(document.querySelectorAll('.testimonials-dot'));

  let activeReviewIndex = 0;

  function getReviewsPerView() {
    if (window.innerWidth <= 680) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  function updateReviewsCarousel() {
    if (!reviewsTrack || !reviewCards.length) return;
    const total = reviewCards.length;
    activeReviewIndex = ((activeReviewIndex % total) + total) % total;

    const perView = getReviewsPerView();
    const maxStart = Math.max(0, total - perView);
    const scrollIndex = Math.min(activeReviewIndex, maxStart);
    const targetCard = reviewCards[scrollIndex];
    const offset = targetCard ? targetCard.offsetLeft : 0;

    reviewsTrack.style.transform = `translateX(-${offset}px)`;

    reviewCards.forEach((card, idx) => {
      card.classList.toggle('is-highlighted', idx === activeReviewIndex);
    });

    reviewDots.forEach((dot, idx) => {
      const isActive = idx === activeReviewIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', String(isActive));
    });
  }

  if (reviewsPrev) {
    reviewsPrev.addEventListener('click', () => {
      activeReviewIndex -= 1;
      updateReviewsCarousel();
    });
  }

  if (reviewsNext) {
    reviewsNext.addEventListener('click', () => {
      activeReviewIndex += 1;
      updateReviewsCarousel();
    });
  }

  reviewDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.reviewIndex);
      if (!Number.isNaN(idx)) {
        activeReviewIndex = idx;
        updateReviewsCarousel();
      }
    });
  });

  if (reviewsCarousel) {
    let reviewTouchStartX = 0;
    reviewsCarousel.addEventListener(
      'touchstart',
      (e) => {
        reviewTouchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    reviewsCarousel.addEventListener(
      'touchend',
      (e) => {
        const diff = e.changedTouches[0].clientX - reviewTouchStartX;
        if (Math.abs(diff) > 45) {
          activeReviewIndex += diff < 0 ? 1 : -1;
          updateReviewsCarousel();
        }
      },
      { passive: true }
    );
  }

  window.addEventListener('resize', updateReviewsCarousel);
  updateReviewsCarousel();

  /* ---------- 7. Account, Consultation, Blogs & Newsletter ---------- */
  const accountBtn = document.getElementById('accountBtn');
  const accountModal = document.getElementById('accountModal');
  const accountForm = document.getElementById('accountForm');
  const accountFeedback = document.getElementById('accountFeedback');

  const patientConsultForm = document.getElementById('patientConsultForm');
  const consultFullName = document.getElementById('consultFullName');
  const consultAge = document.getElementById('consultAge');
  const consultMobile = document.getElementById('consultMobile');
  const consultEmail = document.getElementById('consultEmail');
  const consultHealthConcern = document.getElementById('consultHealthConcern');
  const consultIssue = document.getElementById('consultIssue');
  const consultFormError = document.getElementById('consultFormError');
  const consultSubmitBtn = document.getElementById('consultSubmitBtn');
  const consultSubmitLabel = document.getElementById('consultSubmitLabel');
  const consultSuccessBox = document.getElementById('consultSuccessBox');

  const blogModal = document.getElementById('blogModal');
  const blogModalTitle = document.getElementById('blogModalTitle');
  const blogModalBody = document.getElementById('blogModalBody');
  const viewAllBlogsBtn = document.getElementById('viewAllBlogsBtn');

  const newsletterForm = document.getElementById('newsletterForm');
  const newsletterFeedback = document.getElementById('newsletterFeedback');

  if (accountBtn && accountModal) {
    accountBtn.addEventListener('click', () => {
      if (accountFeedback) accountFeedback.textContent = '';
      openModal(accountModal);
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

  function clearConsultValidation() {
    if (!patientConsultForm) return;
    patientConsultForm.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    if (consultFormError) {
      consultFormError.hidden = true;
      consultFormError.textContent = '';
    }
  }

  function showConsultError(message, invalidEl) {
    if (invalidEl) {
      invalidEl.classList.add('is-invalid');
      const focusTarget = invalidEl.matches('input, select, textarea')
        ? invalidEl
        : invalidEl.querySelector('input');
      focusTarget?.focus();
    }
    if (consultFormError) {
      consultFormError.textContent = message;
      consultFormError.hidden = false;
    }
  }

  /**
   * Frontend consultation enquiry handler (no live backend endpoint exists in this static storefront).
   * Keeps submitted patient data strictly in memory without exposing it in DOM, URL, or storage.
   */
  function submitConsultationEnquiry(_payload) {
    return new Promise((resolve) => {
      window.setTimeout(() => resolve({ mode: 'frontend-preview' }), 650);
    });
  }

  if (consultMobile) {
    consultMobile.addEventListener('input', () => {
      consultMobile.value = consultMobile.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  if (patientConsultForm) {
    patientConsultForm.addEventListener('input', () => {
      clearConsultValidation();
    });
    patientConsultForm.addEventListener('change', () => {
      clearConsultValidation();
    });

    patientConsultForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearConsultValidation();
      if (consultSuccessBox) {
        consultSuccessBox.hidden = true;
        consultSuccessBox.textContent = '';
      }

      const fullName = consultFullName?.value.trim() || '';
      const ageNum = Number(consultAge?.value);
      const genderRadio = patientConsultForm.querySelector('input[name="gender"]:checked');
      const radioGroup = patientConsultForm.querySelector('.consult-radio-group');
      const mobile = consultMobile?.value.trim() || '';
      const email = consultEmail?.value.trim() || '';
      const concern = consultHealthConcern?.value || '';
      const issue = consultIssue?.value.trim() || '';

      if (fullName.length < 2) {
        showConsultError('Please enter your full name.', consultFullName);
        return;
      }
      if (!Number.isInteger(ageNum) || ageNum < 1 || ageNum > 120) {
        showConsultError('Please enter a valid age between 1 and 120.', consultAge);
        return;
      }
      if (!genderRadio) {
        showConsultError('Please select a gender option.', radioGroup);
        return;
      }
      if (!/^\d{10}$/.test(mobile)) {
        showConsultError('Please enter a valid 10-digit mobile number.', consultMobile);
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showConsultError('Please enter a valid email address or leave it blank.', consultEmail);
        return;
      }
      if (!concern) {
        showConsultError('Please select a health concern.', consultHealthConcern);
        return;
      }
      if (issue.length < 5) {
        showConsultError('Please describe your symptoms, duration, or medical history.', consultIssue);
        return;
      }

      if (consultSubmitBtn) consultSubmitBtn.disabled = true;
      if (consultSubmitLabel) consultSubmitLabel.textContent = 'Submitting Request...';

      try {
        await submitConsultationEnquiry({
          fullName,
          age: ageNum,
          gender: genderRadio.value,
          mobile,
          email: email || null,
          concern,
          issue
        });

        patientConsultForm.reset();
        if (consultSuccessBox) {
          consultSuccessBox.textContent =
            'Your enquiry passed validation in preview mode. No live clinic booking backend is connected yet—please reach care@drveda.com to schedule your consultation.';
          consultSuccessBox.hidden = false;
        }
      } finally {
        if (consultSubmitBtn) consultSubmitBtn.disabled = false;
        if (consultSubmitLabel) consultSubmitLabel.textContent = 'Book Consultation';
      }
    });
  }

  document.querySelectorAll('.blog-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.blog);
      const article = BLOG_ARTICLES[idx];
      if (!article || !blogModal) return;
      blogModalTitle.textContent = article.title;
      blogModalBody.textContent = article.body;
      openModal(blogModal);
    });
  });

  if (viewAllBlogsBtn) {
    viewAllBlogsBtn.addEventListener('click', () => {
      const article = BLOG_ARTICLES[0];
      if (article && blogModal) {
        blogModalTitle.textContent = article.title;
        blogModalBody.textContent = article.body;
        openModal(blogModal);
      }
    });
  }

  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const email = document.getElementById('newsletterEmail')?.value.trim();
      if (newsletterFeedback) {
        newsletterFeedback.textContent = `Subscribed (${email})! Watch your inbox for Dr. Veda updates.`;
      }
      newsletterForm.reset();
    });
  }

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllOverlays);
  });

  [productModal, searchModal, accountModal, blogModal, cartDrawer].forEach(
    (backdrop) => {
      if (!backdrop) return;
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeAllOverlays();
      });
    }
  );

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllOverlays();
      setMobileMenuOpen(false);
    }
  });

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- 8. Luxury Scroll Animations, Sticky Header & Parallax ---------- */
  const prefersReducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let revealObserver = null;
  let hasRevealedProductsOnce = false;

  function applyRevealSetup(elements, baseClass, staggerMs = 90) {
    elements.forEach((el, idx) => {
      if (!el) return;
      if (prefersReducedMotionQuery.matches || !('IntersectionObserver' in window)) {
        el.classList.add(baseClass, 'is-visible');
        return;
      }
      el.classList.add(baseClass);
      if (staggerMs > 0) {
        el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * staggerMs}ms`);
      }
      if (revealObserver) {
        revealObserver.observe(el);
      }
    });
  }

  function initScrollReveals() {
    const canObserve = 'IntersectionObserver' in window && !prefersReducedMotionQuery.matches;

    if (canObserve) {
      revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
    }

    // Section headers & standalone blocks
    applyRevealSetup(
      Array.from(
        document.querySelectorAll(
          '.products-showcase-header, .about-story-content, .about-cta-wrap, .testimonials-header, .consult-intro, .consult-form-card, .about-heritage-card'
        )
      ),
      'lux-reveal',
      0
    );

    // Image reveal frames
    applyRevealSetup(
      Array.from(
        document.querySelectorAll('.about-visual-wrap, .consult-visual, .about-heritage-media')
      ),
      'lux-img-reveal',
      0
    );

    // Staggered card & feature groups
    const staggerGroups = [
      { selector: '.trust-item', delay: 80 },
      { selector: '.about-feature-item', delay: 95 },
      { selector: '.about-pillar-card', delay: 110 },
      { selector: '.testimonial-card', delay: 110 },
      { selector: '.consult-benefit-item', delay: 100 },
      { selector: '.footer-grid > div', delay: 85 }
    ];

    staggerGroups.forEach(({ selector, delay }) => {
      applyRevealSetup(Array.from(document.querySelectorAll(selector)), 'lux-reveal', delay);
    });
  }

  function observeRenderedProductCards() {
    const cards = Array.from(document.querySelectorAll('#productsGrid .product-card'));
    if (!cards.length) return;
    if (hasRevealedProductsOnce || prefersReducedMotionQuery.matches) {
      cards.forEach((card) => card.classList.add('lux-reveal', 'is-visible'));
      return;
    }
    applyRevealSetup(cards, 'lux-reveal', 130);
    hasRevealedProductsOnce = true;
  }

  function initNavbarMotion() {
    const header = document.querySelector('.site-header');
    const navLinks = Array.from(document.querySelectorAll('.main-nav .nav-link'));
    const hashNavLinks = navLinks.filter((link) => {
      const href = link.getAttribute('href') || '';
      return href.startsWith('#') && href.length > 1;
    });

    const spySections = hashNavLinks
      .map((link) => {
        const id = link.getAttribute('href').slice(1);
        const section = document.getElementById(id);
        return section ? { link, section } : null;
      })
      .filter(Boolean);

    function updateNavbarState() {
      const y = window.scrollY || window.pageYOffset;
      if (header) {
        header.classList.toggle('is-scrolled', y > 24);
      }

      if (spySections.length) {
        const marker = y + 140;
        let current = spySections[0];
        for (const item of spySections) {
          if (item.section.offsetTop <= marker) {
            current = item;
          }
        }
        hashNavLinks.forEach((l) => l.classList.remove('active'));
        current?.link.classList.add('active');
      }
    }

    updateNavbarState();
    window.addEventListener(
      'scroll',
      () => {
        window.requestAnimationFrame(updateNavbarState);
      },
      { passive: true }
    );
  }

  function initParallax() {
    if (prefersReducedMotionQuery.matches) return;

    const heroParallaxWraps = Array.from(document.querySelectorAll('.hero-parallax-wrap'));
    const parallaxImages = Array.from(
      document.querySelectorAll(
        '.about-visual-organic .about-visual-img, .about-visual-frame .about-visual-img, .consult-visual img, .about-heritage-media img'
      )
    );

    parallaxImages.forEach((img) => img.classList.add('is-parallax-img'));

    let ticking = false;

    function updateParallax() {
      ticking = false;
      const vh = window.innerHeight || 800;
      const isMobile = window.innerWidth <= 768;
      const scrollY = window.scrollY || window.pageYOffset;

      // Hero background parallax while hero is visible
      if (heroSlider && heroParallaxWraps.length) {
        const heroHeight = heroSlider.offsetHeight || 520;
        if (scrollY <= heroHeight + 120) {
          const factor = isMobile ? 0.09 : 0.16;
          const offset = Math.round(scrollY * factor * 10) / 10;
          heroParallaxWraps.forEach((wrap) => {
            wrap.style.transform = `translate3d(0, ${offset}px, 0)`;
          });
        }
      }

      // Lifestyle & botanical section images gentle vertical parallax
      const amp = isMobile ? 6 : 13;
      parallaxImages.forEach((img) => {
        const container = img.parentElement;
        if (!container) return;
        const rect = container.getBoundingClientRect();
        if (rect.bottom < -60 || rect.top > vh + 60) return;
        const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / (vh * 0.65);
        const clamped = Math.max(-1, Math.min(1, progress));
        const shift = Math.round(clamped * amp * 10) / 10;
        img.style.setProperty('--parallax-y', `${shift}px`);
      });
    }

    updateParallax();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      },
      { passive: true }
    );
    window.addEventListener('resize', updateParallax, { passive: true });
  }

  /* ---------- Initial Render & Motion Boot ---------- */
  initScrollReveals();
  renderProducts();
  renderCart();
  initNavbarMotion();
  initParallax();
});
