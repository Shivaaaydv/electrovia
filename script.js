/* =========================================================
   ELECTROVIA — SITE SETTINGS
   Fill these in and every page updates automatically.
   ========================================================= */
const SITE = {
  email: "",        // e.g. "hello@electrovia.in"
  phone: "",        // e.g. "+91 98765 43210"
  location: "India · Serving clients worldwide",
  hours: "Mon – Sat · 10:00 – 19:00 IST",
  social: {         // paste full profile URLs; empty ones are hidden
    linkedin: "",
    instagram: "",
    x: "",
    youtube: "",
  },
};

(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const page = document.body.dataset.page || "home";

  /* ---------- Shared header & footer ---------- */
  const logo = `
    <svg viewBox="0 0 40 40" class="logo-mark" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#22d3ee"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
      <rect x="2" y="2" width="36" height="36" rx="10" fill="url(#lg)"/>
      <path d="M22 7 L12 22 H19 L17 33 L28 17 H21 Z" fill="#070b1a"/>
    </svg><span>Electro<b>via</b></span>`;
  const navItems = [
    ["about", "About"], ["services", "Services"], ["products", "Products"],
    ["investors", "Investors"], ["careers", "Careers"],
  ];
  const header = $("#site-header");
  if (header) {
    header.outerHTML = `
    <header class="nav" id="nav">
      <div class="container nav-inner">
        <a href="index.html" class="logo" aria-label="Electrovia home">${logo}</a>
        <nav class="nav-links" id="nav-links">
          ${navItems.map(([k, l]) => `<a href="${k}.html"${k === page ? ' class="active" aria-current="page"' : ""}>${l}</a>`).join("")}
          <a href="contact.html" class="btn btn-primary btn-sm">Get a Quote</a>
        </nav>
        <button class="menu-toggle" id="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
      </div>
    </header>`;
  }

  const socialIcons = {
    linkedin: '<path d="M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM10 9h3.8v1.6c.6-1 1.9-1.9 3.8-1.9 3.4 0 4.4 2 4.4 5.2V20h-4v-5.4c0-1.5-.3-2.7-1.9-2.7s-2.1 1.2-2.1 2.7V20h-4z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3"/>',
    x: '<path d="M4 3h4.5l4 5.6L17.3 3H20l-6.2 7.2L21 21h-4.5l-4.4-6.1L6.8 21H4l6.8-7.8z"/>',
    youtube: '<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z"/>',
  };
  const socials = Object.entries(SITE.social).filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${k}"><svg viewBox="0 0 24 24" fill="currentColor">${socialIcons[k]}</svg></a>`).join("");

  const footer = $("#site-footer");
  if (footer) {
    footer.outerHTML = `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <a href="index.html" class="logo">${logo}</a>
          <p class="muted">Designing, prototyping and manufacturing the electronics that power a smarter, electric world.</p>
          ${socials ? `<div class="socials">${socials}</div>` : ""}
        </div>
        <div><h5>Company</h5><a href="about.html">About us</a><a href="careers.html">Careers</a><a href="investors.html">Investors</a><a href="contact.html">Contact</a></div>
        <div><h5>What we do</h5><a href="services.html#pcb">PCB Design</a><a href="services.html#firmware">Embedded Firmware</a><a href="services.html#iot">IoT Solutions</a><a href="services.html#ev">EV Electronics</a><a href="services.html#ems">Manufacturing</a></div>
        <div><h5>Stay in the loop</h5><p class="muted">Hardware insights and Electrovia news, once a month.</p>
          <form class="newsletter" id="newsletter">
            <input type="email" required placeholder="Email address" aria-label="Email address" /><button class="btn btn-primary btn-sm" type="submit">Join</button>
          </form>
        </div>
      </div>
      <div class="container footer-bottom">
        <p>© ${new Date().getFullYear()} Electrovia. All rights reserved.</p>
        <p><a href="privacy.html">Privacy</a> · <a href="terms.html">Terms</a> · Made with ⚡ in India</p>
      </div>
    </footer>
    <a href="#top" class="to-top" id="to-top" aria-label="Back to top">↑</a>`;
  }

  /* ---------- Contact details everywhere ---------- */
  $$("[data-email]").forEach((el) => {
    if (SITE.email) { el.href = `mailto:${SITE.email}`; el.querySelector("em") ? el.querySelector("em").textContent = SITE.email : (el.textContent = SITE.email); }
    else { el.href = "contact.html#form"; el.querySelector("em") ? el.querySelector("em").textContent = "Email coming soon" : (el.textContent = "Email coming soon"); }
  });
  $$("[data-phone]").forEach((el) => {
    if (SITE.phone) { el.href = `tel:${SITE.phone.replace(/[^\d+]/g, "")}`; el.querySelector("em") ? el.querySelector("em").textContent = SITE.phone : (el.textContent = SITE.phone); }
    else { el.removeAttribute("href"); el.querySelector("em") ? el.querySelector("em").textContent = "Phone coming soon" : (el.textContent = "Phone coming soon"); }
  });
  $$("[data-location]").forEach((el) => { (el.querySelector("em") || el).textContent = SITE.location; });
  $$("[data-hours]").forEach((el) => { (el.querySelector("em") || el).textContent = SITE.hours; });

  /* ---------- Nav: scroll state, mobile menu ---------- */
  const nav = $("#nav");
  const toTop = $("#to-top");
  const toggle = $("#menu-toggle");
  const links = $("#nav-links");
  const onScroll = () => {
    nav?.classList.toggle("scrolled", window.scrollY > 20);
    toTop?.classList.toggle("show", window.scrollY > 700);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  toTop?.addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" }); });

  toggle?.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open);
  });

  /* ---------- Reveal on scroll (staggered) ---------- */
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const siblings = $$(":scope > .reveal", e.target.parentElement);
      const i = Math.max(0, siblings.indexOf(e.target));
      e.target.style.transitionDelay = `${Math.min(i, 6) * 80}ms`;
      e.target.classList.add("in");
      revealObs.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal, .inv-card, .bar-wrap").forEach((el) => revealObs.observe(el));

  /* ---------- Counters ---------- */
  const countObs = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseFloat(el.dataset.count);
      const dec = parseInt(el.dataset.decimals || "0", 10);
      const suffix = el.dataset.suffix || "";
      const prefix = el.dataset.prefix || "";
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / 1800, 1);
        el.textContent = prefix + (target * (1 - Math.pow(1 - p, 3))).toFixed(dec) + suffix;
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      countObs.unobserve(el);
    });
  }, { threshold: 0.5 });
  $$("[data-count]").forEach((el) => countObs.observe(el));

  /* ---------- Typing headline (home) ---------- */
  const typed = $("#typed");
  if (typed) {
    const words = ["smart electronics", "electric mobility", "connected devices", "Indian hardware"];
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
        typed.textContent = words[w].slice(0, c);
        let delay = deleting ? 45 : 90;
        if (deleting && c === 0) { deleting = false; w = (w + 1) % words.length; delay = 300; }
        else if (!deleting && c === words[w].length) { deleting = true; delay = 2200; }
        c += deleting ? -1 : 1;
        if (!deleting && c > words[w].length) c = words[w].length;
        setTimeout(loop, delay);
      };
      setTimeout(loop, 2600);
    }
  }

  /* ---------- Card spotlight + tilt ---------- */
  $$("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      if (!reduced) {
        card.style.transform = `perspective(900px) rotateX(${((y / r.height) - 0.5) * -6}deg) rotateY(${((x / r.width) - 0.5) * 6}deg) translateY(-4px)`;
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
  const tabs = $$(".tab[data-filter]");
  tabs.forEach((tab) => tab.addEventListener("click", () => {
    tabs.forEach((t) => { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    const f = tab.dataset.filter;
    $$("[data-cat]").forEach((p) => {
      const show = f === "all" || p.dataset.cat === f;
      p.classList.toggle("hide", !show);
      if (show) p.classList.add("in");
    });
  }));

  /* ---------- Preselect form subject from URL (?topic=investor) ---------- */
  const subject = $("#subject");
  const topic = new URLSearchParams(location.search).get("topic");
  if (subject && topic && [...subject.options].some((o) => o.value === topic)) subject.value = topic;
  const roleField = $("#role");
  $$("[data-role]").forEach((b) => b.addEventListener("click", () => { if (roleField) roleField.value = b.dataset.role; }));
  const role = new URLSearchParams(location.search).get("role");
  if (roleField && role) roleField.value = role;

  /* ---------- Forms ---------- */
  const validate = (form) => {
    let ok = true;
    $$("[required]", form).forEach((f) => {
      const valid = f.value.trim() && (f.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
      f.classList.toggle("invalid", !valid);
      if (!valid) ok = false;
    });
    return ok;
  };
  $$("form[data-mail]").forEach((form) => {
    const note = $(".form-note", form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(form)) {
        note.className = "form-note err";
        note.textContent = "Please fill in the required fields with a valid email.";
        return;
      }
      const d = Object.fromEntries(new FormData(form));
      const title = form.dataset.mail + (d.subject ? " — " + ($("select[name=subject]", form)?.selectedOptions[0].text || d.subject) : "") + (d.role ? " — " + d.role : "");
      const body = Object.entries(d).map(([k, v]) => `${k[0].toUpperCase() + k.slice(1)}: ${v}`).join("\n");
      if (SITE.email) {
        window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Electrovia — " + title)}&body=${encodeURIComponent(body)}`;
        note.className = "form-note ok";
        note.textContent = "Your email app should open with your message ready to send. We reply within one business day.";
        form.reset();
      } else {
        note.className = "form-note ok";
        note.textContent = "Thanks! Our contact email is being set up — please check back very soon.";
      }
    });
  });
  const news = $("#newsletter");
  news?.addEventListener("submit", (e) => {
    e.preventDefault();
    news.innerHTML = '<p class="muted">Thanks for subscribing! ⚡</p>';
  });

  /* ---------- Animated circuit background ---------- */
  const canvas = $("#circuit-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let W, H, nodes = [];
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const GRID = 60;
  const spawn = () => {
    const g = GRID * dpr;
    return {
      x: Math.floor(Math.random() * (W / g)) * g,
      y: Math.floor(Math.random() * (H / g)) * g,
      dir: Math.floor(Math.random() * 4),
      life: 0, max: 60 + Math.random() * 160,
      hue: Math.random() < 0.5 ? "6,182,212" : "139,92,246",
    };
  };
  const build = () => {
    W = canvas.width = window.innerWidth * dpr;
    H = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";
    nodes = Array.from({ length: Math.round((window.innerWidth * window.innerHeight) / 38000) }, spawn);
  };
  const step = () => {
    ctx.fillStyle = "rgba(247,248,253,0.09)";
    ctx.fillRect(0, 0, W, H);
    const g = GRID * dpr, speed = 1.6 * dpr;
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
  let rt;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(build, 200); });
  if (!reduced) requestAnimationFrame(step);
})();
