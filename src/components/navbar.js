// src/components/navbar.js

export function renderNavbar() {
    // 1. Tentukan halaman aktif berdasarkan URL
    const path = window.location.pathname;
    let activePage = 'beranda';
    
    if (path.includes('talents.html')) activePage = 'talent';
    if (path.includes('layanan.html')) activePage = 'layanan';
    if (path.includes('panduan.html')) activePage = 'panduan';
    if (path.includes('sosial.html')) activePage = 'sosial';
  
    // 2. Tentukan kelas 'active' untuk masing-masing menu
    const isActive = (page) => activePage === page ? 'active' : '';
  
    // 3. Template HTML Navbar
    const navbarHTML = `
      <header class="navbar">
        <div class="container nav-inner">
          <!-- Kiri: Logo -->
          <a href="/index.html" class="logo">
            <div class="logo-icon">🤍</div>
            PulangJamBerapa
          </a>
  
          <!-- Tengah: Menu -->
          <nav>
            <a href="/index.html" class="${isActive('beranda')}">Beranda</a>
            <a href="/talents.html" class="${isActive('talent')}">Pilih Talent</a>
            <a href="/layanan.html" class="${isActive('layanan')}">Layanan</a>
            <a href="/panduan.html" class="${isActive('panduan')}">Panduan</a>
            <a href="#sosial-media" class="${isActive('sosial')}">Sosial Media</a>
          </nav>
  
          <!-- Kanan: Tombol -->
          <a href="/order.html" class="btn-nav">Order Sekarang</a>
        </div>
      </header>
    `;
  
    // 4. Suntikkan ke dalam <body> paling atas
    document.body.insertAdjacentHTML('afterbegin', navbarHTML);
  }