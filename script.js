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
  "Labuang": "PKM Lembang",
  "Labuang Utara": "PKM Banggae II",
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
  "Tande Timur": "PKM Lembang",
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

// 3. Aturan Warna & Range Default (bisa diubah manual dari panel sidebar)
let colorRules = [
  { min: 90, label: "Sangat Baik", color: "#0f766e" },
  { min: 80, label: "Baik", color: "#22c55e" },
  { min: 70, label: "Cukup", color: "#eab308" },
  { min: 60, label: "Kurang", color: "#f97316" },
  { min: 0, label: "Perlu Perhatian", color: "#ef4444" }
];

// 4. Inisialisasi Peta Leaflet (Tanpa CARTO / Bebas API Key)
const map = L.map("map").setView([-3.25, 118.92], 10);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
  maxZoom: 19
}).addTo(map);

let geojsonLayer = null;
let rawGeojsonData = null;

// Elemen DOM
const levelSelect = document.getElementById("levelSelect");
const indicatorSelect = document.getElementById("indicatorSelect");
const pkmFilter = document.getElementById("pkmFilter");
const resetViewBtn = document.getElementById("resetViewBtn");
const statusBadge = document.getElementById("statusBadge");
const summaryTableBody = document.getElementById("summaryTableBody");
const csvInput = document.getElementById("csvInput");
const colorRulesContainer = document.getElementById("colorRulesContainer");
const addRuleBtn = document.getElementById("addRuleBtn");
const applyRulesBtn = document.getElementById("applyRulesBtn");

// Isi dropdown filter Puskesmas
Object.keys(PKM_DATA).forEach((pkm) => {
  const opt = document.createElement("option");
  opt.value = pkm;
  opt.textContent = pkm;
  pkmFilter.appendChild(opt);
});

// Helper Atribut GeoJSON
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

// Data dummy variasi per Desa (konsisten)
function getDesaValue(desa, pkm, key) {
  const base = PKM_DATA[pkm] ? Number(PKM_DATA[pkm][key]) : 75;
  const offset = ((desa.length % 7) - 3) * 1.8;
  return Math.max(0, Math.min(100, base + offset));
}

// Hitung rata-rata per Kecamatan dari desa di dalamnya
function getKecValue(kecName, key) {
  if (!rawGeojsonData) return null;
  const matching = rawGeojsonData.features.filter(
    (f) => (f.properties?.WADMKC || "").trim() === kecName
  );
  if (!matching.length) return null;
  const vals = matching.map((f) => {
    const desa = getDesaName(f.properties);
    const pkm = getPkmName(f.properties);
    return getDesaValue(desa, pkm, key);
  });
  return vals.reduce((a, b) => a + b, 0) / vals.length;
}

// Dapatkan grup & nilai sesuai tingkat tampilan
function getFeatureGroupInfo(props = {}) {
  const level = levelSelect ? levelSelect.value : "pkm";
  const key = indicatorSelect.value;
  const desa = getDesaName(props);
  const kec = (props.WADMKC || "-").trim();
  const pkm = getPkmName(props);

  if (level === "kec") {
    return {
      groupKey: kec,
      label: "Kecamatan " + kec,
      value: getKecValue(kec, key)
    };
  }
  if (level === "desa") {
    return {
      groupKey: desa,
      label: desa,
      value: getDesaValue(desa, pkm, key)
    };
  }
  return {
    groupKey: pkm,
    label: pkm,
    value: getIndicatorValue(pkm)
  };
}

// Fungsi Warna Tematik Dinamis
function getColor(value) {
  if (value === null || value === undefined || Number.isNaN(value)) return "#cbd5e1";
  const sorted = [...colorRules].sort((a, b) => b.min - a.min);
  const matched = sorted.find((r) => value >= r.min);
  return matched ? matched.color : "#cbd5e1";
}

// Render Panel Warna & Range di Sidebar
function renderColorRulesUI() {
  if (!colorRulesContainer) return;
  colorRulesContainer.innerHTML = colorRules
    .map(
      (rule, idx) => `
      <div class="rule-row" data-idx="${idx}">
        <input type="color" class="rule-color" value="${rule.color}" title="Pilih Warna" />
        <input type="number" class="rule-min" value="${rule.min}" min="0" max="100" step="0.1" title="Batas Minimal (%)" />
        <input type="text" class="rule-label" value="${rule.label}" placeholder="Label" />
        <button class="btn-remove-rule" title="Hapus">&times;</button>
      </div>
    `
    )
    .join("");

  colorRulesContainer.querySelectorAll(".btn-remove-rule").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (colorRules.length <= 1) return;
      const idx = Number(e.target.closest(".rule-row").dataset.idx);
      colorRules.splice(idx, 1);
      renderColorRulesUI();
    });
  });
}

// Render Legenda Peta Dinamis
const legend = L.control({ position: "bottomleft" });
function updateLegend() {
  const div = document.querySelector(".legend");
  if (!div) return;
  const sorted = [...colorRules].sort((a, b) => b.min - a.min);

  let html = "<h4>Kategori Capaian</h4>";
  sorted.forEach((r, i) => {
    const rangeText =
      i === 0
        ? `≥ ${r.min}%`
        : `${r.min}–${(sorted[i - 1].min - 0.1).toFixed(1).replace(/\.0$/, "")}%`;
    html += `<div><i style="background:${r.color}"></i>${rangeText} (${r.label})</div>`;
  });
  div.innerHTML = html;
}

legend.onAdd = () => {
  const div = L.DomUtil.create("div", "legend");
  setTimeout(updateLegend, 0);
  return div;
};
legend.addTo(map);

// Render Layer GeoJSON
function renderMap() {
  if (!rawGeojsonData) return;
  if (geojsonLayer) map.removeLayer(geojsonLayer);

  const level = levelSelect ? levelSelect.value : "pkm";
  const selectedPkm = pkmFilter.value;
  const indicatorKey = indicatorSelect.value;

  geojsonLayer = L.geoJSON(rawGeojsonData, {
    style: (feature) => {
      const props = feature.properties || {};
      const pkm = getPkmName(props);
      const info = getFeatureGroupInfo(props);
      const isMatch = selectedPkm === "ALL" || pkm === selectedPkm;

      return {
        fillColor: getColor(info.value),
        weight: isMatch ? (level === "desa" ? 1.2 : 0.4) : 0.2,
        opacity: isMatch ? 1 : 0.25,
        color: level === "desa" ? "#ffffff" : getColor(info.value),
        fillOpacity: isMatch ? 0.85 : 0.12
      };
    },
    onEachFeature: (feature, layer) => {
      const props = feature.properties || {};
      const kec = props.WADMKC || "-";
      const pkm = getPkmName(props);
      const info = getFeatureGroupInfo(props);
      const valText =
        info.value !== null && !Number.isNaN(info.value)
          ? info.value.toFixed(1) + "%"
          : "N/A";

      // Popup bersih: hanya Puskesmas, Kecamatan, dan Nilai Capaian
      layer.bindPopup(`
        <div class="popup-title">${info.label}</div>
        <div class="popup-meta">
          <b>Puskesmas:</b> ${pkm}<br/>
          <b>Kecamatan:</b> ${kec}<br/>
          <b>${INDICATOR_LABELS[indicatorKey]}:</b> ${valText}
        </div>
      `);

      layer.on({
        mouseover: (e) => {
          const targetGroup = getFeatureGroupInfo(e.target.feature.properties).groupKey;
          geojsonLayer.eachLayer((lyr) => {
            if (getFeatureGroupInfo(lyr.feature.properties).groupKey === targetGroup) {
              // Tanpa garis batas desa di dalam: hanya ubah warna sedikit lebih gelap saat di-hover
              lyr.setStyle({
                fillOpacity: 1,
                weight: level === "desa" ? 2 : 0.4,
                color: level === "desa" ? "#0f172a" : getColor(info.value)
              });
            }
          });
        },
        mouseout: () => {
          geojsonLayer.resetStyle();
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

// Event Listeners
if (levelSelect) levelSelect.addEventListener("change", renderMap);
indicatorSelect.addEventListener("change", renderMap);
pkmFilter.addEventListener("change", renderMap);
resetViewBtn.addEventListener("click", () => {
  pkmFilter.value = "ALL";
  renderMap();
});

if (addRuleBtn) {
  addRuleBtn.addEventListener("click", () => {
    colorRules.push({ min: 50, label: "Baru", color: "#6366f1" });
    renderColorRulesUI();
  });
}

if (applyRulesBtn) {
  applyRulesBtn.addEventListener("click", () => {
    const rows = colorRulesContainer.querySelectorAll(".rule-row");
    colorRules = Array.from(rows).map((row) => ({
      color: row.querySelector(".rule-color").value,
      min: Number(row.querySelector(".rule-min").value),
      label: row.querySelector(".rule-label").value.trim() || "Kategori"
    }));
    updateLegend();
    renderMap();
  });
}

// Muat GeoJSON Otomatis dari GitHub / Server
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
    statusBadge.textContent = "Gagal memuat Adm_Majene_Desa.geojson dari server.";
  });

// Unggah CSV Capaian (header: NAMA_PUSKESMAS,capaian_spm,cakupan_phbs,cakupan_imunisasi)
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

// Inisialisasi UI Warna
renderColorRulesUI();

// Tombol Download Template CSV
const downloadTemplateBtn = document.getElementById("downloadTemplateBtn");

if (downloadTemplateBtn) {
  downloadTemplateBtn.addEventListener("click", () => {
    // Header kolom sesuai yang dibaca oleh sistem
    const headers = [
      "NAMA_PUSKESMAS",
      "capaian_spm",
      "cakupan_phbs",
      "cakupan_imunisasi"
    ];

    // Isi baris dengan 11 nama Puskesmas dan contoh angka dari data aktif
    const rows = Object.entries(PKM_DATA).map(([pkm, vals]) => [
      pkm,
      vals.capaian_spm ?? "",
      vals.cakupan_phbs ?? "",
      vals.cakupan_imunisasi ?? ""
    ]);

    // Gabungkan menjadi format CSV
    const csvContent = [
      headers.join(","),
      ...rows.map((r) => r.join(","))
    ].join("\n");

    // Buat file unduhan otomatis
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "template_capaian_puskesmas_majene.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    alert(
      "Template CSV berhasil diunduh!\n\n" +
      "Catatan penting:\n" +
      "• Jangan mengubah nama Puskesmas pada kolom NAMA_PUSKESMAS.\n" +
      "• Anda bebas mengganti atau menambah kolom indikator di sebelah kanannya.\n" +
      "• Hindari penggunaan koma (,) atau titik koma (;) di dalam nama judul kolom."
    );
  });
}

// Unggah CSV Capaian Dinamis (bebas nama & jumlah kolom indikator)
csvInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (evt) => {
    const text = evt.target.result.replace(/^\uFEFF/, "").trim();
    const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
    if (lines.length < 2) {
      alert("File CSV kosong atau tidak memiliki baris data.");
      return;
    }

    const cleanCell = (str) => str.replace(/^"|"$/g, "").trim();

    // Deteksi otomatis pemisah kolom (; untuk Excel Indonesia, , untuk standar)
    const delimiter = lines[0].includes(";") ? ";" : ",";
    const headers = lines[0].split(delimiter).map(cleanCell);

    // Cari kolom wilayah Puskesmas (fleksibel: mengandung kata puskesmas, pkm, atau nama)
    let pkmIdx = headers.findIndex((h) => {
      const low = h.toLowerCase();
      return low.includes("puskesmas") || low.includes("pkm");
    });
    if (pkmIdx === -1) pkmIdx = 0; // fallback ke kolom pertama jika tidak ada label puskesmas

    // Ambil semua kolom selain kolom Puskesmas sebagai indikator dinamis
    const newIndicators = headers.filter((_, idx) => idx !== pkmIdx && headers[idx] !== "");
    if (!newIndicators.length) {
      alert("Tidak ada kolom indikator yang ditemukan di CSV.");
      return;
    }

    // Kosongkan & bangun ulang daftar indikator di dropdown Pilih Indikator
    Object.keys(INDICATOR_LABELS).forEach((k) => delete INDICATOR_LABELS[k]);
    indicatorSelect.innerHTML = "";
    newIndicators.forEach((colName) => {
      INDICATOR_LABELS[colName] = colName;
      const opt = document.createElement("option");
      opt.value = colName;
      opt.textContent = colName;
      indicatorSelect.appendChild(opt);
    });

    // Pencocokan nama Puskesmas yang fleksibel (abaikan spasi/huruf besar-kecil)
    const normalizeKey = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
    const pkmLookup = {};
    Object.keys(PKM_DATA).forEach((name) => {
      pkmLookup[normalizeKey(name)] = name;
    });

    // Reset data lama agar hanya berisi data dari CSV yang baru diunggah
    const newData = {};
    let updatedRows = 0;

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(delimiter).map(cleanCell);
      const rawPkm = cols[pkmIdx];
      if (!rawPkm) continue;

      const pkm = pkmLookup[normalizeKey(rawPkm)] || rawPkm;
      newData[pkm] = {};

      headers.forEach((h, idx) => {
        if (idx === pkmIdx || !cols[idx]) return;
        const cleanVal = cols[idx].replace(/%/g, "").replace(",", ".").trim();
        const numVal = Number(cleanVal);
        if (!Number.isNaN(numVal)) {
          newData[pkm][h] = numVal;
        }
      });
      updatedRows++;
    }

    PKM_DATA = newData;

    // Pilih indikator pertama secara otomatis & perbarui peta + sidebar
    indicatorSelect.value = newIndicators[0];
    csvInput.value = "";
    renderMap();
    updateSidebar();

    alert(
      `Berhasil memuat ${updatedRows} Puskesmas dengan ${newIndicators.length} indikator:\n- ${newIndicators.join("\n- ")}`
    );
  };
  reader.readAsText(file);
});
