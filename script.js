(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Year ---------- */
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Nav: scroll state, mobile menu, active link ---------- */
  const nav = $("#nav");
  const toTop = $("#to-top");
  const toggle = $("#menu-toggle");
  const links = $("#nav-links");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 20);
    toTop.classList.toggle("show", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });
  $$("a", links).forEach((a) => a.addEventListener("click", () => {
    links.classList.remove("open");
    toggle.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }));

  const navMap = new Map($$(".nav-links a:not(.btn)").map((a) => [a.getAttribute("href").slice(1), a]));
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navMap.forEach((a) => a.classList.remove("active"));
      navMap.get(e.target.id)?.classList.add("active");
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("section[id]").forEach((s) => sectionObs.observe(s));

  /* ---------- Reveal on scroll (staggered) ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const siblings = $$(".reveal", e.target.parentElement);
      const i = Math.max(0, siblings.indexOf(e.target));
      e.target.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
      e.target.classList.add("in");
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el) => revealObs.observe(el));

  /* ---------- Counters ---------- */
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const dur = 1800;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach((el) => countObs.observe(el));

  /* ---------- Typing headline ---------- */
  const typed = $("#typed");
  const words = ["smart electronics", "electric mobility", "connected devices", "Indian hardware"];
  // Reserve the tallest headline height so the layout doesn't jump while typing
  const h1 = typed.closest("h1");
  const lockHeight = () => {
    const current = typed.textContent;
    h1.style.minHeight = "";
    const max = Math.max(...words.map((wd) => { typed.textContent = wd; return h1.offsetHeight; }));
    typed.textContent = current;
    h1.style.minHeight = `${max}px`;
  };
  document.fonts.ready.then(lockHeight);
  window.addEventListener("resize", lockHeight);
  if (!reduced) {
    let w = 0, c = words[0].length, deleting = true;
    const loop = () => {
      const word = words[w];
      typed.textContent = word.slice(0, c);
      let delay = deleting ? 45 : 90;
      if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
      else if (!deleting && c === words[w].length) { deleting = true; delay = 2200; }
      c += deleting ? -1 : 1;
      if (!deleting && c > words[w].length) c = words[w].length;
      setTimeout(loop, delay);
    };
    setTimeout(loop, 2600);
  }

  /* ---------- Card spotlight + tilt ---------- */
  $$("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (!reduced) {
        const rx = ((y / r.height) - 0.5) * -6;
        const ry = ((x / r.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; });
  });

  /* ---------- Hero chip parallax ---------- */
  const chip = $("#chip-wrap");
  if (chip && !reduced && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener("pointermove", (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 14;
      const y = (e.clientY / window.innerHeight - 0.5) * -14;
      chip.style.transform = `perspective(1000px) rotateX(${y}deg) rotateY(${x}deg)`;
    }, { passive: true });
  }

  /* ---------- Product filter ---------- */
  $$(".tab").forEach((tab) => tab.addEventListener("click", () => {
    $$(".tab").forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const f = tab.dataset.filter;
    $$(".product").forEach((p) => {
      const show = f === "all" || p.dataset.cat === f;
      p.classList.toggle("hide", !show);
      if (show) p.classList.add("in");
    });
  }));

  /* ---------- Investor CTA preselects subject ---------- */
  $$("[data-subject]").forEach((a) => a.addEventListener("click", () => {
    $("#subject").value = a.dataset.subject;
  }));

  /* ---------- Contact form (opens email client) ---------- */
  const form = $("#contact-form");
  const note = $("#form-note");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const valid = f.value.trim() && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    if (!ok) {
      note.className = "form-note err";
      note.textContent = "Please fill in all fields with a valid email.";
      return;
    }
    const d = Object.fromEntries(new FormData(form));
    const subjectLabel = $("#subject").selectedOptions[0].text;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nInterest: ${subjectLabel}\n\n${d.message}`;
    window.location.href = `mailto:hello@electrovia.in?subject=${encodeURIComponent("Electrovia — " + subjectLabel)}&body=${encodeURIComponent(body)}`;
    note.className = "form-note ok";
    note.textContent = "Thanks! Your email app is opening — we’ll reply within one business day. ⚡";
    form.reset();
  });

  /* ---------- Animated circuit background ---------- */
  const canvas = $("#circuit-bg");
  const ctx = canvas.getContext("2d");
  let W, H, nodes = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
  const GRID = 60;

  const build = () => {
    W = canvas.width = window.innerWidth * dpr;
    H = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    const count = Math.round((window.innerWidth * window.innerHeight) / 38000);
    nodes = Array.from({ length: count }, () => spawn());
  };
  const spawn = () => {
    const g = GRID * dpr;
    return {
      x: Math.floor(Math.random() * (W / g)) * g,
      y: Math.floor(Math.random() * (H / g)) * g,
      dir: Math.floor(Math.random() * 4),
      life: 0, max: 60 + Math.random() * 160,
      hue: Math.random() < 0.5 ? "6,182,212" : "139,92,246",
      trail: [],
    };
  };
  const step = () => {
    ctx.fillStyle = "rgba(247,248,253,0.09)";
    ctx.fillRect(0, 0, W, H);
    const g = GRID * dpr;
    const speed = 1.6 * dpr;
    nodes.forEach((n, i) => {
      if (n.x % g < speed && n.y % g < speed && Math.random() < 0.25) {
        n.dir = (n.dir + (Math.random() < 0.5 ? 1 : 3)) % 4;
        n.x = Math.round(n.x / g) * g; n.y = Math.round(n.y / g) * g;
      }
      const px = n.x, py = n.y;
      if (n.dir === 0) n.x += speed; else if (n.dir === 1) n.y += speed; else if (n.dir === 2) n.x -= speed; else n.y -= speed;
      ctx.strokeStyle = `rgba(${n.hue},0.45)`;
      ctx.lineWidth = 1.2 * dpr;
      ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(n.x, n.y); ctx.stroke();
      ctx.fillStyle = `rgba(${n.hue},0.9)`;
      ctx.beginPath(); ctx.arc(n.x, n.y, 1.4 * dpr, 0, Math.PI * 2); ctx.fill();
      if (++n.life > n.max || n.x < 0 || n.y < 0 || n.x > W || n.y > H) nodes[i] = spawn();
    });
    requestAnimationFrame(step);
  };
  build();
  window.addEventListener("resize", () => { clearTimeout(build.t); build.t = setTimeout(build, 200); });
  if (!reduced) requestAnimationFrame(step);
})();
