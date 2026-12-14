/* =========================================================
   PROTOLEAP INNOVATIONS — SCRIPT
   1. DOM Init  2. Loading Screen  3. Mobile Nav  4. Sticky Nav
   5. Active Nav Section  6. Smooth Scroll  7. Scroll Reveal
   8. Hero Parallax  9. Floating Tile Interaction  10. Magnetic Buttons
   11. Custom Cursor  12. Service Interactions  13. Process Animation
   14. Gallery Filtering  15. Gallery Modal  16. Contact Form Validation
   17. Back to Top  18. Reduced Motion Handling
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  const imagePath = key => window.PROTOLEAP_IMAGES?.[key] || '';
  document.querySelectorAll('img[data-image]').forEach(img => {
    const path = imagePath(img.dataset.image);
    if (path) { if(img.dataset.image === "hero" && img.getAttribute("src") !== path) img.removeAttribute("srcset"); img.src = path; }
  });

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if(isTouch){ document.body.classList.add('touch'); }

  /* ---------- 2. LOADING SCREEN ---------- */
  const loader = document.getElementById('loader');
  const finishLoad = () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.classList.remove('no-scroll');
    }, prefersReduced ? 100 : 1300);
  };
  document.body.classList.add('no-scroll');
  if(document.readyState === 'complete'){ finishLoad(); }
  else{ window.addEventListener('load', finishLoad); }

  /* ---------- 3. MOBILE NAVIGATION ---------- */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  const toggleMobileNav = (open) => {
    const isOpen = open !== undefined ? open : !mobileNav.classList.contains('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.classList.toggle('no-scroll', isOpen);
  };
  hamburger.addEventListener('click', () => toggleMobileNav());
  document.querySelectorAll('[data-mobile-nav]').forEach(el => {
    el.addEventListener('click', () => toggleMobileNav(false));
  });

  /* ---------- 4. STICKY NAVIGATION ---------- */
  const nav = document.getElementById('nav');
  const onScrollNav = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    nav.style.setProperty('--progress', max > 0 ? Math.min(1, scrollY/max) : 0);
  };
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive:true });

  /* ---------- 5. ACTIVE NAV SECTION ---------- */
  const navLinks = document.querySelectorAll('[data-nav]');
  const sections = ['home','about','services','products','training','in-motion','gallery','contact']
    .map(id => document.getElementById(id)).filter(Boolean);

  const setActiveNav = () => {
    let current = sections[0];
    const scrollPos = window.scrollY + window.innerHeight * 0.4;
    sections.forEach(sec => {
      if(sec.offsetTop <= scrollPos) current = sec;
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current.id);
    });
  };
  setActiveNav();
  window.addEventListener('scroll', setActiveNav, { passive:true });

  /* ---------- SECTION PROGRESS RAIL ---------- */
  const railDots = document.querySelectorAll('[data-rail]');
  const railFill = document.getElementById('railFill');
  const setRail = () => {
    let current = sections[0];
    const scrollPos = window.scrollY + window.innerHeight * 0.4;
    sections.forEach(sec => { if(sec.offsetTop <= scrollPos) current = sec; });
    railDots.forEach(dot => dot.classList.toggle('active', dot.dataset.target === current.id));
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (window.scrollY / docHeight) * 100) : 0;
    if(railFill) railFill.style.height = pct + '%';
  };
  if(railFill){ setRail(); window.addEventListener('scroll', setRail, { passive:true }); }

  /* ---------- 6. SMOOTH SCROLLING ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if(targetId.length < 2) return;
      const target = document.querySelector(targetId);
      if(target){
        e.preventDefault();
        const y = targetId === '#home' ? 0 : target.getBoundingClientRect().top + window.scrollY - nav.offsetHeight;
        window.scrollTo({ top:y, behavior: prefersReduced ? 'auto' : 'smooth' });
      }
    });
  });

  /* ---------- 7. SCROLL REVEAL ---------- */
const revealEls = document.querySelectorAll('.reveal-up, .reveal-clip');

if ('IntersectionObserver' in window) {

  const io = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('in-view');

        io.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0,
    rootMargin: '0px 0px -5% 0px'
  });

  revealEls.forEach(el => {
    io.observe(el);
  });

} else {

  revealEls.forEach(el => {
    el.classList.add('in-view');
  });

}

  /* ---------- 8. HERO PARALLAX ---------- */
  const heroVisual = document.querySelector('.hero-visual');
  const heroSection = document.querySelector('.hero');
  if(heroVisual && !prefersReduced && !isTouch){
    window.addEventListener('scroll', () => {
      const rect = heroSection.getBoundingClientRect();
      if(rect.bottom < 0 || rect.top > window.innerHeight) return;
      const progress = Math.min(1, Math.max(0, -rect.top / rect.height));
      heroVisual.style.transform = `translateY(calc(-46% + ${progress * 60}px))`;
    }, { passive:true });
  }

  /* ---------- 9. FLOATING TILE INTERACTION (mouse parallax) ---------- */
  const tileField = document.querySelector('.tile-field');
  const tiles = document.querySelectorAll('.tech-tile');
  if(tileField && !prefersReduced && !isTouch){
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const mx = (e.clientX - rect.left) / rect.width - 0.5;
      const my = (e.clientY - rect.top) / rect.height - 0.5;
      tiles.forEach(tile => {
        const depth = parseFloat(tile.dataset.depth) || 0.4;
        tile.style.marginLeft = `${mx * 24 * depth}px`;
        tile.style.marginTop = `${my * 24 * depth}px`;
      });
    });
  }

  /* ---------- 10. MAGNETIC BUTTONS ---------- */
  const magnets = document.querySelectorAll('.magnetic');
  if(!prefersReduced && !isTouch){
    magnets.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width/2) * 0.25;
        const y = (e.clientY - rect.top - rect.height/2) * 0.35;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
    });
  }

  /* ---------- 11. CUSTOM CURSOR ---------- */
  const cursorDot = document.querySelector('.cursor-dot');
  const cursorRing = document.querySelector('.cursor-ring');
  if(cursorDot && cursorRing && !isTouch && getComputedStyle(cursorDot).display !== 'none'){
    let ringX = window.innerWidth/2, ringY = window.innerHeight/2;
    let mouseX = ringX, mouseY = ringY;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + 'px';
      cursorRing.style.top = ringY + 'px';
      requestAnimationFrame(animateRing);
    };
    animateRing();

    const hoverTargets = document.querySelectorAll('a, button, .service-card, [data-tilt]');
    hoverTargets.forEach(t => {
      t.addEventListener('mouseenter', () => cursorRing.classList.add('hover'));
      t.addEventListener('mouseleave', () => { cursorRing.classList.remove('hover'); cursorRing.classList.remove('view'); });
    });
    document.querySelectorAll('.gallery-item').forEach(t => {
      t.addEventListener('mouseenter', () => cursorRing.classList.add('view'));
      t.addEventListener('mouseleave', () => cursorRing.classList.remove('view'));
    });
  }

  /* ---------- 12. SERVICE / TILE INTERACTIONS (tilt) ---------- */
  const tiltEls = document.querySelectorAll('[data-tilt]');
  if(!prefersReduced && !isTouch){
    tiltEls.forEach(el => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        el.style.transform = `perspective(700px) rotateX(${py * -5}deg) rotateY(${px * 5}deg) translateY(-4px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- 13. PROCESS ANIMATION ---------- */
  const processLine = document.getElementById('processLine');
  const processSection = document.querySelector('.process');
  if(processLine && 'IntersectionObserver' in window){
    const procIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          processLine.style.width = '100%';
          procIo.unobserve(entry.target);
        }
      });
    }, { threshold:0.3 });
    procIo.observe(processSection);
  }
/* ---------- 16. CONTACT FORM VALIDATION ---------- */
  const form = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const validators = {
    name: (v) => v.trim().length >= 2 ? '' : 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Please enter a valid email address.',
    phone: (v) => /^[0-9+\-\s()]{7,15}$/.test(v.trim()) ? '' : 'Please enter a valid phone number.',
    organization: () => '',
    requirement: (v) => v ? '' : 'Please select a requirement.',
    message: (v) => v.trim().length >= 10 ? '' : 'Please enter at least 10 characters.'
  };
  const showError = (name, message) => {
    const field = form.querySelector(`[name="${name}"]`)?.closest('.field');
    const errorEl = form.querySelector(`[data-error-for="f-${name}"]`);
    if(field) field.classList.toggle('error', !!message);
    if(errorEl) errorEl.textContent = message;
  };
  const validateField = (input) => {
    const validator = validators[input.name];
    if(!validator) return true;
    const message = validator(input.value);
    showError(input.name, message);
    return !message;
  };
  form.querySelectorAll('input, textarea, select').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
  });
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    let valid = true;
    form.querySelectorAll('input, textarea, select').forEach(input => {
      if(input.name === 'botcheck') return;
      if(!validateField(input)) valid = false;
    });
    if(!valid){
      const firstError = form.querySelector('.field.error input, .field.error textarea, .field.error select');
      if(firstError) firstError.focus();
      return;
    }
    if(form.querySelector('[name="botcheck"]').value !== ''){
      // honeypot field was filled — silently drop likely spam bot submissions
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = 'SENDING&hellip;';

    const accessKey = form.querySelector('[name="access_key"]').value;
    const showSuccess = () => {
      formSuccess.classList.add('show');
      form.reset();
      form.querySelectorAll('.field').forEach(f => f.classList.remove('error'));
      setTimeout(() => formSuccess.classList.remove('show'), 7000);
    };
    const showFailure = () => {
      // Free-hosting fallback: open the visitor's email client pre-filled with their message.
      const data = new FormData(form);
      const body = `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone')}\nOrganization: ${data.get('organization') || '-'}\nRequirement: ${data.get('requirement')}\n\n${data.get('message')}`;
      window.location.href = `mailto:info@protoleapinnovations.com?subject=${encodeURIComponent('New enquiry from website')}&body=${encodeURIComponent(body)}`;
      formSuccess.textContent = "Your email app has been opened. Send the draft to complete your enquiry.";
      formSuccess.classList.add("show");
    };

    if(!accessKey || accessKey === 'YOUR_WEB3FORMS_ACCESS_KEY'){
      // No Web3Forms key configured yet — fall back to opening the visitor's email client.
      showFailure();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
      return;
    }

    try{
      const response = await fetch('https://api.web3forms.com/submit', {
        method:'POST',
        headers:{ 'Content-Type':'application/json', Accept:'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form)))
      });
      const result = await response.json();
      if(result.success){ showSuccess(); } else { showFailure(); }
    } catch(err){
      showFailure();
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });

  /* ---------- CURSOR SPOTLIGHT (ambient glow following pointer) ---------- */
  if(!prefersReduced && !isTouch){
    document.body.classList.add('spot-on');
    let spotTicking = false;
    window.addEventListener('mousemove', (e) => {
      if(!spotTicking){
        requestAnimationFrame(() => {
          document.body.style.setProperty('--spot-x', e.clientX + 'px');
          document.body.style.setProperty('--spot-y', e.clientY + 'px');
          spotTicking = false;
        });
        spotTicking = true;
      }
    });
  }

  /* ---------- PRODUCT DETAIL MODAL (kit / board / module tiles) ---------- */
  const PRODUCT_DATA = {
    robotics: {
      title: 'ROBOTICS LEARNING KITS',
      eyebrow: 'PRODUCT LINE 01',
      icon: 'assets/products/robotics-kit.svg',
      desc: 'Four kit tiers, each building on the last — from a first motorized build to a competition-ready platform.',
      requirement: 'Robotics',
      items: [
        { name:'STARTER KIT', imageKey:'product-starter-kit', tag:'Beginner', desc:'Entry-level chassis, motors and sensors for first-time builders learning motion and control basics.' },
        { name:'LINE-FOLLOWER KIT', imageKey:'product-line-follower-kit', tag:'Guided Build', desc:'A guided build focused on sensor calibration and basic autonomous navigation logic.' },
        { name:'OBSTACLE-AVOIDANCE KIT', imageKey:'product-obstacle-avoidance-kit', tag:'Intermediate', desc:'Ultrasonic sensing and reactive control for a mobile platform that senses its surroundings.' },
        { name:'COMPETITION-READY KIT', imageKey:'product-competition-ready-kit', tag:'Advanced', desc:'A configurable platform built for robotics competitions and advanced project work.' }
      ]
    },
    iot: {
      title: 'IoT STARTER BOARDS',
      eyebrow: 'PRODUCT LINE 02',
      icon: 'assets/products/iot-board.svg',
      desc: 'Three board tiers for connected projects — from simple sensing to a multi-sensor gateway.',
      requirement: 'IoT',
      items: [
        { name:'BASIC SENSOR BOARD', imageKey:'product-basic-sensor-board', tag:'Entry', desc:'Temperature, humidity and basic I/O for simple monitoring projects.' },
        { name:'WI-FI CONNECTED BOARD', imageKey:'product-wi-fi-connected-board', tag:'Connected', desc:'Onboard wireless connectivity for cloud-linked, real-time data projects.' },
        { name:'MULTI-SENSOR GATEWAY BOARD', imageKey:'product-multi-sensor-gateway-board', tag:'Advanced', desc:'Multiple sensor inputs routed through a single connected gateway for larger systems.' }
      ]
    },
    pcb: {
      title: 'CUSTOM PCB MODULES',
      eyebrow: 'PRODUCT LINE 03',
      icon: 'assets/products/pcb-module.svg',
      desc: 'Four module types covering common circuit needs, from simple prototypes to power control.',
      requirement: 'PCB Design',
      items: [
        { name:'SINGLE-LAYER PROTOTYPE BOARD', imageKey:'product-single-layer-prototype-board', tag:'Prototype', desc:'Simple circuits and low-complexity prototype builds.' },
        { name:'DOUBLE-LAYER DESIGN BOARD', imageKey:'product-double-layer-design-board', tag:'Standard', desc:'Denser routing for more complex embedded designs.' },
        { name:'SENSOR INTERFACE MODULE', imageKey:'product-sensor-interface-module', tag:'Interface', desc:'Purpose-built boards for interfacing multiple sensors with a controller.' },
        { name:'POWER & CONTROL MODULE', imageKey:'product-power-control-module', tag:'Power', desc:'Boards designed around motor drivers, relays and power regulation.' }
      ]
    },
    '3d': {
      title: '3D PRINTED COMPONENT SETS',
      eyebrow: 'PRODUCT LINE 04',
      icon: 'assets/products/3d-component.svg',
      desc: 'Four categories of printed parts to support builds from enclosures to working mechanisms.',
      requirement: '3D Design',
      items: [
        { name:'ENCLOSURE SETS', imageKey:'product-enclosure-sets', tag:'Housing', desc:'Custom housings and protective casings for electronics and prototypes.' },
        { name:'MOUNTING & BRACKET SETS', imageKey:'product-mounting-bracket-sets', tag:'Structural', desc:'Structural brackets and mounts for sensors, motors and frames.' },
        { name:'FUNCTIONAL MECHANISM PARTS', imageKey:'product-functional-mechanism-parts', tag:'Mechanism', desc:'Gears, links and moving parts designed for working mechanisms.' },
        { name:'RAPID CONCEPT MODELS', imageKey:'product-rapid-concept-models', tag:'Concept', desc:'Fast-turnaround prints for early-stage concept and form testing.' }
      ]
    }
  };

  const productModal = document.getElementById('productModal');
  const prodModalIcon = document.getElementById('prodModalIcon');
  const prodModalEyebrow = document.getElementById('prodModalEyebrow');
  const prodModalTitle = document.getElementById('prodModalTitle');
  const prodModalDesc = document.getElementById('prodModalDesc');
  const prodModalTiles = document.getElementById('prodModalTiles');
  let lastProductFocused = null;
  let productScrollY = 0;

  const requestQuote = (requirementValue) => {
    const requirementSelect = document.getElementById('f-requirement');
    const target = document.getElementById('contact');
    if(requirementSelect){
      const optionExists = Array.from(requirementSelect.options).some(o => o.value === requirementValue);
      if(optionExists){
        requirementSelect.value = requirementValue;
        requirementSelect.dispatchEvent(new Event('change'));
      }
    }
    if(target){
      const y = target.getBoundingClientRect().top + window.scrollY - (window.innerWidth > 900 ? 70 : 0);
      window.scrollTo({ top:y, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
    setTimeout(() => document.getElementById('f-name')?.focus(), prefersReduced ? 0 : 600);
  };

  const openProductModal = (key, triggerEl) => {
    const data = PRODUCT_DATA[key];
    if(!data || !productModal) return;
    lastProductFocused = triggerEl || document.activeElement;
    prodModalIcon.src = imagePath('product-header-' + key);
    prodModalIcon.alt = data.title;
    prodModalEyebrow.textContent = data.eyebrow;
    prodModalTitle.textContent = data.title;
    prodModalDesc.textContent = data.desc;
    prodModalTiles.innerHTML = data.items.map(item => `
      <div class="product-tile">
        <div class="product-tile-img"><img src="${imagePath(item.imageKey)}" alt="${item.name}" loading="lazy"></div>
        <div class="product-tile-body">
          <span class="product-tile-tag">${item.tag}</span>
          <h4>${item.name}</h4>
          <p>${item.desc}</p>
          <button class="btn btn-ghost btn-sm" data-tile-quote="${data.requirement}">REQUEST QUOTE</button>
        </div>
      </div>
    `).join('');
    prodModalTiles.querySelectorAll('[data-tile-quote]').forEach(btn => {
      btn.addEventListener('click', () => {
        closeProductModal();
        requestQuote(btn.dataset.tileQuote);
      });
    });
    productScrollY = window.scrollY;
    productModal.inert = false;
    productModal.setAttribute('aria-hidden', 'false');
    productModal.classList.add('open');
    document.body.classList.add('product-dialog-open');
    document.body.style.top = `-${productScrollY}px`;
    productModal.querySelector('.product-modal-content').scrollTop = 0;
    productModal.querySelector('.modal-close').focus({preventScroll:true});
  };
  const closeProductModal = () => {
    if(!productModal.classList.contains('open')) return;
    productModal.classList.remove('open');
    document.body.classList.remove('product-dialog-open');
    document.body.style.top = '';
    window.scrollTo({top:productScrollY,behavior:'instant'});
    if(lastProductFocused) lastProductFocused.focus({preventScroll:true});
    productModal.inert = true;
    productModal.setAttribute('aria-hidden','true');
  };

  document.querySelectorAll('.product-card').forEach(card => {
    const key = card.dataset.product;
    const open = (e) => { if(e) e.preventDefault(); openProductModal(key, e?.target.closest('[data-open-product]') || card); };
    card.querySelectorAll('[data-open-product]').forEach(btn => {
      btn.addEventListener('click', (e) => { e.stopPropagation(); open(e); });
    });
    card.addEventListener('click', (e) => {
      if(e.target.closest('[data-quote]')) return;
      open(e);
    });
    card.addEventListener('keydown', (e) => {
      if((e.key === 'Enter' || e.key === ' ') && !e.target.closest('button')){ e.preventDefault(); open(e); }
    });
  });
  if(productModal){
    productModal.querySelectorAll('[data-modal-close]').forEach(el => el.addEventListener('click', closeProductModal));
    document.addEventListener('keydown', (e) => {
      if(!productModal.classList.contains('open')) return;
      if(e.key === 'Escape') closeProductModal();
      if(e.key === 'Tab'){
        const controls = [...productModal.querySelectorAll('button:not([disabled]), a[href]')];
        const first = controls[0], last = controls[controls.length-1];
        if(e.shiftKey && document.activeElement === first){e.preventDefault();last.focus();}
        else if(!e.shiftKey && document.activeElement === last){e.preventDefault();first.focus();}
      }
    });
  }

  /* ---------- PRODUCT "REQUEST QUOTE" BUTTONS (card-level) ---------- */
  document.querySelectorAll('[data-quote]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      requestQuote(btn.dataset.quote);
    });
  });

  /* ---------- FOOTER YEAR ---------- */
  const copyYear = document.getElementById('copyYear');
  if(copyYear) copyYear.textContent = new Date().getFullYear();

  /* ---------- 18. REDUCED MOTION HANDLING ---------- */
  if(prefersReduced){
    document.querySelectorAll('.tech-tile').forEach(t => t.style.animation = 'none');
    document.querySelector('.scroll-cue span')?.style.setProperty('animation', 'none');
  }

});
