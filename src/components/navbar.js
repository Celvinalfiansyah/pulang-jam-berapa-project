// src/components/navbar.js

export function renderNavbar() {
  const path = window.location.pathname;
  let activePage = 'beranda';
  
  if (path.includes('talents.html')) activePage = 'talent';
  if (path.includes('layanan.html')) activePage = 'layanan';
  if (path.includes('konser.html')) activePage = 'konser';
  if (path.includes('panduan.html')) activePage = 'panduan';
  if (path.includes('tentang.html')) activePage = 'tentang';
  if (path.includes('antar-jemput.html')) activePage = 'antar-jemput';

  const isActive = (page) => activePage === page ? 'active' : '';

  const navbarHTML = `
    <header class="navbar">
      <div class="container nav-inner">
        <a href="/index.html" class="logo">
          <img src="/img/Pulangjamberapa.png" alt="PulangJamBerapa.id" class="logo-img" />
        </a>
        
        <div class="hamburger" onclick="toggleMenu()">
          <span></span><span></span><span></span>
        </div>
        
        <nav class="nav-links" id="navLinks">
          <a href="/index.html" class="${isActive('beranda')}">Beranda</a>
          <a href="/talents.html" class="${isActive('talent')}">Pilih Talent</a>
          <a href="/layanan.html" class="${isActive('layanan')}">Layanan</a>
          <a href="/konser.html" class="${isActive('konser')}">Konser</a>
          <a href="/antar-jemput.html" class="${isActive('antar-jemput')}">Antar Jemput</a>
          <a href="/panduan.html" class="${isActive('panduan')}">Panduan</a>
          <a href="/tentang.html" class="${isActive('tentang')}">Tentang Kami</a>
        </nav>
        
        <a href="/order.html" class="btn-nav">Order Sekarang</a>
      </div>
    </header>
  `;

  document.body.insertAdjacentHTML('afterbegin', navbarHTML);

  window.toggleMenu = function() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
  };
}