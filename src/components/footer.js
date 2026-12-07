// src/components/footer.js

export function renderFooter() {
    const footerHTML = `
      <footer class="site-footer">
        <div class="container footer-content">
          
          <div class="footer-brand">
            <a href="/index.html" class="logo" style="margin-bottom: 16px;">
              <img src="/img/Pulangjamberapa.png" alt="PulangJamBerapa.id" class="logo-img-footer" />
            </a>
            <p>Temukan Teman Cerita, Partner Sosial & Dukungan Positif Sesuai Kebutuhanmu.</p>
          </div>
  
          <div class="footer-links">
            <h4>QUICK LINKS</h4>
            <ul>
              <li><a href="/index.html">Beranda</a></li>
              <li><a href="/talents.html">Pilih Talent</a></li>
              <li><a href="/layanan.html">Layanan</a></li>
              <li><a href="/panduan.html">Panduan</a></li>
              <li><a href="/tentang.html">Tentang Kami</a></li>
            </ul>
          </div>
  
          <div class="footer-links">
            <h4>DISCOVER</h4>
            <ul>
              <li><a href="/join.html">Join Talent</a></li>
              <li><a href="#sosial-media">Sosial Media</a></li>
              <li><a href="#">Ide Ngedate</a></li>
              <li><a href="#">Artikel</a></li>
            </ul>
          </div>
  
        </div>
  
        <!-- COVERAGE AREA -->
        <div class="container coverage-area">
          <div class="coverage-title">OUR SERVICE COVERAGE</div>
          <div class="coverage-grid">
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Jabodetabek
            </div>
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Bandung
            </div>
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Yogyakarta
            </div>
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Surabaya
            </div>
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Banyuwangi
            </div>
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Bali
            </div>
            <div class="coverage-item">
              <svg viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              Lombok
            </div>
          </div>
        </div>
  
        <div class="container footer-bottom">
          <p>© 2026 PulangJamBerapa.id. All rights reserved.</p>
          <div class="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Teman • Partner • Pacar</a>
          </div>
        </div>
      </footer>
    `;
  
    document.body.insertAdjacentHTML('beforeend', footerHTML);
  }