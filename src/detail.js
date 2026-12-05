
import './style.css';
import { TALENTS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const wrapper = document.getElementById('detailTalent');
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id'));
  const talent = TALENTS.find(t => t.id === id);

  if (!talent) {
    wrapper.innerHTML = '<p>Talent tidak ditemukan. <a href="/talents.html">Kembali</a></p>';
    return;
  }

  wrapper.innerHTML = `
    <div class="detail-img" style="background-image:url('${talent.foto}')"></div>
    <div class="detail-info">
      <h1>${talent.nama}</h1>
      <p class="talent-meta">${talent.kota} · ${talent.vibe}</p>
      <p>${talent.deskripsi}</p>
      <ul class="detail-list">
        <li><strong>Layanan:</strong> ${talent.layanan.join(', ')}</li>
        <li><strong>Harga Online:</strong> Rp${talent.hargaOnline.toLocaleString('id-ID')}</li>
        ${talent.hargaOffline ? `<li><strong>Harga Offline:</strong> Rp${talent.hargaOffline.toLocaleString('id-ID')}</li>` : ''}
      </ul>
      <a href="/order.html?talent=${talent.id}" class="btn btn-primary">Order Talent Ini</a>
    </div>
  `;
});