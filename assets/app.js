(() => {
  'use strict';

  // 1. Mobile Navigation Drawer
  const menuBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (menuBtn && drawer) {
    const closeDrawer = () => {
      drawer.hidden = true;
      menuBtn.setAttribute('aria-expanded', 'false');
    };

    menuBtn.addEventListener('click', () => {
      const nextOpen = drawer.hidden;
      drawer.hidden = !nextOpen;
      menuBtn.setAttribute('aria-expanded', String(nextOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !drawer.hidden) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  // 2. Interactive Telegram Mini App Phone Simulator
  const simRoot = document.getElementById('simRoot');
  if (simRoot) {
    const swatches = simRoot.querySelectorAll('.swatch');
    const varBtns = simRoot.querySelectorAll('.sim-var-btn');
    const addBtn = document.getElementById('simAddBtn');
    const cartCountEl = document.getElementById('simCartCount');
    const cartTotalEl = document.getElementById('simCartTotal');
    const priceUzsEl = document.getElementById('simPriceUzs');
    const priceUsdEl = document.getElementById('simPriceUsd');

    let selectedPrice = 345000;
    let cartQty = 1;
    let cartTotal = 345000;

    const formatSpaceNumber = (num) =>
      String(num).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

    const currencySuffix = simRoot.dataset.currency || "soʻm";

    swatches.forEach((btn) => {
      btn.addEventListener('click', () => {
        swatches.forEach((s) => {
          s.classList.remove('is-active');
          s.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        const color = btn.dataset.color || '#229ed9';
        simRoot.style.setProperty('--sim-accent', color);
      });
    });

    varBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        varBtns.forEach((v) => {
          v.classList.remove('is-active');
          v.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');

        const uzs = Number(btn.dataset.uzs || 345000);
        const usd = btn.dataset.usd || '$27';
        selectedPrice = uzs;
        if (priceUzsEl) priceUzsEl.textContent = `${formatSpaceNumber(uzs)} ${currencySuffix}`;
        if (priceUsdEl) priceUsdEl.textContent = usd;
      });
    });

    if (addBtn) {
      const defaultLabel = addBtn.textContent;
      const addedLabel = addBtn.dataset.added || '✓ +1';
      let resetTimer = null;

      addBtn.addEventListener('click', () => {
        cartQty += 1;
        cartTotal += selectedPrice;
        if (cartCountEl) cartCountEl.textContent = String(cartQty);
        if (cartTotalEl) cartTotalEl.textContent = `${formatSpaceNumber(cartTotal)} ${currencySuffix}`;

        addBtn.textContent = addedLabel;
        clearTimeout(resetTimer);
        resetTimer = setTimeout(() => {
          addBtn.textContent = defaultLabel;
        }, 900);
      });
    }
  }

  // 3. Monthly / Yearly Pricing Toggle
  const billingBtns = document.querySelectorAll('.billing-btn');
  const priceEls = document.querySelectorAll('[data-price-monthly]');
  const noteEls = document.querySelectorAll('[data-note-yearly]');

  if (billingBtns.length > 0 && priceEls.length > 0) {
    const applyBilling = (mode) => {
      billingBtns.forEach((btn) => {
        const active = btn.dataset.billing === mode;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });

      priceEls.forEach((el) => {
        const val = mode === 'yearly' ? el.dataset.priceYearly : el.dataset.priceMonthly;
        if (val) el.textContent = val;
      });

      noteEls.forEach((el) => {
        const val = mode === 'yearly' ? el.dataset.noteYearly : (el.dataset.noteMonthly || '');
        el.textContent = val;
      });
    };

    billingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        applyBilling(btn.dataset.billing || 'monthly');
      });
    });
  }

  // 4. Accessible FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        const otherPanel = other.querySelector('.faq-panel');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.hidden = true;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
      }
    });
  });
})();
