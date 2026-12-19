// 1. Pemetaan Nama Desa (WADMKD / NAMOBJ) -> Nama Puskesmas (82 Desa/Kelurahan)
const DESA_TO_PKM = {
  "Adolang": "PKM Pamboang",
  "Adolang Dhua": "PKM Pamboang",
  "Awo": "PKM Tammerodo",
  "Bababulo": "PKM Pamboang",
  "Bababulo Utara": "PKM Pamboang",
  "Balombong": "PKM Pamboang",
  "Bambangan": "PKM Malunda",
  "Banua Adolang": "PKM Pamboang",
  "Banua Sendana": "PKM Sendana",
  "Betteng": "PKM Pamboang",
  "Binanga": "PKM Sendana",
  "Bonde": "PKM Pamboang",
  "Bonde Bonde": "PKM Sendana II",
  "Bonde Utara": "PKM Pamboang",
  "Bukit Samang": "PKM Sendana",
  "Buttu Baruga": "PKM Banggae II",
  "Buttu Pamboang": "PKM Pamboang",
  "Kabiraan": "PKM Ulumanda",
  "Kayuangin": "PKM Malunda",
  "Banggae": "PKM Banggae I",
  "Baru": "PKM Totoli",
  "Baruga": "PKM Banggae II",
  "Baruga Dhua": "PKM Banggae II",
  "Baurung": "PKM Lembang",
  "Galung": "PKM Banggae I",
  "Labuang": "PKM Banggae II",
  "Labuang Utara": "PKM Lembang",
  "Lalampanua": "PKM Pamboang",
  "Lamungang Batu": "PKM Malunda",
  "Lembang": "PKM Lembang",
  "Malunda": "PKM Malunda",
  "Mosso": "PKM Sendana",
  "Mosso Dhua": "PKM Sendana",
  "Pangali Ali": "PKM Banggae I",
  "Rangas": "PKM Totoli",
  "Sirindu": "PKM Pamboang",
  "Tande": "PKM Banggae II",
  "Tande Timur": "PKM Banggae II",
  "Totoli": "PKM Totoli",
  "Lalatedzong": "PKM Sendana",
  "Leppangang": "PKM Sendana",
  "Limboro Rambu-Rambu": "PKM Sendana",
  "Limbua": "PKM Sendana",
  "Lombang": "PKM Malunda",
  "Lombang Timur": "PKM Malunda",
  "Lombong": "PKM Malunda",
  "Lombong Timur": "PKM Malunda",
  "Maliaya": "PKM Malunda",
  "Manyamba": "PKM Tammerodo",
  "Mekkatta": "PKM Malunda",
  "Mekkatta Selatan": "PKM Malunda",
  "Onang": "PKM Sendana II",
  "Onang Utara": "PKM Sendana II",
  "Palipi Soreang": "PKM Totoli",
  "Pamboborang": "PKM Totoli",
  "Paminggalan": "PKM Sendana",
  "Panggalo": "PKM Ulumanda",
  "Pesuloang": "PKM Pamboang",
  "Popenga": "PKM Ulumanda",
  "Pundau": "PKM Sendana",
  "Puttada": "PKM Sendana",
  "Salutahongan": "PKM Malunda",
  "Salutambung": "PKM Salutambung",
  "Sambabo": "PKM Salutambung",
  "Sendana": "PKM Sendana",
  "Seppong": "PKM Tammerodo",
  "Simbang": "PKM Pamboang",
  "Sulai": "PKM Salutambung",
  "Tallambalao": "PKM Tammerodo",
  "Tallubanua": "PKM Sendana",
  "Tallubanua Utara": "PKM Sendana",
  "Tammerodo": "PKM Tammerodo",
  "Tammerodo Utara": "PKM Tammerodo",
  "Tandeallo": "PKM Ulumanda",
  "Tinambung": "PKM Pamboang",
  "Totolisi Sendana": "PKM Sendana",
  "Tubo": "PKM Sendana II",
  "Tubo Poang": "PKM Sendana II",
  "Tubo Selatan": "PKM Sendana II",
  "Tubo Tengah": "PKM Sendana II",
  "Ulidang": "PKM Tammerodo",
  "Ulumanda": "PKM Ulumanda"
};

// 2. Data Dummy Capaian per Puskesmas (bisa diganti lewat unggah CSV)
let PKM_DATA = {
  "PKM Banggae I": { capaian_spm: 92.4, cakupan_phbs: 78.5, cakupan_imunisasi: 95.1 },
  "PKM Banggae II": { capaian_spm: 88.0, cakupan_phbs: 71.2, cakupan_imunisasi: 90.4 },
  "PKM Totoli": { capaian_spm: 94.1, cakupan_phbs: 82.0, cakupan_imunisasi: 96.3 },
  "PKM Lembang": { capaian_spm: 86.5, cakupan_phbs: 68.4, cakupan_imunisasi: 88.7 },
  "PKM Pamboang": { capaian_spm: 81.2, cakupan_phbs: 64.9, cakupan_imunisasi: 84.5 },
  "PKM Tammerodo": { capaian_spm: 79.8, cakupan_phbs: 62.1, cakupan_imunisasi: 82.0 },
  "PKM Sendana": { capaian_spm: 84.6, cakupan_phbs: 69.5, cakupan_imunisasi: 87.2 },
  "PKM Sendana II": { capaian_spm: 76.3, cakupan_phbs: 58.7, cakupan_imunisasi: 79.6 },
  "PKM Malunda": { capaian_spm: 89.7, cakupan_phbs: 74.8, cakupan_imunisasi: 91.2 },
  "PKM Ulumanda": { capaian_spm: 68.5, cakupan_phbs: 52.3, cakupan_imunisasi: 72.4 },
  "PKM Salutambung": { capaian_spm: 73.1, cakupan_phbs: 56.0, cakupan_imunisasi: 76.8 }
};

const INDICATOR_LABELS = {
  capaian_spm: "Capaian SPM (%)",
  cakupan_phbs: "Cakupan PHBS (%)",
  cakupan_imunisasi: "Imunisasi Dasar (%)"
};

// 3. Inisialisasi Peta Leaflet
const map = L.map("map").setView([-3.25, 118.92], 10);

L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
  attribution: "&copy; OpenStreetMap &copy; CARTO",
  maxZoom: 18
}).addTo(map);

let geojsonLayer = null;
let rawGeojsonData = null;

// Elemen DOM
const indicatorSelect = document.getElementById("indicatorSelect");
const pkmFilter = document.getElementById("pkmFilter");
const resetViewBtn = document.getElementById("resetViewBtn");
const statusBadge = document.getElementById("statusBadge");
const summaryTableBody = document.getElementById("summaryTableBody");
const geojsonInput = document.getElementById("geojsonInput");
const csvInput = document.getElementById("csvInput");

// Isi dropdown filter Puskesmas
Object.keys(PKM_DATA).forEach((pkm) => {
  const opt = document.createElement("option");
  opt.value = pkm;
  opt.textContent = pkm;
  pkmFilter.appendChild(opt);
});

// Fungsi Skala Warna Tematik (Choropleth)
function getColor(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "#cbd5e1";
  return value >= 90
    ? "#0f766e"
    : value >= 80
    ? "#22c55e"
    : value >= 70
    ? "#eab308"
    : value >= 60
    ? "#f97316"
    : "#ef4444";
}

function getDesaName(props = {}) {
  return (props.WADMKD || props.NAMOBJ || "").trim();
}

function getPkmName(props = {}) {
  const desa = getDesaName(props);
  return DESA_TO_PKM[desa] || props["NAMA PUSKESMAS"] || "Belum Terpetakan";
}

function getIndicatorValue(pkmName) {
  const key = indicatorSelect.value;
  const row = PKM_DATA[pkmName];
  return row ? Number(row[key]) : null;
}

// Render Layer GeoJSON
function renderMap() {
  if (!rawGeojsonData) return;

  if (geojsonLayer) {
    map.removeLayer(geojsonLayer);
  }

  const selectedPkm = pkmFilter.value;
  const indicatorKey = indicatorSelect.value;

  geojsonLayer = L.geoJSON(rawGeojsonData, {
    style: (feature) => {
      const pkm = getPkmName(feature.properties);
      const val = getIndicatorValue(pkm);
      const isMatch = selectedPkm === "ALL" || pkm === selectedPkm;

      return {
        fillColor: getColor(val),
        weight: isMatch ? 1.2 : 0.6,
        opacity: isMatch ? 1 : 0.35,
        color: isMatch ? "#ffffff" : "#94a3b8",
        fillOpacity: isMatch ? 0.82 : 0.15
      };
    },
    onEachFeature: (feature, layer) => {
      const props = feature.properties || {};
      const desa = getDesaName(props) || "-";
      const kec = props.WADMKC || "-";
      const luas = props.LUAS ? Number(props.LUAS).toFixed(2) + " km²" : "-";
      const pkm = getPkmName(props);
      const val = getIndicatorValue(pkm);
      const valText = val !== null && !Number.isNaN(val) ? val.toFixed(1) + "%" : "N/A";

      layer.bindPopup(`
        <div class="popup-title">${desa}</div>
        <div class="popup-meta">
          <b>Puskesmas:</b> ${pkm}<br/>
          <b>Kecamatan:</b> ${kec}<br/>
          <b>Luas:</b> ${luas}<br/>
          <b>${INDICATOR_LABELS[indicatorKey]}:</b> ${valText}
        </div>
      `);

      layer.on({
        mouseover: (e) => {
          e.target.setStyle({ weight: 2.5, color: "#0f172a" });
        },
        mouseout: (e) => {
          geojsonLayer.resetStyle(e.target);
        }
      });
    }
  }).addTo(map);

  if (selectedPkm === "ALL") {
    map.fitBounds(geojsonLayer.getBounds(), { padding: [16, 16] });
  } else {
    zoomToPkm(selectedPkm);
  }

  updateSidebar();
}

function zoomToPkm(pkmName) {
  if (!geojsonLayer) return;
  const bounds = L.latLngBounds();
  geojsonLayer.eachLayer((layer) => {
    if (getPkmName(layer.feature.properties) === pkmName) {
      bounds.extend(layer.getBounds());
    }
  });
  if (bounds.isValid()) {
    map.fitBounds(bounds, { padding: [24, 24] });
  }
}

// Update Ringkasan & Tabel Sidebar
function updateSidebar() {
  const key = indicatorSelect.value;
  const entries = Object.entries(PKM_DATA)
    .map(([pkm, vals]) => ({ pkm, val: Number(vals[key]) }))
    .filter((item) => !Number.isNaN(item.val))
    .sort((a, b) => b.val - a.val);

  if (entries.length) {
    const sum = entries.reduce((acc, item) => acc + item.val, 0);
    document.getElementById("avgValue").textContent = (sum / entries.length).toFixed(1) + "%";
    document.getElementById("maxValue").textContent = entries[0].val.toFixed(1) + "%";
    document.getElementById("minValue").textContent = entries[entries.length - 1].val.toFixed(1) + "%";
  }

  summaryTableBody.innerHTML = entries
    .map(
      (item) => `
      <tr data-pkm="${item.pkm}">
        <td>${item.pkm}</td>
        <td><strong>${item.val.toFixed(1)}%</strong></td>
      </tr>
    `
    )
    .join("");

  summaryTableBody.querySelectorAll("tr").forEach((tr) => {
    tr.addEventListener("click", () => {
      const pkm = tr.dataset.pkm;
      pkmFilter.value = pkm;
      renderMap();
    });
  });
}

// Legenda Peta
const legend = L.control({ position: "bottomright" });
legend.onAdd = () => {
  const div = L.DomUtil.create("div", "legend");
  const grades = [
    { label: "≥ 90% (Sangat Baik)", color: "#0f766e" },
    { label: "80–89% (Baik)", color: "#22c55e" },
    { label: "70–79% (Cukup)", color: "#eab308" },
    { label: "60–69% (Kurang)", color: "#f97316" },
    { label: "< 60% (Perlu Perhatian)", color: "#ef4444" }
  ];
  div.innerHTML = "<h4>Kategori Capaian</h4>";
  grades.forEach((g) => {
    div.innerHTML += `<div><i style="background:${g.color}"></i>${g.label}</div>`;
  });
  return div;
};
legend.addTo(map);

// Event Listeners
indicatorSelect.addEventListener("change", renderMap);
pkmFilter.addEventListener("change", renderMap);
resetViewBtn.addEventListener("click", () => {
  pkmFilter.value = "ALL";
  renderMap();
});

// Muat GeoJSON Otomatis (jika dijalankan via server lokal / GitHub Pages)
fetch("Adm_Majene_Desa.geojson")
  .then((res) => {
    if (!res.ok) throw new Error("File tidak ditemukan");
    return res.json();
  })
  .then((data) => {
    rawGeojsonData = data;
    statusBadge.textContent = "GeoJSON siap (" + data.features.length + " desa)";
    renderMap();
  })
  .catch(() => {
    statusBadge.textContent = "Klik 'Muat GeoJSON' untuk memilih file Adm_Majene_Desa.geojson";
  });

// Muat GeoJSON Manual dari Komputer
geojsonInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    try {
      rawGeojsonData = JSON.parse(evt.target.result);
      statusBadge.textContent = "GeoJSON dimuat (" + rawGeojsonData.features.length + " desa)";
      renderMap();
    } catch {
      alert("File GeoJSON tidak valid.");
    }
  };
  reader.readAsText(file);
});

// Unggah CSV Capaian (format header: NAMA_PUSKESMAS,capaian_spm,cakupan_phbs,cakupan_imunisasi)
csvInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    const lines = evt.target.result.trim().split(/\r?\n/);
    if (lines.length < 2) return;

    const headers = lines[0].split(",").map((h) => h.trim());
    const pkmIdx = headers.findIndex((h) => h.toLowerCase().includes("puskesmas"));
    if (pkmIdx === -1) {
      alert("Kolom NAMA_PUSKESMAS tidak ditemukan di file CSV.");
      return;
    }

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(",").map((c) => c.trim());
      const pkm = cols[pkmIdx];
      if (!pkm) continue;
      if (!PKM_DATA[pkm]) PKM_DATA[pkm] = {};
      headers.forEach((h, idx) => {
        if (idx !== pkmIdx && cols[idx] !== undefined && cols[idx] !== "") {
          PKM_DATA[pkm][h] = Number(cols[idx]);
        }
      });
    }

    statusBadge.textContent = "Data CSV berhasil diterapkan!";
    renderMap();
  };
  reader.readAsText(file);
});
