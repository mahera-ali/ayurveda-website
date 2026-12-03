/* ==========================================================================
   Dr. Veda — Contact Us Page Functionality
   Handles Contact Form validation & submission, FAQ accordion, config hydration,
   and shared Header Search / Account / Cart Drawer state.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const CONTACT_PRODUCTS = [
    {
      id: 'swarn-malt',
      name: 'Dr. Veda Swarn Malt',
      price: 999,
      originalPrice: 1299,
      discount: '23% Off',
      image: 'images/prod-swarn-malt.jpg',
      shortDesc: 'A traditional Ayurvedic malt formulation for everyday wellness.',
      description:
        'A traditional Ayurvedic malt formulation crafted with Shilajit, Swarna Bhasma, Ashwagandha, Mukta Bhasma, Abhrak Bhasma, and Loha Bhasma to support everyday wellness.',
      highlights: [
        'Boosts Energy & Stamina',
        'Supports Immunity',
        'Improves Strength'
      ]
    },
    {
      id: 'rudra-beej',
      name: 'Dr. Veda Rudra-Beej Capsules',
      price: 799,
      originalPrice: 999,
      discount: '20% Off',
      image: 'images/prod-rudra-beej.jpg',
      shortDesc: "An Ayurvedic capsule formulation presented for men's wellness.",
      description:
        "An Ayurvedic capsule formulation presented for men's wellness to support sperm count, improve motility, and enhance male fertility naturally.",
      highlights: [
        'Supports Sperm Count',
        'Improves Motility',
        'Enhances Fertility'
      ]
    }
  ];

  const PRODUCT_MAP = Object.fromEntries(CONTACT_PRODUCTS.map((p) => [p.id, p]));
  const CART_KEY = 'ayurveda_medicine_cart';
  const cfg = window.DRVEDA_CONTACT_CONFIG || {
    email: 'care@drveda.com',
    emailHref: 'mailto:care@drveda.com',
    phoneDisplay: 'Update business phone in contact-config.js',
    phoneHref: '',
    addressDisplay: 'Update business address in contact-config.js',
    apiEndpoint: ''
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

  let cart = loadStorage(CART_KEY, []).filter((item) => PRODUCT_MAP[item.id]);

  /* ---------- 1. Hydrate Contact Cards & Support Link from Centralized Config ---------- */
  const phoneSlot = document.getElementById('contactPhoneSlot');
  const emailSlot = document.getElementById('contactEmailSlot');
  const addressSlot = document.getElementById('contactAddressSlot');
  const supportCtaBtn = document.getElementById('contactSupportCtaBtn');

  if (phoneSlot) {
    if (cfg.phoneHref) {
      phoneSlot.innerHTML = `<a href="${cfg.phoneHref}" class="contact-info-value contact-info-value--link">${cfg.phoneDisplay}</a>`;
    } else {
      phoneSlot.innerHTML = `<span class="contact-info-value contact-info-value--placeholder">${cfg.phoneDisplay}</span>`;
    }
  }

  if (emailSlot) {
    emailSlot.innerHTML = `<a href="${cfg.emailHref}" class="contact-info-value contact-info-value--link">${cfg.email}</a>`;
  }

  if (addressSlot) {
    const isConfiguredAddress = !cfg.addressDisplay.toLowerCase().includes('contact-config.js');
    addressSlot.innerHTML = isConfiguredAddress
      ? `<span class="contact-info-value">${cfg.addressDisplay}</span>`
      : `<span class="contact-info-value contact-info-value--placeholder">${cfg.addressDisplay}</span>`;
  }

  if (supportCtaBtn) {
    supportCtaBtn.setAttribute('href', cfg.emailHref || '#contactFormCard');
  }

  /* ---------- 2. Contact Form Validation & Submission Handler ---------- */
  const contactForm = document.getElementById('contactMessageForm');
  const fullNameInput = document.getElementById('contactFullName');
  const emailInput = document.getElementById('contactEmail');
  const mobileInput = document.getElementById('contactMobile');
  const subjectSelect = document.getElementById('contactSubject');
  const messageTextarea = document.getElementById('contactMessage');
  const errorBanner = document.getElementById('contactErrorBanner');
  const successBanner = document.getElementById('contactSuccessBanner');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const submitLabel = document.getElementById('contactSubmitLabel');

  function clearFormValidation() {
    if (!contactForm) return;
    contactForm.querySelectorAll('.is-invalid').forEach((el) => el.classList.remove('is-invalid'));
    if (errorBanner) {
      errorBanner.hidden = true;
      errorBanner.textContent = '';
    }
  }

  function showFormError(message, field) {
    if (field) {
      field.classList.add('is-invalid');
      field.focus();
    }
    if (errorBanner) {
      errorBanner.textContent = message;
      errorBanner.hidden = false;
    }
  }

  /**
   * Dispatches message payload to configured backend endpoint if set,
   * or falls back cleanly to a non-deceptive frontend preview handler.
   */
  async function submitContactEnquiry(payload) {
    if (cfg.apiEndpoint) {
      const response = await fetch(cfg.apiEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return { delivered: true };
    }

    return new Promise((resolve) => {
      window.setTimeout(() => resolve({ delivered: false, mode: 'frontend-preview' }), 650);
    });
  }

  if (mobileInput) {
    mobileInput.addEventListener('input', () => {
      mobileInput.value = mobileInput.value.replace(/\D/g, '').slice(0, 10);
    });
  }

  if (contactForm) {
    contactForm.addEventListener('input', clearFormValidation);
    contactForm.addEventListener('change', clearFormValidation);

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearFormValidation();
      if (successBanner) {
        successBanner.hidden = true;
        successBanner.textContent = '';
      }

      const fullName = fullNameInput?.value.trim() || '';
      const email = emailInput?.value.trim() || '';
      const mobile = mobileInput?.value.trim() || '';
      const subject = subjectSelect?.value || '';
      const message = messageTextarea?.value.trim() || '';

      if (fullName.length < 2) {
        showFormError('Please enter your full name.', fullNameInput);
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showFormError('Please enter a valid email address.', emailInput);
        return;
      }
      if (mobile && !/^\d{10}$/.test(mobile)) {
        showFormError('Please enter a valid 10-digit mobile number or leave it blank.', mobileInput);
        return;
      }
      if (!subject) {
        showFormError('Please select a subject for your inquiry.', subjectSelect);
        return;
      }
      if (message.length < 5) {
        showFormError('Please write your message before sending.', messageTextarea);
        return;
      }

      if (submitBtn) submitBtn.disabled = true;
      if (submitLabel) submitLabel.textContent = 'Sending Message...';

      try {
        const result = await submitContactEnquiry({
          fullName,
          email,
          mobile: mobile || null,
          subject,
          message
        });

        contactForm.reset();
        if (successBanner) {
          successBanner.textContent = result.delivered
            ? 'Thank you for reaching out. Your inquiry has been received by our support desk.'
            : `Your form input passed validation in preview mode. No live email server is connected yet—please write directly to ${cfg.email} for immediate assistance.`;
          successBanner.hidden = false;
        }
      } catch {
        showFormError(
          `Unable to submit automatically right now. Please contact us directly at ${cfg.email}.`,
          null
        );
      } finally {
        if (submitBtn) submitBtn.disabled = false;
        if (submitLabel) submitLabel.textContent = 'Send Message';
      }
    });
  }

  /* ---------- 3. FAQ Single-Open Accordion ---------- */
  const faqList = document.getElementById('faqList');
  const faqItems = faqList ? Array.from(faqList.querySelectorAll('.faq-item')) : [];

  function setFaqItemState(item, isOpen) {
    item.classList.toggle('is-open', isOpen);
    const btn = item.querySelector('.faq-trigger');
    const symbol = item.querySelector('.faq-icon-symbol');
    if (btn) btn.setAttribute('aria-expanded', String(isOpen));
    if (symbol) symbol.textContent = isOpen ? '−' : '+';
  }

  if (faqList) {
    faqList.addEventListener('click', (e) => {
      const trigger = e.target.closest('.faq-trigger');
      if (!trigger) return;
      const clickedItem = trigger.closest('.faq-item');
      if (!clickedItem) return;

      const willOpen = !clickedItem.classList.contains('is-open');
      faqItems.forEach((item) => {
        setFaqItemState(item, item === clickedItem ? willOpen : false);
      });
    });
  }

  /* ---------- 4. Shared Header Search, Account, Cart & Mobile Nav ---------- */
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

  function openOverlay(el) {
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeAllOverlays() {
    [searchModal, accountModal, cartDrawer].forEach((el) => {
      if (el) el.hidden = true;
    });
    document.body.style.overflow = '';
  }

  function renderCart() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartBadge) cartBadge.textContent = String(count);

    if (!cartItemsContainer || !cartSubtotal || !cartFooter) return;
    if (!cart.length) {
      cartItemsContainer.innerHTML =
        '<p class="cart-empty">Your cart is empty. Add Dr. Veda formulations from our Shop page.</p>';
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

  function buildSearchMarkup(query) {
    const q = query.trim().toLowerCase();
    const matches = CONTACT_PRODUCTS.filter(
      (p) => p.name.toLowerCase().includes(q) || p.shortDesc.toLowerCase().includes(q)
    );

    if (!matches.length) {
      return '<p class="cart-empty" style="padding:12px;">No matching formulations found.</p>';
    }

    return matches
      .map(
        (p) => `
          <a href="shop.html?product=${p.id}" class="search-result-item">
            <span class="search-result-left">
              <img src="${p.image}" alt="${p.name}" class="search-result-thumb" />
              <span>
                <strong>${p.name}</strong><br />
                <small style="color:#5A6D5E;">${formatINR(p.price)}</small>
              </span>
            </span>
            <span style="color:#28552B;font-weight:700;">Shop &rarr;</span>
          </a>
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
      openOverlay(searchModal);
      window.setTimeout(() => searchInput?.focus(), 50);
    });
  }

  if (searchInput && searchResults) {
    searchInput.addEventListener('input', (e) => {
      searchResults.innerHTML = buildSearchMarkup(e.target.value);
    });
  }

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

  [searchModal, accountModal, cartDrawer].forEach((backdrop) => {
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

  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderCart();
});
