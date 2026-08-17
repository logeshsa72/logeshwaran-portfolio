// ============================================================
// LOGESHWARAN PORTFOLIO — scroll interactions
// ============================================================
(function(){
  "use strict";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- top progress bar ---------- */
  const progress = document.getElementById("progress");
  function updateProgress(){
    const h = document.documentElement;
    const scrolled = h.scrollTop;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (scrolled / max) * 100 : 0;
    progress.style.width = pct + "%";
  }

  /* ---------- portrait scroll parallax ("moves as you scroll") ---------- */
  const stage = document.getElementById("portraitStage");
  const frame = document.getElementById("portraitFrame");
  let ticking = false;

  function updatePortrait(){
    if (!stage || !frame) return;
    const rect = stage.getBoundingClientRect();
    const vh = window.innerHeight;
    // progress: 0 when hero top of viewport, 1 once fully scrolled past
    const raw = 1 - (rect.top + rect.height / 2) / vh;
    const p = Math.max(-1, Math.min(1.4, raw));

    if (reduceMotion){
      frame.style.transform = "none";
      return;
    }

    const translateY = p * 90;          // drifts down as you scroll
    const rotate = p * -10;             // subtle tilt
    const scale = 1 - Math.min(Math.abs(p), 1) * 0.08;
    const translateX = p * -24;

    frame.style.transform =
      `translate3d(${translateX}px, ${translateY}px, 0) rotateY(${p * 6}deg) rotate(${rotate}deg) scale(${scale})`;
  }

  function onScroll(){
    updateProgress();
    if (!ticking){
      window.requestAnimationFrame(function(){
        updatePortrait();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive:true });
  window.addEventListener("resize", updatePortrait);
  updateProgress();
  updatePortrait();

  /* ---------- gentle mouse parallax on portrait (desktop only) ---------- */
  if (!reduceMotion && window.matchMedia("(hover:hover) and (pointer:fine)").matches){
    document.querySelector(".hero").addEventListener("mousemove", function(e){
      const w = window.innerWidth, hgt = window.innerHeight;
      const mx = (e.clientX / w - 0.5) * 14;
      const my = (e.clientY / hgt - 0.5) * 14;
      frame.style.setProperty("--mx", mx + "px");
      frame.style.setProperty("--my", my + "px");
      frame.style.filter = `drop-shadow(${mx*0.4}px ${my*0.4}px 24px rgba(79,227,206,.15))`;
    });
  }

  /* ---------- scroll-triggered reveals ---------- */
  const revealEls = document.querySelectorAll(".reveal, .reveal-stagger");
  const io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -60px 0px" });

  revealEls.forEach(function(el){ io.observe(el); });

  /* ---------- smooth nav active state (optional nicety) ---------- */
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navLinks).map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);

  function updateActiveNav(){
    let current = null;
    sections.forEach(function(sec){
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 120 && rect.bottom > 120) current = sec.id;
    });
    navLinks.forEach(function(a){
      a.style.color = a.getAttribute("href") === "#" + current ? "var(--accent-cyan)" : "";
    });
  }
  window.addEventListener("scroll", updateActiveNav, { passive:true });
  updateActiveNav();
})();
