/* ──────────────────────────────────────────────
   Global Oil Price Dashboard — app.js
   ────────────────────────────────────────────── */

// ── State ──────────────────────────────────────
let currentPrices = {};
let currentChanges = {};
let sparkHistory = {};   // { id: [p1, p2, ... p8] }
let chart = null;
let geoLayer = null;
let sortMode = "price-desc";
let selectedCountry = null;
let map = null;

// ── Init prices ─────────────────────────────────
function initPrices() {
  OIL_DATA.forEach(c => {
    currentPrices[c.id] = +c.basePrice.toFixed(2);
    currentChanges[c.id] = 0;
    sparkHistory[c.id] = Array(8).fill(c.basePrice);
  });
}

// ── Simulate market movement ────────────────────
function simulateTick() {
  // Global sentiment nudge (±0.5%)
  const sentiment = (Math.random() - 0.5) * 0.005;

  OIL_DATA.forEach(c => {
    const noise = (Math.random() - 0.5) * 0.008 + sentiment;
    const newPrice = Math.max(30, +(currentPrices[c.id] * (1 + noise)).toFixed(2));
    const change = +(newPrice - currentPrices[c.id]).toFixed(2);
    currentChanges[c.id] = change;
    currentPrices[c.id] = newPrice;
    sparkHistory[c.id] = [...sparkHistory[c.id].slice(1), newPrice];
  });

  // Benchmarks
  const bNoise = (Math.random() - 0.5) * 0.008 + sentiment;
  BENCHMARK.brent.price = Math.max(40, +(BENCHMARK.brent.price * (1 + bNoise)).toFixed(2));
  const wNoise = (Math.random() - 0.5) * 0.008 + sentiment;
  BENCHMARK.wti.price   = Math.max(40, +(BENCHMARK.wti.price   * (1 + wNoise)).toFixed(2));
}

// ── Header tickers ──────────────────────────────
function updateTickers() {
  const brentEl   = document.getElementById("brent-price");
  const brentChEl = document.getElementById("brent-change");
  const wtiEl     = document.getElementById("wti-price");
  const wtiChEl   = document.getElementById("wti-change");
  const timeEl    = document.getElementById("last-updated");

  brentEl.textContent = `$${BENCHMARK.brent.price.toFixed(2)}`;
  wtiEl.textContent   = `$${BENCHMARK.wti.price.toFixed(2)}`;

  const bDiff = +(BENCHMARK.brent.price - BENCHMARK.brent.base).toFixed(2);
  const wDiff = +(BENCHMARK.wti.price   - BENCHMARK.wti.base  ).toFixed(2);

  brentChEl.textContent = `${bDiff >= 0 ? "▲" : "▼"} ${Math.abs(bDiff).toFixed(2)}`;
  brentChEl.className = `change ${bDiff >= 0 ? "up" : "down"}`;
  wtiChEl.textContent   = `${wDiff >= 0 ? "▲" : "▼"} ${Math.abs(wDiff).toFixed(2)}`;
  wtiChEl.className   = `change ${wDiff >= 0 ? "up" : "down"}`;

  const now = new Date();
  timeEl.textContent = now.toLocaleTimeString();
}

// ── Stats panel ─────────────────────────────────
function updateStats() {
  const prices = OIL_DATA.map(c => ({ ...c, price: currentPrices[c.id] }));
  const sorted = [...prices].sort((a, b) => b.price - a.price);
  const avg    = prices.reduce((s, c) => s + c.price, 0) / prices.length;
  const totProd = OIL_DATA.reduce((s, c) => s + c.production, 0);

  document.getElementById("stat-highest").textContent = `$${sorted[0].price.toFixed(2)}`;
  document.getElementById("stat-highest-country").textContent = `${sorted[0].flag} ${sorted[0].country}`;
  document.getElementById("stat-lowest").textContent  = `$${sorted[sorted.length-1].price.toFixed(2)}`;
  document.getElementById("stat-lowest-country").textContent  = `${sorted[sorted.length-1].flag} ${sorted[sorted.length-1].country}`;
  document.getElementById("stat-avg").textContent  = `$${avg.toFixed(2)}`;
  document.getElementById("stat-production").textContent = totProd.toFixed(1);
}

// ── Price table ─────────────────────────────────
function updateTable() {
  const sorted = [...OIL_DATA].sort((a, b) => {
    if (sortMode === "price-desc") return currentPrices[b.id] - currentPrices[a.id];
    if (sortMode === "price-asc")  return currentPrices[a.id] - currentPrices[b.id];
    return a.country.localeCompare(b.country);
  });

  const tbody = document.getElementById("price-table-body");
  tbody.innerHTML = sorted.map(c => {
    const ch  = currentChanges[c.id];
    const cls = ch >= 0 ? "up" : "down";
    const sym = ch >= 0 ? "▲" : "▼";
    return `<tr data-id="${c.id}">
      <td><span class="tbl-flag">${c.flag}</span>${c.country}</td>
      <td style="color:var(--text-muted);font-size:0.7rem">${c.grade}</td>
      <td>$${currentPrices[c.id].toFixed(2)}</td>
      <td><span class="tbl-change ${cls}">${sym}${Math.abs(ch).toFixed(2)}</span></td>
    </tr>`;
  }).join("");

  tbody.querySelectorAll("tr").forEach(row => {
    row.addEventListener("click", () => {
      const c = OIL_DATA.find(x => x.id === row.dataset.id);
      if (c) showCountryDetail(c);
    });
  });
}

// ── Bar chart ────────────────────────────────────
function buildChart() {
  const sorted = sortedForChart();
  const ctx = document.getElementById("oilChart").getContext("2d");

  const gradient = ctx.createLinearGradient(0, 0, 0, 300);
  gradient.addColorStop(0,   "rgba(245,158,11,0.9)");
  gradient.addColorStop(1,   "rgba(245,158,11,0.3)");

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: sorted.map(c => `${c.flag} ${c.country}`),
      datasets: [{
        label: "USD / Barrel",
        data: sorted.map(c => currentPrices[c.id]),
        backgroundColor: sorted.map(c => c.color || gradient),
        borderColor: "transparent",
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 400 },
      onClick: (evt, elements) => {
        if (elements.length) {
          const idx = elements[0].index;
          const c = sorted[idx];
          showCountryDetail(c);
        }
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ` $${ctx.parsed.y.toFixed(2)} / bbl`,
            title: ctx => {
              const c = sorted[ctx[0].dataIndex];
              return [`${c.flag} ${c.country}`, c.grade];
            }
          },
          backgroundColor: "#1a2235",
          borderColor: "#1e3a5f",
          borderWidth: 1,
          titleColor: "#f1f5f9",
          bodyColor: "#f59e0b",
          padding: 10,
          cornerRadius: 8
        }
      },
      scales: {
        x: {
          grid: { color: "rgba(30,58,95,0.4)" },
          ticks: { color: "#94a3b8", font: { size: 10 }, maxRotation: 35 }
        },
        y: {
          grid: { color: "rgba(30,58,95,0.4)" },
          ticks: {
            color: "#94a3b8",
            font: { size: 10 },
            callback: v => `$${v}`
          },
          beginAtZero: false
        }
      }
    }
  });
}

function sortedForChart() {
  return [...OIL_DATA].sort((a, b) => {
    if (sortMode === "price-desc") return currentPrices[b.id] - currentPrices[a.id];
    if (sortMode === "price-asc")  return currentPrices[a.id] - currentPrices[b.id];
    return a.country.localeCompare(b.country);
  });
}

function updateChart() {
  if (!chart) return;
  const sorted = sortedForChart();
  chart.data.labels   = sorted.map(c => `${c.flag} ${c.country}`);
  chart.data.datasets[0].data = sorted.map(c => currentPrices[c.id]);
  chart.data.datasets[0].backgroundColor = sorted.map(c => c.color);
  chart.update("none");
}

// ── Country detail panel ─────────────────────────
function showCountryDetail(c) {
  selectedCountry = c.id;
  const price  = currentPrices[c.id];
  const change = currentChanges[c.id];
  const cls    = change >= 0 ? "up" : "down";
  const sym    = change >= 0 ? "▲" : "▼";
  const pctCh  = ((change / (price - change)) * 100).toFixed(2);
  const spark  = sparkHistory[c.id];
  const maxS   = Math.max(...spark);
  const minS   = Math.min(...spark);
  const range  = maxS - minS || 1;

  const barsHtml = spark.map((v, i) => {
    const h = Math.max(6, Math.round(((v - minS) / range) * 32));
    const isCurrent = i === spark.length - 1;
    return `<div class="spark-bar${isCurrent ? " current" : ""}" style="height:${h}px" title="$${v.toFixed(2)}"></div>`;
  }).join("");

  const panel = document.getElementById("country-detail");
  panel.className = "filled";
  panel.innerHTML = `
    <div class="detail-flag">${c.flag}</div>
    <div class="detail-name">${c.country}</div>
    <div class="detail-grade">${c.grade}</div>

    <div class="detail-price-row">
      <div class="detail-price">$${price.toFixed(2)}</div>
      <div class="detail-price-label">USD per barrel</div>
    </div>

    <div class="detail-change-row">
      <span class="detail-badge ${cls}">${sym} $${Math.abs(change).toFixed(2)}</span>
      <span class="detail-badge ${cls}">${sym} ${Math.abs(pctCh)}%</span>
    </div>

    <div class="detail-grid">
      <div class="detail-item">
        <div class="detail-item-label">Production</div>
        <div class="detail-item-value">${c.production} mb/d</div>
      </div>
      <div class="detail-item">
        <div class="detail-item-label">Reserves</div>
        <div class="detail-item-value">${c.reserves} Gb</div>
      </div>
      <div class="detail-item">
        <div class="detail-item-label">Organisation</div>
        <div class="detail-item-value">${c.org}</div>
      </div>
      <div class="detail-item">
        <div class="detail-item-label">vs. Brent</div>
        <div class="detail-item-value">${(price - BENCHMARK.brent.price).toFixed(2) > 0 ? "+" : ""}${(price - BENCHMARK.brent.price).toFixed(2)}</div>
      </div>
    </div>

    <div class="mini-spark">
      <div class="mini-spark-label">Recent price history (last 8 ticks)</div>
      <div class="spark-bar-row">${barsHtml}</div>
    </div>

    <div style="font-size:0.72rem;color:var(--text-muted);line-height:1.5;margin-top:0.3rem">${c.description}</div>
  `;

  // Pan map to country
  if (map) map.flyTo([c.lat, c.lng], 4, { duration: 1.2 });
}

// ── Leaflet map ──────────────────────────────────
function initMap() {
  map = L.map("map", {
    center: [20, 15],
    zoom: 2,
    minZoom: 2,
    maxZoom: 8,
    zoomControl: true,
    attributionControl: false
  });

  // Dark tile layer
  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png",
    { subdomains: "abcd", maxZoom: 19 }
  ).addTo(map);

  loadGeoJSON();
}

async function loadGeoJSON() {
  const url = "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson";
  try {
    const resp = await fetch(url);
    if (!resp.ok) throw new Error("GeoJSON fetch failed");
    const data = await resp.json();
    renderGeoLayer(data);
  } catch (e) {
    console.warn("GeoJSON failed, using marker fallback:", e.message);
    renderMarkerFallback();
  }
}

function countryStyle(iso3) {
  const id   = ISO_TO_ID[iso3];
  const data = OIL_DATA.find(c => c.id === id);
  if (!data) return null;
  return {
    fillColor: data.color,
    weight: 1,
    opacity: 0.7,
    color: "#ffffff",
    fillOpacity: 0.55
  };
}

function renderGeoLayer(geojson) {
  geoLayer = L.geoJSON(geojson, {
    style: feature => {
      const iso3 = feature.properties.ISO_A3;
      const style = countryStyle(iso3);
      return style || { fillColor: "transparent", weight: 0.3, color: "#1e3a5f", fillOpacity: 0.05 };
    },
    onEachFeature: (feature, layer) => {
      const iso3 = feature.properties.ISO_A3;
      const id   = ISO_TO_ID[iso3];
      if (!id) return;

      const c = OIL_DATA.find(x => x.id === id);
      if (!c) return;

      layer.on("mouseover", function () {
        this.setStyle({ fillOpacity: 0.85, weight: 2, color: "#f59e0b" });
        this.bindTooltip(
          `<div class="popup-country">${c.flag} ${c.country}</div>
           <div class="popup-grade">${c.grade}</div>
           <div class="popup-price">$${currentPrices[c.id].toFixed(2)} / bbl</div>`,
          { sticky: true, className: "" }
        ).openTooltip();
      });

      layer.on("mouseout", function () {
        geoLayer.resetStyle(this);
        this.closeTooltip();
      });

      layer.on("click", function () {
        showCountryDetail(c);
      });
    }
  }).addTo(map);
}

function renderMarkerFallback() {
  OIL_DATA.forEach(c => {
    const marker = L.circleMarker([c.lat, c.lng], {
      radius: 10,
      fillColor: c.color,
      color: "#fff",
      weight: 1.5,
      fillOpacity: 0.8
    }).addTo(map);

    marker.bindTooltip(
      `<div class="popup-country">${c.flag} ${c.country}</div>
       <div class="popup-grade">${c.grade}</div>
       <div class="popup-price">$${currentPrices[c.id].toFixed(2)} / bbl</div>`,
      { sticky: true }
    );

    marker.on("click", () => showCountryDetail(c));
  });
}

// ── Sort buttons ─────────────────────────────────
function initSortButtons() {
  document.querySelectorAll(".sort-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".sort-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      sortMode = btn.dataset.sort;
      updateChart();
      updateTable();
    });
  });
}

// ── Full update cycle ────────────────────────────
function fullUpdate() {
  simulateTick();
  updateTickers();
  updateStats();
  updateTable();
  updateChart();
  if (selectedCountry) {
    const c = OIL_DATA.find(x => x.id === selectedCountry);
    if (c) showCountryDetail(c);
  }
  // Refresh tooltip text on markers if GeoJSON didn't load
  if (!geoLayer) {
    // marker tooltips update automatically via closure, nothing to do
  }
}

// ── Boot ─────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  initPrices();
  initMap();
  buildChart();
  initSortButtons();
  updateTickers();
  updateStats();
  updateTable();

  // Update every 15 seconds
  setInterval(fullUpdate, 15000);
});
