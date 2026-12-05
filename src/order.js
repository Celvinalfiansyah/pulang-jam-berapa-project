import './style.css';
import { TALENTS } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const select = document.getElementById('pilihTalent');
  const form = document.getElementById('orderForm');
  const result = document.getElementById('orderResult');

  select.innerHTML = TALENTS.map(t =>
    `<option value="${t.id}">${t.nama} (${t.kota})</option>`
  ).join('');

  const params = new URLSearchParams(window.location.search);
  if (params.get('talent')) select.value = params.get('talent');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const talent = TALENTS.find(t => t.id == select.value);
    result.innerHTML = `
      <div class="card success-card">
        <h3>✅ Order Diterima (Mockup)</h3>
        <p><strong>Nama:</strong> ${document.getElementById('namaClient').value}</p>
        <p><strong>Talent:</strong> ${talent.nama}</p>
        <p><strong>Layanan:</strong> ${document.getElementById('jenisLayanan').value}</p>
        <p><strong>Catatan:</strong> ${document.getElementById('catatan').value || '-'}</p>
        <p class="note">Ini hanya tampilan. Nanti akan dikirim ke backend Laravel.</p>
      </div>
    `;
  });
});