/* =========================================================
   PRATIKSHA DUBEY — PORTFOLIO SCRIPT
   Table of contents:
   1. Preloader
   2. Cursor glow
   3. Navbar scroll state + active link
   4. Mobile menu
   5. Search overlay
   6. Hero typing effect + console line
   7. Scroll reveal (IntersectionObserver)
   8. Animated stat counters
   9. Skill progress bars
   10. Contact form validation
   11. Back to top + scroll indicator
   12. Current year
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------
     1. PRELOADER
  ----------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('loaded'), 400);
  });
  // Fallback in case 'load' already fired
  setTimeout(() => preloader.classList.add('loaded'), 2500);

  /* -----------------------------------------------------
     2. CURSOR GLOW (desktop only, follows pointer)
  ----------------------------------------------------- */
  const cursorGlow = document.querySelector('.cursor-glow');
  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    });
  }

  /* -----------------------------------------------------
     3. NAVBAR SCROLL STATE + ACTIVE LINK
  ----------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);

    let currentId = sections[0]?.id;
    const scrollPos = window.scrollY + window.innerHeight * 0.35;

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) currentId = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active-link', link.dataset.section === currentId);
    });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* -----------------------------------------------------
     4. MOBILE MENU
  ----------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinksWrap = document.getElementById('navLinks');

  const closeMobileMenu = () => {
    hamburger.classList.remove('open');
    navLinksWrap.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navLinksWrap.classList.toggle('open');
    hamburger.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
  });

  navLinksWrap.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  /* -----------------------------------------------------
     5. SEARCH OVERLAY
  ----------------------------------------------------- */
  const searchToggle = document.getElementById('searchToggle');
  const searchOverlay = document.getElementById('searchOverlay');
  const searchClose = document.getElementById('searchClose');
  const searchInput = document.getElementById('searchInput');
  const searchResults = document.getElementById('searchResults');

  // Simple searchable index built from the page's own sections
  const searchIndex = Array.from(sections).map((section) => ({
    id: section.id,
    title: section.querySelector('.section-title, .hero-title')?.textContent.replace(/\s+/g, ' ').trim() || section.id,
  }));

  const renderResults = (query) => {
    const q = query.trim().toLowerCase();
    const matches = q
      ? searchIndex.filter((item) => item.title.toLowerCase().includes(q) || item.id.includes(q))
      : searchIndex;

    searchResults.innerHTML = matches
      .map((item) => `<li><a href="#${item.id}">${item.title}</a></li>`)
      .join('') || '<li><span style="color:var(--text-gray); padding:14px 6px; display:block;">No matching section.</span></li>';
  };

  const openSearch = () => {
    searchOverlay.classList.add('open');
    searchOverlay.setAttribute('aria-hidden', 'false');
    searchToggle.setAttribute('aria-expanded', 'true');
    renderResults('');
    setTimeout(() => searchInput.focus(), 250);
  };

  const closeSearch = () => {
    searchOverlay.classList.remove('open');
    searchOverlay.setAttribute('aria-hidden', 'true');
    searchToggle.setAttribute('aria-expanded', 'false');
    searchInput.value = '';
  };

  searchToggle.addEventListener('click', openSearch);
  searchClose.addEventListener('click', closeSearch);
  searchInput.addEventListener('input', (e) => renderResults(e.target.value));
  searchResults.addEventListener('click', closeSearch);

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      openSearch();
    }
    if (e.key === 'Escape') {
      closeSearch();
      closeMobileMenu();
    }
  });

  /* -----------------------------------------------------
     6. HERO TYPING EFFECT + CONSOLE LINE
  ----------------------------------------------------- */
  const typingEl = document.getElementById('typingRole');
  const roles = [
   'Software Developer',
  'C++ | HTML | CSS | JavaScript',
  'Spring Boot Enthusiast',
  'Passionate Problem Solver'
 ];
  

  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const typeLoop = () => {
    const current = roles[roleIndex];

    if (!deleting) {
      charIndex++;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(typeLoop, 1600);
        return;
      }
    } else {
      charIndex--;
      typingEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }
    setTimeout(typeLoop, deleting ? 35 : 65);
  };
  typeLoop();

  // Console line — a tiny code-flavoured typing loop
  const consoleEl = document.getElementById('consoleLine');
  const consoleLines = [
    "System.out.println(\"Hello, World!\");",
    "@RestController // Spring Boot",
    "SELECT * FROM projects;",
    "git commit -m \"ship it\"",
  ];
  let cLineIndex = 0;
  let cCharIndex = 0;
  let cDeleting = false;

  const consoleTypeLoop = () => {
    const current = consoleLines[cLineIndex];

    if (!cDeleting) {
      cCharIndex++;
      consoleEl.textContent = current.slice(0, cCharIndex);
      if (cCharIndex === current.length) {
        cDeleting = true;
        setTimeout(consoleTypeLoop, 1800);
        return;
      }
    } else {
      cCharIndex--;
      consoleEl.textContent = current.slice(0, cCharIndex);
      if (cCharIndex === 0) {
        cDeleting = false;
        cLineIndex = (cLineIndex + 1) % consoleLines.length;
      }
    }
    setTimeout(consoleTypeLoop, cDeleting ? 20 : 45);
  };
  setTimeout(consoleTypeLoop, 900);

  /* -----------------------------------------------------
     7. SCROLL REVEAL (IntersectionObserver)
  ----------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -60px 0px' }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* -----------------------------------------------------
     8. ANIMATED STAT COUNTERS
  ----------------------------------------------------- */
  const statNums = document.querySelectorAll('.stat-num');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1400;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          statObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );
  statNums.forEach((el) => statObserver.observe(el));

  /* -----------------------------------------------------
     9. SKILL PROGRESS BARS
  ----------------------------------------------------- */
  const progressFills = document.querySelectorAll('.progress-fill');
  const progressObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = `${entry.target.dataset.width}%`;
          progressObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );
  progressFills.forEach((el) => progressObserver.observe(el));

  /* -----------------------------------------------------
     10. CONTACT FORM VALIDATION
  ----------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  const validators = {
    name: (v) => v.trim().length >= 2 || 'Please enter your name.',
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Enter a valid email address.',
    subject: (v) => v.trim().length >= 3 || 'Give your message a short subject.',
    message: (v) => v.trim().length >= 10 || 'Message should be at least 10 characters.',
  };

  const showFieldError = (field, message) => {
    const errorEl = contactForm.querySelector(`.field-error[data-for="${field}"]`);
    if (errorEl) errorEl.textContent = message || '';
  };

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    Object.entries(validators).forEach(([field, validate]) => {
      const input = contactForm.querySelector(`#${field}`);
      const result = validate(input.value);
      if (result !== true) {
        showFieldError(field, result);
        isValid = false;
      } else {
        showFieldError(field, '');
      }
    });

    if (!isValid) {
      formStatus.textContent = 'Please fix the highlighted fields.';
      formStatus.style.color = '#ff6b6b';
      return;
    }

    // No backend is wired up — simulate a successful send.
    formStatus.style.color = 'var(--accent)';
    formStatus.textContent = 'Sending…';

    setTimeout(() => {
      formStatus.textContent = `Thanks — your message has been queued. I'll reply as soon as I can.`;
      contactForm.reset();
    }, 900);
  });

  /* -----------------------------------------------------
     11. BACK TO TOP + SCROLL INDICATOR
  ----------------------------------------------------- */
  const backToTop = document.getElementById('backToTop');
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const scrollIndicator = document.getElementById('scrollIndicator');
  scrollIndicator.addEventListener('click', () => {
    document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
  });

  /* -----------------------------------------------------
     12. CURRENT YEAR
  ----------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

});
