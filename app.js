/* Glow Diary — rotina de skincare + cabelo */
(() => {
  "use strict";

  // ------------------------------------------------------------------
  // Rotinas
  // ------------------------------------------------------------------
  const it = (id, name, how, optional = false) => ({ id, name, how, optional });

  // Fotos oficiais dos produtos (carregadas da internet; ficam em cache depois da primeira vez)
  const THG = "https://static.thcdn.com/productimg/300/300/";
  const IMG = {
    "cerave-cleanser": THG + "11798700-7905324621350320.jpg",
    "cerave-lotion": THG + "11798696-1335324620541637.jpg",
    "neutrogena-eye": THG + "11433782-6875319455603370.jpg",
    "to-eye": THG + "14217460-1775328246149643.jpg",
    "anua": THG + "17355606-7965321850100824.jpg",
    "skin1004-oil": THG + "15391667-5425319197843685.jpg",
    "cicaplast": THG + "13938507-1255335527984675.jpg",
    "laneige-lip": THG + "14234447-1545325096545943.jpg",
    "ole-lip": THG + "15059167-2095330370479823.jpg",
    "boj-sun": THG + "15443553-1855322006756168.jpg",
    "hyseac": THG + "16526567-1975319959963010.jpg",
    "mixsoon": THG + "16858556-1885336084945532.jpg",
    "ptiox": THG + "15456548-2355323826459082.jpg",
    "olaplex": THG + "17924628-1945350235299308.jpg",
    "kerastase-8h": THG + "16674886-1445389977384696.jpg",
    "curlsmith": THG + "17222110-6375323570085679.jpg",
    "genesis-bain": THG + "12432688-9295389977506127.jpg",
    "redken": THG + "11134151-1415336304069828.jpg",
    "aromatica": THG + "12692958-1155348403265224.jpg",
    "k18": THG + "17027689-6545259822539232.jpg",
    "amika": THG + "17619525-1245316822131127.jpg",
    "torriden": "https://pureseoul.co.uk/cdn/shop/files/Torriden-Dive-In-serum-50ml-for-dry-dehydrated-skin-PURESEOUL-UK-KBeauty-shop-1.png?width=300",
    "goodal": "https://www.dodoskin.com/cdn/shop/files/50777073518179805_1053493862.jpg?width=300",
    "belif": "https://www.dodoskin.com/cdn/shop/products/8801051476774-1.jpg?width=300",
    "rice-toner": "https://cdn.shopify.com/s/files/1/0506/2121/8972/files/I_mfromRiceToner150ml-1.jpg?width=300",
    "roundlab-stick": "https://cdn.shopify.com/s/files/1/0506/2121/8972/files/4a01671d-108e-42da-895a-144bb1226035_7f84e9a0-8903-4817-b02a-7caf3c17e24a.png?width=300",
    "paulas-bha": "img/paulas-bha.jpg",
    "ketrel": "img/ketrel.jpg",
  };
  const ZOOM = new Set(["roundlab-stick"]);
  const PHOTOS = {
    "am-cleanse": ["cerave-cleanser"], "pm-cleanser": ["cerave-cleanser"], "am-toner": ["rice-toner"],
    "am-torriden": ["torriden"], "pm-torriden": ["torriden"], "am-vitc": ["goodal"],
    "am-eye": ["neutrogena-eye"], "pm-eye": ["to-eye"], "am-moist": ["belif", "anua"],
    "am-spf": ["boj-sun"], "am-reapply": ["roundlab-stick"], "am-lip": ["ole-lip"],
    "pm-oil": ["skin1004-oil"], "pm-lotion": ["cerave-lotion"], "pm-cica": ["cicaplast"], "pm-cica-protect": ["cicaplast"],
    "pm-lip": ["laneige-lip"], "pm-spot": ["hyseac"],
    "pm-sand1": ["cerave-lotion"], "pm-sand2": ["cerave-lotion"], "pm-ketrel": ["ketrel"],
    "pm-bha": ["paulas-bha"], "pm-mixsoon": ["mixsoon"], "pm-ptiox": ["ptiox"],
    "h-rosemary": ["aromatica"], "w-rosemary": ["aromatica"],
    "h-olaplex": ["olaplex"], "h-amika": ["amika"], "h-k18": ["k18"], "h-8h": ["kerastase-8h"],
    "w-curl": ["curlsmith"], "w-bain": ["genesis-bain"], "w-redken": ["redken"],
  };
  const EMOJI = {
    "pm-wait": "⏳", "pm-bhawait": "⏳", "h-bun": "🎀",
    "w-cedar": "🌲", "w-gloss": "✨", "w-fondant": "🫧", "w-paradoxx": "💜", "w-foam": "🌊",
    "w-marianila": "🌿", "w-dry": "🧺",
  };
  const FALLBACK = "var p=this.parentNode;if(p){p.className='thumb emoji';p.textContent='✨'}";
  const thumb = (id) => {
    const ph = PHOTOS[id];
    if (ph) return `<div class="thumb ${ph.length > 1 ? "two" : ""}">${ph.map((p) =>
      `<img src="${IMG[p]}" alt="" loading="lazy" class="${IMG[p].startsWith(THG) || ZOOM.has(p) ? "zoom" : ""}" onerror="${FALLBACK}">`).join("")}</div>`;
    return `<div class="thumb emoji">${EMOJI[id] || "✨"}</div>`;
  };

  // ---------------- PELE ----------------
  const CLEANSE_PM = [
    it("pm-oil", "Skin1004 Centella Cleansing Oil", "Pele seca, massaja 1 min (mais tempo no nariz, ajuda nos filamentos). Emulsiona com água e enxagua."),
    it("pm-cleanser", "CeraVe Hydrating Cleanser", "Água morna, nunca quente. Secar com toques leves."),
  ];
  const LIP = it("pm-lip", "Laneige Lip Sleeping Mask", "Camada generosa nos lábios antes de dormir.");
  const SPOT = it("pm-spot", "Uriage Hyséac SOS Paste", "Só em cima de borbulhas inflamadas. Nunca em noites de Ketrel.", true);
  const EYE_PM = it("pm-eye", "The Ordinary Multi-Peptide Eye Serum", "Toques leves à volta dos olhos.");

  const SKIN = {
    am: (phase) => [
      it("am-cleanse", "Limpeza", "Só água morna. Usa o CeraVe Hydrating Cleanser apenas se acordares com a zona T oleosa."),
      it("am-toner", "I'm From Rice Toner", "Algumas gotas nas mãos e pressiona na pele."),
      it("am-torriden", "Torriden Dive-in Serum", "Com a pele ainda húmida."),
      ...(phase === 2 ? [it("am-vitc", "Goodal Green Tangerine Vita C", "2–3 gotas depois do Torriden. Guardar no beauty fridge 🧊")] : []),
      it("am-eye", "Neutrogena Hydro Boost Eye", "Contorno de olhos, toques leves."),
      it("am-moist", "Hidratante por zonas", "Belif Aqua Bomb na testa e nariz · Anua PDRN Cream nas bochechas."),
      it("am-spf", "Beauty of Joseon Relief Sun SPF 50+", "Último passo. Dois dedos de produto para cara e pescoço, todos os dias ☁️"),
      it("am-lip", "Ole Henriksen Pout Preserve", "Nos lábios durante o dia.", true),
      it("am-reapply", "Round Lab Sun Stick (reaplicar)", "Se estiveres na rua: 3–4 passagens por zona, por cima da maquilhagem.", true),
    ],
    pm: {
      repair: () => [
        ...CLEANSE_PM,
        it("pm-torriden", "Torriden Dive-in Serum", "Com a pele húmida."),
        EYE_PM,
        it("pm-lotion", "CeraVe Moisturising Lotion", "No rosto todo. As ceramidas ajudam a reconstruir a barreira."),
        it("pm-cica", "Cicaplast Baume B5+", "Camada fina por cima, nas bochechas e zonas secas ou irritadas."),
        LIP, SPOT,
      ],
      ketrel: () => [
        ...CLEANSE_PM,
        it("pm-wait", "Esperar a pele secar completamente", "10–15 min. Pele húmida + tretinoína = mais irritação."),
        it("pm-cica-protect", "Cicaplast nos cantos", "Um pouco nos cantos do nariz, da boca e à volta dos olhos, para os proteger."),
        it("pm-sand1", "CeraVe Moisturising Lotion (camada fina)", "Primeira camada do sandwich."),
        it("pm-ketrel", "Ketrel 0,5 mg/g", "Uma ervilha para o rosto todo, como o médico indicou. Longe dos olhos."),
        it("pm-sand2", "CeraVe Moisturising Lotion", "Segunda camada por cima."),
        LIP,
      ],
      bha: () => [
        ...CLEANSE_PM,
        it("pm-bha", "Paula's Choice 2% BHA", "Pele seca, com algodão ou dedos. Só nariz, testa, queixo e mandíbula. Nada nas bochechas!"),
        it("pm-bhawait", "Esperar 2 minutos", "Deixa o ácido atuar."),
        EYE_PM,
        it("pm-lotion", "CeraVe Moisturising Lotion", "No rosto todo."),
        LIP,
      ],
      recovery: () => [
        ...CLEANSE_PM,
        it("pm-torriden", "Torriden Dive-in Serum", "Com a pele húmida."),
        it("pm-mixsoon", "Mixsoon Bean Essence", "Ajuda na textura."),
        it("pm-ptiox", "SkinCeuticals P-TIOX", "2–3 gotas, para as linhas finas."),
        EYE_PM,
        it("pm-lotion", "CeraVe Moisturising Lotion", "No rosto todo."),
        it("pm-cica", "Cicaplast Baume B5+", "Só nas zonas secas.", true),
        LIP, SPOT,
      ],
    },
  };

  const NIGHT_INFO = {
    repair: { label: "Reparar barreira", emoji: "🩹", chip: "mint" },
    ketrel: { label: "Noite Ketrel", emoji: "💫", chip: "" },
    bha: { label: "Noite BHA", emoji: "🫧", chip: "lilac" },
    recovery: { label: "Recuperação", emoji: "🌙", chip: "mint" },
  };
  const CYCLE = ["ketrel", "bha", "recovery", "recovery"];

  // ---------------- CABELO ----------------
  const FINISH = [
    it("w-redken", "Redken One United", "3–4 borrifadelas no cabelo encharcado: desembaraça e protege do calor."),
    it("w-foam", "Not Your Mother's Curl Talk Foam", "Uma bola do tamanho de uma tangerina, de cabeça para baixo, e scrunch para cima. Dá definição sem pesar."),
    it("w-rosemary", "Aromatica Rosemary Root Enhancer", "No couro cabeludo húmido, risca a risca. Massaja 1 min."),
    it("w-marianila", "Maria Nila Head & Hair Heal Serum", "Só se o couro cabeludo descamar ou fizer comichão.", true),
    it("w-dry", "Secar sem fricção", "Apertar com t-shirt de algodão, sem esfregar. Deixar secar ao ar ou com difusor em ar morno/frio."),
  ];
  const WASH_INFO = {
    R: { label: "Lavagem Reconstrução", short: "Reconstrução + Curlsmith", note: "Com tratamento de ligações (de 14 em 14 dias) 💪" },
    G: { label: "Lavagem Brilho", short: "Brilho + Glycolic Gloss", note: "Com laminação para fechar a cutícula (de 14 em 14 dias) ✨" },
    N: { label: "Lavagem Normal", short: "Lavagem normal", note: null },
  };
  const HAIR = {
    am: (wash) => [
      ...(wash ? [] : [it("h-rosemary", "Aromatica Rosemary Root Enhancer", "No couro cabeludo, risca a risca. Massaja 1 min (estimula e ajuda na queda).")]),
      it("h-olaplex", "Olaplex No. 7", "1–2 gotas só nas pontas secas. Quando acabar, passa para o Elizavecca CER-100."),
      ...(wash ? [] : [
        it("h-amika", "Amika Soulstruck Dry Mask", "Nas pontas, se estiverem secas ou com frizz.", true),
        it("h-k18", "K18 AirWash Dry Shampoo", "Na raiz, se estiver oleosa.", true),
      ]),
    ],
    pm: () => [
      it("h-8h", "Kérastase 8H Magic Night Serum", "1–2 pumps no meio e pontas."),
      it("h-bun", "Coque frouxo ou trança larga", "Com scrunchie de tecido 🎀 (fronha de cetim ajuda ainda mais)."),
    ],
    R: () => [
      it("w-curl", "Curlsmith Bond Curl Rehab Salve", "Pré-champô no cabelo húmido (meio e pontas), 15–20 min."),
      it("w-cedar", "Natura Siberica White Cedar Shampoo", "Só na raiz, massajar bem. Limpeza mais profunda: tira resíduos e ajuda na descamação."),
      it("w-fondant", "Kérastase Genesis Fondant", "Meio e pontas, desembaraçar com os dedos, 2 min e enxaguar bem."),
      ...FINISH,
    ],
    G: () => [
      it("w-cedar", "Natura Siberica White Cedar Shampoo", "Só na raiz, massajar bem."),
      it("w-gloss", "L'Oréal Elvive Glycolic Gloss Lamination", "No cabelo húmido e escorrido, do meio às pontas. 5 min e enxaguar."),
      it("w-fondant", "Kérastase Genesis Fondant", "Pouca quantidade, só nas pontas. Enxaguar bem."),
      ...FINISH,
    ],
    N: () => [
      it("w-bain", "Kérastase Genesis Bain Hydra-Fortifiant", "Só na raiz, massajando com as pontas dos dedos. Duas vezes se estiver oleosa."),
      it("w-fondant", "Kérastase Genesis Fondant", "Meio e pontas, desembaraçar com os dedos e enxaguar bem."),
      it("w-paradoxx", "We Are Paradoxx Repair 3-in-1 (máscara)", "Em vez do Fondant, se as pontas estiverem muito secas: 5 min, só meio e pontas.", true),
      ...FINISH,
    ],
  };

  // ------------------------------------------------------------------
  // Datas
  // ------------------------------------------------------------------
  const DAY = 86400000;
  const pad = (n) => String(n).padStart(2, "0");
  const keyOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
  const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const diffDays = (a, b) => Math.round((fromKey(keyOf(b)) - fromKey(keyOf(a))) / DAY);
  const WEEKDAYS = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
  const WD_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const prettyDate = (d) => `${WEEKDAYS[d.getDay()]}, ${d.getDate()} de ${MONTHS[d.getMonth()]}`;
  const shortDate = (d) => `${d.getDate()} ${MONTHS[d.getMonth()].slice(0, 3)}`;

  // ------------------------------------------------------------------
  // Estado
  // ------------------------------------------------------------------
  const STORE = "glow-diary-v1";
  const defaults = () => ({
    startDate: keyOf(today()),
    washDays: [1, 3, 6], // seg, qua, sáb
    overrides: {},        // { "YYYY-MM-DD": true|false } lavar / não lavar nesse dia
    phase: 1,
    phase2Start: null,
    checks: {},           // { "YYYY-MM-DD": { itemKey: true } }
  });
  let state;
  try { state = Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE) || "{}")); }
  catch { state = defaults(); }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch {} };
  save();

  // ------------------------------------------------------------------
  // Lógica do plano
  // ------------------------------------------------------------------
  const isWashDay = (d) => {
    const k = keyOf(d);
    if (k in state.overrides) return state.overrides[k];
    return state.washDays.includes(d.getDay());
  };

  // Uma lavagem com tratamento por semana, alternando Reconstrução (Curlsmith) e Brilho (Glycolic Gloss).
  const washType = (d) => {
    if (!isWashDay(d)) return null;
    let start = fromKey(state.startDate);
    if (d < start) start = addDays(d, -20);
    let lastT = null, nextKind = "R";
    for (let x = start; x <= d; x = addDays(x, 1)) {
      if (!isWashDay(x)) continue;
      let t = "N";
      if (lastT === null || diffDays(lastT, x) >= 7) { t = nextKind; nextKind = t === "R" ? "G" : "R"; lastT = x; }
      if (keyOf(x) === keyOf(d)) return t;
    }
    return "N";
  };

  const nextTreat = () => {
    for (let i = 0; i < 60; i++) { const d = addDays(today(), i), t = washType(d); if (t && t !== "N") return [d, t]; }
    return null;
  };

  const phaseOn = (d) =>
    state.phase === 2 && state.phase2Start && keyOf(d) >= state.phase2Start ? 2 : 1;

  const nightType = (d) => {
    if (phaseOn(d) === 1) return "repair";
    return CYCLE[((diffDays(fromKey(state.phase2Start), d) % 4) + 4) % 4];
  };

  const planFor = (d) => {
    const phase = phaseOn(d);
    const night = nightType(d);
    const wash = washType(d);
    const sections = [
      { id: "skin-am", title: "Pele · Manhã", emoji: "☀️", cls: "skin", when: "am", items: SKIN.am(phase) },
      { id: "hair-am", title: "Cabelo · Manhã", emoji: "🎀", cls: "hair", when: "am", items: HAIR.am(!!wash) },
    ];
    if (wash) {
      sections.push({
        id: "wash", cls: "wash", when: "wash", emoji: "🚿",
        title: WASH_INFO[wash].label,
        note: WASH_INFO[wash].note,
        items: HAIR[wash](),
      });
    }
    sections.push(
      { id: "skin-pm", title: `Pele · Noite · ${NIGHT_INFO[night].label}`, emoji: NIGHT_INFO[night].emoji, cls: "skin", when: "pm",
        note: night === "ketrel" ? "Nunca na mesma noite que o BHA." : night === "bha" ? "Nunca na mesma noite que o Ketrel." : null,
        items: SKIN.pm[night]() },
      { id: "hair-pm", title: "Cabelo · Noite", emoji: "🌙", cls: "hair", when: "pm", items: HAIR.pm() },
    );
    return { phase, night, wash, sections };
  };

  const itemKey = (s, i) => `${s.id}:${i.id}`;
  const isChecked = (d, k) => !!(state.checks[keyOf(d)] || {})[k];
  const progress = (d, plan = planFor(d)) => {
    let total = 0, done = 0;
    for (const s of plan.sections) for (const i of s.items) {
      if (i.optional) continue;
      total++; if (isChecked(d, itemKey(s, i))) done++;
    }
    return { total, done, pct: total ? done / total : 0 };
  };
  const streak = () => {
    let n = 0, d = today();
    if (progress(d).pct < 1) d = addDays(d, -1);
    while (progress(d).pct >= 1 && n < 999) { n++; d = addDays(d, -1); }
    return n;
  };

  // ------------------------------------------------------------------
  // UI helpers
  // ------------------------------------------------------------------
  const $ = (s, el = document) => el.querySelector(s);
  const view = $("#view");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const CHECK_SVG = '<svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="#2a1236" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  const ringSVG = (pct, size = 66, stroke = 7) => {
    const r = (size - stroke) / 2, c = 2 * Math.PI * r;
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
      <defs><linearGradient id="rg${size}" x1="0" x2="1"><stop offset="0" stop-color="#ff8fd0"/><stop offset="1" stop-color="#b98cff"/></linearGradient></defs>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#3a2557" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#rg${size})" stroke-width="${stroke}"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - pct)}" style="transition:stroke-dashoffset .4s"/>
    </svg>`;
  };

  let toastT;
  const toast = (msg) => {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2200);
  };
  const confetti = () => {
    const box = $("#confetti"), bits = ["💜", "✨", "🌸", "⭐", "💖", "🎀", "🦋"];
    for (let i = 0; i < 36; i++) {
      const e = document.createElement("i");
      e.textContent = bits[i % bits.length];
      e.style.left = Math.random() * 100 + "vw";
      e.style.animationDuration = 1.8 + Math.random() * 1.6 + "s";
      e.style.animationDelay = Math.random() * 0.5 + "s";
      box.appendChild(e); setTimeout(() => e.remove(), 4200);
    }
  };

  const CHEERS = ["Pele de boneca a caminho ✨", "Que glow 💜", "Arrasaste 🌸", "Self-care queen 👑", "Brilhas mais que as estrelas ⭐"];
  const hello = () => {
    const h = new Date().getHours();
    return h < 12 ? "Bom dia, linda ☀️" : h < 20 ? "Boa tarde, linda 🌸" : "Boa noite, linda 🌙";
  };

  const updateHeader = () => {
    $("#hello").textContent = hello();
    const s = streak();
    $("#streak .streak-num").textContent = s;
  };

  // ------------------------------------------------------------------
  // Vistas
  // ------------------------------------------------------------------
  let tab = "today";
  let viewDate = today();
  let weekOffset = 0;
  const collapsed = new Set();

  function renderToday() {
    const d = viewDate, plan = planFor(d), p = progress(d, plan);
    const isToday = keyOf(d) === keyOf(today());
    $("#dateTitle").textContent = isToday ? "Hoje" : prettyDate(d).split(",")[0];
    const hour = new Date().getHours();
    const nowWhen = hour < 14 ? "am" : "pm";

    const msg = p.pct >= 1 ? "Tudo feito! 🎉" : p.done === 0 ? "Vamos a isto 💪" : p.pct >= .5 ? "Quase lá ✨" : "Bom começo 🌸";
    const chips = [
      `<span class="chip ${plan.phase === 1 ? "mint" : ""}">Fase ${plan.phase} ${plan.phase === 1 ? "· reparar" : "· ativos"}</span>`,
      `<span class="chip ${NIGHT_INFO[plan.night].chip}">${NIGHT_INFO[plan.night].emoji} ${NIGHT_INFO[plan.night].label}</span>`,
      plan.wash ? `<span class="chip yellow">🚿 ${WASH_INFO[plan.wash].short}</span>` : `<span class="chip lilac">Sem lavagem</span>`,
    ].join("");

    let html = `
      <div class="day-nav">
        <button data-act="prev" aria-label="Dia anterior">‹</button>
        <button class="today-btn" data-act="today">${isToday ? prettyDate(d) : "↩ Voltar a hoje"}</button>
        <button data-act="next" aria-label="Dia seguinte">›</button>
      </div>
      ${isToday ? "" : `<p style="text-align:center;margin:6px 0 0;font-weight:800">${prettyDate(d)}</p>`}
      <div class="progress-card">
        <div class="ring">${ringSVG(p.pct)}<div class="pct">${Math.round(p.pct * 100)}%</div></div>
        <div>
          <div class="msg">${msg}</div>
          <div class="sub">${p.done} de ${p.total} passos</div>
          <div class="chips">${chips}</div>
        </div>
      </div>
      <div class="wash-toggle">
        <button class="btn small ${plan.wash ? "ghost" : "lilac"}" data-act="wash">
          ${plan.wash ? "Afinal não lavo o cabelo neste dia" : "🚿 Vou lavar o cabelo neste dia"}
        </button>
      </div>`;

    for (const s of plan.sections) {
      const done = s.items.filter((i) => !i.optional && isChecked(d, itemKey(s, i))).length;
      const req = s.items.filter((i) => !i.optional).length;
      const cKey = keyOf(d) + s.id;
      const isCol = collapsed.has(cKey);
      html += `
        <section class="section ${s.cls} ${isCol ? "collapsed" : ""} ${isToday && s.when === nowWhen ? "now" : ""}" data-sec="${s.id}">
          <div class="section-head" data-act="toggle" data-key="${cKey}">
            <div class="emoji">${s.emoji}</div>
            <h2>${esc(s.title)}</h2>
            <span class="count ${done === req ? "done" : ""}">${done}/${req}</span>
            <span class="caret">▾</span>
          </div>
          ${s.note ? `<div class="section-note">${esc(s.note)}</div>` : ""}
          <ul class="items">
            ${s.items.map((i) => {
              const k = itemKey(s, i), on = isChecked(d, k);
              return `<li class="item ${on ? "done" : ""}" data-act="check" data-k="${k}" data-sec="${s.id}" role="checkbox" aria-checked="${on}">
                <div class="check">${CHECK_SVG}</div>
                ${thumb(i.id)}
                <div class="txt"><div class="name">${esc(i.name)}${i.optional ? '<span class="opt">se precisares</span>' : ""}</div>
                <div class="how">${esc(i.how)}</div></div>
              </li>`;
            }).join("")}
          </ul>
        </section>`;
    }
    view.innerHTML = html;
  }

  function renderWeek() {
    $("#dateTitle").textContent = "A tua semana";
    const t = today();
    const monday = addDays(t, -((t.getDay() + 6) % 7) + weekOffset * 7);
    const sunday = addDays(monday, 6);
    let html = `
      <div class="week-head">
        <button class="btn small ghost" data-act="wprev">‹</button>
        <h2>${shortDate(monday)} – ${shortDate(sunday)}</h2>
        <button class="btn small ghost" data-act="wnext">›</button>
      </div>`;
    for (let i = 0; i < 7; i++) {
      const d = addDays(monday, i), plan = planFor(d), p = progress(d, plan);
      const n = NIGHT_INFO[plan.night];
      html += `
        <div class="day-card ${keyOf(d) === keyOf(t) ? "is-today" : ""}" data-act="openday" data-d="${keyOf(d)}">
          <div class="day-badge"><div class="dn">${WD_SHORT[d.getDay()]}</div><div class="dd">${d.getDate()}</div></div>
          <div class="plan">
            <div>☀️ Pele manhã${plan.phase === 2 ? " + Vit C" : ""} · Olaplex</div>
            <div>${n.emoji} <b>${n.label}</b> · 8H Night Serum</div>
            ${plan.wash ? `<div>🚿 <b>${WASH_INFO[plan.wash].short}</b></div>` : ""}
          </div>
          <div class="mini-ring">${ringSVG(p.pct, 34, 5)}</div>
        </div>`;
    }
    html += `<p class="muted" style="text-align:center;font-size:13px;color:var(--ink-soft)">Toca num dia para ver tudo e marcar ✔︎</p>`;
    view.innerHTML = html;
  }

  function renderRules() {
    $("#dateTitle").textContent = "Regras de ouro";
    view.innerHTML = `
      <div class="card">
        <h2>🩹 Fases da pele</h2>
        <h3>Fase 1 · Reparar a barreira (2–4 semanas)</h3>
        <p>Sem ativos: nada de Ketrel, BHA, vitamina C nem Mixsoon. Só limpar com suavidade, hidratar e proteger.</p>
        <p class="muted">Passa à Fase 2 quando a pele já não arder com os produtos, não repuxar depois de lavar e estiver menos vermelha. Fala com o médico sobre a pausa do Ketrel.</p>
        <h3>Fase 2 · Poros, comedões e textura</h3>
        <p>Ciclo de 4 noites: <b>Ketrel → BHA → Recuperação → Recuperação</b>.</p>
        <ul>
          <li><b>Nunca</b> Ketrel e BHA na mesma noite.</li>
          <li>Ketrel com a pele <b>completamente seca</b> e em sandwich com a CeraVe Lotion.</li>
          <li>BHA só na zona T e na mandíbula. Nada nas bochechas.</li>
          <li>Se a pele irritar, volta uns dias à Fase 1.</li>
        </ul>
      </div>
      <div class="card">
        <h2>✨ Dicas de pele</h2>
        <ul>
          <li>Água morna, nunca quente. Secar com toques leves.</li>
          <li>Séruns com a pele <b>húmida</b> (ajuda nas linhas de desidratação).</li>
          <li>Não espremer comedões nem filamentos: o óleo de limpeza e o BHA tratam deles.</li>
          <li><b>SPF todos os dias</b>, sobretudo na Fase 2: o Ketrel deixa a pele mais sensível ao sol.</li>
          <li>Um ativo novo de cada vez. Se algo arder ou fizer borbulhas, para e volta ao básico.</li>
        </ul>
      </div>
      <div class="card">
        <h2>💇‍♀️ Cabelo fino, com queda e quebra</h2>
        <ul>
          <li><b>Pouco produto</b>: o cabelo fino pesa facilmente. Começa com menos e acrescenta se precisares.</li>
          <li>Champô <b>só na raiz</b>, condicionador e máscaras <b>só do meio para as pontas</b>.</li>
          <li><b>Enxaguar muito bem</b>: resíduos no couro cabeludo podem causar a descamação depois de lavar.</li>
          <li>Desembaraçar <b>só com o condicionador posto</b>, com os dedos, das pontas para cima.</li>
          <li>Ondas: produtos no cabelo <b>encharcado</b>, scrunch para cima e não mexer até secar.</li>
          <li>Evitar calor direto. Se usares difusor, ar morno ou frio.</li>
          <li>Um tratamento por semana, alternando <b>Curlsmith</b> (força) e <b>Glycolic Gloss</b> (brilho e porosidade).</li>
          <li>Dormir com coque frouxo ou trança larga, com scrunchie de tecido.</li>
        </ul>
        <p class="muted">A queda costuma acompanhar mudanças de peso e de alimentação e tende a melhorar com a recuperação, mas demora meses a ver-se no cabelo. Vale a pena falares dela à equipa que te acompanha. Se a descamação não passar, mostra o couro cabeludo a um dermatologista.</p>
      </div>
      <div class="card">
        <h2>📦 Postos de parte (por agora)</h2>
        <p class="muted">Não estão na rotina porque repetem outro produto ou não ajudam neste momento. Muitos podem entrar quando o escolhido acabar.</p>
        <h3>Pele</h3>
        <ul>
          <li><b>Celimax Retinal Shot, Glass Skin Retinol Night Cream, BoJ Revive Eye (retinal):</b> repetem o Ketrel e irritam junto com ele.</li>
          <li><b>LRP Effaclar Serum:</b> repete o BHA da Paula's Choice e é mais agressivo.</li>
          <li><b>LRP Effaclar Duo+:</b> para borbulhas basta o Hyséac SOS.</li>
          <li><b>Byoma Foaming Rice Cleanser, Round Lab Dokdo:</b> espumas mais secantes para uma barreira frágil. A <b>LRP Toleriane</b> é a substituta quando a CeraVe acabar.</li>
          <li><b>Biodance Collagen Cream:</b> bom creme, mas a CeraVe Lotion tem ceramidas e serve também para o Ketrel. Entra quando a CeraVe acabar.</li>
          <li><b>Elemis SPF:</b> fica de reserva. O BoJ Relief Sun é mais hidratante.</li>
          <li><b>Sulwhasoo, Glow Recipe Dew Drops, TO Multi-Active Essence, Skin1004 Matrixyl Ampoule:</b> repetem a hidratação do Torriden e os péptidos do P-TIOX.</li>
          <li><b>Contornos de olhos extra</b> (Garnier, Innisfree, Tirtir, Sana, Biossance, Belif Eye Bomb): usa um de cada vez quando acabarem os escolhidos.</li>
          <li><b>Vieve Primer, Laneige Cream Skin Mist:</b> não são rotina. O primer é para dias de maquilhagem, a mist para quando a pele repuxar.</li>
        </ul>
        <h3>Cabelo</h3>
        <ul>
          <li><b>Champôs</b> Pantene Grow, Garnier Argan, Aussie, Apivita, Gisou Honey Gloss: o Genesis Bain já trata a queda e a quebra; o Garnier e o Aussie são pesados para cabelo fino.</li>
          <li><b>Gisou Honey Gloss Conditioner:</b> substituto do Genesis Fondant.</li>
          <li><b>Séruns de couro cabeludo</b> Seapuri, Gliss Scalp, Elvive Anti-Hair Loss: um sérum diário (alecrim) chega; vários ao mesmo tempo irritam.</li>
          <li><b>Óleo de rícino, OGX Coconut, OGX Argan:</b> pesados para fios finos e podem piorar a descamação.</li>
          <li><b>L'Oréal EverPure Bond, Redken Acidic Bonding:</b> repetem o Curlsmith.</li>
          <li><b>Garnier Argan Mask, Elizavecca CER-100 Coating:</b> repetem a máscara e o tratamento escolhidos (o óleo Elizavecca entra quando acabar o Olaplex).</li>
          <li><b>Leave-ins e cremes</b> Briogeo Curl Charisma, Gisou Leave-In, SheaMoisture, Davines OI Milk, Dream Long Cream, Sam McKnight Balm: com o One United e a espuma não é preciso mais, e mais camadas pesam.</li>
          <li><b>Color Wow Dream Coat, TRESemmé, Pantene Spray, Deliplus, Elvive Glass Serum:</b> para alisar com calor, que deves evitar. O One United já protege do calor.</li>
          <li><b>Color Wow Bombshell Volumizer:</b> opcional na raiz em dias de festa, se quiseres mais volume.</li>
        </ul>
      </div>
      <div class="card">
        <h2>🧊 Beauty fridge</h2>
        <p><b>Dentro:</b> Goodal Vita C, Neutrogena Hydro Boost Eye, Belif Aqua Bomb, Torriden, I'm From Rice Toner.</p>
        <p><b>Fora:</b> óleo de limpeza, cremes grossos (Cicaplast, CeraVe, Anua), protetores solares, Ketrel, ácidos e limpezas.</p>
      </div>`;
  }

  function renderSettings() {
    $("#dateTitle").textContent = "Definições";
    const nt = nextTreat();
    view.innerHTML = `
      <div class="card">
        <h2>🚿 Dias de lavar o cabelo</h2>
        <p class="muted">Se fores sair noutro dia, usa o botão "Vou lavar o cabelo neste dia" no ecrã Hoje.</p>
        <div class="daypick">
          ${[1, 2, 3, 4, 5, 6, 0].map((w) => `<button data-act="wd" data-w="${w}" class="${state.washDays.includes(w) ? "on" : ""}">${WD_SHORT[w]}</button>`).join("")}
        </div>
        <p class="muted">Próximo tratamento: <b>${nt ? `${WASH_INFO[nt[1]].short} · ${prettyDate(nt[0])}` : "—"}</b></p>
      </div>
      <div class="card">
        <h2>🌸 Fase da pele</h2>
        <div class="phase-switch">
          <button data-act="phase" data-p="1" class="${state.phase === 1 ? "on" : ""}">Fase 1 · Reparar</button>
          <button data-act="phase" data-p="2" class="${state.phase === 2 ? "on" : ""}">Fase 2 · Ativos</button>
        </div>
        <p class="muted">${state.phase === 2 && state.phase2Start
          ? `Fase 2 desde ${prettyDate(fromKey(state.phase2Start))}. O ciclo Ketrel → BHA → Recuperação → Recuperação começou nesse dia.`
          : "Muda para a Fase 2 quando a barreira estiver recuperada. O ciclo de noites começa no dia em que mudares."}</p>
      </div>
      <div class="card">
        <h2>📲 A app</h2>
        ${window.GlowAndroid
          ? `<p>Para atualizar, descarrega o APK mais recente e instala por cima. Os teus checks mantêm-se.</p>
             <p><a style="color:var(--pink);font-weight:800" href="https://github.com/Xystn/glow-diary/releases/latest/download/GlowDiary.apk">⬇️ Descarregar última versão</a></p>`
          : `<p><b>Android:</b> instala o APK a partir de github.com/Xystn/glow-diary/releases.</p>
             <p><b>iPhone (Safari):</b> Partilhar → "Adicionar ao ecrã principal".</p>`}
        <p class="muted">Os teus checks ficam guardados só neste telemóvel.</p>
      </div>
      <div class="card">
        <h2>💾 Cópia de segurança</h2>
        <div class="row">
          <button class="btn small lilac" data-act="export">Exportar</button>
          <label class="btn small ghost" style="display:inline-block">Importar<input type="file" accept="application/json" data-act="import" hidden></label>
          <button class="btn small danger" data-act="reset">Apagar tudo</button>
        </div>
      </div>`;
  }

  function render() {
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    ({ today: renderToday, week: renderWeek, rules: renderRules, settings: renderSettings })[tab]();
    updateHeader();
  }

  // ------------------------------------------------------------------
  // Eventos
  // ------------------------------------------------------------------
  document.querySelector(".tabs").addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    tab = b.dataset.tab; if (tab === "today") viewDate = viewDate || today();
    render(); window.scrollTo({ top: 0 });
  });

  view.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]"); if (!el) return;
    const act = el.dataset.act;

    if (act === "check") {
      const k = keyOf(viewDate);
      const day = (state.checks[k] = state.checks[k] || {});
      const before = progress(viewDate).pct;
      if (day[el.dataset.k]) delete day[el.dataset.k]; else day[el.dataset.k] = true;
      if (!Object.keys(day).length) delete state.checks[k];
      save();
      const on = !!day[el.dataset.k];
      if (on && navigator.vibrate) navigator.vibrate(12);
      // section complete?
      const plan = planFor(viewDate), s = plan.sections.find((x) => x.id === el.dataset.sec);
      const secDone = s.items.every((i) => i.optional || isChecked(viewDate, itemKey(s, i)));
      const after = progress(viewDate, plan).pct;
      if (on && secDone) collapsed.add(k + s.id);
      render();
      if (on && after >= 1 && before < 1) { confetti(); toast(CHEERS[Math.floor(Math.random() * CHEERS.length)]); }
      else if (on && secDone) toast(`${s.emoji} ${s.title.split(" · ").slice(0, 2).join(" · ")} feito!`);
      const m = $("#mascotWrap"); m.classList.remove("pop"); void m.offsetWidth; if (on) m.classList.add("pop");
      return;
    }
    if (act === "toggle") {
      const k = el.dataset.key; collapsed.has(k) ? collapsed.delete(k) : collapsed.add(k); render(); return;
    }
    if (act === "prev") { viewDate = addDays(viewDate, -1); render(); return; }
    if (act === "next") { viewDate = addDays(viewDate, 1); render(); return; }
    if (act === "today") { viewDate = today(); render(); return; }
    if (act === "wash") {
      const k = keyOf(viewDate), regular = state.washDays.includes(viewDate.getDay());
      const now = isWashDay(viewDate);
      if (!now === regular) delete state.overrides[k]; else state.overrides[k] = !now;
      save(); render(); toast(!now ? "🚿 Lavagem adicionada" : "Lavagem retirada"); return;
    }
    if (act === "wprev") { weekOffset--; render(); return; }
    if (act === "wnext") { weekOffset++; render(); return; }
    if (act === "openday") { viewDate = fromKey(el.dataset.d); tab = "today"; render(); window.scrollTo({ top: 0 }); return; }
    if (act === "wd") {
      const w = Number(el.dataset.w);
      state.washDays = state.washDays.includes(w) ? state.washDays.filter((x) => x !== w) : [...state.washDays, w];
      save(); render(); return;
    }
    if (act === "phase") {
      const p = Number(el.dataset.p); if (p === state.phase) return;
      if (p === 2) {
        if (!confirm("Passar à Fase 2? A pele já não arde nem repuxa? O ciclo começa hoje com uma noite de Ketrel.")) return;
        state.phase = 2; state.phase2Start = keyOf(today());
      } else {
        state.phase = 1; state.phase2Start = null;
      }
      save(); render(); toast(p === 2 ? "Fase 2 ativada ✨" : "De volta à Fase 1 🩹"); return;
    }
    if (act === "export") {
      if (window.GlowAndroid) { window.GlowAndroid.share(JSON.stringify(state), `glow-diary-${keyOf(today())}.json`); return; }
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
      a.download = `glow-diary-${keyOf(today())}.json`; a.click(); return;
    }
    if (act === "reset") {
      if (confirm("Apagar todos os checks e definições?")) { state = defaults(); save(); render(); toast("Tudo apagado"); }
    }
  });

  view.addEventListener("change", (e) => {
    if (e.target.dataset.act !== "import") return;
    const f = e.target.files[0]; if (!f) return;
    f.text().then((t) => { state = Object.assign(defaults(), JSON.parse(t)); save(); render(); toast("Importado 💜"); })
      .catch(() => toast("Ficheiro inválido"));
  });

  // Atualiza quando o dia muda ou a app volta ao ecrã
  let lastToday = keyOf(today());
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) return;
    const t = keyOf(today());
    if (t !== lastToday) { if (keyOf(viewDate) === lastToday) viewDate = today(); lastToday = t; }
    render();
  });

  render();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
  }
})();
