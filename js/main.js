/* ==========================================================================
   main.js — builds every section from config.js and wires up interactions.
   You normally don't need to edit this file: personalise via js/config.js.
   ========================================================================== */
(function () {
  "use strict";

  const C = window.SITE_CONFIG || {};
  const { FX, SFX, Sky, reduceMotion, rand, pick } = window.Universe;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const setText = (sel, txt) => { const el = $(sel); if (el && txt != null) el.textContent = txt; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const name = C.name || "Manasi";
  const nicknames = C.nicknames && C.nicknames.length ? C.nicknames : ["Birthday Girl"];

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  /* ---------- Fallback image (used if a configured photo path is wrong) ---------- */
  const FALLBACK_IMG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><rect width="400" height="400" fill="#1c0f3a"/>' +
    '<text x="200" y="190" text-anchor="middle" font-family="Georgia,serif" font-size="26" fill="#f7e7b4">Photo not found</text>' +
    '<text x="200" y="225" text-anchor="middle" font-family="Arial,sans-serif" font-size="14" fill="#d4af37">check the path in js/config.js</text></svg>');
  function safeImg(img) { img.addEventListener("error", () => { if (img.src !== FALLBACK_IMG) img.src = FALLBACK_IMG; }, { once: true }); }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg, ms = 3200) {
    const t = $("#toast"); if (!t) return;
    t.textContent = msg; t.classList.add("is-shown");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("is-shown"), ms);
  }

  /* ---------- Cat illustration (original design) ---------- */
  const FURS = [
    { fur: "#e9a25a", light: "#f8d3a1", stroke: "#a8642a" },   // ginger
    { fur: "#2d2438", light: "#4b3f5b", stroke: "#8a74b0" },   // midnight black
    { fur: "#f2ede4", light: "#ffffff", stroke: "#b9ad9a" },   // snow white
    { fur: "#9a94a8", light: "#c9c4d6", stroke: "#625c70" },   // silver grey
    { fur: "#d8bf92", light: "#f4e6c8", stroke: "#97794a" },   // cream
  ];
  function catSVG(i = 0, delay = 0) {
    const f = FURS[i % FURS.length];
    return `<svg class="cat-svg" viewBox="0 -8 120 150" style="--d:${delay}s" aria-hidden="true" focusable="false">
      <path class="tail" d="M86 122 C112 116 118 88 104 70" fill="none" stroke="${f.fur}" stroke-width="10" stroke-linecap="round"/>
      <path d="M30 132 C22 98 38 72 60 72 C82 72 98 98 90 132 Z" fill="${f.fur}" stroke="${f.stroke}" stroke-width="1.2"/>
      <ellipse cx="60" cy="108" rx="13" ry="19" fill="${f.light}" opacity=".85"/>
      <ellipse cx="47" cy="131" rx="9" ry="5" fill="${f.light}" stroke="${f.stroke}" stroke-width="1"/>
      <ellipse cx="73" cy="131" rx="9" ry="5" fill="${f.light}" stroke="${f.stroke}" stroke-width="1"/>
      <path d="M37 46 L35 16 L56 34 Z M83 46 L85 16 L64 34 Z" fill="${f.fur}" stroke="${f.stroke}" stroke-width="1.2" stroke-linejoin="round"/>
      <path d="M40 40 L39 23 L51 34 Z M80 40 L81 23 L69 34 Z" fill="#f3a7b5"/>
      <circle cx="60" cy="56" r="27" fill="${f.fur}" stroke="${f.stroke}" stroke-width="1.2"/>
      <g class="eyes"><ellipse cx="49" cy="55" rx="4.2" ry="5.4" fill="#1b1424"/><ellipse cx="71" cy="55" rx="4.2" ry="5.4" fill="#1b1424"/>
        <circle cx="50.4" cy="53" r="1.5" fill="#fff"/><circle cx="72.4" cy="53" r="1.5" fill="#fff"/></g>
      <circle cx="42" cy="64" r="4" fill="#f3a7b5" opacity=".55"/><circle cx="78" cy="64" r="4" fill="#f3a7b5" opacity=".55"/>
      <path d="M57 62 h6 l-3 3.2 Z" fill="#e98a9c"/>
      <path d="M60 65.5 q-3 4.5 -7 2 M60 65.5 q3 4.5 7 2" fill="none" stroke="#1b1424" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M36 60 l-14 -3 M36 64 l-14 2 M84 60 l14 -3 M84 64 l14 2" stroke="${f.stroke}" stroke-width="1" stroke-linecap="round" opacity=".8"/>
      <g class="crown"><path d="M45 33 L43 13 L52 22 L60 8 L68 22 L77 13 L75 33 Z" fill="url(#goldGrad)" stroke="#9c7322" stroke-width="1" stroke-linejoin="round"/>
        <rect x="45" y="29" width="30" height="5" rx="1.5" fill="#c99a32"/>
        <circle cx="60" cy="21" r="2.6" fill="#e2506f"/><circle cx="52" cy="25" r="1.8" fill="#7e5cd6"/><circle cx="68" cy="25" r="1.8" fill="#7e5cd6"/>
        <circle cx="43" cy="13" r="1.8" fill="#fff3c4"/><circle cx="60" cy="8" r="2" fill="#fff3c4"/><circle cx="77" cy="13" r="1.8" fill="#fff3c4"/></g>
    </svg>`;
  }
  const HEART = '<svg viewBox="0 0 32 29" aria-hidden="true"><path fill="url(#heartGrad)" d="M16 28 C6 20 0 14 0 8 A8 8 0 0 1 16 4 A8 8 0 0 1 32 8 C32 14 26 20 16 28Z"/></svg>';
  const STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z"/></svg>';
  const ICONS = {
    bestie: '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="30" cy="42" r="18"/><circle cx="50" cy="42" r="18"/><path d="M40 10 l2.4 6 6 2.4 -6 2.4 -2.4 6 -2.4 -6 -6 -2.4 6 -2.4z" fill="currentColor" stroke="none"/></svg>',
    sister: '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M36 8 L22 42 H36 L30 72 L56 32 H41 L48 8 Z"/><path d="M62 14 l-6 10 M66 26 l-10 2 M14 52 l9 -4 M16 64 l8 -8" stroke-linecap="round"/></svg>',
    gaga: '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M40 6 L47 30 L72 32 L52 47 L59 72 L40 57 L21 72 L28 47 L8 32 L33 30 Z"/><circle cx="40" cy="40" r="6" fill="currentColor"/><path d="M66 8 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5z" fill="currentColor" stroke="none"/></svg>',
    billi: '<svg viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M18 34 L16 12 L32 24 M62 34 L64 12 L48 24"/><circle cx="40" cy="44" r="24"/><circle cx="31" cy="42" r="2.6" fill="currentColor"/><circle cx="49" cy="42" r="2.6" fill="currentColor"/><path d="M37 50 h6 l-3 3z" fill="currentColor"/><path d="M40 53 q-3 4 -7 2 M40 53 q3 4 7 2 M20 48 h-10 M20 53 l-9 3 M60 48 h10 M60 53 l9 3" stroke-linecap="round"/><path d="M30 18 L28 4 L35 10 L40 2 L45 10 L52 4 L50 18 Z" fill="currentColor" stroke="none"/></svg>',
  };
  const ACCENTS = { bestie: "#8a5cd6", sister: "#ea7f96", gaga: "#5fd0ff", billi: "#e2bf62" };

  /* ==================================================================
     1 · OPENING
     ================================================================== */
  function splitChars(el, text) {
    let i = 0;
    el.innerHTML = String(text).split(" ").map((word) =>
      `<span class="word">${Array.from(word).map((ch) => `<span class="ch" style="--i:${i++}">${esc(ch)}</span>`).join("")}</span>`
    ).join(" ");
    el.setAttribute("aria-label", text);
    $$(".word", el).forEach((w) => w.setAttribute("aria-hidden", "true"));
  }

  function initOpening() {
    const o = C.opening || {};
    splitChars($("#openingText"), o.text || "Someone special has a universe waiting for her...");
    setText("#enterLabel", o.button || "Enter Your Universe");
    $("#enterBtn").addEventListener("click", () => enterUniverse(false));
    $(".skip-link").addEventListener("click", (e) => { e.preventDefault(); enterUniverse(true); });
  }

  let entered = false;
  async function enterUniverse(fast) {
    if (entered) return; entered = true;
    const opening = $("#opening");
    SFX.unlock();
    window.scrollTo(0, 0);
    if (!fast) {
      opening.classList.add("is-opening");
      SFX.chime();
      await wait(800);
      Sky.warp();
      FX.burst(window.innerWidth / 2, window.innerHeight * 0.42, 60);
      await wait(700);
    }
    opening.classList.add("is-leaving");
    document.body.classList.remove("is-locked");
    document.body.classList.add("is-entered");
    $("#universe").inert = false;
    startHearts();
    await wait(1500);
    opening.classList.add("is-gone");
    const title = $("#heroTitle"); title.setAttribute("tabindex", "-1"); title.focus({ preventScroll: true });
  }

  /* ==================================================================
     2 · HERO
     ================================================================== */
  let nickIndex = 0;
  function initHero() {
    const L = C.landing || {};
    setText("#heroEyebrow", L.eyebrow || "");
    setText("#heroHeadline", L.headline || "Happy Birthday,");
    setText("#heroSub", L.subline || "");
    setText("#heroGreet", L.greeting || "");
    setText("#exploreLabel", L.button || "Explore Our Memories");
    document.title = `${name}'s Midnight Universe ✦ Happy Birthday`;

    const nameBtn = $("#heroName");
    nameBtn.innerHTML = Array.from(name).map((ch, i) => `<span class="ch" style="--i:${i}" aria-hidden="true">${esc(ch)}</span>`).join("") + `<span class="sr-only">${esc(name)}!</span>`;
    nameBtn.setAttribute("aria-label", `${name} — tap for a surprise`);

    const rot = $("#nickRotator");
    rot.textContent = nicknames[0];
    setInterval(() => {
      rot.classList.add("is-swap");
      setTimeout(() => { nickIndex = (nickIndex + 1) % nicknames.length; rot.textContent = nicknames[nickIndex]; rot.classList.remove("is-swap"); }, 450);
    }, 2800);

    let taps = 0;
    const tapLines = [
      () => `All hail ${nicknames[taps % nicknames.length]}! 👑`,
      () => `Yes, ${name}, this whole universe is yours.`,
      () => "Stop poking the birthday girl's name 😤",
      () => "Okay fine, have some sparkles ✨",
    ];
    nameBtn.addEventListener("click", (e) => {
      nameBtn.classList.remove("is-boop"); void nameBtn.offsetWidth; nameBtn.classList.add("is-boop");
      const r = nameBtn.getBoundingClientRect();
      FX.burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 34);
      SFX.twinkle();
      toast(tapLines[taps % tapLines.length]()); taps++;
    });
  }

  let heartTimer = 0, heroVisible = true;
  function startHearts() {
    const box = $("#hearts"); if (!box || reduceMotion) return;
    new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe($("#home"));
    const spawn = () => {
      if (heroVisible && !document.hidden && box.childElementCount < 16) {
        const h = document.createElement("span");
        h.className = "heart"; h.innerHTML = HEART;
        h.style.cssText = `left:${rand(3, 97)}%;--s:${rand(12, 28)}px;--d:${rand(8, 14)}s;--x:${rand(-80, 80)}px;--r:${rand(-40, 40)}deg`;
        h.addEventListener("animationend", () => h.remove());
        box.appendChild(h);
      }
      heartTimer = setTimeout(spawn, rand(500, 1100));
    };
    spawn();
  }
  /* ==================================================================
     2½ · THEN & NOW
     ================================================================== */
  function initThenNow() {
    const T = C.thenNow, sec = $("#thennow");
    if (!T) { sec.hidden = true; return; }

    setText("#tnChapter", T.chapter);
    $("#tnTitle").innerHTML = `${esc(T.titleStart)} <em>${esc(T.titleHighlight)}</em>`;
    setText("#tnLead", T.lead);
    setText("#tnQuote", T.quote);

    const frame = (p, kind, i) => `
      <figure class="tn-frame tn-frame--${kind}" data-reveal style="--i:${i}">
        <button class="tn-frame__arch" type="button" aria-label="${esc(p.label)}">
          <span class="tn-frame__img">
            <img src="${esc(p.src)}" alt="${esc(p.alt)}" decoding="async"
                 style="object-position:${esc(p.position || "50% 30%")}" />
          </span>
        </button>
        <figcaption>
          <span class="tn-frame__label">${esc(p.label)}</span>
          <span class="tn-frame__cap script">${esc(p.caption)}</span>
        </figcaption>
      </figure>`;

    const bridge = `
      <div class="tn-bridge" aria-hidden="true" data-reveal style="--i:1">
        <span class="tn-bridge__line"></span>
        <span class="tn-bridge__heart">♥</span>
        <span class="tn-bridge__text">grew into</span>
        <span class="tn-bridge__line"></span>
      </div>`;

    $("#tnStage").innerHTML = frame(T.then, "then", 0) + bridge + frame(T.now, "now", 2);
    $$("#tnStage img").forEach(safeImg);

    const msgs = T.tapMessages && T.tapMessages.length ? T.tapMessages : ["✨"];
    $$("#tnStage .tn-frame__arch").forEach((btn) =>
      btn.addEventListener("click", (e) => {
        const r = btn.getBoundingClientRect();
        FX.burst(e.clientX || r.left + r.width / 2, e.clientY || r.top + r.height / 2, 32);
        SFX.twinkle();
        toast(pick(msgs));
      })
    );
  }
  /* ==================================================================
     3 · GALLERY + LIGHTBOX
     ================================================================== */
  const photos = (C.photos || []).filter((p) => p && p.src);
  function initGallery() {
    const ul = $("#gallery");
    const rots = [-5, 3.5, -2, 5, 2.5, -4, 4, -3];
    ul.innerHTML = photos.map((p, i) => `
      <li class="polaroid-item" data-reveal style="--i:${i % 4}">
        <button class="polaroid" type="button" data-index="${i}" style="--rot:${rots[i % rots.length]}deg;--bob:${(6 + (i % 3) * 1.3).toFixed(1)}s;--delay:${(-i * 0.9).toFixed(1)}s"
          aria-label="Open memory: ${esc(p.caption)}">
          <span class="polaroid__img"><img src="${esc(p.src)}" alt="${esc(p.alt || p.caption || "Memory photo")}" loading="lazy" decoding="async" /></span>
          <span class="polaroid__cap">${esc(p.caption)}${p.date ? `<span class="polaroid__date">${esc(p.date)}</span>` : ""}</span>
        </button>
      </li>`).join("");
    $$("img", ul).forEach(safeImg);

    $$(".polaroid", ul).forEach((card) => {
      card.addEventListener("click", () => openLightbox(+card.dataset.index));
      if (window.matchMedia("(pointer: fine)").matches) {
        card.addEventListener("pointermove", (e) => {
          const r = card.getBoundingClientRect();
          card.style.setProperty("--ty", `${((e.clientX - r.left) / r.width - 0.5) * 14}deg`);
          card.style.setProperty("--tx", `${-((e.clientY - r.top) / r.height - 0.5) * 14}deg`);
        });
        card.addEventListener("pointerleave", () => { card.style.removeProperty("--tx"); card.style.removeProperty("--ty"); });
      }
    });

    // lightbox
    const lb = $("#lightbox");
    safeImg($("#lbImg"));
    $("#lbClose").addEventListener("click", () => lb.close());
    $("#lbPrev").addEventListener("click", () => showPhoto(current - 1));
    $("#lbNext").addEventListener("click", () => showPhoto(current + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.open) return;
      if (e.key === "ArrowLeft") { e.preventDefault(); showPhoto(current - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); showPhoto(current + 1); }
    });
    let sx = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) showPhoto(current + (dx < 0 ? 1 : -1)); });
    lb.addEventListener("close", () => { const b = $(`.polaroid[data-index="${current}"]`); if (b) b.focus({ preventScroll: true }); });
  }
  let current = 0;
  function showPhoto(i) {
    if (!photos.length) return;
    current = (i + photos.length) % photos.length;
    const p = photos[current], img = $("#lbImg"), fig = $(".lightbox__figure");
    img.src = p.src; img.alt = p.alt || p.caption || "Memory photo";
    setText("#lbCaption", p.caption); setText("#lbDate", p.date || ""); setText("#lbStory", p.story || "");
    setText("#lbCount", `${String(current + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`);
    fig.style.animation = "none"; void fig.offsetWidth; fig.style.animation = "";
  }
  function openLightbox(i) {
    showPhoto(i);
    const lb = $("#lightbox");
    if (typeof lb.showModal === "function") lb.showModal(); else lb.setAttribute("open", "");
    SFX.pop();
  }

  /* ==================================================================
     4 · PERSONALITIES
     ================================================================== */
  function initPersonalities() {
    const grid = $("#personaGrid"), section = $("#personalities");
    const list = C.personalities || [];
    grid.innerHTML = list.map((p, i) => `
      <div class="pcard pcard--${esc(p.id)}" data-reveal style="--i:${i};--accent:${ACCENTS[p.id] || "#e2bf62"}">
        <button class="pcard__btn" type="button" aria-pressed="false" data-id="${esc(p.id)}">
          <span class="pcard__face pcard__face--front">
            <span class="pcard__num">0${i + 1} / 0${list.length}</span>
            <span class="pcard__icon">${ICONS[p.id] || ICONS.gaga}</span>
            <span class="pcard__title">${esc(p.title)}</span>
            <span class="pcard__tag">“${esc(p.tagline)}”</span>
            <span class="pcard__cta">Tap to activate</span>
          </span>
          <span class="pcard__face pcard__face--back">
            <span class="pcard__badge">● Mode active</span>
            <span class="pcard__desc">${esc(p.description)}</span>
            <span class="stats">${(p.stats || []).map(([k, v]) => `<span class="stat" style="display:block">${esc(k)} <b>${v}%</b><span class="bar"><span style="--v:${Math.max(0, Math.min(100, v))}"></span></span></span>`).join("")}</span>
            <span class="pcard__cta">Tap to flip back</span>
          </span>
        </button>
      </div>`).join("");

    $$(".pcard__btn", grid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const card = btn.parentElement, on = !card.classList.contains("is-flipped");
        card.classList.toggle("is-flipped", on);
        btn.setAttribute("aria-pressed", String(on));
        if (!on) { if (!$(".pcard.is-flipped", grid)) section.removeAttribute("data-mode"); return; }
        const p = list.find((x) => x.id === btn.dataset.id) || {};
        section.dataset.mode = p.id;
        const r = btn.getBoundingClientRect();
        FX.burst(r.left + r.width / 2, r.top + r.height / 2, 30, [ACCENTS[p.id] || "#e2bf62", "#fff3c4", "#e2bf62"]);
        if (p.id === "billi") SFX.meow(); else SFX.twinkle();
        if (p.activation) toast(p.activation);
      });
    });
  }

  /* ==================================================================
     5 · ROYAL CAT KINGDOM
     ================================================================== */
  const MEOWS = ["Meow!", "Mrrp?", "Your Highness!", "Purrr…", "Happy b'day! 🎂", "Meow-jesty!", "*slow blink*"];
  let catCount = 0;
  function initKingdom() {
    const K = C.catKingdom || {};
    setText("#kingTitle", K.title || "Welcome to the Kingdom of BilliGami Devi");
    setText("#kingDecree", K.decree || "");
    setText("#summonLabel", K.button || "Summon the Cats 🐈");

    // paw prints scattered across the section
    const paws = $("#paws");
    paws.innerHTML = Array.from({ length: 16 }, (_, i) =>
      `<span class="paw" style="left:${(i * 37 + 7) % 96}%;top:${(i * 53 + 11) % 94}%;--d:${(i * 0.7).toFixed(1)}s;--r:${(i * 47) % 360}deg"></span>`).join("");

    // the royal court
    const court = $("#court"), order = [3, 0, 2, 1, 4];
    court.innerHTML = order.map((fur, i) =>
      `<button class="court__cat" type="button" aria-label="Royal cat ${i + 1} — tap to hear it">${catSVG(fur, -i * 0.7)}</button>`).join("");
    $$(".court__cat", court).forEach((cat, i) => {
      cat.addEventListener("click", () => {
        cat.classList.remove("is-meow"); void cat.offsetWidth; cat.classList.add("is-meow");
        const b = document.createElement("span"); b.className = "meow-bubble"; b.textContent = pick(MEOWS);
        b.addEventListener("animationend", () => b.remove()); cat.appendChild(b);
        SFX.meow(i === 2 ? 0.85 : 1.1);
        const r = cat.getBoundingClientRect(); FX.burst(r.left + r.width / 2, r.top + r.height * 0.2, 14);
      });
    });

    // rotating royal announcements
    const ann = K.announcements || [];
    const txt = $("#heraldText"), dots = $("#heraldDots");
    dots.innerHTML = ann.map(() => "<i></i>").join("");
    let a = 0;
    const showAnn = (n) => {
      a = (n + ann.length) % ann.length;
      txt.classList.add("is-swap");
      setTimeout(() => {
        txt.textContent = ann[a];
        txt.classList.remove("is-swap");
        $$("i", dots).forEach((d, k) => d.classList.toggle("on", k === a));
      }, 400);
    };
    if (ann.length) {
      txt.textContent = ann[0]; $$("i", dots)[0].classList.add("on");
      let visible = false;
      new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(txt);
      setInterval(() => { if (visible && !document.hidden) showAnn(a + 1); }, 5200);
      txt.parentElement.addEventListener("click", () => showAnn(a + 1));
    }

    $("#summonBtn").addEventListener("click", () => summonCats(K.summonMessages));
  }

  let summoning = false;
  function summonCats(messages) {
    if (summoning) { toast("Patience! The cats are still arriving 🐾"); return; }
    summoning = true;
    const stage = $("#parade"), H = window.innerHeight, small = window.innerWidth < 600;
    const runners = small ? 9 : 14, fallers = small ? 6 : 9;
    const els = [];
    for (let i = 0; i < runners; i++) {
      const el = document.createElement("div"), rtl = i % 2 === 1;
      el.className = "runner" + (rtl ? " rtl" : "");
      const w = rand(small ? 50 : 64, small ? 80 : 120), dur = rand(4.2, 7), delay = i * 0.28;
      el.style.cssText = `top:${rand(0.12, 0.82) * H}px;--w:${w}px;--dur:${dur}s;--delay:${delay}s`;
      el.innerHTML = catSVG(i, -i * 0.3);
      el.addEventListener("animationend", (e) => { if (e.target === el) el.remove(); });
      stage.appendChild(el); els.push(el);
    }
    for (let i = 0; i < fallers; i++) {
      const el = document.createElement("div");
      el.className = "faller";
      el.style.cssText = `left:${rand(2, 90)}%;--w:${rand(44, 80)}px;--dur:${rand(3.2, 5.2)}s;--delay:${(0.6 + i * 0.35).toFixed(2)}s;--r:${rand(-300, 300)}deg`;
      el.innerHTML = catSVG(i + 2, -i * 0.4);
      el.addEventListener("animationend", (e) => { if (e.target === el) el.remove(); });
      stage.appendChild(el); els.push(el);
    }
    // paw-print trail
    const trail = setInterval(() => {
      els.forEach((el) => {
        if (!el.isConnected || !el.classList.contains("runner")) return;
        const r = el.getBoundingClientRect();
        if (r.right < 0 || r.left > window.innerWidth) return;
        const p = document.createElement("span"); p.className = "trail-paw";
        p.style.cssText = `left:${r.left + r.width / 2}px;top:${r.bottom - 10}px;transform:rotate(${el.classList.contains("rtl") ? -90 : 90}deg)`;
        p.addEventListener("animationend", () => p.remove()); stage.appendChild(p);
      });
    }, 260);
    [0, 450, 1100, 1900, 2800].forEach((t, i) => setTimeout(() => SFX.meow(0.85 + i * 0.12), t));
    setTimeout(() => FX.rain(90), 500);

    const msg = pick(messages && messages.length ? messages : ["The cats have arrived!"]);
    const banner = document.createElement("div");
    banner.className = "royal-banner"; banner.innerHTML = `<small>Royal Proclamation</small>${esc(msg)}`;
    banner.addEventListener("animationend", () => banner.remove());
    setTimeout(() => document.body.appendChild(banner), 900);

    catCount += runners + fallers;
    const counter = $("#catCount"); let shown = +counter.textContent || 0;
    const tick = setInterval(() => { shown++; counter.textContent = shown; if (shown >= catCount) clearInterval(tick); }, 60);

    setTimeout(() => { clearInterval(trail); summoning = false; }, 8200);
  }

  /* ==================================================================
     6 · OUR LITTLE CHAOS
     ================================================================== */
  function initChaos() {
    const ch = C.chaos || {};
    const rots = [-2.2, 1.6, -1.2, 2.4, -1.8, 1.2];
    const stamps = ["Sibling business", "Top secret", "Still unresolved", "Classified", "Do not disclose", "Certified chaos"];
    $("#files").innerHTML = (ch.items || []).map((it, i) => `
      <article class="file" data-reveal style="--i:${i % 3};--rot:${rots[i % rots.length]}deg">
        <span class="file__stamp">${stamps[i % stamps.length]}</span>
        ${it.image ? `<div class="file__img"><img src="${esc(it.image)}" alt="${esc(it.title)}" loading="lazy" /></div>` : ""}
        <span class="file__tag">${esc(it.tag || `Case #00${i + 1}`)}</span>
        <h3 class="file__title">${esc(it.title)}</h3>
        <p class="file__cap">${esc(it.caption)}</p>
      </article>`).join("");
    $$("#files img").forEach(safeImg);

    const lines = ch.randomNonsense || [];
    const out = $("#nonsense"), fill = $("#meterFill"), label = $("#meterLabel");
    const levels = ["calm (suspicious)", "mild irritation", "sibling-level", "certified nonsense", "Lady Gaga levels", "MAXIMUM CHAOS 🔥"];
    let bag = [], level = 0;
    $("#nonsenseBtn").addEventListener("click", (e) => {
      if (!lines.length) return;
      if (!bag.length) bag = lines.map((_, i) => i).sort(() => Math.random() - 0.5);
      out.textContent = lines[bag.pop()];
      out.classList.remove("is-glitch"); void out.offsetWidth; out.classList.add("is-glitch");
      level = Math.min(levels.length - 1, level + 1);
      fill.style.width = `${(level / (levels.length - 1)) * 100}%`;
      label.textContent = levels[level];
      SFX.pop();
      if (level === levels.length - 1) {
        FX.confetti({ x: e.clientX, y: e.clientY, count: 120 });
        toast("Chaos limit reached. Please go annoy each other in person. ❤️");
        setTimeout(() => { level = 0; fill.style.width = "0%"; label.textContent = levels[0]; }, 2600);
      }
    });
  }

  /* ==================================================================
     7 · ALWAYS THERE
     ================================================================== */
  function initAlways() {
    const A = C.alwaysThere || {};
    const title = $("#alwaysTitle"), words = (A.headline || "").split(" ");
    title.innerHTML = words.map((w, i) => `<span class="w${i === words.length - 1 ? " gold" : ""}" style="--i:${i}">${esc(w)}</span>`).join(" ");
    title.setAttribute("data-reveal-words", "");
    setText("#alwaysMsg", A.message || "");

    const tl = $("#timeline");
    (A.moments || []).forEach((m, i) => {
      const li = document.createElement("li");
      li.className = "moment"; li.setAttribute("data-reveal", "");
      li.innerHTML = `<span class="moment__star">${STAR}</span>
        <div class="moment__card"><span class="moment__no">Moment ${String(i + 1).padStart(2, "0")}</span>
        <h3 class="moment__title">${esc(m.title)}</h3><p class="moment__text">${esc(m.text)}</p></div>`;
      tl.appendChild(li);
    });
  }
  /* ==================================================================
     SLOW-MOTION VIDEO (muted autoplay, only while on screen)
     ================================================================== */
  function initVideo() {
    const V = C.video, sec = $("#slowmo"), vid = $("#slowmoVideo");
    if (!V || !V.src) { sec.hidden = true; return; }
    setText("#slowmoEyebrow", V.eyebrow || "");
    setText("#slowmoCaption", V.caption || "");
    vid.muted = true;
    vid.addEventListener("error", () => { sec.hidden = true; }); // bad path → hide instead of showing a broken box
    let loaded = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!loaded) { vid.src = V.src; loaded = true; }   // only download when she scrolls near it
        const p = vid.play(); if (p && p.catch) p.catch(() => {});
      } else vid.pause();
    }, { rootMargin: "200px 0px", threshold: 0.15 }).observe(sec);
  }
  /* ==================================================================
     8 · THE LETTER
     ================================================================== */
  function initLetter() {
    const L = C.letter || {};
    const inner = $("#paperInner");
    inner.innerHTML =
      `<p class="paper__greet">${esc(L.greeting || `Dear ${name},`)}</p>` +
      (L.paragraphs || []).map((p) => `<p class="paper__p">${esc(p)}</p>`).join("") +
      `<p class="paper__sign">${esc(L.signoff || "With love,")}<strong>${esc(L.signature || C.fromName || "")}</strong></p>` +
      `<div class="paper__close"><button class="btn btn--ghost" type="button" id="foldBtn">Fold the letter</button></div>`;

    const env = $("#envelope"), paper = $("#paper");
    let busy = false;
    env.addEventListener("click", async () => {
      if (busy) return; busy = true;
      env.classList.add("is-open"); env.setAttribute("aria-expanded", "true");
      SFX.paper();
      const r = env.getBoundingClientRect();
      FX.burst(r.left + r.width / 2, r.top + r.height * 0.3, 40);
      await wait(1300);
      env.classList.add("is-gone");
      await wait(600);
      env.hidden = true; paper.hidden = false;
      paper.setAttribute("tabindex", "-1"); paper.focus({ preventScroll: true });
      window.scrollTo({ top: paper.getBoundingClientRect().top + window.scrollY - 90, behavior: reduceMotion ? "auto" : "smooth" });
      const parts = Array.from(inner.children);
      for (let i = 0; i < parts.length; i++) {
        await wait(i === 0 ? 500 : 520);
        parts[i].classList.add("is-in");
        const pr = parts[i].getBoundingClientRect();
        for (let k = 0; k < 4; k++) FX.sparkle(pr.left + rand(0, pr.width), pr.top + rand(0, pr.height));
      }
      SFX.twinkle();
      busy = false;
    });
    inner.addEventListener("click", (e) => {
      if (e.target.id !== "foldBtn" || busy) return;
      paper.hidden = true; $$(".is-in", inner).forEach((el) => el.classList.remove("is-in"));
      env.hidden = false; env.classList.remove("is-open", "is-gone"); env.setAttribute("aria-expanded", "false");
      env.focus({ preventScroll: true });
      $("#letter").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ==================================================================
     9 · FINALE
     ================================================================== */
  const music = $("#music");
  function initMusic() {
    const M = C.music || {};
    if (M.src) music.src = M.src;
    music.volume = M.volume ?? 0.6;
    const fab = $("#musicFab"), fin = $("#finaleMusic");
    const sync = () => {
      const on = !music.paused;
      fab.classList.toggle("is-playing", on);
      fab.setAttribute("aria-pressed", String(on));
      fab.setAttribute("aria-label", on ? "Pause music" : "Play music");
      fin.setAttribute("aria-pressed", String(on));
      fin.textContent = on ? "❚❚ Pause birthday music" : "♪ Play birthday music";
    };
    const toggle = () => {
      if (!M.src) { toast("Add a song path in js/config.js → music.src"); return; }
      if (music.paused) {
        const p = music.play();
        if (p && p.catch) p.catch(() => toast("Couldn't play the music file — check music.src in config.js"));
        if (M.title) toast(`♪ Now playing: ${M.title}`, 2400);
      } else music.pause();
    };
    music.addEventListener("play", sync); music.addEventListener("pause", sync);
    music.addEventListener("error", () => { if (music.getAttribute("src")) { sync(); toast("Music file not found — check music.src in config.js"); } });
    fab.addEventListener("click", toggle); fin.addEventListener("click", toggle);
    sync();
  }

  function initFinale() {
    const F = C.finale || {};
    setText("#wishPrompt", F.wishPrompt || "Make a wish and blow out the candles.");
    setText("#cakeName", name);
    setText("#finaleHeading", F.title || `Happy Birthday, ${name}! ❤️`);
    setText("#finaleText", F.message || "");
    setText("#finaleToast", F.toast || "");
    setText("#closing", F.closing || "Made with love, just for you.");

    const n = Math.max(1, Math.min(9, F.candles || 5));
    const wrap = $("#candles"), status = $("#candleStatus"), msg = $("#finaleMsg"), relight = $("#relight");
    const build = () => {
      wrap.innerHTML = Array.from({ length: n }, (_, i) =>
        `<button class="candle" type="button" aria-label="Blow out candle ${i + 1}" style="height:${40 + ((i * 7) % 3) * 6}px"><span class="candle__wick"></span><span class="candle__flame"></span><span class="candle__smoke"></span></button>`).join("");
      status.textContent = `${n} candles are waiting for your wish…`;
    };
    build();
    wrap.addEventListener("click", (e) => {
      const c = e.target.closest(".candle"); if (!c || c.classList.contains("is-out")) return;
      c.classList.add("is-out"); c.setAttribute("aria-label", "Candle blown out"); c.disabled = true;
      SFX.puff();
      const left = $$(".candle:not(.is-out)", wrap).length;
      status.textContent = left ? `${left} more to go… keep wishing ✨` : "Wish sent to the universe ✨";
      if (!left) celebrate(true);
    });
    relight.addEventListener("click", () => { build(); relight.hidden = true; msg.classList.remove("is-shown"); SFX.twinkle(); });
    $("#celebrateBtn").addEventListener("click", () => celebrate(false));
  }

  function celebrate(first) {
    SFX.chime();
    FX.fireworks(first ? 7500 : 5000);
    FX.confetti({ x: window.innerWidth / 2, y: window.innerHeight * 0.55, count: 200, spread: 1.2 });
    setTimeout(() => FX.rain(120), 1200);
    balloons();
    $("#finaleMsg").classList.add("is-shown");
    $("#relight").hidden = false;
    if (first) {
      toast(`Happy Birthday, ${name}! 🎂`, 3600);
      setTimeout(() => $("#finaleMsg").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" }), 1400);
    }
  }

  function balloons() {
    const box = $("#balloons"); if (box.childElementCount > 30) return;
    const colors = ["#e2bf62", "#f7e7b4", "#8a5cd6", "#eaa7bb", "#b8892b", "#5b2ea0"];
    for (let i = 0; i < 16; i++) {
      const b = document.createElement("span");
      b.className = "balloon";
      b.style.cssText = `left:${rand(2, 94)}%;--w:${rand(44, 76)}px;--c:${pick(colors)};--dur:${rand(9, 15)}s;--x:${rand(-60, 60)}px;animation-delay:${(i * 0.25).toFixed(2)}s`;
      b.addEventListener("animationend", () => b.remove());
      box.appendChild(b);
    }
  }

  /* ==================================================================
     GLOBAL: reveal on scroll, nav dots, progress, timeline, sparkles, secrets
     ================================================================== */
  function initGlobal() {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    $$("[data-reveal], [data-reveal-words]").forEach((el) => io.observe(el));

    const links = $$("#dots a");
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) links.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === `#${e.target.id}`));
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((a) => { const s = $(a.getAttribute("href")); if (s) spy.observe(s); });

    const bar = $("#progressBar"), tl = $("#timeline"), fill = $("#timelineFill");
    let ticking = false;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      const r = tl.getBoundingClientRect(), vh = window.innerHeight;
      const prog = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      fill.style.transform = `scaleY(${prog})`;
      $$(".moment", tl).forEach((m) => { m.classList.toggle("is-lit", m.getBoundingClientRect().top < vh * 0.6); });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    // golden cursor trail (mouse/trackpad only)
    if (window.matchMedia("(pointer: fine)").matches && !reduceMotion) {
      let lastT = 0;
      window.addEventListener("pointermove", (e) => {
        if (!entered) return;
        const now = performance.now(); if (now - lastT < 45) return; lastT = now;
        FX.sparkle(e.clientX, e.clientY);
      }, { passive: true });
    }

    // secret words
    let buf = "";
    window.addEventListener("keydown", (e) => {
      if (!entered || e.key.length !== 1 || e.target.closest("input, textarea")) return;
      buf = (buf + e.key.toLowerCase()).slice(-12);
      if (buf.endsWith("billi")) { buf = ""; toast("Secret code accepted, Your Highness 👑🐈"); summonCats(C.catKingdom && C.catKingdom.summonMessages); }
      if (buf.endsWith(name.toLowerCase())) { buf = ""; toast(`✨ The universe heard its favourite name ✨`); FX.fireworks(3500); }
    });
  }

  /* ---------- Boot ---------- */
  function boot() {
        initOpening(); initHero(); initThenNow(); initGallery(); initPersonalities(); initKingdom();
       initChaos(); initAlways(); initVideo(); initLetter(); initMusic(); initFinale(); initGlobal();
    if (reduceMotion) $$("[data-reveal]").forEach((el) => el.classList.add("is-visible"));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
