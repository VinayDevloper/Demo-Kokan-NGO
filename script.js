/* ==========================================================================
   Kokan NGO India — Interactive UI Engine (v2.0)
   Handles: Sticky nav, Mobile drawer, Language selector feedback, Hero slider,
   Animated impact counters, Fundraising progress bars, 3-Step Donation Flow
   (both full-page & Quick-Donate modal), Story preview modal, Contact forms.
   ========================================================================== */

(function () {
  'use strict';

  /* ---------- Utility: Toast Notification ---------- */
  let toastTimer = null;
  function showToast(message) {
    let toast = document.getElementById('knToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'knToast';
      toast.className = 'kn-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 3600);
  }

  /* ---------- Format Indian Rupees ---------- */
  function formatINR(num) {
    const n = Math.max(0, Math.round(Number(num) || 0));
    return n.toLocaleString('en-IN');
  }

  /* ---------- Sticky Header & Back-to-Top ---------- */
  const header = document.getElementById('knHeader');
  const backTop = document.getElementById('knBackTop');

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 14);
    if (backTop) backTop.classList.toggle('is-visible', y > 360);
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backTop) {
    backTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Mobile Slide-Out Drawer ---------- */
  const menuBtn = document.getElementById('knMenuBtn');
  const drawer = document.getElementById('knDrawer');
  const drawerBackdrop = document.getElementById('knDrawerBackdrop');
  const drawerClose = document.getElementById('knDrawerClose');

  function setDrawer(open) {
    if (!drawer || !drawerBackdrop) return;
    drawer.classList.toggle('is-open', open);
    drawerBackdrop.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    document.body.classList.toggle('kn-modal-open', open);
    if (menuBtn) menuBtn.setAttribute('aria-expanded', String(open));
  }

  if (menuBtn) menuBtn.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));

  if (drawer) {
    drawer.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', () => setDrawer(false));
    });
  }

  document.querySelectorAll('.kn-drawer-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.kn-drawer-group');
      if (group) group.classList.toggle('is-open');
    });
  });

  /* ---------- Language Selector UI ---------- */
  const langSelect = document.getElementById('knLangSelect');
  if (langSelect) {
    langSelect.addEventListener('change', () => {
      const label = langSelect.options[langSelect.selectedIndex].text;
      showToast(`Language preference set to ${label} (UI preview mode).`);
    });
  }

  /* ---------- Hero Photo Reel Slider (Cinematic + Story Sync) ---------- */
  const heroSlides = document.querySelectorAll('.kn-hero-bg-slide, .kn-hero-slide');
  const heroDots = document.querySelectorAll('.kn-hero-dot');
  const heroCapTitle = document.getElementById('knHeroCapTitle');
  const heroCapSub = document.getElementById('knHeroCapSub');

  if (heroSlides.length > 1) {
    let activeSlide = 0;
    let slideTimer = null;

    function goSlide(idx) {
      activeSlide = (idx + heroSlides.length) % heroSlides.length;
      heroSlides.forEach((s, i) => s.classList.toggle('is-active', i === activeSlide));
      heroDots.forEach((d, i) => {
        d.classList.toggle('is-active', i === activeSlide);
        d.setAttribute('aria-selected', String(i === activeSlide));
      });
      const current = heroSlides[activeSlide];
      if (heroCapTitle && current.dataset.title) heroCapTitle.textContent = current.dataset.title;
      if (heroCapSub && current.dataset.sub) heroCapSub.textContent = current.dataset.sub;
    }

    heroDots.forEach((dot, i) => {
      dot.addEventListener('click', () => {
        goSlide(i);
        resetHeroTimer();
      });
    });

    function resetHeroTimer() {
      clearInterval(slideTimer);
      slideTimer = setInterval(() => goSlide(activeSlide + 1), 5400);
    }
    resetHeroTimer();
  }

  /* ---------- Donor FAQ Accordion ---------- */
  document.querySelectorAll('[data-faq-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.kn-faq-item');
      if (!item) return;
      const isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.kn-faq-item').forEach((other) => {
        other.classList.remove('is-open');
        const ob = other.querySelector('[data-faq-toggle]');
        if (ob) ob.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- Animated Impact Counters, Progress Bars, SVG Rings, Kinetic Rows & Scroll Reveals ---------- */
  const counters = document.querySelectorAll('[data-kn-counter]');
  const progressBars = document.querySelectorAll('[data-kn-progress]');
  const svgRings = document.querySelectorAll('[data-kn-ring]');
  const reveals = document.querySelectorAll('.kn-reveal, .kn-kinetic-row');

  /* Subtle Hero Scroll Parallax (smooth GPU transform, respects reduced motion) */
  const heroBg = document.querySelector('.kn-hero-banner-bg');
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchMobile = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
  if (heroBg && !prefersReduced && !isTouchMobile) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = window.scrollY || window.pageYOffset;
          if (y < 900) {
            heroBg.style.transform = `translate3d(0, ${Math.round(y * 0.22)}px, 0)`;
          }
          ticking = false;
        });
      },
      { passive: true }
    );
  }

  function animateCounter(el) {
    if (el.dataset.knAnimated === 'true') return;
    el.dataset.knAnimated = 'true';
    const target = Number(el.dataset.knCounter) || 0;
    const suffix = el.dataset.knSuffix || '';
    const duration = 1250;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(target * eased);
      el.textContent = formatINR(val) + suffix;
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatINR(target) + suffix;
      }
    }
    requestAnimationFrame(tick);
  }

  function animateRing(circleEl) {
    const pct = Math.max(0, Math.min(100, Number(circleEl.dataset.knRing) || 0));
    const circumference = 251.2;
    circleEl.style.strokeDashoffset = String(circumference * (1 - pct / 100));
  }

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (entry.target.hasAttribute('data-kn-counter')) {
            animateCounter(entry.target);
          }
          if (entry.target.hasAttribute('data-kn-progress')) {
            entry.target.style.width = entry.target.dataset.knProgress + '%';
          }
          if (entry.target.hasAttribute('data-kn-ring')) {
            animateRing(entry.target);
          }
          if (entry.target.classList.contains('kn-reveal') || entry.target.classList.contains('kn-kinetic-row')) {
            entry.target.classList.add('is-visible');
          }
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.14 }
    );

    counters.forEach((c) => io.observe(c));
    progressBars.forEach((b) => io.observe(b));
    svgRings.forEach((r) => io.observe(r));
    reveals.forEach((el) => io.observe(el));
  } else {
    counters.forEach((c) => {
      c.textContent = formatINR(c.dataset.knCounter) + (c.dataset.knSuffix || '');
    });
    progressBars.forEach((b) => {
      b.style.width = b.dataset.knProgress + '%';
    });
    svgRings.forEach(animateRing);
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ==========================================================================
     3-STEP FRICTIONLESS DONATION ENGINE
     Supports both full-page (#knDonationApp) and Quick-Donate Modal
     ========================================================================== */
  const MONTHLY_TIERS = [
    { amount: 300, label: '₹300/mo', desc: 'Min. monthly nutrition & school aid for 1 child' },
    { amount: 1000, label: '₹1,000/mo', desc: 'Quality education & mentorship for 1 child' },
    { amount: 2500, label: '₹2,500/mo', desc: 'Health, hygiene & meals for 3 children' },
    { amount: 5000, label: '₹5,000/mo', desc: 'Supports an entire Saksham care cohort' }
  ];

  const ONCE_TIERS = [
    { amount: 635, label: '₹635', desc: '1 complete rural School Kit (bag + books)' },
    { amount: 1500, label: '₹1,500', desc: 'Nutritious meals for 20 underprivileged children' },
    { amount: 3500, label: '₹3,500', desc: 'PADyatra eco-friendly kits for 10 rural girls' },
    { amount: 5000, label: '₹5,000', desc: 'Project Sulochana cataract surgery / medical aid' }
  ];

  function getImpactStatement(amount, freq, cause) {
    const a = Number(amount) || 0;
    if (freq === 'monthly') {
      if (a >= 5000) return `Sustains holistic shelter, education & nutrition for 5+ children every month under ${cause}.`;
      if (a >= 2500) return `Provides recurring meals, health checkups & learning materials for 3 children every month.`;
      if (a >= 1000) return `Covers monthly schooling, books & mentorship for 1 child continuously.`;
      return `Provides consistent monthly nutrition & foundational learning supplies for 1 child (₹300/mo minimum).`;
    } else {
      if (a >= 5000) return `Funds critical pediatric care, cataract vision restoration, or 8 rural School Kits under ${cause}.`;
      if (a >= 3000) return `Equips ${Math.max(1, Math.floor(a / 350))} adolescent girls with menstrual hygiene kits & workshops.`;
      if (a >= 1200) return `Serves hot, nutritious meals to ${Math.max(10, Math.floor(a / 75))} children & elderly citizens.`;
      return `Provides ${Math.max(1, Math.floor(a / 635) || 1)} rural child with essential learning & hygiene supplies.`;
    }
  }

  function renderDonationWidget(root, initialConfig = {}) {
    if (!root) return;

    const state = {
      step: 1,
      freq: initialConfig.freq || 'monthly',
      amount: initialConfig.amount || (initialConfig.freq === 'once' ? 1500 : 300),
      cause: initialConfig.cause || 'Where Most Needed (General Fund)',
      name: '',
      email: '',
      phone: '',
      need80g: false,
      idType: 'PAN Card',
      idNumber: '',
      address: '',
      payMethod: initialConfig.freq === 'once' ? 'UPI / QR (GPay, PhonePe, Paytm)' : 'Easebuzz eNACH / UPI AutoPay'
    };

    root.innerHTML = `
      <div class="kn-pay-preview-banner" role="status">
        <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
        <span><strong>UI Preview Only — Payments Disabled:</strong> You can explore the complete donation layout below, but no payment gateway is connected and no real transaction can occur.</span>
      </div>

      <div class="kn-stepper" role="tablist" aria-label="Donation Steps">
        <div class="kn-step-pill is-active" data-step-ind="1">
          <span class="kn-step-num">1</span>
          <span>Amount</span>
        </div>
        <div class="kn-step-pill" data-step-ind="2">
          <span class="kn-step-num">2</span>
          <span>Details &amp; 80G</span>
        </div>
        <div class="kn-step-pill" data-step-ind="3">
          <span class="kn-step-num">3</span>
          <span>Review UI</span>
        </div>
      </div>

      <!-- STEP 1: Frequency & Impact Amount -->
      <div class="kn-donate-step is-active" data-step="1">
        <div class="kn-freq-toggle" role="group" aria-label="Donation frequency">
          <button type="button" class="kn-freq-btn ${state.freq === 'monthly' ? 'is-active' : ''}" data-freq="monthly">
            <span>Give Monthly</span>
            <span class="kn-freq-badge">₹300 Min</span>
          </button>
          <button type="button" class="kn-freq-btn ${state.freq === 'once' ? 'is-active' : ''}" data-freq="once">
            <span>Give Once</span>
          </button>
        </div>

        <div class="kn-field">
          <label class="kn-label">Support Cause</label>
          <select class="kn-select" data-cause-select>
            <option value="Where Most Needed (General Fund)">Where Most Needed (General Fund)</option>
            <option value="Project Saksham (Orphanage Support)">Project Saksham (Orphanage Support)</option>
            <option value="School Kit Campaign (Education)">School Kit Campaign (Education)</option>
            <option value="Feed One Feed All (Hunger Relief)">Feed One Feed All (Hunger Relief)</option>
            <option value="PADyatra (Menstrual Hygiene)">PADyatra (Menstrual Hygiene)</option>
            <option value="Project Sulochana & Emergency Medical">Project Sulochana &amp; Emergency Medical</option>
            <option value="Flood & Disaster Relief">Flood &amp; Disaster Relief</option>
          </select>
        </div>

        <label class="kn-label">Choose Your Impact Amount</label>
        <div class="kn-amount-grid" data-amount-grid></div>

        <div class="kn-field">
          <label class="kn-label">Or Enter Custom Amount (INR)</label>
          <div class="kn-input-prefix">
            <span>₹</span>
            <input type="number" class="kn-input" data-custom-amount min="100" step="50" value="${state.amount}" placeholder="Enter amount">
          </div>
          <div class="kn-field-error" data-err-step1></div>
        </div>

        <div class="kn-impact-preview" data-impact-preview>
          <i class="fa-solid fa-sparkles"></i>
          <span></span>
        </div>

        <button type="button" class="kn-btn kn-btn--primary kn-btn--block kn-btn--lg" data-next-1>
          <span>Continue with ₹<span data-btn-amount>${formatINR(state.amount)}</span><span data-btn-freq>${state.freq === 'monthly' ? '/mo' : ''}</span></span>
          <i class="fa-solid fa-arrow-right"></i>
        </button>

        <div class="kn-security-note">
          <span><i class="fa-solid fa-shield-halved"></i> 80G Tax Exempt</span>
          <span><i class="fa-solid fa-lock"></i> 256-bit SSL Encrypted</span>
          <span><i class="fa-solid fa-rotate"></i> Cancel monthly anytime</span>
        </div>
      </div>

      <!-- STEP 2: Minimal Donor Details & Optional 80G -->
      <div class="kn-donate-step" data-step="2">
        <div class="kn-field">
          <label class="kn-label">Full Name *</label>
          <input type="text" class="kn-input" data-donor-name placeholder="e.g., Priya Deshmukh" autocomplete="name">
        </div>

        <div class="kn-grid-2">
          <div class="kn-field">
            <label class="kn-label">Email Address *</label>
            <input type="email" class="kn-input" data-donor-email placeholder="priya@example.com" autocomplete="email">
          </div>
          <div class="kn-field">
            <label class="kn-label">Mobile Number *</label>
            <div class="kn-input-prefix">
              <span>+91</span>
              <input type="tel" class="kn-input" data-donor-phone placeholder="98765 43210" maxlength="12" autocomplete="tel">
            </div>
          </div>
        </div>

        <label class="kn-toggle-row">
          <div>
            <strong>Need 80G Tax Exemption Certificate?</strong>
            <small>Save 50% tax under Section 80G of the Income Tax Act (Form 10BE)</small>
          </div>
          <input type="checkbox" class="kn-switch" data-toggle-80g>
        </label>

        <div class="kn-80g-fields" data-80g-box>
          <div class="kn-grid-2">
            <div class="kn-field">
              <label class="kn-label">ID Proof Type *</label>
              <select class="kn-select" data-id-type>
                <option value="PAN Card">PAN Card</option>
                <option value="Voter ID">Voter ID</option>
                <option value="Passport">Passport</option>
                <option value="TIN / Tax ID">TIN / Tax ID</option>
              </select>
            </div>
            <div class="kn-field">
              <label class="kn-label">ID Proof Number *</label>
              <input type="text" class="kn-input" data-id-number placeholder="e.g., ABCDE1234F" style="text-transform:uppercase;">
            </div>
          </div>
          <div class="kn-field" style="margin-bottom:0;">
            <label class="kn-label">Postal Address *</label>
            <input type="text" class="kn-input" data-donor-address placeholder="City, State & PIN Code for Form 10BE">
          </div>
        </div>

        <div class="kn-field-error" data-err-step2></div>

        <div class="kn-step-actions">
          <button type="button" class="kn-btn kn-btn--ghost" data-back-2>
            <i class="fa-solid fa-arrow-left"></i> Back
          </button>
          <button type="button" class="kn-btn kn-btn--primary" style="flex:1;" data-next-2>
            Proceed to Payment <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>

      <!-- STEP 3: Secure Payment & Instant Confirmation -->
      <div class="kn-donate-step" data-step="3">
        <div class="kn-summary-box" data-summary-box></div>

        <label class="kn-label">Select Secure Payment Mode</label>
        <div class="kn-pay-methods" data-pay-methods>
          <button type="button" class="kn-pay-method" data-pay="Easebuzz eNACH / UPI AutoPay">
            <i class="fa-solid fa-repeat"></i> Easebuzz eNACH AutoPay
          </button>
          <button type="button" class="kn-pay-method" data-pay="UPI / QR (GPay, PhonePe, Paytm)">
            <i class="fa-solid fa-mobile-screen-button"></i> UPI / QR Instant
          </button>
          <button type="button" class="kn-pay-method" data-pay="Credit / Debit Card">
            <i class="fa-regular fa-credit-card"></i> Credit / Debit Card
          </button>
          <button type="button" class="kn-pay-method" data-pay="NetBanking (All Major Banks)">
            <i class="fa-solid fa-building-columns"></i> NetBanking
          </button>
        </div>

        <div class="kn-step-actions">
          <button type="button" class="kn-btn kn-btn--ghost" data-back-3>
            <i class="fa-solid fa-arrow-left"></i> Edit
          </button>
          <button type="button" class="kn-btn kn-btn--preview-lock" style="flex:1;" data-pay-submit>
            <i class="fa-solid fa-ban"></i>
            <span data-pay-btn-label>Payment Disabled (UI Preview)</span>
          </button>
        </div>

        <div class="kn-demo-controls">
          Design Preview Only · No Gateway Connected · <button type="button" class="kn-demo-link" data-simulate-fail>Preview Error State UI</button>
        </div>

        <div class="kn-security-note">
          <span><i class="fa-solid fa-shield-halved"></i> UI Layout Preview Only</span>
          <span>• ₹0 Charged</span>
          <span>• Live Payment Gateway Disconnected</span>
        </div>
      </div>

      <!-- STATE: Payments Disabled Notice (No Real Transaction) -->
      <div class="kn-donate-step" data-step="preview-blocked">
        <div class="kn-state-box">
          <div class="kn-state-icon kn-state-icon--preview">
            <i class="fa-solid fa-shield-halved"></i>
          </div>
          <h3>Online Payments Are Disabled</h3>
          <p style="color:var(--kn-muted);font-size:0.92rem;max-width:44ch;margin:0 auto 0.25rem;">
            This is a frontend design preview. No payment gateway is active, no card or UPI details were collected, and <strong>₹0 has been charged</strong>.
          </p>
          <div class="kn-receipt-card" data-receipt-box></div>
          <div class="kn-step-actions" style="justify-content:center;flex-wrap:wrap;">
            <button type="button" class="kn-btn kn-btn--outline kn-btn--sm" data-retry-pay>
              <i class="fa-solid fa-arrow-left"></i> Back to Payment UI
            </button>
            <button type="button" class="kn-btn kn-btn--indigo kn-btn--sm" data-reset-donate>
              <i class="fa-solid fa-rotate-left"></i> Restart UI Preview
            </button>
          </div>
        </div>
      </div>

      <!-- STATE: Failure / Retry UI Preview -->
      <div class="kn-donate-step" data-step="error">
        <div class="kn-state-box">
          <div class="kn-state-icon kn-state-icon--error">
            <i class="fa-solid fa-triangle-exclamation"></i>
          </div>
          <h3>Payment Failed (UI Preview State)</h3>
          <p style="color:var(--kn-muted);font-size:0.92rem;max-width:44ch;margin:0 auto 1.25rem;">
            Preview of the retry state only. Payments are disabled on this site and ₹0 has been debited from any account.
          </p>
          <div class="kn-step-actions" style="justify-content:center;flex-wrap:wrap;">
            <button type="button" class="kn-btn kn-btn--primary" data-retry-pay>
              <i class="fa-solid fa-arrow-left"></i> Back to Payment UI
            </button>
            <a href="contactus.html" class="kn-btn kn-btn--ghost">
              <i class="fa-solid fa-phone"></i> Contact Helpline
            </a>
          </div>
        </div>
      </div>
    `;

    // Bind elements
    const causeSelect = root.querySelector('[data-cause-select]');
    const amountGrid = root.querySelector('[data-amount-grid]');
    const customInput = root.querySelector('[data-custom-amount]');
    const impactPreview = root.querySelector('[data-impact-preview] span');
    const btnAmount = root.querySelector('[data-btn-amount]');
    const btnFreq = root.querySelector('[data-btn-freq]');
    const err1 = root.querySelector('[data-err-step1]');
    const err2 = root.querySelector('[data-err-step2]');
    const toggle80g = root.querySelector('[data-toggle-80g]');
    const box80g = root.querySelector('[data-80g-box]');

    // Set initial cause if present in options
    if (initialConfig.cause) {
      const opt = Array.from(causeSelect.options).find((o) =>
        o.value.toLowerCase().includes(initialConfig.cause.toLowerCase())
      );
      if (opt) {
        causeSelect.value = opt.value;
        state.cause = opt.value;
      }
    }

    function updateStepUI(targetStep) {
      root.querySelectorAll('.kn-donate-step').forEach((s) => {
        s.classList.toggle('is-active', s.dataset.step === String(targetStep));
      });
      const numeric = Number(targetStep);
      root.querySelectorAll('[data-step-ind]').forEach((ind) => {
        const n = Number(ind.dataset.stepInd);
        ind.classList.remove('is-active', 'is-done');
        if (targetStep === 'preview-blocked') {
          if (n < 3) ind.classList.add('is-done');
          if (n === 3) ind.classList.add('is-active');
        } else if (!Number.isNaN(numeric)) {
          if (n === numeric) ind.classList.add('is-active');
          if (n < numeric) ind.classList.add('is-done');
        }
      });
    }

    function renderAmountCards() {
      const tiers = state.freq === 'monthly' ? MONTHLY_TIERS : ONCE_TIERS;
      amountGrid.innerHTML = tiers
        .map(
          (t) => `
        <button type="button" class="kn-amount-option ${Number(state.amount) === t.amount ? 'is-selected' : ''}" data-amt="${t.amount}">
          <strong>${t.label}</strong>
          <span>${t.desc}</span>
        </button>`
        )
        .join('');

      amountGrid.querySelectorAll('[data-amt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          state.amount = Number(btn.dataset.amt);
          customInput.value = state.amount;
          err1.classList.remove('is-visible');
          syncStep1Display();
        });
      });
    }

    function syncStep1Display() {
      renderAmountCards();
      btnAmount.textContent = formatINR(state.amount);
      btnFreq.textContent = state.freq === 'monthly' ? '/mo' : '';
      impactPreview.textContent = getImpactStatement(state.amount, state.freq, state.cause);
    }

    function syncPayMethodButtons() {
      root.querySelectorAll('[data-pay]').forEach((b) => {
        b.classList.toggle('is-selected', b.dataset.pay === state.payMethod);
      });
    }

    // Frequency toggle
    root.querySelectorAll('[data-freq]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.freq = btn.dataset.freq;
        root.querySelectorAll('[data-freq]').forEach((b) =>
          b.classList.toggle('is-active', b.dataset.freq === state.freq)
        );
        if (state.freq === 'monthly') {
          if (state.amount < 300 || ONCE_TIERS.some((t) => t.amount === state.amount)) {
            state.amount = 300;
          }
          state.payMethod = 'Easebuzz eNACH / UPI AutoPay';
        } else {
          if (MONTHLY_TIERS.some((t) => t.amount === state.amount)) {
            state.amount = 1500;
          }
          state.payMethod = 'UPI / QR (GPay, PhonePe, Paytm)';
        }
        customInput.value = state.amount;
        err1.classList.remove('is-visible');
        syncStep1Display();
        syncPayMethodButtons();
      });
    });

    causeSelect.addEventListener('change', () => {
      state.cause = causeSelect.value;
      syncStep1Display();
    });

    customInput.addEventListener('input', () => {
      state.amount = Number(customInput.value) || 0;
      err1.classList.remove('is-visible');
      syncStep1Display();
    });

    toggle80g.addEventListener('change', () => {
      state.need80g = toggle80g.checked;
      box80g.classList.toggle('is-visible', state.need80g);
    });

    // Step 1 -> Step 2
    root.querySelector('[data-next-1]').addEventListener('click', () => {
      const min = state.freq === 'monthly' ? 300 : 100;
      if (!state.amount || state.amount < min) {
        err1.textContent =
          state.freq === 'monthly'
            ? 'Minimum monthly recurring contribution is ₹300.'
            : 'Please enter a valid donation amount of at least ₹100.';
        err1.classList.add('is-visible');
        customInput.focus();
        return;
      }
      err1.classList.remove('is-visible');
      state.step = 2;
      updateStepUI(2);
    });

    // Step 2 -> Back
    root.querySelector('[data-back-2]').addEventListener('click', () => {
      state.step = 1;
      updateStepUI(1);
    });

    // Step 2 -> Step 3
    root.querySelector('[data-next-2]').addEventListener('click', () => {
      state.name = root.querySelector('[data-donor-name]').value.trim();
      state.email = root.querySelector('[data-donor-email]').value.trim();
      state.phone = root.querySelector('[data-donor-phone]').value.trim();
      state.idType = root.querySelector('[data-id-type]').value;
      state.idNumber = root.querySelector('[data-id-number]').value.trim().toUpperCase();
      state.address = root.querySelector('[data-donor-address]').value.trim();

      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(state.email);
      const phoneDigits = state.phone.replace(/\D/g, '');

      if (state.name.length < 2) {
        err2.textContent = 'Please enter your full name.';
        err2.classList.add('is-visible');
        return;
      }
      if (!emailValid) {
        err2.textContent = 'Please enter a valid email address for your donation receipt.';
        err2.classList.add('is-visible');
        return;
      }
      if (phoneDigits.length < 10) {
        err2.textContent = 'Please enter a valid 10-digit mobile number.';
        err2.classList.add('is-visible');
        return;
      }
      if (state.need80g && (state.idNumber.length < 5 || state.address.length < 5)) {
        err2.textContent = 'Please enter your ID proof number and postal address to claim an 80G certificate.';
        err2.classList.add('is-visible');
        return;
      }

      err2.classList.remove('is-visible');
      state.step = 3;

      root.querySelector('[data-summary-box]').innerHTML = `
        <div class="kn-summary-row"><span>Donor</span><strong>${escapeHTML(state.name)}</strong></div>
        <div class="kn-summary-row"><span>Frequency</span><strong>${state.freq === 'monthly' ? 'Monthly Recurring (AutoPay)' : 'One-Time Gift'}</strong></div>
        <div class="kn-summary-row"><span>Cause</span><strong>${escapeHTML(state.cause)}</strong></div>
        <div class="kn-summary-row"><span>80G Tax Certificate</span><strong>${state.need80g ? `Yes (${escapeHTML(state.idType)})` : 'Optional (Not requested)'}</strong></div>
        <div class="kn-summary-row kn-summary-row--total">
          <span>Total Contribution</span>
          <span>₹${formatINR(state.amount)}${state.freq === 'monthly' ? ' / month' : ''}</span>
        </div>
      `;
      root.querySelector('[data-pay-btn-label]').textContent = `Payment Disabled (UI Preview) — ₹${formatINR(state.amount)}`;
      syncPayMethodButtons();
      updateStepUI(3);
    });

    // Payment method selection
    root.querySelectorAll('[data-pay]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.payMethod = btn.dataset.pay;
        syncPayMethodButtons();
      });
    });

    // Step 3 -> Back
    root.querySelector('[data-back-3]').addEventListener('click', () => {
      state.step = 2;
      updateStepUI(2);
    });

    function showPaymentDisabledPreview(showErrorState) {
      if (showErrorState) {
        updateStepUI('error');
        showToast('Preview Mode: Showing error UI state only. No payment was attempted.');
        return;
      }
      root.querySelector('[data-receipt-box]').innerHTML = `
        <h4><i class="fa-solid fa-ban"></i> Non-Transactional Preview Summary</h4>
        <div class="kn-summary-row"><span>Transaction Status</span><strong style="color:#B45309;">Disabled (UI Preview Only)</strong></div>
        <div class="kn-summary-row"><span>Selected Cause</span><strong>${escapeHTML(state.cause)}</strong></div>
        <div class="kn-summary-row"><span>Selected Mode</span><strong>${escapeHTML(state.payMethod)}</strong></div>
        <div class="kn-summary-row"><span>Previewed Amount</span><strong>₹${formatINR(state.amount)}${state.freq === 'monthly' ? ' / mo' : ''}</strong></div>
        <div class="kn-summary-row kn-summary-row--total">
          <span>Amount Charged</span>
          <span>₹0 (No Payment Processed)</span>
        </div>
      `;
      updateStepUI('preview-blocked');
      showToast('Payments are disabled in preview mode. ₹0 charged.');
    }

    root.querySelector('[data-pay-submit]').addEventListener('click', () => showPaymentDisabledPreview(false));
    root.querySelector('[data-simulate-fail]').addEventListener('click', () => showPaymentDisabledPreview(true));
    root.querySelector('[data-retry-pay]').addEventListener('click', () => updateStepUI(3));

    root.querySelector('[data-reset-donate]').addEventListener('click', () => {
      state.step = 1;
      updateStepUI(1);
    });

    syncStep1Display();
    syncPayMethodButtons();
  }

  function escapeHTML(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Mount full-page donation widget if present
  const pageDonateMount = document.getElementById('knDonationApp');
  if (pageDonateMount) {
    const params = new URLSearchParams(window.location.search);
    renderDonationWidget(pageDonateMount, {
      freq: params.get('freq') === 'once' ? 'once' : 'monthly',
      amount: params.get('amount') ? Number(params.get('amount')) : undefined,
      cause: params.get('cause') || undefined
    });
  }

  /* ---------- Global Quick-Donate Modal ---------- */
  function ensureQuickDonateModal() {
    let backdrop = document.getElementById('knDonateModalBackdrop');
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.id = 'knDonateModalBackdrop';
    backdrop.className = 'kn-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-labelledby', 'knDonateModalTitle');
    backdrop.innerHTML = `
      <div class="kn-modal">
        <div class="kn-modal-head">
          <div>
            <h3 id="knDonateModalTitle">Small Step, Big Change</h3>
            <small style="color:var(--kn-muted);font-size:0.78rem;">Kokan NGO India • 80G Tax Exempt Contribution</small>
          </div>
          <button type="button" class="kn-drawer-close" id="knDonateModalClose" aria-label="Close donation dialog">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div class="kn-modal-body" id="knDonateModalMount"></div>
      </div>
    `;
    document.body.appendChild(backdrop);

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeQuickDonateModal();
    });
    backdrop.querySelector('#knDonateModalClose').addEventListener('click', closeQuickDonateModal);
    return backdrop;
  }

  function openQuickDonateModal(config = {}) {
    const backdrop = ensureQuickDonateModal();
    const mount = backdrop.querySelector('#knDonateModalMount');
    renderDonationWidget(mount, config);
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kn-modal-open');
  }

  function closeQuickDonateModal() {
    const backdrop = document.getElementById('knDonateModalBackdrop');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.style.overflow = '';
    document.body.classList.remove('kn-modal-open');
  }

  // Wire all `[data-quick-donate]` buttons across pages
  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-quick-donate]');
    if (!trigger) return;
    e.preventDefault();
    openQuickDonateModal({
      cause: trigger.dataset.cause || 'Where Most Needed (General Fund)',
      amount: trigger.dataset.amount ? Number(trigger.dataset.amount) : undefined,
      freq: trigger.dataset.freq || 'once'
    });
  });

  /* ---------- Beneficiary Story Detail Modal ---------- */
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-story-modal]');
    if (!btn) return;
    e.preventDefault();
    let backdrop = document.getElementById('knStoryModalBackdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'knStoryModalBackdrop';
      backdrop.className = 'kn-modal-backdrop';
      backdrop.setAttribute('role', 'dialog');
      backdrop.setAttribute('aria-modal', 'true');
      backdrop.innerHTML = `
        <div class="kn-modal">
          <div class="kn-modal-head">
            <h3 id="knStoryModalTitle">Impact Story</h3>
            <button type="button" class="kn-drawer-close" id="knStoryModalClose" aria-label="Close story">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
          <div class="kn-modal-body" id="knStoryModalBody"></div>
        </div>
      `;
      document.body.appendChild(backdrop);
      backdrop.addEventListener('click', (ev) => {
        if (ev.target === backdrop) {
          backdrop.classList.remove('is-open');
          document.body.style.overflow = '';
          document.body.classList.remove('kn-modal-open');
        }
      });
      backdrop.querySelector('#knStoryModalClose').addEventListener('click', () => {
        backdrop.classList.remove('is-open');
        document.body.style.overflow = '';
        document.body.classList.remove('kn-modal-open');
      });
    }

    backdrop.querySelector('#knStoryModalTitle').textContent = btn.dataset.storyTitle || 'Beneficiary Story';
    backdrop.querySelector('#knStoryModalBody').innerHTML = `
      <img src="${escapeHTML(btn.dataset.storyImg)}" alt="${escapeHTML(btn.dataset.storyTitle)}" style="width:100%;border-radius:14px;margin-bottom:1.1rem;max-height:280px;object-fit:cover;">
      <div class="kn-story-program">${escapeHTML(btn.dataset.storyProgram || 'Kokan NGO India')}</div>
      <div class="kn-ba-points" style="margin-top:0.75rem;">
        <div class="kn-ba-point"><strong>Before:</strong> ${escapeHTML(btn.dataset.storyBefore || '')}</div>
        <div class="kn-ba-point kn-ba-point--after"><strong>After:</strong> ${escapeHTML(btn.dataset.storyAfter || '')}</div>
      </div>
      <p style="font-size:0.92rem;color:var(--kn-ink-secondary);margin-bottom:1.25rem;">${escapeHTML(btn.dataset.storyQuote || '')}</p>
      <button type="button" class="kn-btn kn-btn--primary kn-btn--block" data-story-donate>
        <i class="fa-solid fa-heart"></i> Support More Stories Like This
      </button>
    `;
    backdrop.querySelector('[data-story-donate]').addEventListener('click', () => {
      backdrop.classList.remove('is-open');
      openQuickDonateModal({ cause: btn.dataset.storyCause || 'Project Saksham (Orphanage Support)', freq: 'monthly', amount: 300 });
    });
    backdrop.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    document.body.classList.add('kn-modal-open');
  });

  /* ---------- Frontend-Only Interactive Forms (Contact / CSR / Volunteer) ---------- */
  document.querySelectorAll('[data-kn-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = form.querySelector('button[type="submit"]');
      const feedback = form.querySelector('[data-form-feedback]');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.dataset.origText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Submitting…';
      }
      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = submitBtn.dataset.origText;
        }
        form.reset();
        if (feedback) {
          feedback.style.display = 'block';
          feedback.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> Thank you! Your inquiry has been received (frontend preview). Our team will reach out within 24 working hours.';
        }
        showToast('Thank you! Your message has been recorded.');
      }, 800);
    });
  });

  /* ---------- Global Payment Lockout Guard (All 52 Pages — Zero Real Transactions) ---------- */
  const PAYMENT_BLOCK_MSG = 'UI Preview Mode: Online payments are disabled. No real transaction can occur.';

  // Safe stub for legacy inline onsubmit="return validateForm()" attributes
  window.validateForm = function () {
    showToast(PAYMENT_BLOCK_MSG);
    return false;
  };

  // Safe preview stub for bank_details.html bank selector (never exposes live transfer instructions)
  window.showBank = function (bankKey) {
    const names = {
      HDFC: 'HDFC Bank (Domestic Account)',
      ICICI: 'ICICI Bank (Domestic Account)',
      MAHA: 'Bank of Maharashtra (Domestic Account)',
      FCRA: 'FCRA Account (International Contributions)'
    };
    const nameEl = document.getElementById('selectedBankName');
    const typeEl = document.getElementById('selectedBankType');
    const accEl = document.getElementById('selectedBankAccount');
    if (nameEl) nameEl.textContent = names[bankKey] || 'Selected Bank (Preview)';
    if (typeEl) typeEl.textContent = 'Status: UI Preview Only — Live bank transfers are disabled.';
    if (accEl) accEl.textContent = 'Account & IFSC details are masked in client preview mode.';
    showToast('UI Preview Mode: Bank transfer details are hidden and disabled.');
  };

  // Inject clear non-transactional preview banner on all legacy donation & bank forms
  document
    .querySelectorAll('form[data-frontend-only="true"], form#donationForm, .bank-page-wrapper form')
    .forEach((legacyForm) => {
      if (legacyForm.previousElementSibling && legacyForm.previousElementSibling.classList.contains('kn-pay-preview-banner')) {
        return;
      }
      const notice = document.createElement('div');
      notice.className = 'kn-pay-preview-banner';
      notice.setAttribute('role', 'status');
      notice.innerHTML =
        '<i class="fa-solid fa-circle-info" aria-hidden="true"></i>' +
        '<span><strong>UI Preview Only — Payments Disabled:</strong> This form is shown for design preview only. No payment gateway is connected and no money can be debited.</span>';
      legacyForm.parentNode.insertBefore(notice, legacyForm);
    });

  // Capture-phase global submit blocker for every non-inquiry form across the entire site
  document.addEventListener(
    'submit',
    (e) => {
      const form = e.target;
      if (!form || form.hasAttribute('data-kn-form')) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      showToast(PAYMENT_BLOCK_MSG);
    },
    true
  );

  // Block any external live payment gateway, UPI deep link, or live kokanngo.org case-donation redirects
  const BLOCKED_PAY_HREF = /^(upi:|intent:)|((razorpay|easebuzz|payu|instamojo|cashfree|stripe|paytm)\.)|kokanngo\.org\/cases-details/i;
  document.addEventListener(
    'click',
    (e) => {
      const link = e.target.closest('a[href]');
      if (!link) return;
      const href = (link.getAttribute('href') || '').trim();
      if (BLOCKED_PAY_HREF.test(href)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        showToast(PAYMENT_BLOCK_MSG);
      }
    },
    true
  );

  /* ---------- Escape Key Closes Modals & Drawer ---------- */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    setDrawer(false);
    closeQuickDonateModal();
    const storyModal = document.getElementById('knStoryModalBackdrop');
    if (storyModal) {
      storyModal.classList.remove('is-open');
      document.body.style.overflow = '';
      document.body.classList.remove('kn-modal-open');
    }
  });

  /* ---------- Sticky Client-Preview Attribution Badge (Bottom-Left Only) ---------- */
  if (!document.querySelector('.kn-preview-badge')) {
    const badge = document.createElement('div');
    badge.className = 'kn-preview-badge';
    badge.setAttribute('aria-label', 'Designed by Vinay Sawant');
    badge.innerHTML = 'Designed by <span>Vinay Sawant</span>';
    document.body.appendChild(badge);
  }

  /* ---------- Native Sticky Mobile Bottom Action Bar (<= 640px) ---------- */
  if (!document.querySelector('.kn-mobile-bar')) {
    const mobileBar = document.createElement('nav');
    mobileBar.className = 'kn-mobile-bar';
    mobileBar.setAttribute('aria-label', 'Quick Mobile Actions');
    const isDonatePage = Boolean(document.getElementById('knDonationApp'));
    mobileBar.innerHTML = `
      <a href="tel:+9102249737396" class="kn-mobile-bar-icon" aria-label="Call Kokan NGO Helpline">
        <i class="fa-solid fa-phone"></i>
      </a>
      <a href="https://wa.me/917709585110" target="_blank" rel="noopener" class="kn-mobile-bar-icon kn-mobile-bar-icon--wa" aria-label="Chat on WhatsApp">
        <i class="fa-brands fa-whatsapp"></i>
      </a>
      <button type="button" class="kn-mobile-bar-btn" ${isDonatePage ? 'data-scroll-donate' : 'data-quick-donate data-cause="Where Most Needed (General Fund)" data-amount="300" data-freq="monthly"'}>
        <i class="fa-solid fa-heart"></i>
        <span>Donate Now · 80G</span>
      </button>
    `;
    document.body.appendChild(mobileBar);

    const scrollDonateBtn = mobileBar.querySelector('[data-scroll-donate]');
    if (scrollDonateBtn) {
      scrollDonateBtn.addEventListener('click', () => {
        const target = document.getElementById('knDonationApp');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }
})();
