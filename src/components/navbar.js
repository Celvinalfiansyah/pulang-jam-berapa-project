// src/components/navbar.js

export function renderNavbar() {
  const path = window.location.pathname;
  let activePage = 'beranda';
  
  if (path.includes('talents.html')) activePage = 'talent';
  if (path.includes('layanan.html')) activePage = 'layanan';
  if (path.includes('konser.html')) activePage = 'konser';
  if (path.includes('panduan.html')) activePage = 'panduan';
  if (path.includes('tentang.html')) activePage = 'tentang';

  const isActive = (page) => activePage === page ? 'active' : '';

  // HTML Navbar
  const navbarHTML = `
    <style>
      /* Style Navbar Full Width */
      .navbar { 
        background: rgba(0, 0, 0, 0.85); 
        backdrop-filter: blur(10px);
        border-bottom: 1px solid #1f1f1f; 
        position: sticky; top: 0; z-index: 1000; 
        height: 90px; 
        display: flex; 
        align-items: center; 
        width: 100%;
        padding: 0 20px; 
      }
      
      /* Grid Layout: Kiri - Tengah - Kanan */
      .nav-inner { 
        display: grid; 
        grid-template-columns: 1fr auto 1fr; 
        align-items: center; 
        width: 100%; 
        max-width: 100%; 
      }
      
      /* Logo di Kiri */
      .logo { 
        display: flex; 
        align-items: center; 
        justify-self: start; 
        z-index: 1001; 
        text-decoration: none;
        height: 100%; 
        margin-left: -15px; 
      }
      
      .logo-img { 
        height: 60px; 
        width: auto;
        object-fit: contain; 
        filter: brightness(0) invert(1); 
        
        transform: scale(1.8); 
        transform-origin: left center; 
        
        transition: transform 0.3s ease;
      }
      
      .logo:hover .logo-img { 
        transform: scale(1.9); 
      }
      
      /* Link di Tengah */
      .nav-links { display: flex; gap: 28px; align-items: center; justify-content: center; }
      .nav-links a { color: #cccccc; font-size: 0.95rem; font-weight: 500; transition: color 0.2s; position: relative; }
      .nav-links a:hover, .nav-links a.active { color: #ffffff; }
      .nav-links a.active::after { 
        content: ''; position: absolute; bottom: -6px; left: 0; width: 100%; height: 2px; 
        background: #e81c7a; border-radius: 2px; 
      }

      /* Tombol Order di Kanan (Desktop) */
      .btn-nav { 
        justify-self: end; 
        background: #e81c7a; color: #ffffff; padding: 14px 32px; border-radius: 30px; 
        font-weight: 700; font-size: 0.95rem; transition: all 0.2s; white-space: nowrap; 
        border: none; cursor: pointer; font-family: inherit;
        margin-right: -10px; 
      }
      .btn-nav:hover { background: #c91566; transform: translateY(-2px); box-shadow: 0 4px 15px rgba(232, 28, 122, 0.4); }
      .btn-nav:active { transform: scale(0.95); }

      /* Tombol Order Mobile (Tersembunyi di Desktop) */
      .btn-nav-mobile {
        display: none; /* Disembunyikan secara default */
        background: #e81c7a; color: #ffffff; padding: 14px 24px; border-radius: 30px; 
        font-weight: 700; font-size: 1rem; width: 80%; text-align: center;
        margin-top: 10px; border: none; cursor: pointer; font-family: inherit;
      }

      /* Hamburger Menu (Mobile) */
      .hamburger { display: none; cursor: pointer; flex-direction: column; gap: 5px; z-index: 1001; justify-self: end; }
      .hamburger span { width: 25px; height: 3px; background: #fff; border-radius: 3px; transition: all 0.3s; }

      /* Responsif */
      @media (max-width: 1024px) {
        .nav-links { gap: 15px; }
        .nav-links a { font-size: 0.85rem; }
        .logo-img { transform: scale(1.5); }
      }
      
      @media (max-width: 900px) {
        .navbar { padding: 0 15px; height: 80px; }
        .nav-inner { display: flex; justify-content: space-between; }
        .logo { margin-left: 0; }
        .logo-img { transform: scale(1.3); height: 50px; }
        
        .hamburger { display: flex; }
        .nav-links { 
          position: absolute; top: 80px; left: 0; width: 100%; 
          background: rgba(18, 18, 20, 0.98); backdrop-filter: blur(10px); flex-direction: column; padding: 20px 0; 
          gap: 20px; border-bottom: 1px solid #333; 
          clip-path: polygon(0 0, 100% 0, 100% 0, 0 0); 
          transition: clip-path 0.3s ease-in-out; 
        }
        .nav-links.active { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%); }
        .nav-links a.active::after { display: none; }
        
        /* Sembunyikan tombol desktop, Munculkan tombol mobile */
        .btn-nav { display: none; } 
        .btn-nav-mobile { display: block; }
      }
    </style>

    <header class="navbar">
      <div class="nav-inner">
        
        <!-- LOGO KIRI -->
        <a href="/index.html" class="logo">
          <img src="/img/Pulangjamberapa.png" alt="PulangJamBerapa.id" class="logo-img" />
        </a>
        
        <!-- MENU TENGAH -->
        <nav class="nav-links" id="navLinks">
          <a href="/index.html" class="${isActive('beranda')}">Beranda</a>
          <a href="/talents.html" class="${isActive('talent')}">Pilih Talent</a>
          <a href="/layanan.html" class="${isActive('layanan')}">Layanan</a>
          <a href="/konser.html" class="${isActive('konser')}">Konser</a>
          <a href="/panduan.html" class="${isActive('panduan')}">Panduan</a>
          <a href="/tentang.html" class="${isActive('tentang')}">Tentang Kami</a>

          <!-- TOMBOL ORDER (Hanya tampil di menu HP) -->
          <button onclick="bukaWhatsAppNavbar()" class="btn-nav-mobile">Order via WhatsApp</button>
        </nav>

        <!-- TOMBOL ORDER KANAN (Desktop) -->
        <button onclick="bukaWhatsAppNavbar()" class="btn-nav">Order Sekarang</button>

        <!-- HAMBURGER MOBILE -->
        <div class="hamburger" onclick="toggleMenu()">
          <span></span><span></span><span></span>
        </div>
        
      </div>
    </header>
  `;

  document.body.insertAdjacentHTML('afterbegin', navbarHTML);

  window.toggleMenu = function() {
    const navLinks = document.getElementById('navLinks');
    navLinks.classList.toggle('active');
  };

  // Fungsi Buka WhatsApp untuk Navbar
  window.bukaWhatsAppNavbar = function() {
    const nomorWA = "6285196907574";
    const pesan = "Halo Admin, saya ingin order layanan PulangJamBerapa.id. Mohon info lebih lanjut ya kak.";
    const pesanEncoded = encodeURIComponent(pesan);
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    const waUrl = `https://wa.me/${nomorWA}?text=${pesanEncoded}`;
    
    if (isMobile) {
      const a = document.createElement('a');
      a.href = waUrl;
      a.target = '_blank';
      a.style.display = 'none';
      document.body.appendChild(a);
      a.click();
      setTimeout(() => document.body.removeChild(a), 1000);
    } else {
      window.open(waUrl, '_blank');
    }
  };
}