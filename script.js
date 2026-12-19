// 1. Inisialisasi Peta Kabupaten Majene
const map = L.map('map').setView([-3.54, 118.97], 11);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 18,
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Normalisasi nama desa/kelurahan agar pencocokan tidak sensitif huruf besar/kecil atau spasi
function normalizeKey(text) {
  return String(text || '')
    .trim()
    .toUpperCase()
    .replace(/\s+/g, ' ');
}

let geojsonLayer;

// 2. Muat GeoJSON batas desa + JSON hasil ekspor Peta Sehat sekaligus
Promise.all([
  fetch('./data/Adm_Majene_Desa.geojson').then(res => {
    if (!res.ok) throw new Error('Gagal memuat GeoJSON');
    return res.json();
  }),
  fetch('./data/data_peta_sehat.json').then(res => {
    if (!res.ok) throw new Error('Gagal memuat JSON Peta Sehat');
    return res.json();
  })
])
.then(([geoData, sehatData]) => {
  // Ubah array/object data_peta_sehat.json menjadi Map berdasarkan nama desa
  // Sesuaikan nama properti (desa / nama_desa / wilayah) dengan isi file .json Anda
  const dataMap = new Map();
  const rows = Array.isArray(sehatData) ? sehatData : (sehatData.data || Object.values(sehatData));

  rows.forEach(item => {
    const key = normalizeKey(item.desa || item.nama_desa || item.NAMOBJ || item.wilayah);
    if (key) dataMap.set(key, item);
  });

  // 3. Fungsi pewarnaan poligon berdasarkan status data di .json
  function getColor(stats) {
    if (!stats) return '#cbd5e1'; // Abu-abu jika belum ada data desa tsb
    const nilai = Number(stats.capaian ?? stats.skor ?? stats.total ?? 0);
    if (nilai >= 80) return '#16a34a'; // Hijau
    if (nilai >= 50) return '#f59e0b'; // Kuning/Oranye
    return '#dc2626';                  // Merah
  }

  // 4. Gambar poligon GeoJSON ke peta
  geojsonLayer = L.geoJSON(geoData, {
    style: (feature) => {
      const p = feature.properties || {};
      const key = normalizeKey(p.NAMOBJ || p.WADMKD);
      const stats = dataMap.get(key);
      return {
        fillColor: getColor(stats),
        weight: 1.5,
        opacity: 1,
        color: '#ffffff',
        fillOpacity: 0.72
      };
    },
    onEachFeature: (feature, layer) => {
      const p = feature.properties || {};
      const namaDesa = p.NAMOBJ || p.WADMKD || '-';
      const kecamatan = p.WADMKC || '-';
      const stats = dataMap.get(normalizeKey(namaDesa));

      let detailHtml = '<i>Belum ada data survei pada file JSON</i>';
      if (stats) {
        // Menampilkan ringkasan isi properti yang ada di JSON secara dinamis
        const baris = Object.entries(stats)
          .slice(0, 6)
          .map(([k, v]) => `<b>${k}:</b> ${v}`)
          .join('<br>');
        detailHtml = baris;
      }

      layer.bindPopup(`
        <div style="font-size: 13px; line-height: 1.5;">
          <b>${namaDesa}</b> (${kecamatan})<br>
          <hr style="margin: 6px 0; border: 0; border-top: 1px solid #e2e8f0;">
          ${detailHtml}
        </div>
      `);

      layer.on({
        mouseover: (e) => {
          e.target.setStyle({ weight: 2.5, color: '#0f172a', fillOpacity: 0.9 });
        },
        mouseout: (e) => {
          geojsonLayer.resetStyle(e.target);
        }
      });
    }
  }).addTo(map);

  map.fitBounds(geojsonLayer.getBounds());

  const badge = document.getElementById('status-badge');
  badge.textContent = `Data aktif: ${rows.length} entri`;
  badge.classList.add('ok');
})
.catch(err => {
  console.error(err);
  document.getElementById('status-badge').textContent = 'Gagal memuat data';
});
