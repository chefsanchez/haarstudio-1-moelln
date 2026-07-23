/* Haarstudio 1 Mölln — main.js (Vanilla, dependency-free) */
(function () {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Jahr ---------- */
  $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));

  /* ---------- Nav ---------- */
  const nav = $(".nav");
  const onScroll = () => nav && nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const burger = $(".burger");
  const links = $(".nav-links");
  if (burger && links) {
    const close = () => { burger.setAttribute("aria-expanded", "false"); links.classList.remove("open"); };
    burger.addEventListener("click", () => {
      const open = burger.getAttribute("aria-expanded") === "true";
      burger.setAttribute("aria-expanded", String(!open));
      links.classList.toggle("open", !open);
    });
    links.addEventListener("click", e => { if (e.target.closest("a")) close(); });
    window.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  /* ---------- Öffnungsstatus: Mo Ruhetag · Di–Fr 9–19 · Sa 9–16 ---------- */
  const HOURS = { 1:null, 2:[9,19], 3:[9,19], 4:[9,19], 5:[9,19], 6:[9,16], 0:null };
  const DAYS = ["Sonntag","Montag","Dienstag","Mittwoch","Donnerstag","Freitag","Samstag"];
  function openStatus () {
    const now = new Date();
    const d = now.getDay(), h = now.getHours() + now.getMinutes() / 60;
    const today = HOURS[d];
    if (today && h >= today[0] && h < today[1]) {
      return { open: true, text: "Jetzt geöffnet · bis " + String(today[1]).padStart(2, "0") + ":00 Uhr" };
    }
    for (let i = 0; i < 7; i++) {
      const nd = (d + i) % 7, hrs = HOURS[nd];
      if (!hrs) continue;
      if (i === 0 && h >= hrs[1]) continue;
      const label = i === 0 ? "heute" : i === 1 ? "morgen" : DAYS[nd];
      return { open: false, text: "Geschlossen · öffnet " + label + " um " + String(hrs[0]).padStart(2, "0") + ":00 Uhr" };
    }
    return { open: false, text: "Geschlossen" };
  }
  $$("[data-status]").forEach(el => {
    const s = openStatus();
    el.textContent = s.text;
    el.classList.toggle("open", s.open);
  });
  const dayKey = { 1:"mo", 2:"di", 3:"di", 4:"di", 5:"di", 6:"sa", 0:"so" }[new Date().getDay()];
  $$(".hours li[data-day='" + dayKey + "']").forEach(li => li.classList.add("today"));

  /* ---------- Scroll-Reveal ---------- */
  const revs = $$(".reveal");
  if (revs.length && "IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const d = en.target.dataset.delay;
          if (d) en.target.style.transitionDelay = d + "ms";
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px" });
    revs.forEach(el => io.observe(el));
  } else {
    revs.forEach(el => el.classList.add("in"));
  }

  /* ---------- Riesige „1": sanfter Parallax ---------- */
  const ones = $$(".giant-1");
  if (ones.length && !reduced) {
    let ticking = false;
    const move = () => {
      ones.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        el.style.transform = "translateY(" + (r.top * -0.08).toFixed(1) + "px)";
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => {
      if (!ticking) { requestAnimationFrame(move); ticking = true; }
    }, { passive: true });
    move();
  }

  /* ---------- Panels: Touch-Toggle (Hover übernimmt Desktop) ---------- */
  if (window.matchMedia("(hover: none)").matches) {
    $$(".panel").forEach(p => {
      p.addEventListener("click", () => {
        $$(".panel").forEach(o => o !== p && o.classList.remove("active"));
        p.classList.toggle("active");
      });
    });
  }

  /* ---------- Google Maps: 2-Klick-Consent ---------- */
  $$("[data-map]").forEach(box => {
    const btn = $("button", box);
    btn && btn.addEventListener("click", () => {
      const f = document.createElement("iframe");
      f.src = box.dataset.map;
      f.title = "Google Maps – Anfahrt Haarstudio 1 Mölln";
      f.loading = "lazy";
      f.referrerPolicy = "no-referrer-when-downgrade";
      f.allowFullscreen = true;
      box.innerHTML = "";
      box.appendChild(f);
    });
  });
})();
