
(function() {
  'use strict';

  
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.style.opacity = '0';
      setTimeout(() => preloader.remove(), 500);
    });
  }

  
  const header = document.getElementById('header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll);
  }

  
  const mobileToggle = document.querySelector('.mobile-nav-toggle');
  const navmenu = document.querySelector('#navmenu');
  if (mobileToggle && navmenu) {
    mobileToggle.addEventListener('click', () => {
      navmenu.classList.toggle('mobile-nav-active');
      mobileToggle.classList.toggle('bi-list');
      mobileToggle.classList.toggle('bi-x');
    });
    
    document.addEventListener('click', (e) => {
      if (!navmenu.contains(e.target) && !mobileToggle.contains(e.target)) {
        navmenu.classList.remove('mobile-nav-active');
        mobileToggle.classList.add('bi-list');
        mobileToggle.classList.remove('bi-x');
      }
    });
  }

  
  document.querySelectorAll('.navmenu .dropdown > a').forEach(link => {
    link.addEventListener('click', (e) => {
      if (window.innerWidth < 992) {
        e.preventDefault();
        link.parentElement.classList.toggle('active');
      }
    });
  });

  
  const scrollTopBtn = document.getElementById('scroll-top');
  if (scrollTopBtn) {
    const toggleScrollTop = () => {
      scrollTopBtn.classList.toggle('active', window.scrollY > 200);
    };
    window.addEventListener('scroll', toggleScrollTop);
    scrollTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 600, easing: 'ease-in-out', once: true, offset: 60 });
  }

  
  document.querySelectorAll('.swiper.init-swiper').forEach(el => {
    const configEl = el.querySelector('.swiper-config');
    if (configEl && typeof Swiper !== 'undefined') {
      const config = JSON.parse(configEl.textContent);
      new Swiper(el, config);
    }
  });

  
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (!img) return;
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.92);z-index:99999;display:flex;align-items:center;justify-content:center;cursor:pointer;';
      const image = document.createElement('img');
      image.src = img.src;
      image.style.cssText = 'max-width:90vw;max-height:90vh;border-radius:8px;object-fit:contain;';
      overlay.appendChild(image);
      overlay.addEventListener('click', () => overlay.remove());
      document.body.appendChild(overlay);
    });
  });

})();
