/* Coal Structure Explorer — vanilla JS, no dependencies. */

(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, children) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => node.setAttribute(k, attrs[k]));
    }
    (children || []).forEach((c) => node.appendChild(c));
    return node;
  }

  function svgText(x, y, str, cls) {
    const t = el("text", { x, y, class: cls || "svg-label" });
    t.textContent = str;
    return t;
  }

  /* ---------------------------------------------------------------- */
  /* Data: coal ranks                                                  */
  /* ---------------------------------------------------------------- */

  const RANKS = [
    {
      name: "Peat",
      color: "#6b4a2b",
      moisture: 75,
      volatileMatter: 15,
      fixedCarbon: 8,
      ash: 2,
      carbonPct: 55,
      calorificValue: 15,
      aromaticity: 0.30,
      bridges: 6,
      formationNote: "Formed at the surface in a swamp, under mild burial and low heat.",
      description:
        "The starting material — a spongy, waterlogged accumulation of partly decayed plant debris. " +
        "Not yet coal at all, but its structure is the blueprint for everything that follows.",
    },
    {
      name: "Lignite",
      color: "#7a4a1e",
      moisture: 35,
      volatileMatter: 40,
      fixedCarbon: 20,
      ash: 5,
      carbonPct: 70,
      calorificValue: 17,
      aromaticity: 0.45,
      bridges: 5,
      formationNote: "~1–2 km of burial, tens of °C, over roughly 1–10 million years.",
      description:
        "Often called ‘brown coal’. Burial deepens and pressure rises, and peat's spongy structure " +
        "begins collapsing — plant cell outlines can sometimes still be seen. Crumbly, high in moisture, " +
        "burns with a smoky flame.",
    },
    {
      name: "Sub-bituminous",
      color: "#6e4a24",
      moisture: 15,
      volatileMatter: 38,
      fixedCarbon: 40,
      ash: 7,
      carbonPct: 76,
      calorificValue: 22,
      aromaticity: 0.55,
      bridges: 4,
      formationNote: "Deeper burial and higher heat continue driving out moisture and oxygen.",
      description:
        "A transitional rank: darker, denser, and less crumbly than lignite, with most original plant " +
        "structures erased. Widely burned in power stations.",
    },
    {
      name: "Bituminous",
      color: "#3a332b",
      moisture: 5,
      volatileMatter: 32,
      fixedCarbon: 55,
      ash: 8,
      carbonPct: 85,
      calorificValue: 30,
      aromaticity: 0.72,
      bridges: 3,
      formationNote: "Roughly 3–6 km of burial and temperatures around 100–200°C over tens of millions of years.",
      description:
        "The most abundant rank mined worldwide. Hard, banded, and often shiny — the ‘textbook’ coal " +
        "used for both power generation and, in coking varieties, steelmaking.",
    },
    {
      name: "Anthracite",
      color: "#17140f",
      moisture: 3,
      volatileMatter: 5,
      fixedCarbon: 90,
      ash: 2,
      carbonPct: 94,
      calorificValue: 33,
      aromaticity: 0.92,
      bridges: 2,
      formationNote: "The deepest burial and/or tectonic heating — sometimes bordering on metamorphism.",
      description:
        "The end stage of ordinary coalification. Hard, dense, glossy black, and almost pure carbon. " +
        "Burns with a clean, nearly smokeless blue flame.",
    },
  ];

  let currentRank = 0;

  /* ---------------------------------------------------------------- */
  /* Section 1: rank slider + card                                     */
  /* ---------------------------------------------------------------- */

  function renderRankCard(idx) {
    const r = RANKS[idx];
    const card = document.getElementById("rankCard");
    card.style.background = `linear-gradient(135deg, ${r.color}55, var(--bg-panel))`;
    card.innerHTML = `
      <h3>${r.name}</h3>
      <p class="rank-sub">${r.formationNote}</p>
      <div class="rank-stats">
        <div class="rank-stat"><div class="val">${r.moisture}%</div><div class="lbl">Moisture</div></div>
        <div class="rank-stat"><div class="val">${r.volatileMatter}%</div><div class="lbl">Volatile matter</div></div>
        <div class="rank-stat"><div class="val">${r.fixedCarbon}%</div><div class="lbl">Fixed carbon</div></div>
        <div class="rank-stat"><div class="val">${r.carbonPct}%</div><div class="lbl">Carbon (dry)</div></div>
        <div class="rank-stat"><div class="val">${r.calorificValue} MJ/kg</div><div class="lbl">Calorific value</div></div>
      </div>
      <p class="rank-desc">${r.description}</p>
    `;
  }

  function setRank(idx) {
    currentRank = idx;
    document.getElementById("rankSlider").value = idx;
    renderRankCard(idx);
    renderChem(idx);
  }

  /* ---------------------------------------------------------------- */
  /* Section 2: seam lithotype bands                                   */
  /* ---------------------------------------------------------------- */

  const LITHO = {
    vitrain: {
      title: "Vitrain",
      fill: "#241d17",
      meta: "Bright · glossy · brittle · conchoidal fracture",
      maceral: "Dominant maceral: Vitrinite",
      desc:
        "The brightest, most glass-like bands in a coal seam. Formed from woody plant tissue that turned " +
        "into a structureless gel during burial. Brittle — it breaks with curved, shell-like fractures.",
    },
    clarain: {
      title: "Clarain",
      fill: "url(#clarainPattern)",
      meta: "Semi-bright · finely laminated · silky luster",
      maceral: "Mixed vitrinite + liptinite",
      desc:
        "Thin alternating bright and dull laminations, giving a striped, silky appearance. A mix of " +
        "vitrinite and liptinite (spores, resins, cuticles) deposited in fine layers.",
    },
    durain: {
      title: "Durain",
      fill: "#5c5347",
      meta: "Dull · dense · hard · matte texture",
      maceral: "Rich in inertinite + mineral matter",
      desc:
        "Dull, tough, and resistant to breaking, often with a granular or matte surface. Rich in inertinite " +
        "and fine mineral matter, formed in drier, more oxidizing swamp conditions.",
    },
    fusain: {
      title: "Fusain",
      fill: "url(#fusainPattern)",
      meta: "Dull · soft · friable · sooty to the touch",
      maceral: "Almost pure fusinite (fossil charcoal)",
      desc:
        "Soft, crumbly, and sooty — it will blacken your fingers like charcoal, because it essentially " +
        "is charcoal: plant material scorched by ancient wildfires before burial, then fossilized intact.",
    },
  };

  const BAND_DEFS = [
    { type: "vitrain", height: 40 },
    { type: "durain", height: 25 },
    { type: "clarain", height: 45 },
    { type: "fusain", height: 15 },
    { type: "clarain", height: 35 },
    { type: "vitrain", height: 50 },
    { type: "durain", height: 30 },
  ];

  function renderSeam() {
    const group = document.getElementById("bandGroup");
    group.innerHTML = "";
    const x = 40;
    const width = 520;
    let y = 60;

    BAND_DEFS.forEach((band, i) => {
      const info = LITHO[band.type];
      const rect = el("rect", {
        x, y, width, height: band.height,
        fill: info.fill,
        class: "seam-band",
        "data-band": i,
        "data-type": band.type,
      });
      const title = el("title", {}, []);
      title.textContent = `${info.title} (band ${i + 1})`;
      rect.appendChild(title);
      group.appendChild(rect);
      y += band.height;
    });
  }

  function selectBand(bandEl) {
    document.querySelectorAll(".seam-band").forEach((b) => b.classList.remove("selected"));
    bandEl.classList.add("selected");
    const type = bandEl.dataset.type;
    const info = LITHO[type];
    const panel = document.getElementById("bandInfo");
    panel.innerHTML = `
      <h4>${info.title}</h4>
      <div class="band-meta">${info.meta}</div>
      <div class="band-meta">${info.maceral}</div>
      <p>${info.desc}</p>
    `;
  }

  /* ---------------------------------------------------------------- */
  /* Section 3: macerals                                               */
  /* ---------------------------------------------------------------- */

  const MACERALS = [
    {
      key: "vitrinite",
      name: "Vitrinite",
      color: "#4a3826",
      origin: "Woody & bark tissue (lignin + cellulose)",
      relC: 78, relH: 55, relO: 45,
      description:
        "The most common maceral group in most coals (often 50–90% of the total). Derived from the " +
        "cell walls and woody tissue of plants that humified into a structureless gel. Medium reflectance " +
        "and medium hydrogen content — chemically it sits between liptinite and inertinite.",
      members: ["Telinite — preserved cell-wall structure", "Collinite — structureless gel infill", "Vitrodetrinite — fine fragmented particles"],
    },
    {
      key: "liptinite",
      name: "Liptinite (Exinite)",
      color: "#8a6a3a",
      origin: "Spores, pollen, resins, waxes, cuticles, algae",
      relC: 82, relH: 85, relO: 15,
      description:
        "Derived from the most hydrogen-rich, chemically resistant parts of plants. Low reflectance — it " +
        "looks darker than vitrinite under the microscope — but on heating it yields the most tar, oil, " +
        "and gas, making it especially important for liquefaction and gasification.",
      members: ["Sporinite — spore & pollen walls", "Cutinite — leaf cuticles", "Resinite — resins & waxes", "Alginite — fossil algae"],
    },
    {
      key: "inertinite",
      name: "Inertinite",
      color: "#2b2723",
      origin: "Wildfire charcoal, oxidized or fungally degraded debris",
      relC: 88, relH: 25, relO: 20,
      description:
        "Carbon-rich and hydrogen-poor because it was already partly ‘burnt’ or oxidized before " +
        "burial — much of it is literal fossil charcoal from ancient wildfires. High reflectance, appearing " +
        "bright under the microscope. Largely inert during combustion, contributing mostly fixed carbon.",
      members: ["Fusinite — fossil charcoal", "Semifusinite — partly charred tissue", "Micrinite — fine granular debris", "Sclerotinite — fungal remains"],
    },
  ];

  function renderMacerals() {
    const grid = document.getElementById("maceralGrid");
    grid.innerHTML = "";
    MACERALS.forEach((m) => {
      const card = document.createElement("div");
      card.className = "maceral-card";
      card.innerHTML = `
        <div class="maceral-card-inner">
          <div class="maceral-face front" style="border-top:4px solid ${m.color}">
            <h3>${m.name}</h3>
            <p class="origin">Formed from: ${m.origin}</p>
            <p class="hint">Click to flip →</p>
          </div>
          <div class="maceral-face back">
            <h3>${m.name}</h3>
            <p>${m.description}</p>
            <div class="hc-bar-row"><span class="hc-label">Carbon</span><div class="hc-bar-track"><div class="hc-bar-fill" style="width:${m.relC}%;background:#c94f3c"></div></div></div>
            <div class="hc-bar-row"><span class="hc-label">Hydrogen</span><div class="hc-bar-track"><div class="hc-bar-fill" style="width:${m.relH}%;background:#e8813a"></div></div></div>
            <div class="hc-bar-row"><span class="hc-label">Oxygen</span><div class="hc-bar-track"><div class="hc-bar-fill" style="width:${m.relO}%;background:#5b8bb0"></div></div></div>
            <p style="margin:0.4rem 0 0.15rem;color:var(--text-dim);font-size:0.75rem">Includes maceral types:</p>
            <ul class="members">${m.members.map((x) => `<li>${x}</li>`).join("")}</ul>
          </div>
        </div>
      `;
      card.addEventListener("click", () => card.classList.toggle("flipped"));
      grid.appendChild(card);
    });
  }

  /* ---------------------------------------------------------------- */
  /* Section 4: chemical structure diagram                             */
  /* ---------------------------------------------------------------- */

  const CLUSTERS = [
    { id: 0, cx: 120, cy: 90 },
    { id: 1, cx: 265, cy: 70 },
    { id: 2, cx: 410, cy: 100 },
    { id: 3, cx: 200, cy: 220 },
    { id: 4, cx: 350, cy: 210 },
    { id: 5, cx: 505, cy: 155 },
  ];

  // Ordered weakest-breaks-first -> strongest/persists-longest.
  const EDGES = [
    { from: 1, to: 4, kind: "–O– ether bridge", tip: "Ether linkages are weak and are among the first bonds broken as coal matures, releasing water and CO₂." },
    { from: 2, to: 5, kind: "–S– thioether bridge", tip: "Sulfur-containing bridges, inherited from the original plant and microbial sulfur, also break down early." },
    { from: 0, to: 3, kind: "–CH₂–CH₂– bridge", tip: "A short aliphatic chain linking two aromatic clusters." },
    { from: 3, to: 4, kind: "–CH₂– methylene bridge", tip: "One of the most common and relatively stable bridges linking aromatic clusters in coal." },
    { from: 0, to: 1, kind: "biaryl C–C bond", tip: "A direct carbon-carbon bond between two ring systems — mechanically strong and persists into high-rank coals." },
    { from: 4, to: 5, kind: "fused-ring linkage", tip: "At high rank, adjacent clusters fuse directly into larger continuous aromatic sheets instead of staying separately bridged." },
  ];

  const FUNCTIONAL_GROUPS = [
    { cluster: 0, dx: -44, dy: -24, label: "–COOH", tip: "Carboxylic acid group. Very reactive — lost almost immediately during early coalification (decarboxylation).", disappearsAt: 1 },
    { cluster: 1, dx: 14, dy: -48, label: "–OH", tip: "Phenolic hydroxyl group. Gradually lost as oxygen is driven off with increasing rank.", disappearsAt: 3 },
    { cluster: 2, dx: 48, dy: 20, label: "–CH₃", tip: "Methyl group. Persists through most ranks and is only lost during the final stages of maturation.", disappearsAt: 4 },
  ];

  function hexPoints(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
    }
    return pts.join(" ");
  }

  function clusterById(id) {
    return CLUSTERS.find((c) => c.id === id);
  }

  function renderChem(rankIdx) {
    const rank = RANKS[rankIdx];
    const svg = document.getElementById("chemSvg");
    svg.innerHTML = "";

    const visibleEdges = EDGES.slice(EDGES.length - rank.bridges);

    // Edges (draw first, underneath clusters).
    visibleEdges.forEach((edge) => {
      const a = clusterById(edge.from);
      const b = clusterById(edge.to);
      const line = el("line", {
        x1: a.cx, y1: a.cy, x2: b.cx, y2: b.cy,
        stroke: "#8a7458", "stroke-width": 4, "stroke-linecap": "round",
        class: "chem-part", "data-tooltip": `${edge.kind}: ${edge.tip}`,
      });
      svg.appendChild(line);
    });

    // Aromatic clusters (hexagons), sized/colored by rank.
    const radius = 24 + rank.aromaticity * 16;
    CLUSTERS.forEach((c) => {
      const hex = el("polygon", {
        points: hexPoints(c.cx, c.cy, radius),
        fill: rank.color,
        stroke: "#e8813a",
        "stroke-width": 2,
        class: "chem-part",
        "data-tooltip": "Aromatic cluster: a small fused ring system (like a fragment of graphite) that grows larger and more ordered as coal rank increases.",
      });
      svg.appendChild(hex);
    });

    // Nitrogen heterocycle marker (always present).
    const nCluster = clusterById(3);
    const nLabel = el("text", {
      x: nCluster.cx, y: nCluster.cy + 4, "text-anchor": "middle",
      fill: "#e9e2d6", "font-size": "13", "font-weight": "700",
      class: "chem-part", "data-tooltip": "Nitrogen is usually locked into the aromatic rings themselves (pyridinic/pyrrolic nitrogen) and tends to stay put across every rank.",
    });
    nLabel.textContent = "N";
    svg.appendChild(nLabel);

    // Functional groups, filtered by rank.
    FUNCTIONAL_GROUPS.filter((g) => rankIdx < g.disappearsAt).forEach((g) => {
      const c = clusterById(g.cluster);
      const x = c.cx + g.dx;
      const y = c.cy + g.dy;
      const dist = Math.hypot(g.dx, g.dy);
      const startX = c.cx + (g.dx / dist) * radius;
      const startY = c.cy + (g.dy / dist) * radius;
      const stub = el("line", { x1: startX, y1: startY, x2: x, y2: y, stroke: "#b4a99a", "stroke-width": 2 });
      svg.appendChild(stub);
      const bubble = el("circle", { cx: x, cy: y, r: 16, fill: "#262019", stroke: "#e8813a", "stroke-width": 1.5, class: "chem-part", "data-tooltip": g.tip });
      svg.appendChild(bubble);
      const label = svgText(x, y + 4, g.label);
      label.setAttribute("text-anchor", "middle");
      label.setAttribute("font-size", "10");
      label.setAttribute("fill", "#ece6dd");
      label.style.pointerEvents = "none";
      svg.appendChild(label);
    });

    // Micropore (always present).
    const pore = el("circle", { cx: 550, cy: 260, r: 20, fill: "none", stroke: "#5b8bb0", "stroke-width": 2, "stroke-dasharray": "4 3", class: "chem-part", "data-tooltip": "Micropore: coal's macromolecular network is riddled with tiny pores that can adsorb large volumes of methane and other gases." });
    svg.appendChild(pore);
    const poreLabel = svgText(550, 296, "micropore", "svg-label small");
    poreLabel.setAttribute("text-anchor", "middle");
    poreLabel.setAttribute("fill", "#8a9bb0");
    svg.appendChild(poreLabel);

    document.getElementById("chemReadout").innerHTML =
      `<span>Rank: <strong>${rank.name}</strong></span>` +
      `<span>Aromaticity (est.): <strong>${Math.round(rank.aromaticity * 100)}%</strong></span>` +
      `<span>Aliphatic bridges shown: <strong>${rank.bridges} of ${EDGES.length}</strong></span>`;
  }

  function setupChemTooltip() {
    const svg = document.getElementById("chemSvg");
    const tooltip = document.getElementById("chemTooltip");

    svg.addEventListener("mousemove", (e) => {
      const target = e.target.closest(".chem-part");
      if (!target || !target.dataset.tooltip) {
        tooltip.classList.remove("show");
        return;
      }
      tooltip.textContent = target.dataset.tooltip;
      tooltip.style.left = `${e.clientX + 14}px`;
      tooltip.style.top = `${e.clientY + 14}px`;
      tooltip.classList.add("show");
    });
    svg.addEventListener("mouseleave", () => tooltip.classList.remove("show"));
  }

  /* ---------------------------------------------------------------- */
  /* Section 5: rank comparison chart + table                          */
  /* ---------------------------------------------------------------- */

  const METRICS = [
    { key: "moisture", label: "Moisture", color: "#5b8bb0" },
    { key: "volatileMatter", label: "Volatile Matter", color: "#e8813a" },
    { key: "fixedCarbon", label: "Fixed Carbon", color: "#c94f3c" },
    { key: "ash", label: "Ash", color: "#7d7566" },
  ];

  function renderChart() {
    const svg = document.getElementById("chartSvg");
    svg.innerHTML = "";

    const chartLeft = 70, chartRight = 620, chartTop = 30, chartBottom = 300;
    const plotH = chartBottom - chartTop;
    const n = RANKS.length;
    const slotWidth = (chartRight - chartLeft) / n;
    const barWidth = Math.min(64, slotWidth * 0.6);

    // Gridlines + y-axis labels.
    [0, 25, 50, 75, 100].forEach((pct) => {
      const y = chartBottom - (pct / 100) * plotH;
      svg.appendChild(el("line", { x1: chartLeft, y1: y, x2: chartRight, y2: y, stroke: "#3a322a", "stroke-width": 1 }));
      const lbl = svgText(chartLeft - 10, y + 4, `${pct}%`, "svg-label small");
      lbl.setAttribute("text-anchor", "end");
      lbl.setAttribute("fill", "#b4a99a");
      svg.appendChild(lbl);
    });

    RANKS.forEach((rank, i) => {
      const slotCenter = chartLeft + slotWidth * (i + 0.5);
      const barX = slotCenter - barWidth / 2;
      let yCursor = chartBottom;

      METRICS.forEach((metric) => {
        const value = rank[metric.key];
        const h = (value / 100) * plotH;
        const y = yCursor - h;
        const rect = el("rect", { x: barX, y, width: barWidth, height: Math.max(h, 0), fill: metric.color });
        const title = el("title", {}, []);
        title.textContent = `${rank.name} — ${metric.label}: ${value}%`;
        rect.appendChild(title);
        svg.appendChild(rect);
        yCursor -= h;
      });

      const cvLabel = svgText(slotCenter, Math.max(yCursor - 8, chartTop - 8), `${rank.calorificValue} MJ/kg`, "svg-label small");
      cvLabel.setAttribute("text-anchor", "middle");
      cvLabel.setAttribute("fill", "#ffb15e");
      svg.appendChild(cvLabel);

      const nameLabel = svgText(slotCenter, chartBottom + 20, rank.name, "svg-label small");
      nameLabel.setAttribute("text-anchor", "middle");
      nameLabel.setAttribute("fill", "#ece6dd");
      svg.appendChild(nameLabel);
    });

    const legend = document.getElementById("chartLegend");
    legend.innerHTML = METRICS.map(
      (m) => `<span><span class="legend-swatch" style="background:${m.color}"></span>${m.label}</span>`
    ).join("");
  }

  function renderTable() {
    const body = document.getElementById("compareTableBody");
    body.innerHTML = RANKS.map(
      (r) => `
      <tr>
        <td>${r.name}</td>
        <td>${r.moisture}</td>
        <td>${r.volatileMatter}</td>
        <td>${r.fixedCarbon}</td>
        <td>${r.ash}</td>
        <td>${r.carbonPct}</td>
        <td>${r.calorificValue}</td>
      </tr>`
    ).join("");
  }

  /* ---------------------------------------------------------------- */
  /* Section 6: quiz                                                   */
  /* ---------------------------------------------------------------- */

  const QUIZ = [
    {
      q: "What is the correct order of coalification from least to most mature?",
      options: [
        "Peat → Lignite → Sub-bituminous → Bituminous → Anthracite",
        "Lignite → Peat → Bituminous → Sub-bituminous → Anthracite",
        "Peat → Bituminous → Lignite → Anthracite → Sub-bituminous",
        "Anthracite → Bituminous → Sub-bituminous → Lignite → Peat",
      ],
      correct: 0,
      explanation: "Rank increases with burial depth, heat, and time in exactly that order.",
    },
    {
      q: "Which maceral group is derived mainly from fossil charcoal formed by ancient wildfires?",
      options: ["Vitrinite", "Liptinite", "Inertinite", "Exinite"],
      correct: 2,
      explanation: "Inertinite macerals like fusinite are essentially fossilized charcoal — already partly ‘burnt’ before burial.",
    },
    {
      q: "Which lithotype band is bright, glossy, and brittle, breaking with a conchoidal fracture?",
      options: ["Durain", "Fusain", "Vitrain", "Clarain"],
      correct: 2,
      explanation: "Vitrain bands are dominated by vitrinite and have a glassy, bright appearance.",
    },
    {
      q: "As coal rank increases, what generally happens to the aliphatic bridges linking aromatic clusters?",
      options: [
        "They increase in number",
        "They break down and clusters fuse into larger aromatic sheets",
        "They convert entirely into liptinite",
        "They turn into moisture",
      ],
      correct: 1,
      explanation: "Thermal maturation breaks weaker bridges (ether, thioether) first, and the aromatic clusters progressively fuse.",
    },
    {
      q: "Which maceral group has the highest hydrogen content, making it valuable for producing tar, oil, and gas on heating?",
      options: ["Inertinite", "Vitrinite", "Liptinite", "Mineral matter"],
      correct: 2,
      explanation: "Liptinite macerals (spores, resins, waxes, cuticles) are the most hydrogen-rich and volatile-rich.",
    },
    {
      q: "Which rank has the lowest moisture and volatile matter, and the highest fixed carbon and calorific value?",
      options: ["Peat", "Lignite", "Sub-bituminous", "Anthracite"],
      correct: 3,
      explanation: "Anthracite is the most mature ordinary coal rank — dense, hard, and nearly pure carbon.",
    },
  ];

  let quizIndex = 0;
  let quizScore = 0;
  let quizAnswered = false;

  function renderQuiz() {
    const item = QUIZ[quizIndex];
    document.getElementById("quizProgressText").textContent = `Question ${quizIndex + 1} of ${QUIZ.length}`;
    document.getElementById("quizScoreText").textContent = `Score: ${quizScore}`;
    document.getElementById("quizQuestion").textContent = item.q;

    const optionsEl = document.getElementById("quizOptions");
    optionsEl.innerHTML = "";
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = opt;
      btn.addEventListener("click", () => handleQuizAnswer(i, btn));
      optionsEl.appendChild(btn);
    });

    document.getElementById("quizFeedback").textContent = "";
    document.getElementById("quizFeedback").className = "quiz-feedback";
    document.getElementById("quizNextBtn").disabled = true;
    document.getElementById("quizNextBtn").classList.remove("hidden");
    document.getElementById("quizRestartBtn").classList.add("hidden");
    quizAnswered = false;
  }

  function handleQuizAnswer(i, btn) {
    if (quizAnswered) return;
    quizAnswered = true;
    const item = QUIZ[quizIndex];
    const buttons = document.querySelectorAll(".quiz-option");
    buttons.forEach((b, idx) => {
      b.disabled = true;
      if (idx === item.correct) b.classList.add("correct");
      else if (idx === i) b.classList.add("incorrect");
    });

    const feedback = document.getElementById("quizFeedback");
    if (i === item.correct) {
      quizScore++;
      feedback.textContent = `Correct! ${item.explanation}`;
      feedback.className = "quiz-feedback correct";
    } else {
      feedback.textContent = `Not quite. ${item.explanation}`;
      feedback.className = "quiz-feedback incorrect";
    }
    document.getElementById("quizScoreText").textContent = `Score: ${quizScore}`;
    document.getElementById("quizNextBtn").disabled = false;
  }

  function nextQuizQuestion() {
    quizIndex++;
    if (quizIndex >= QUIZ.length) {
      document.getElementById("quizProgressText").textContent = "Quiz complete";
      document.getElementById("quizQuestion").textContent =
        `You scored ${quizScore} out of ${QUIZ.length}.`;
      document.getElementById("quizOptions").innerHTML = "";
      document.getElementById("quizFeedback").textContent = "";
      document.getElementById("quizNextBtn").classList.add("hidden");
      document.getElementById("quizRestartBtn").classList.remove("hidden");
      return;
    }
    renderQuiz();
  }

  function restartQuiz() {
    quizIndex = 0;
    quizScore = 0;
    renderQuiz();
  }

  /* ---------------------------------------------------------------- */
  /* Wiring                                                            */
  /* ---------------------------------------------------------------- */

  document.addEventListener("DOMContentLoaded", () => {
    setRank(0);
    renderSeam();
    renderMacerals();
    renderChart();
    renderTable();
    setupChemTooltip();
    renderQuiz();

    document.getElementById("rankSlider").addEventListener("input", (e) => {
      setRank(Number(e.target.value));
    });

    document.getElementById("seamSvg").addEventListener("click", (e) => {
      const band = e.target.closest(".seam-band");
      if (band) selectBand(band);
    });

    document.getElementById("quizNextBtn").addEventListener("click", nextQuizQuestion);
    document.getElementById("quizRestartBtn").addEventListener("click", restartQuiz);
  });
})();
