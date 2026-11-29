/* ==========================================================================
   DEVANJAN DAS — PORTFOLIO INTERACTIVE SCRIPT
   Vanilla JS split into small, focused functions.
   ========================================================================== */

'use strict';

// Mark <html> as JS-enabled so CSS reveal animations only hide elements when JS runs
document.documentElement.classList.add('js-enabled');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PROJECTS_DATA = {
  genfit: {
    title: 'GenFit: Campus Fitness & Wellness App',
    subtitle: 'Team project by Team APEX 404, Government College of Engineering Kalahandi.',
    category: 'App / Mobile',
    image: 'assets/genfit/genfit-workout.jpg',
    alt: 'GenFit AI workout coach with pose detection',
    whatItDoes: 'GenFit helps students stay fit around hostel and college life. The phone camera counts push-ups and squats using pose detection and checks the movement, so no extra equipment is needed. A nutrition section covers the hostel mess menu, a local Indian food database, meal logging and budget-friendly alternatives, plus camera food scanning. Daily steps, water, calories and active time show on a dashboard, and steps also move you along the Odisha Fitness Trail from Bhubaneswar to Cuttack, Konark and Puri. Built for Indian college students, with local food, campus-style challenges and on-device processing, so it needs no paid cloud backend.',
    highlights: [
      'Real-time push-up and squat counting with on-device pose detection (Google ML Kit)',
      'Adaptive workout difficulty',
      'Hostel menu, local food database and meal logging',
      'Food scanning with Gemini Vision when an API key is set, with a local food database as the fallback',
      'XP, levels, weekly quests, badges and daily streaks',
      'Odisha Fitness Trail that turns steps into distance (128 km route)',
      'Leaderboards, accountability partners and local activity spots (demo community data)',
      'Automated Flutter test suite covering the app\u2019s services and screens'
    ],
    technologies: [
      'Flutter',
      'Dart',
      'Google ML Kit Pose Detection',
      'Camera',
      'Pedometer',
      'Google Generative AI (Gemini)',
      'Permission Handler',
      'Image Picker',
      'Git & GitHub'
    ],
    gallery: [
      {
        src: 'assets/genfit/genfit-welcome.jpg',
        alt: 'GenFit welcome screen',
        caption: 'Welcome'
      },
      {
        src: 'assets/genfit/genfit-home.jpg',
        alt: 'GenFit home dashboard with daily progress and streak',
        caption: 'Dashboard'
      },
      {
        src: 'assets/genfit/genfit-workout.jpg',
        alt: 'GenFit AI workout coach with pose detection',
        caption: 'AI Workout Coach'
      },
      {
        src: 'assets/genfit/genfit-nutrition.jpg',
        alt: 'GenFit nutrition screen with mess menu logging and food scan',
        caption: 'Nutrition'
      },
      {
        src: 'assets/genfit/genfit-journey.jpg',
        alt: 'GenFit Odisha Fitness Trail journey screen',
        caption: 'Odisha Trail'
      },
      {
        src: 'assets/genfit/shot3-leaderboard.jpg',
        alt: 'GenFit campus leaderboard',
        caption: 'Leaderboard'
      }
    ],
    links: [
      {
        label: 'Download APK',
        url: 'https://drive.google.com/file/d/1qR22yHJc5SouC1JYWJEFhAyJi4ZXr-vo/view?usp=drivesdk',
        primary: true
      },
      {
        label: 'Watch Demo',
        url: 'https://drive.google.com/file/d/16PxcD3H-cP0aDdmJ4WhmQVPFR1VkKO7J/view?usp=sharing'
      },
      {
        label: 'View Presentation',
        url: 'assets/genfit/genfit-presentation.pdf',
        newTab: true
      },
      { label: 'Source Code', url: 'https://github.com/DevBuilds/genfit' }
    ],
    liveNote: 'Android only. Your phone may ask you to allow installs from this source.'
  },
  portfolio: {
    title: 'Personal Portfolio',
    category: 'Web',
    image: 'assets/projects/portfolio.jpg',
    alt: 'Personal Portfolio responsive website preview',
    address: 'devbuilds.github.io',
    description: 'A responsive personal portfolio with a forest-themed animated background, a theme switcher with a shatter transition, and an interactive project showcase.',
    note: 'Built with semantic HTML, modern CSS, and vanilla JavaScript.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'Live Site',
        url: 'https://devbuilds.github.io/personal-portfolio-website/',
        primary: true
      },
      {
        label: 'Source Code',
        url: 'https://github.com/DevBuilds/personal-portfolio-website'
      }
    ]
  },
  aiml: {
    title: 'Movie Recommender: Python Movie Discovery App',
    category: 'AI / ML',
    image: 'assets/projects/movie-recommender.jpg',
    alt: 'Movie Recommender web application preview',
    address: 'movie-recommender',
    whatItDoes: "A web app that recommends movies using text similarity. Search by a movie you like, or describe a mood such as 'sad' or 'funny and romantic'. It also supports actor search, genre filters and a random 'surprise me' pick. If a title is misspelled, it suggests 'did you mean...' options instead of guessing wrong, and every result shows a match score.",
    howItWorks: "Each movie's genres, keywords and plot are turned into numbers with TF-IDF, and movies are ranked by cosine similarity to your search. A mood dictionary translates feelings into related words.",
    technologies: [
      'Python',
      'Flask',
      'pandas',
      'scikit-learn',
      'HTML',
      'CSS',
      'JavaScript',
      'TMDB 5000 dataset (Kaggle)',
      'unittest',
      'Git & GitHub',
      'Render'
    ],
    links: [
      { label: 'Live Demo', url: 'https://movie-recommender-e4ko.onrender.com', primary: true },
      { label: 'Source Code', url: 'https://github.com/DevBuilds/movie-recommender' }
    ],
    liveNote: 'Hosted on a free plan, so the first load can take up to a minute.'
  }
};

const MODE_COPY = {
  developer: {
    badge: 'DEVELOPER MODE // CSE STUDENT',
    tagline: 'Driven by curiosity, defined by creation.',
    subcopy: 'Exploring software development, cybersecurity, and AI/ML while building a strong foundation in code and problem solving.',
    terminalTitle: 'profile.dev.json',
    terminalHtml: `
      <p><span class="t-key">focus:</span> <span class="t-val">"Software Dev &amp; Cybersecurity"</span></p>
      <p><span class="t-key">learning:</span> <span class="t-val">"HTML, CSS, JS, Python, C"</span></p>
      <p><span class="t-key">mindset:</span> <span class="t-val">"Experiment. Learn. Build."</span></p>
    `,
    skillsSubtitle: "The technical foundation I'm building, one project at a time."
  },
  personal: {
    badge: 'PERSONAL MODE // CREATOR & LEARNER',
    tagline: 'Curiosity first — turning everyday ideas into thoughtful creations.',
    subcopy: 'Beyond syntax and terminals, I value creative thinking, clear communication, teamwork, and continuous self-learning.',
    terminalTitle: 'profile.human.json',
    terminalHtml: `
      <p><span class="t-key">traits:</span> <span class="t-val">"Curious, Adaptable, Creative"</span></p>
      <p><span class="t-key">strengths:</span> <span class="t-val">"Problem Solving &amp; Teamwork"</span></p>
      <p><span class="t-key">goal:</span> <span class="t-val">"Build meaningful things"</span></p>
    `,
    skillsSubtitle: 'Soft skills and a growth mindset that shape how I learn and work.'
  }
};

/* --------------------------------------------------------------------------
   1. CINEMATIC INTRO (Greetings, Counter, Split Reveal & Session Persistence)
   -------------------------------------------------------------------------- */
const INTRO_SEEN_KEY = 'portfolio-intro-seen';
let introCompleted = false;
let introRevealStarted = false;
let introGreetingTimer = null;
let introCounterRaf = null;
let introSafetyTimer = null;
let introOnComplete = null;

/**
 * Finishes the intro: unlocks page scroll, removes the overlay from the DOM,
 * saves the session flag, triggers the hero entrance, and starts deferred effects.
 */
function endIntro() {
  if (introCompleted) return;
  introCompleted = true;

  if (introGreetingTimer) window.clearTimeout(introGreetingTimer);
  if (introCounterRaf) cancelAnimationFrame(introCounterRaf);
  if (introSafetyTimer) window.clearTimeout(introSafetyTimer);

  document.documentElement.classList.remove('is-intro-locked');
  window.removeEventListener('keydown', onIntroKeySkip);

  const overlay = document.getElementById('intro');
  if (overlay && overlay.parentNode) {
    overlay.parentNode.removeChild(overlay);
  }

  try {
    window.sessionStorage.setItem(INTRO_SEEN_KEY, '1');
  } catch (_) {
    /* ignore storage errors in private mode */
  }

  const heroSection = document.getElementById('hero');
  if (heroSection) {
    heroSection.classList.remove('is-hero-waiting');
    heroSection.classList.add('is-hero-ready');
  }

  if (typeof introOnComplete === 'function') {
    introOnComplete();
    introOnComplete = null;
  }
}

/**
 * Slides the two intro halves apart over ~900ms (or fades in 0.4s for reduced motion)
 * and then calls endIntro() to clean up.
 */
function playReveal() {
  if (introRevealStarted || introCompleted) return;
  introRevealStarted = true;

  if (introGreetingTimer) window.clearTimeout(introGreetingTimer);
  if (introCounterRaf) cancelAnimationFrame(introCounterRaf);

  const overlay = document.getElementById('intro');
  const digitsEl = document.getElementById('intro-digits');
  const lineEl = document.getElementById('intro-progress-line');
  if (digitsEl) digitsEl.textContent = '100';
  if (lineEl) lineEl.style.transform = 'scaleX(1)';

  if (!overlay) {
    endIntro();
    return;
  }

  if (prefersReducedMotion) {
    overlay.classList.add('is-reduced-fade', 'is-revealing');
    window.setTimeout(endIntro, 420);
    return;
  }

  overlay.classList.add('is-revealing');
  window.setTimeout(endIntro, 620);
}

/**
 * Handles Space/Enter or click-to-skip so the user can jump straight to the reveal.
 */
function skipIntro(event) {
  if (event && event.type === 'keydown') {
    event.preventDefault();
  }
  playReveal();
}

function onIntroKeySkip(event) {
  if ((event.code === 'Space' || event.code === 'Enter') && !introRevealStarted) {
    skipIntro(event);
  }
}

/**
 * Cycles through 13 multilingual greetings (~260ms each, 500ms on final "Welcome"),
 * updating lang and dir="rtl"/"ltr" on the greeting container.
 */
function runGreetings() {
  try {
    const greetingEl = document.getElementById('intro-greeting');
    const wordEl = document.getElementById('intro-word');
    if (!greetingEl || !wordEl) return;

    const greetings = [
      { text: 'Hello', lang: 'en', dir: 'ltr' },
      { text: 'नमस्ते', lang: 'hi', dir: 'ltr' },
      { text: 'ନମସ୍କାର', lang: 'or', dir: 'ltr' },
      { text: 'નમસ્તે', lang: 'gu', dir: 'ltr' },
      { text: 'مرحبا', lang: 'ar', dir: 'rtl' },
      { text: 'السلام علیکم', lang: 'ur', dir: 'rtl' },
      { text: 'こんにちは', lang: 'ja', dir: 'ltr' },
      { text: 'Привет', lang: 'ru', dir: 'ltr' },
      { text: 'Hola', lang: 'es', dir: 'ltr' },
      { text: 'Bonjour', lang: 'fr', dir: 'ltr' },
      { text: 'Guten Tag', lang: 'de', dir: 'ltr' },
      { text: 'Ciao', lang: 'it', dir: 'ltr' },
      { text: 'Welcome', lang: 'en', dir: 'ltr' }
    ];

    let index = 0;

    function showNextWord() {
      try {
        if (introRevealStarted || introCompleted) return;
        index += 1;
        if (index >= greetings.length) {
          introGreetingTimer = window.setTimeout(playReveal, 500);
          return;
        }

        const item = greetings[index];
        wordEl.classList.add('is-switching');
        introGreetingTimer = window.setTimeout(() => {
          greetingEl.setAttribute('lang', item.lang);
          greetingEl.setAttribute('dir', item.dir);
          wordEl.textContent = item.text;
          wordEl.classList.remove('is-switching');
          introGreetingTimer = window.setTimeout(showNextWord, 200);
        }, 60);
      } catch (_) {
        endIntro();
      }
    }

    introGreetingTimer = window.setTimeout(showNextWord, 260);
  } catch (_) {
    endIntro();
  }
}

/**
 * Counts smoothly from 000 to 100 in sync with the greetings (~3.3s) using
 * an ease-out curve and grows the bottom 2px gold progress line with scaleX.
 */
function runCounter() {
  try {
    const digitsEl = document.getElementById('intro-digits');
    const lineEl = document.getElementById('intro-progress-line');
    const duration = 3300;
    const start = performance.now();

    function tick(now) {
      try {
        if (introRevealStarted || introCompleted) return;
        const raw = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - raw, 2.2);
        const value = Math.round(eased * 100);

        if (digitsEl) digitsEl.textContent = String(value).padStart(3, '0');
        if (lineEl) lineEl.style.transform = `scaleX(${eased.toFixed(4)})`;

        if (raw < 1) {
          introCounterRaf = requestAnimationFrame(tick);
        }
      } catch (_) {
        endIntro();
      }
    }

    introCounterRaf = requestAnimationFrame(tick);
  } catch (_) {
    endIntro();
  }
}

/**
 * Initializes the cinematic intro once per browser session, or skips immediately
 * if already seen (unless ?intro=1 is in the URL). Holds off deferred animations.
 */
function initIntro(onComplete) {
  introOnComplete = onComplete;
  try {
    const overlay = document.getElementById('intro');
    const heroSection = document.getElementById('hero');
    const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';

    let alreadySeen = false;
    if (!forceIntro) {
      try {
        alreadySeen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === '1';
      } catch (_) {
        alreadySeen = false;
      }
    }

    if (!overlay || alreadySeen) {
      endIntro();
      return;
    }

    if (heroSection && !prefersReducedMotion) {
      heroSection.classList.add('is-hero-waiting');
    }

    document.documentElement.classList.add('is-intro-locked');
    introSafetyTimer = window.setTimeout(endIntro, 6000);

    const skipBtn = document.getElementById('intro-skip');
    if (skipBtn) {
      skipBtn.addEventListener('click', (event) => {
        event.stopPropagation();
        skipIntro(event);
      });
    }
    overlay.addEventListener('click', skipIntro);
    window.addEventListener('keydown', onIntroKeySkip);

    if (prefersReducedMotion) {
      playReveal();
      return;
    }

    runGreetings();
    runCounter();
  } catch (_) {
    endIntro();
  }
}

/* --------------------------------------------------------------------------
   2. STICKY NAVBAR, ACTIVE SECTION & MOBILE MENU
   -------------------------------------------------------------------------- */
function initNavigation() {
  const hamburger = document.getElementById('hamburger-btn');
  const navLinks = document.getElementById('nav-links');
  const links = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function closeMenu() {
    if (!hamburger || !navLinks) return;
    hamburger.setAttribute('aria-expanded', 'false');
    navLinks.classList.remove('is-open');
  }

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const expanded = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!expanded));
      navLinks.classList.toggle('is-open', !expanded);
    });

    links.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        links.forEach((link) => {
          link.classList.toggle('is-active', link.dataset.section === id);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}

/* --------------------------------------------------------------------------
   3. HERO TYPING ANIMATION
   -------------------------------------------------------------------------- */
function initTypingEffect() {
  const target = document.getElementById('typing-text');
  if (!target) return;

  const roles = [
    'Computer Science Student',
    'Aspiring Software Developer',
    'Cybersecurity Enthusiast'
  ];

  if (prefersReducedMotion) {
    target.textContent = roles[0];
    return;
  }

  let roleIndex = 0;
  let charIndex = roles[0].length;
  let isDeleting = true;
  let timeoutId = null;

  function scheduleNext(delay) {
    if (timeoutId) window.clearTimeout(timeoutId);
    timeoutId = window.setTimeout(tick, delay);
  }

  function tick() {
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      charIndex = Math.max(0, charIndex - 1);
      target.textContent = charIndex === 0 ? '\u00A0' : currentRole.slice(0, charIndex);
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        scheduleNext(180);
        return;
      }
      scheduleNext(32);
    } else {
      charIndex = Math.min(currentRole.length, charIndex + 1);
      target.textContent = currentRole.slice(0, charIndex);
      if (charIndex === currentRole.length) {
        isDeleting = true;
        scheduleNext(2200);
        return;
      }
      scheduleNext(55);
    }
  }

  scheduleNext(2200);
}

/**
 * Runs a 900ms blur-glitch scramble morph between "DEVANJAN" and "DEV"
 * every 7 seconds and on hover/focus. Pauses when hero is off-screen or tab hidden.
 */
function initNameGlitch() {
  const nameEl = document.getElementById('hero-name-glitch');
  const heroEl = document.getElementById('hero');
  const titleEl = document.querySelector('.hero-title');
  if (!nameEl || !heroEl || prefersReducedMotion) return;

  const fullName = 'DEVANJAN';
  const shortName = 'DEV';
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let isAnimating = false;
  let isShort = false;
  let isHeroVisible = true;
  let cycleTimer = null;
  let holdTimer = null;
  let rafId = null;

  function scrambleTo(targetText, onDone) {
    const startText = nameEl.textContent;
    const maxLen = Math.max(startText.length, targetText.length);
    const duration = 900;
    const start = performance.now();

    nameEl.classList.add('is-glitching');

    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const currentLen = Math.round(startText.length + (targetText.length - startText.length) * t);
      let out = '';

      for (let i = 0; i < currentLen; i += 1) {
        if (targetText[i] === ' ') {
          out += ' ';
        } else if (t > (i + 1) / (maxLen + 1) && i < targetText.length) {
          out += targetText[i];
        } else {
          out += chars[Math.floor(Math.random() * chars.length)];
        }
      }

      nameEl.textContent = out;
      if (t < 1) {
        rafId = requestAnimationFrame(frame);
      } else {
        nameEl.textContent = targetText;
        nameEl.classList.remove('is-glitching');
        if (typeof onDone === 'function') onDone();
      }
    }

    rafId = requestAnimationFrame(frame);
  }

  function runMorphSequence() {
    if (isAnimating || isShort || !isHeroVisible || document.hidden) return;
    isAnimating = true;

    scrambleTo(shortName, () => {
      isShort = true;
      holdTimer = window.setTimeout(() => {
        scrambleTo(fullName, () => {
          isShort = false;
          isAnimating = false;
        });
      }, 1400);
    });
  }

  function scheduleCycle() {
    if (cycleTimer) window.clearInterval(cycleTimer);
    cycleTimer = window.setInterval(runMorphSequence, 7000);
  }

  if (titleEl) {
    titleEl.addEventListener('mouseenter', runMorphSequence);
    titleEl.addEventListener('focusin', runMorphSequence);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      isHeroVisible = entries[0] ? entries[0].isIntersecting : true;
    },
    { threshold: 0.1 }
  );
  observer.observe(heroEl);

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      if (holdTimer) window.clearTimeout(holdTimer);
      nameEl.textContent = fullName;
      nameEl.classList.remove('is-glitching');
      isShort = false;
      isAnimating = false;
    }
  });

  scheduleCycle();
}

/* --------------------------------------------------------------------------
   4. PERSONAL / DEVELOPER MODE SWITCHER
   -------------------------------------------------------------------------- */
function initModeSwitcher() {
  const buttons = document.querySelectorAll('.mode-btn');
  const badgeEl = document.getElementById('hero-mode-badge');
  const taglineEl = document.getElementById('hero-tagline');
  const subcopyEl = document.getElementById('hero-subcopy');
  const termTitleEl = document.getElementById('card-terminal-title');
  const termBodyEl = document.getElementById('card-terminal-body');
  const skillsSubEl = document.getElementById('skills-mode-subtitle');
  const skillCards = document.querySelectorAll('.skill-card[data-skill-group]');
  const portraitColor = document.getElementById('hero-portrait-color');
  const portraitBw = document.getElementById('hero-portrait-bw');

  function applyMode(mode) {
    const copy = MODE_COPY[mode] || MODE_COPY.developer;
    document.documentElement.setAttribute('data-mode', mode);

    buttons.forEach((btn) => {
      const active = btn.dataset.modeTarget === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (badgeEl) badgeEl.textContent = copy.badge;
    if (taglineEl) taglineEl.textContent = copy.tagline;
    if (subcopyEl) subcopyEl.textContent = copy.subcopy;
    if (termTitleEl) termTitleEl.textContent = copy.terminalTitle;
    if (termBodyEl) termBodyEl.innerHTML = copy.terminalHtml;
    if (skillsSubEl) skillsSubEl.textContent = copy.skillsSubtitle;

    if (portraitColor && portraitBw) {
      const isPersonal = mode === 'personal';
      portraitColor.classList.toggle('is-active', isPersonal);
      portraitBw.classList.toggle('is-active', !isPersonal);
      portraitColor.setAttribute('aria-hidden', String(!isPersonal));
      portraitBw.setAttribute('aria-hidden', String(isPersonal));
    }

    skillCards.forEach((card) => {
      const group = card.dataset.skillGroup;
      const shouldHighlight =
        (mode === 'developer' && group === 'dev') ||
        (mode === 'personal' && group === 'personal');
      card.classList.toggle('is-highlighted', shouldHighlight);
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyMode(btn.dataset.modeTarget);
    });
  });

  applyMode('developer');
}

/* --------------------------------------------------------------------------
   5. ANIMATED STAT COUNTERS & SKILL PROGRESS BARS
   -------------------------------------------------------------------------- */
function initCountersAndBars() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  const progressFills = document.querySelectorAll('.progress-fill[data-progress]');

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || '';

    if (prefersReducedMotion || target === 0) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 900;
    const start = performance.now();

    function step(now) {
      const elapsed = Math.min(1, (now - start) / duration);
      const value = Math.round(elapsed * target);
      el.textContent = `${value}${suffix}`;
      if (elapsed < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.4 }
  );

  statNumbers.forEach((el) => statObserver.observe(el));

  const barObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const pct = entry.target.dataset.progress || '0';
        entry.target.style.width = `${pct}%`;
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.3 }
  );

  progressFills.forEach((el) => barObserver.observe(el));
}

/* --------------------------------------------------------------------------
   7. PROJECT FILTERS, HOVER TILT & DETAIL MODAL
   -------------------------------------------------------------------------- */
function initProjects() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  const modal = document.getElementById('project-modal');
  const modalDialog = document.getElementById('modal-dialog');
  const modalScrollBody = document.getElementById('modal-scroll-body');
  const modalClose = document.getElementById('modal-close');
  const modalMedia = document.getElementById('modal-media');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalDesc = document.getElementById('modal-desc');
  const modalNote = document.getElementById('modal-note');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalGallery = document.getElementById('modal-gallery');
  const modalTech = document.getElementById('modal-tech');
  const modalLinks = document.getElementById('modal-links');
  const lightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-image');
  const lightboxClose = document.getElementById('lightbox-close');

  let lastFocusedEl = null;
  let activeTriggerCard = null;

  // Attach fallback handlers to portrait and card cover images
  document.querySelectorAll('.hero-portrait-wrap img').forEach((img) => {
    img.addEventListener('error', () => {
      const wrap = img.closest('.hero-portrait-wrap');
      if (wrap) wrap.classList.add('is-fallback');
      img.hidden = true;
    });
  });

  // Subtle portrait tilt on desktop with fine pointer
  const portraitWrap = document.getElementById('hero-portrait-wrap');
  if (portraitWrap && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    portraitWrap.addEventListener('mousemove', (event) => {
      const rect = portraitWrap.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      portraitWrap.style.transform = `perspective(700px) rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg)`;
    });
    portraitWrap.addEventListener('mouseleave', () => {
      portraitWrap.style.transform = '';
    });
  }

  // Attach fallback handlers to card cover images and GenFit logo
  document.querySelectorAll('.cover-scene img').forEach((img) => {
    img.addEventListener('error', () => {
      const container = img.closest('.genfit-logo-wrap, .genfit-phone, .browser-frame__viewport');
      if (container) container.classList.add('is-fallback');
      img.hidden = true;
    });
  });

  function renderModalCover(projectId, data) {
    if (!modalMedia) return;
    if (projectId === 'genfit') {
      modalMedia.innerHTML =
        '<div class="cover-scene cover-scene--genfit">' +
        '<div class="cover-violet-glow" aria-hidden="true"></div>' +
        '<div class="genfit-cover-grid">' +
        '<div class="genfit-cover-brand">' +
        '<div class="genfit-logo-wrap"><img src="assets/genfit/genfit-logo.png" alt="GenFit logo" class="genfit-logo" loading="lazy" width="44" height="44"><span class="genfit-logo-fallback" aria-hidden="true">G</span></div>' +
        '<span class="genfit-wordmark">GenFit</span>' +
        '<span class="genfit-tagline">Smarter Fitness. Local Fuel. Stronger Campus.</span>' +
        '</div>' +
        '<div class="genfit-cover-phones">' +
        '<div class="genfit-phone genfit-phone--back"><img src="assets/genfit/genfit-journey.jpg" alt="GenFit Odisha Fitness Trail journey screen" loading="lazy" width="180" height="360"><span class="cover-fallback-title">GenFit</span></div>' +
        '<div class="genfit-phone genfit-phone--front"><img src="assets/genfit/genfit-workout.jpg" alt="GenFit AI workout coach with pose detection" loading="lazy" width="180" height="360"><span class="cover-fallback-title">GenFit</span></div>' +
        '</div></div><div class="cover-scrim" aria-hidden="true"></div></div>';
    } else {
      const addr = data.address || projectId;
      modalMedia.innerHTML =
        '<div class="cover-scene cover-scene--browser">' +
        '<div class="cover-glow" aria-hidden="true"></div>' +
        '<div class="browser-frame">' +
        `<div class="browser-frame__bar" aria-hidden="true"><span></span><span></span><span></span><small class="browser-frame__url">${addr}</small></div>` +
        `<div class="browser-frame__viewport"><img src="${data.image}" alt="${data.alt}" loading="lazy" width="640" height="380"><span class="cover-fallback-title">${data.title}</span></div>` +
        '</div><div class="cover-scrim" aria-hidden="true"></div></div>';
    }

    modalMedia.querySelectorAll('img').forEach((img) => {
      img.addEventListener('error', () => {
        const container = img.closest('.genfit-logo-wrap, .genfit-phone, .browser-frame__viewport');
        if (container) container.classList.add('is-fallback');
        img.hidden = true;
      });
    });
  }

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = alt;
    lightbox.hidden = false;
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  function openModal(projectId, triggerCard) {
    const data = PROJECTS_DATA[projectId];
    if (!data || !modal) return;

    lastFocusedEl = document.activeElement;
    activeTriggerCard = triggerCard || null;
    if (activeTriggerCard) {
      activeTriggerCard.classList.remove('is-tilting');
      activeTriggerCard.classList.add('is-modal-source');
    }

    renderModalCover(projectId, data);
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;

    if (modalSubtitle) {
      if (data.subtitle) {
        modalSubtitle.textContent = data.subtitle;
        modalSubtitle.hidden = false;
      } else {
        modalSubtitle.textContent = '';
        modalSubtitle.hidden = true;
      }
    }

    if (data.whatItDoes && data.howItWorks) {
      modalDesc.innerHTML = `<strong class="modal-subheading">What it does</strong>${data.whatItDoes}`;
      modalNote.innerHTML = `<strong class="modal-subheading">How it works</strong>${data.howItWorks}`;
      modalNote.hidden = false;
    } else if (data.whatItDoes) {
      modalDesc.innerHTML = `<strong class="modal-subheading">What it does</strong>${data.whatItDoes}`;
      modalNote.textContent = '';
      modalNote.hidden = true;
    } else {
      modalDesc.textContent = data.description;
      modalNote.textContent = data.note;
      modalNote.hidden = !data.note;
    }

    if (modalHighlights) {
      if (data.highlights && data.highlights.length) {
        modalHighlights.innerHTML =
          '<strong class="modal-subheading">Highlights</strong>' +
          `<ul class="modal-highlights-list">${data.highlights.map((item) => `<li>${item}</li>`).join('')}</ul>`;
        modalHighlights.hidden = false;
      } else {
        modalHighlights.innerHTML = '';
        modalHighlights.hidden = true;
      }
    }

    if (modalGallery) {
      if (data.gallery && data.gallery.length) {
        modalGallery.innerHTML = data.gallery
          .map(
            (shot) =>
              `<button type="button" class="modal-gallery-item" data-src="${shot.src}" data-alt="${shot.alt}" aria-label="Enlarge ${shot.alt}">` +
              `<img src="${shot.src}" alt="${shot.alt}" loading="lazy" width="240" height="480">` +
              (shot.caption ? `<span class="modal-gallery-caption">${shot.caption}</span>` : '') +
              `</button>`
          )
          .join('');
        modalGallery.hidden = false;
        modalGallery.querySelectorAll('.modal-gallery-item').forEach((item) => {
          item.addEventListener('click', () => openLightbox(item.dataset.src, item.dataset.alt));
        });
      } else {
        modalGallery.innerHTML = '';
        modalGallery.hidden = true;
      }
    }

    modalTech.innerHTML = `<span class="modal-tech-label">Tech stack:</span>` +
      data.technologies.map((tech) => `<span>${tech}</span>`).join('');

    const linksHtml = data.links
      .map((link) => {
        if (!link.url) {
          return `<span class="modal-link-placeholder">${link.label}</span>`;
        }
        const isExternal = link.url.startsWith('http');
        const targetAttr = (isExternal || link.newTab) ? 'target="_blank" rel="noopener noreferrer"' : '';
        const btnClass = link.primary ? 'btn btn-primary' : 'btn btn-outline';
        return `<a href="${link.url}" ${targetAttr} class="${btnClass}">${link.label}</a>`;
      })
      .join('');

    modalLinks.innerHTML = data.liveNote
      ? `${linksHtml}<p class="modal-live-note">${data.liveNote}</p>`
      : linksHtml;

    modal.hidden = false;
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
    if (modalScrollBody) modalScrollBody.scrollTop = 0;
    if (modalDialog) modalDialog.focus();
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    closeLightbox();
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
    if (activeTriggerCard) {
      activeTriggerCard.classList.remove('is-modal-source');
      activeTriggerCard = null;
    }
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  cards.forEach((card) => {
    card.addEventListener('click', () => openModal(card.dataset.projectId, card));
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openModal(card.dataset.projectId, card);
      }
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (event) => {
      if (event.target === modal) closeModal();
    });
  }
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (lightbox && !lightbox.hidden) {
        closeLightbox();
      } else {
        closeModal();
      }
    }
  });
}

/* --------------------------------------------------------------------------
   9. CONTACT FORM LIVE VALIDATION & MAILTO FALLBACK
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = {
    name: document.getElementById('contact-name'),
    email: document.getElementById('contact-email'),
    subject: document.getElementById('contact-subject'),
    message: document.getElementById('contact-message')
  };

  const errors = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    subject: document.getElementById('error-subject'),
    message: document.getElementById('error-message')
  };

  const statusEl = document.getElementById('form-status');

  function validateField(key) {
    const input = fields[key];
    const errorEl = errors[key];
    if (!input || !errorEl) return true;

    const value = input.value.trim();
    let msg = '';

    if (!value) {
      msg = 'This field is required.';
    } else if (key === 'name' && value.length < 2) {
      msg = 'Please enter at least 2 characters.';
    } else if (key === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      msg = 'Please enter a valid email address.';
    } else if (key === 'subject' && value.length < 3) {
      msg = 'Subject must be at least 3 characters.';
    } else if (key === 'message' && value.length < 10) {
      msg = 'Message must be at least 10 characters.';
    }

    errorEl.textContent = msg;
    input.setAttribute('aria-invalid', String(Boolean(msg)));
    return !msg;
  }

  Object.keys(fields).forEach((key) => {
    const input = fields[key];
    if (!input) return;
    input.addEventListener('input', () => validateField(key));
    input.addEventListener('blur', () => validateField(key));
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const allValid = Object.keys(fields).every((key) => validateField(key));

    if (!allValid) {
      statusEl.className = 'form-status is-error';
      statusEl.textContent = 'Please fix the highlighted fields before sending.';
      return;
    }

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const subject = fields.subject.value.trim();
    const message = fields.message.value.trim();

    const mailtoBody = `From: ${name} (${email})\n\n${message}`;
    const mailtoUrl = `mailto:dev.ind@outlook.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

    statusEl.className = 'form-status is-success';
    statusEl.textContent = 'Validation passed! Opening your email client via mailto fallback...';

    window.location.href = mailtoUrl;
    form.reset();
    Object.keys(fields).forEach((key) => {
      if (fields[key]) fields[key].setAttribute('aria-invalid', 'false');
    });
  });
}

/* --------------------------------------------------------------------------
   10. DARK / LIGHT THEME TOGGLE & 3.5s SHELL-BY-SHELL SHATTER TRANSITION
   -------------------------------------------------------------------------- */
const THEME_STORAGE_KEY = 'portfolio-theme';
let isThemeTransitioning = false;
let transitionCleanupTimer = null;
let transitionActiveNodes = [];
let transitionAnimations = [];

/**
 * Applies the selected theme to <html>, updates the toggle aria-label,
 * and saves the preference in localStorage.
 */
function applyTheme(theme) {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  root.setAttribute('data-theme', theme);
  window.localStorage.setItem(THEME_STORAGE_KEY, theme);

  if (toggleBtn) {
    toggleBtn.setAttribute(
      'aria-label',
      theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
    );
  }
}

/**
 * Cancels running animations, removes temporary overlays, and unlocks the toggle.
 */
function cleanupTransition() {
  if (transitionCleanupTimer) {
    window.clearTimeout(transitionCleanupTimer);
    transitionCleanupTimer = null;
  }

  transitionAnimations.forEach((anim) => {
    try { anim.cancel(); } catch (_) { /* ignore */ }
  });
  transitionAnimations = [];

  transitionActiveNodes.forEach((node) => {
    if (node && node.parentNode) node.parentNode.removeChild(node);
  });
  transitionActiveNodes = [];

  document.body.classList.remove('is-trembling');
  isThemeTransitioning = false;
}

/**
 * Draws jagged SVG crack lines + small branches radiating from (originX, originY)
 * over 0 to 0.7s, then fades them out between 2.9s and 3.5s.
 */
function createCracks(originX, originY, accentColor) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw < 768;
  const crackCount = isMobile ? 6 : 10;
  const maxDist = Math.hypot(Math.max(originX, vw - originX), Math.max(originY, vh - originY)) * 1.12;

  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('class', 'theme-cracks-overlay');
  svg.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
  svg.setAttribute('aria-hidden', 'true');
  svg.style.filter = `drop-shadow(0 0 7px ${accentColor})`;

  for (let i = 0; i < crackCount; i += 1) {
    const baseAngle = (Math.PI * 2 * i) / crackCount + (Math.random() - 0.5) * 0.3;
    const segments = 7;
    let cx = originX;
    let cy = originY;
    let d = `M ${cx.toFixed(1)} ${cy.toFixed(1)}`;

    for (let s = 1; s <= segments; s += 1) {
      const dist = (maxDist / segments) * s;
      const angle = baseAngle + (Math.random() - 0.5) * 0.24;
      cx = originX + Math.cos(angle) * dist;
      cy = originY + Math.sin(angle) * dist;
      d += ` L ${cx.toFixed(1)} ${cy.toFixed(1)}`;

      if (s === 2 || s === 4 || s === 5) {
        const branchAngle = angle + (Math.random() > 0.5 ? 0.45 : -0.45);
        const branchLen = maxDist * (0.1 + Math.random() * 0.1);
        const bx = cx + Math.cos(branchAngle) * branchLen;
        const by = cy + Math.sin(branchAngle) * branchLen;
        const branch = document.createElementNS(svgNS, 'path');
        branch.setAttribute('class', 'theme-crack-line');
        branch.setAttribute('d', `M ${cx.toFixed(1)} ${cy.toFixed(1)} L ${bx.toFixed(1)} ${by.toFixed(1)}`);
        branch.setAttribute('stroke', accentColor);
        branch.setAttribute('stroke-width', '1.2');
        const bLen = Math.ceil(branchLen) + 12;
        branch.style.strokeDasharray = `${bLen}`;
        branch.style.strokeDashoffset = `${bLen}`;
        branch.style.transition = `stroke-dashoffset 380ms ease-out ${160 + s * 60}ms`;
        svg.appendChild(branch);
      }
    }

    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('class', 'theme-crack-line');
    path.setAttribute('d', d);
    path.setAttribute('stroke', accentColor);
    path.setAttribute('stroke-width', isMobile ? '1.6' : '2');
    const approxLen = Math.ceil(maxDist * 1.3);
    path.style.strokeDasharray = `${approxLen}`;
    path.style.strokeDashoffset = `${approxLen}`;
    path.style.transition = `stroke-dashoffset 680ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 15}ms`;
    svg.appendChild(path);
  }

  document.body.appendChild(svg);
  transitionActiveNodes.push(svg);

  requestAnimationFrame(() => {
    svg.querySelectorAll('.theme-crack-line').forEach((line) => {
      line.style.strokeDashoffset = '0';
    });
  });

  // Fade out cracks from 2.9s to 3.45s
  const fadeAnim = svg.animate([{ opacity: 1 }, { opacity: 0 }], {
    delay: 2900,
    duration: 550,
    easing: 'ease-out',
    fill: 'forwards'
  });
  transitionAnimations.push(fadeAnim);

  return svg;
}

/**
 * Generates 4 concentric shells of irregular shards around (originX, originY).
 * Shell 1 starts at 0.5s, Shell 2 at 1.1s, Shell 3 at 1.7s, Shell 4 at 2.3s,
 * with a clockwise 0-250ms stagger inside each shell.
 */
function createShells(originX, originY) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = vw < 768;
  const shardsPerShell = isMobile ? 8 : 14;
  const maxDist = Math.hypot(Math.max(originX, vw - originX), Math.max(originY, vh - originY)) * 1.18;

  const ringRadii = [0, maxDist * 0.18, maxDist * 0.42, maxDist * 0.7, maxDist];
  const shellStartTimes = [500, 1100, 1700, 2300];
  const shards = [];

  for (let s = 0; s < 4; s += 1) {
    const rInner = ringRadii[s];
    const rOuter = ringRadii[s + 1];

    // Precompute jittered radial angles around the circle for this shell
    const angles = [];
    for (let i = 0; i < shardsPerShell; i += 1) {
      const base = (Math.PI * 2 * i) / shardsPerShell - Math.PI / 2;
      angles.push(base + (Math.random() - 0.5) * (Math.PI * 2 / shardsPerShell) * 0.3);
    }

    for (let i = 0; i < shardsPerShell; i += 1) {
      const a0 = angles[i];
      const a1 = i === shardsPerShell - 1 ? angles[0] + Math.PI * 2 : angles[i + 1];
      const rIn0 = rInner === 0 ? 0 : rInner * (0.9 + Math.random() * 0.2);
      const rIn1 = rInner === 0 ? 0 : rInner * (0.9 + Math.random() * 0.2);
      const rOut0 = rOuter * (0.92 + Math.random() * 0.16);
      const rOut1 = rOuter * (0.92 + Math.random() * 0.16);

      const pts = rInner === 0
        ? [
            { x: originX, y: originY },
            { x: originX + Math.cos(a0) * rOut0, y: originY + Math.sin(a0) * rOut0 },
            { x: originX + Math.cos(a1) * rOut1, y: originY + Math.sin(a1) * rOut1 }
          ]
        : [
            { x: originX + Math.cos(a0) * rIn0, y: originY + Math.sin(a0) * rIn0 },
            { x: originX + Math.cos(a0) * rOut0, y: originY + Math.sin(a0) * rOut0 },
            { x: originX + Math.cos(a1) * rOut1, y: originY + Math.sin(a1) * rOut1 },
            { x: originX + Math.cos(a1) * rIn1, y: originY + Math.sin(a1) * rIn1 }
          ];

      const cx = pts.reduce((sum, p) => sum + p.x, 0) / pts.length;
      const cy = pts.reduce((sum, p) => sum + p.y, 0) / pts.length;
      const clockwiseDelay = Math.round((i / shardsPerShell) * 250);

      shards.push({
        pts,
        cx,
        cy,
        delay: shellStartTimes[s] + clockwiseDelay,
        tilt: (Math.random() - 0.5) * 16,
        driftX: (Math.random() - 0.5) * 28,
        fallY: 60 + Math.random() * 75
      });
    }
  }

  return shards;
}

/**
 * Runs the 3.5-second shell-by-shell shatter animation using the View Transitions API
 * (or gradient shard divs as fallback), followed by a soft gold light sweep.
 */
function playShells(originX, originY, oldTheme, newTheme) {
  isThemeTransitioning = true;
  document.body.classList.add('is-trembling');
  window.setTimeout(() => document.body.classList.remove('is-trembling'), 350);

  const accentColor = newTheme === 'dark' ? '#D8C08A' : '#0A5E4E';
  createCracks(originX, originY, accentColor);
  const shards = createShells(originX, originY);

  // 5-second safety timeout guarantees no overlay can ever remain stuck
  transitionCleanupTimer = window.setTimeout(cleanupTransition, 5000);

  // Soft gold light sweep crossing the screen at 2.9s - 3.5s
  const sweepEl = document.createElement('div');
  sweepEl.className = 'theme-light-sweep';
  sweepEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(sweepEl);
  transitionActiveNodes.push(sweepEl);

  const sweepAnim = sweepEl.animate(
    [
      { transform: 'translate3d(0, 0, 0) skewX(-18deg)', opacity: 0 },
      { opacity: 1, offset: 0.35 },
      { transform: 'translate3d(420%, 0, 0) skewX(-18deg)', opacity: 0 }
    ],
    { delay: 2850, duration: 650, easing: 'ease-in-out', fill: 'forwards' }
  );
  transitionAnimations.push(sweepAnim);

  if (typeof document.startViewTransition === 'function') {
    const svgNS = 'http://www.w3.org/2000/svg';
    const clipSvg = document.createElementNS(svgNS, 'svg');
    clipSvg.setAttribute('width', '0');
    clipSvg.setAttribute('height', '0');
    clipSvg.style.position = 'fixed';
    clipSvg.setAttribute('aria-hidden', 'true');

    const defs = document.createElementNS(svgNS, 'defs');
    const clipPath = document.createElementNS(svgNS, 'clipPath');
    clipPath.setAttribute('id', 'vt-shard-clip');
    clipPath.setAttribute('clipPathUnits', 'userSpaceOnUse');

    const polys = shards.map((shard) => {
      const poly = document.createElementNS(svgNS, 'polygon');
      poly.setAttribute('points', shard.pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' '));
      poly.style.transformOrigin = `${shard.cx.toFixed(1)}px ${shard.cy.toFixed(1)}px`;
      clipPath.appendChild(poly);
      return { poly, shard };
    });

    defs.appendChild(clipPath);
    clipSvg.appendChild(defs);
    document.body.appendChild(clipSvg);
    transitionActiveNodes.push(clipSvg);

    const styleEl = document.createElement('style');
    styleEl.textContent = '::view-transition-old(root){clip-path:url(#vt-shard-clip);}';
    document.head.appendChild(styleEl);
    transitionActiveNodes.push(styleEl);

    const vt = document.startViewTransition(() => {
      applyTheme(newTheme);
    });

    vt.ready
      .then(() => {
        polys.forEach(({ poly, shard }) => {
          const anim = poly.animate(
            [
              { transform: 'translate(0px, 0px) rotate(0deg) scale(1)' },
              { transform: `translate(${shard.driftX.toFixed(1)}px, ${shard.fallY.toFixed(1)}px) rotate(${shard.tilt.toFixed(1)}deg) scale(0)` }
            ],
            {
              delay: shard.delay,
              duration: 700,
              easing: 'cubic-bezier(0.55, 0, 1, 0.45)',
              fill: 'forwards'
            }
          );
          transitionAnimations.push(anim);
        });
      })
      .catch(() => {
        applyTheme(newTheme);
      });

    window.setTimeout(cleanupTransition, 3550);
    return;
  }

  // Fallback for browsers without View Transitions API
  const oldGradient = oldTheme === 'dark'
    ? 'linear-gradient(160deg, #071B1E 0%, #093B33 60%, #103F46 100%)'
    : 'linear-gradient(160deg, #F2EDE1 0%, #D9E2D8 60%, #E6DFCE 100%)';

  const container = document.createElement('div');
  container.className = 'theme-shards-overlay';
  container.setAttribute('aria-hidden', 'true');

  const shardEls = shards.map((shard) => {
    const el = document.createElement('div');
    el.className = 'theme-shard';
    el.style.background = oldGradient;
    el.style.clipPath = `polygon(${shard.pts.map((p) => `${p.x.toFixed(1)}px ${p.y.toFixed(1)}px`).join(', ')})`;
    el.style.transformOrigin = `${shard.cx.toFixed(1)}px ${shard.cy.toFixed(1)}px`;
    container.appendChild(el);
    return { el, shard };
  });

  document.body.appendChild(container);
  transitionActiveNodes.push(container);
  applyTheme(newTheme);

  shardEls.forEach(({ el, shard }) => {
    const anim = el.animate(
      [
        { transform: 'translate3d(0, 0, 0) rotate(0deg) scale(1)', opacity: 1 },
        { transform: `translate3d(${shard.driftX.toFixed(1)}px, ${shard.fallY.toFixed(1)}px, 0) rotate(${shard.tilt.toFixed(1)}deg) scale(0.85)`, opacity: 0 }
      ],
      {
        delay: shard.delay,
        duration: 700,
        easing: 'cubic-bezier(0.55, 0, 1, 0.45)',
        fill: 'forwards'
      }
    );
    transitionAnimations.push(anim);
  });

  window.setTimeout(cleanupTransition, 3550);
}

/**
 * Handles clicks on the theme toggle button, blocking rapid re-clicks and
 * switching immediately when prefers-reduced-motion is enabled.
 */
function toggleTheme(event) {
  if (isThemeTransitioning) return;

  const root = document.documentElement;
  const oldTheme = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  const newTheme = oldTheme === 'dark' ? 'light' : 'dark';

  if (prefersReducedMotion) {
    applyTheme(newTheme);
    return;
  }

  const btn = event.currentTarget;
  const rect = btn.getBoundingClientRect();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;

  playShells(originX, originY, oldTheme, newTheme);
}

/**
 * Restores the saved theme (defaulting to dark on first visit) and wires up the toggle.
 */
function initThemeToggle() {
  const toggleBtn = document.getElementById('theme-toggle');
  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : 'dark');

  if (toggleBtn) {
    toggleBtn.addEventListener('click', toggleTheme);
  }
}

/* --------------------------------------------------------------------------
   11. CUSTOM CURSOR GLOW (pointer devices only)
   -------------------------------------------------------------------------- */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  if (!glow || prefersReducedMotion || !window.matchMedia('(hover: hover)').matches) return;

  let rafPending = false;
  let mouseX = 0;
  let mouseY = 0;

  function updateGlowPosition() {
    glow.style.left = `${mouseX}px`;
    glow.style.top = `${mouseY}px`;
    rafPending = false;
  }

  window.addEventListener(
    'mousemove',
    (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      if (!glow.classList.contains('is-visible')) {
        glow.classList.add('is-visible');
      }
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateGlowPosition);
      }
    },
    { passive: true }
  );

  document.addEventListener('mouseleave', () => {
    glow.classList.remove('is-visible');
  });
}

/* --------------------------------------------------------------------------
   12. SCROLL-DRIVEN STORYTELLING, REVEALS & INTERACTIONS
   -------------------------------------------------------------------------- */

/**
 * Updates the fixed gold scroll-progress bar at the top of the page.
 * Returns a function called by the shared scroll loop with progress (0 to 1).
 */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress-bar');
  return function updateScrollProgress(progress) {
    if (!bar) return;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
  };
}

/**
 * Watches which section is in view and fades the vertical chapter label
 * on the right edge of the screen to match the current chapter.
 */
function initChapterLabel() {
  const indicator = document.getElementById('chapter-indicator');
  const sections = document.querySelectorAll('main > section[data-chapter]');
  if (!indicator || !sections.length) return;

  let currentText = indicator.textContent;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const nextChapter = entry.target.dataset.chapter;
        if (!nextChapter || nextChapter === currentText) return;
        currentText = nextChapter;

        if (prefersReducedMotion) {
          indicator.textContent = nextChapter;
          return;
        }

        indicator.classList.add('is-fading');
        window.setTimeout(() => {
          indicator.textContent = nextChapter;
          indicator.classList.remove('is-fading');
        }, 160);
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/**
 * Reveals section titles, panels, and cards once when they scroll into view,
 * adding an 80ms stagger between sibling cards inside the same container.
 */
function initReveals() {
  const reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;

  if (prefersReducedMotion) {
    reveals.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  // Assign an 80ms stagger delay per sibling within the same parent grid
  const parentCounts = new Map();
  reveals.forEach((el) => {
    const parent = el.parentElement;
    const idx = parentCounts.get(parent) || 0;
    parentCounts.set(parent, idx + 1);
    el.style.setProperty('--reveal-delay', `${Math.min(idx, 5) * 80}ms`);
  });

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el) => revealObserver.observe(el));
}

/**
 * Moves panels slightly slower than the page (-20px to +20px) based on their
 * viewport position. Disabled on mobile (< 768px) and reduced motion.
 */
function initScrollDepth() {
  const panels = Array.from(
    document.querySelectorAll('.about-bio, .stat-card, .skill-card, .contact-info, .contact-form')
  );

  return function updateScrollDepth() {
    if (prefersReducedMotion || window.innerWidth < 768) {
      panels.forEach((p) => p.style.setProperty('--depth-y', '0px'));
      return;
    }

    const vh = window.innerHeight || 1;
    panels.forEach((panel) => {
      if (!panel.classList.contains('is-revealed')) return;
      const rect = panel.getBoundingClientRect();
      const centerRatio = (rect.top + rect.height / 2) / vh - 0.5;
      const offset = Math.max(-20, Math.min(20, centerRatio * -28));
      panel.style.setProperty('--depth-y', `${offset.toFixed(1)}px`);
    });
  };
}

/**
 * Fades and lifts hero text as you scroll away from the hero section,
 * returning a downward offset so the forest trees settle gently.
 */
function initHeroExit() {
  const hero = document.getElementById('hero');
  const heroContent = document.querySelector('.hero-content');
  const heroCard = document.querySelector('.hero-card');

  return function updateHeroExit(scrollY) {
    if (!hero || prefersReducedMotion) return 0;
    const heroHeight = Math.max(1, hero.offsetHeight);
    const ratio = Math.min(1, Math.max(0, scrollY / (heroHeight * 0.85)));

    if (heroContent) {
      heroContent.style.opacity = String((1 - ratio * 0.85).toFixed(3));
      heroContent.style.transform = `translate3d(0, ${(-ratio * 42).toFixed(1)}px, 0)`;
    }
    if (heroCard) {
      heroCard.style.opacity = String((1 - ratio * 0.75).toFixed(3));
      heroCard.style.transform = `translate3d(0, ${(-ratio * 26).toFixed(1)}px, 0)`;
    }

    return ratio * 36;
  };
}

/**
 * Highlights the active navigation link and slides a small gold dot
 * underneath it on desktop screens.
 */
function initActiveNav() {
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const dot = document.getElementById('nav-active-dot');
  const navList = document.getElementById('nav-links');
  const sections = document.querySelectorAll('main > section[id]');

  function positionDot(activeLink) {
    if (!dot || !navList || !activeLink || window.innerWidth < 768) return;
    const listRect = navList.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    const centerX = linkRect.left - listRect.left + linkRect.width / 2 - 3;
    dot.style.transform = `translate3d(${centerX.toFixed(1)}px, 0, 0)`;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        let activeLink = null;
        navLinks.forEach((link) => {
          const match = link.dataset.section === id;
          link.classList.toggle('is-active', match);
          if (match) activeLink = link;
        });
        if (activeLink) positionDot(activeLink);
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((sec) => observer.observe(sec));
  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-link.is-active');
    if (active) positionDot(active);
  });

  const initial = document.querySelector('.nav-link.is-active');
  if (initial) positionDot(initial);
}

/**
 * Gives primary buttons a gentle magnetic pull toward the cursor on desktop,
 * returning smoothly to center when the cursor leaves.
 */
function initMagneticButtons() {
  if (prefersReducedMotion || window.innerWidth < 768 || !window.matchMedia('(pointer: fine)').matches) {
    return;
  }

  const buttons = document.querySelectorAll('.btn-primary');
  buttons.forEach((btn) => {
    btn.addEventListener('mousemove', (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/**
 * Adds a soft 3D tilt (max 6 degrees) and moving cursor light highlight
 * on project cards and stat cards on desktop.
 */
function initCardTilt() {
  if (prefersReducedMotion || window.innerWidth < 768 || !window.matchMedia('(pointer: fine)').matches) {
    return;
  }

  const tiltCards = document.querySelectorAll('.project-card, .stat-card');
  tiltCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const relX = (event.clientX - rect.left) / rect.width;
      const relY = (event.clientY - rect.top) / rect.height;
      const tiltX = ((0.5 - relY) * 12).toFixed(2);
      const tiltY = ((relX - 0.5) * 12).toFixed(2);

      card.classList.add('is-tilting');
      card.style.setProperty('--tilt-x', `${tiltX}deg`);
      card.style.setProperty('--tilt-y', `${tiltY}deg`);
      card.style.setProperty('--glow-x', `${(relX * 100).toFixed(1)}%`);
      card.style.setProperty('--glow-y', `${(relY * 100).toFixed(1)}%`);
    });

    card.addEventListener('mouseleave', () => {
      card.classList.remove('is-tilting');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

/**
 * Wires up the back-to-top click handler and one shared requestAnimationFrame-throttled
 * scroll listener for progress bar, scroll mood, depth panels, and hero exit.
 */
function initScrollEffects() {
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  const updateProgress = initScrollProgress();
  const updateDepth = initScrollDepth();
  const updateHeroExit = initHeroExit();
  let scrollRafPending = false;

  function onScrollFrame() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll));

    document.documentElement.style.setProperty('--scroll-progress', progress.toFixed(4));
    updateProgress(progress);
    updateDepth();
    window.__heroTreeDrop = updateHeroExit(scrollY);

    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 420);
    }
    scrollRafPending = false;
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollRafPending) {
        scrollRafPending = true;
        requestAnimationFrame(onScrollFrame);
      }
    },
    { passive: true }
  );

  onScrollFrame();
}

/* --------------------------------------------------------------------------
   13. PAGE-WIDE ANIMATED FOREST SCENE (Fireflies, Birds, Parallax & Scroll Mood)
   -------------------------------------------------------------------------- */

/**
 * Sets up the single page-wide canvas for fireflies and diagonal gold light trails.
 * Pauses automatically when the browser tab is hidden.
 */
function initFireflies(sceneEl) {
  const canvas = document.getElementById('page-fireflies-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let fireflies = [];
  let trails = [];
  let rafId = null;
  let resizeTimer = null;

  function createFireflies() {
    const count = window.innerWidth < 768 ? 18 : 40;
    fireflies = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.2 + Math.random() * 2.2,
      speedX: (Math.random() - 0.5) * 0.35,
      speedY: -0.12 - Math.random() * 0.25,
      phase: Math.random() * Math.PI * 2,
      wobbleAmp: 0.25 + Math.random() * 0.45,
      alphaPhase: Math.random() * Math.PI * 2,
      alphaSpeed: 0.015 + Math.random() * 0.025
    }));
  }

  function createLightTrails() {
    trails = Array.from({ length: 5 }, (_, index) => ({
      x: (width / 5) * index + Math.random() * 80,
      y: -height * 0.2,
      length: height * (0.65 + Math.random() * 0.35),
      width: 24 + Math.random() * 34,
      speed: 0.16 + Math.random() * 0.14,
      opacity: 0.1 + Math.random() * 0.08
    }));
  }

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createFireflies();
    createLightTrails();
  }

  function drawFrame() {
    ctx.clearRect(0, 0, width, height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const particleRgb = isLight ? '196, 169, 107' : '216, 192, 138';

    trails.forEach((trail) => {
      trail.x += trail.speed;
      if (trail.x - trail.length * 0.4 > width + 100) {
        trail.x = -180;
      }

      ctx.save();
      ctx.translate(trail.x, trail.y);
      ctx.rotate(0.42);
      const grad = ctx.createLinearGradient(0, 0, 0, trail.length);
      grad.addColorStop(0, `rgba(${particleRgb}, 0)`);
      grad.addColorStop(0.5, `rgba(${particleRgb}, ${isLight ? trail.opacity * 1.15 : trail.opacity})`);
      grad.addColorStop(1, `rgba(${particleRgb}, 0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(-trail.width / 2, 0, trail.width, trail.length);
      ctx.restore();
    });

    fireflies.forEach((fly) => {
      fly.phase += 0.025;
      fly.alphaPhase += fly.alphaSpeed;
      fly.x += fly.speedX + Math.sin(fly.phase) * fly.wobbleAmp;
      fly.y += fly.speedY;

      if (fly.y < -10) fly.y = height + 10;
      if (fly.x < -10) fly.x = width + 10;
      if (fly.x > width + 10) fly.x = -10;

      const alpha = 0.2 + 0.7 * (0.5 + 0.5 * Math.sin(fly.alphaPhase));

      if (isLight) {
        // Morning golden dust motes in light mode
        ctx.fillStyle = `rgba(${particleRgb}, ${alpha * 0.72})`;
        ctx.beginPath();
        ctx.arc(fly.x, fly.y, fly.radius * 1.1, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Soft glowing gold fireflies in dark mode
        const glow = ctx.createRadialGradient(fly.x, fly.y, 0, fly.x, fly.y, fly.radius * 4.5);
        glow.addColorStop(0, `rgba(${particleRgb}, ${alpha})`);
        glow.addColorStop(0.45, `rgba(${particleRgb}, ${alpha * 0.35})`);
        glow.addColorStop(1, `rgba(${particleRgb}, 0)`);

        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(fly.x, fly.y, fly.radius * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    rafId = requestAnimationFrame(drawFrame);
  }

  function updateRunningState() {
    const shouldRun = !document.hidden;
    sceneEl.classList.toggle('is-paused', !shouldRun);

    if (shouldRun && !rafId) {
      rafId = requestAnimationFrame(drawFrame);
    } else if (!shouldRun && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  resizeCanvas();
  window.addEventListener('resize', () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(resizeCanvas, 200);
  });

  document.addEventListener('visibilitychange', updateRunningState);
  updateRunningState();
}

/**
 * Enables the CSS keyframe flight and wing-flapping animations for the SVG birds.
 */
function initBirds() {
  const birdsContainer = document.getElementById('page-birds');
  if (!birdsContainer) return;
  birdsContainer.classList.add('is-active');
}

/**
 * Combines mouse parallax (on fine pointers) or gentle auto-drift (on touch)
 * with scroll-linked vertical depth for each tree layer.
 */
function initParallax(sceneEl) {
  const layers = Array.from(sceneEl.querySelectorAll('.page-scene__layer[data-parallax]'));
  if (!layers.length) return;

  const isFinePointer = window.matchMedia('(pointer: fine)').matches;
  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let currentScrollY = window.scrollY;
  let driftPhase = 0;

  if (isFinePointer) {
    window.addEventListener(
      'mousemove',
      (event) => {
        targetX = (event.clientX / window.innerWidth - 0.5) * -2;
        targetY = (event.clientY / window.innerHeight - 0.5) * -2;
      },
      { passive: true }
    );
  }

  function animateParallax() {
    if (isFinePointer) {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
    } else {
      driftPhase += 0.008;
      currentX = Math.sin(driftPhase) * 0.6;
      currentY = Math.cos(driftPhase * 0.7) * 0.3;
    }

    currentScrollY += (window.scrollY - currentScrollY) * 0.1;
    const heroTreeDrop = window.__heroTreeDrop || 0;

    layers.forEach((layer) => {
      const depth = Number(layer.dataset.parallax || 0);
      const scrollSpeed = Number(layer.dataset.scrollSpeed || 0);
      const offsetX = (currentX * depth).toFixed(2);
      const offsetY = (currentY * depth * 0.4 - currentScrollY * scrollSpeed + heroTreeDrop).toFixed(2);
      layer.style.transform = `translate3d(${offsetX}px, ${offsetY}px, 0)`;
    });

    requestAnimationFrame(animateParallax);
  }

  requestAnimationFrame(animateParallax);
}

/**
 * Initializes the page-wide animated forest scene while honoring prefers-reduced-motion.
 */
function initHeroScene() {
  const sceneEl = document.getElementById('page-scene');
  if (!sceneEl || prefersReducedMotion) return;

  initFireflies(sceneEl);
  initBirds();
  initParallax(sceneEl);
}

/* --------------------------------------------------------------------------
   BOOTSTRAP
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  initThemeToggle();
  initNavigation();
  initModeSwitcher();
  initCountersAndBars();
  initProjects();
  initContactForm();
  initCursorGlow();

  initIntro(() => {
    initTypingEffect();
    initNameGlitch();
    initReveals();
    initChapterLabel();
    initActiveNav();
    initMagneticButtons();
    initCardTilt();
    initScrollEffects();
    initHeroScene();
  });
});
