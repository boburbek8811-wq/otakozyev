/* ============================================================
   REAL MADRID C.F. — homepage interactions
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initHeroSlider();
  initCountdown();
  initNewsTabs();
  initScrollReveal();
  initStickyHeader();
});

/* ---------- Mobile menu ---------- */
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("mainNav");
  if (!hamburger || !nav) return;

  hamburger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    hamburger.classList.toggle("open", open);
    hamburger.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  });

  // Close the menu when a link is clicked
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      hamburger.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

/* ---------- Hero slider ---------- */
function initHeroSlider() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".hero-dots .dot");
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function goTo(index) {
    slides.forEach((s, i) => s.classList.toggle("active", i === index));
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
    current = index;
  }

  function next() {
    goTo((current + 1) % slides.length);
  }

  function start() {
    timer = setInterval(next, 6000);
  }
  function stop() {
    clearInterval(timer);
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      stop();
      goTo(Number(dot.dataset.slide));
      start();
    });
  });

  const hero = document.getElementById("hero");
  if (hero) {
    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
  }

  start();
}

/* ---------- Next match countdown ---------- */
function initCountdown() {
  const daysEl = document.getElementById("cdDays");
  const hoursEl = document.getElementById("cdHours");
  const minsEl = document.getElementById("cdMins");
  const secsEl = document.getElementById("cdSecs");
  if (!daysEl) return;

  // Next match: Sunday 23 August 2026, 21:00 CEST (Real Madrid vs FC Barcelona)
  const target = new Date("2026-08-23T21:00:00+02:00").getTime();

  function tick() {
    const now = Date.now();
    let diff = Math.max(0, target - now);

    const days = Math.floor(diff / 86400000);
    diff -= days * 86400000;
    const hours = Math.floor(diff / 3600000);
    diff -= hours * 3600000;
    const mins = Math.floor(diff / 60000);
    diff -= mins * 60000;
    const secs = Math.floor(diff / 1000);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

/* ---------- News tabs ---------- */
function initNewsTabs() {
  const tabs = document.querySelectorAll("#newsTabs .tab");
  const cards = document.querySelectorAll("#newsGrid .news-card");
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const filter = tab.dataset.tab;
      cards.forEach((card, i) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !match);
        if (match) {
          card.style.animation = "none";
          // restart the fade-up animation with a small stagger
          void card.offsetWidth;
          card.style.animation = `fadeUp 0.45s ease ${i * 60}ms both`;
        }
      });
    });
  });
}

/* ---------- Scroll reveal ---------- */
function initScrollReveal() {
  const elements = document.querySelectorAll(".section-head, .news-card, .stat, .player-card, .match-card, .result-item, .table-wrap, .bernabeu-content, .partners-row");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

/* ---------- Sticky header shadow ---------- */
function initStickyHeader() {
  const header = document.getElementById("siteHeader");
  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("scrolled", window.scrollY > 10);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}
