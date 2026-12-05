import './style.css';
import { TESTIMONI } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('testimonialList');
  if (!list) return;

  list.innerHTML = TESTIMONI.map(t => `
    <div class="card testimonial-card">
      <div class="stars">${'★'.repeat(t.rating)}${'☆'.repeat(5 - t.rating)}</div>
      <p>"${t.teks}"</p>
      <small>— ${t.nama}</small>
    </div>
  `).join('');
});