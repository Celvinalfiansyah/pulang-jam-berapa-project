import './style.css';
import { TALENTS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('talentGrid');
  const search = document.getElementById('searchTalent');
  const filter = document.getElementById('filterLayanan');

  function render() {
    const keyword = search.value.toLowerCase();
    const jenis = filter.value;

    const filtered = TALENTS.filter(t => {
      const cocokNama = t.nama.toLowerCase().includes(keyword);
      const cocokJenis = !jenis || t.layanan.includes(jenis);
      return cocokNama && cocokJenis;
    });

    grid.innerHTML = filtered.length
      ? filtered.map(t => `
        <div class="card talent-card">
          <div class="talent-img" style="background-image:url('${t.foto}')"></div>
          <h3>${t.nama}</h3>
          <p class="talent-meta">${t.kota} · ${t.vibe}</p>
          <p class="talent-layanan">${t.layanan.join(' · ')}</p>
          <a href="/talent-detail.html?id=${t.id}" class="btn btn-outline">Lihat Detail</a>
        </div>
      `).join('')
      : '<p class="empty">Tidak ada talent ditemukan.</p>';
  }

  search.addEventListener('input', render);
  filter.addEventListener('change', render);
  render();
});