document.addEventListener('DOMContentLoaded', () => {
  // Loader
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.style.opacity = '0';
      setTimeout(() => {
        loader.style.display = 'none';
      }, 500);
    }, 500);
  }

  // Initialize AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({
      once: true,
      duration: 800,
      offset: 100,
    });
  }

  // Theme Toggle
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  const htmlElement = document.documentElement;
  
  // Check localStorage or system preference
  if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    htmlElement.classList.add('dark');
  } else {
    htmlElement.classList.remove('dark');
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      htmlElement.classList.toggle('dark');
      if (htmlElement.classList.contains('dark')) {
        localStorage.theme = 'dark';
      } else {
        localStorage.theme = 'light';
      }
    });
  });

  // RTL Toggle
  const rtlToggleBtns = document.querySelectorAll('.rtl-toggle');
  
  if (localStorage.dir === 'rtl') {
    htmlElement.setAttribute('dir', 'rtl');
  } else {
    htmlElement.setAttribute('dir', 'ltr');
  }

  rtlToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentDir = htmlElement.getAttribute('dir');
      if (currentDir === 'ltr' || !currentDir) {
        htmlElement.setAttribute('dir', 'rtl');
        localStorage.dir = 'rtl';
      } else {
        htmlElement.setAttribute('dir', 'ltr');
        localStorage.dir = 'ltr';
      }
    });
  });

  // Mobile Menu
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuCloseBtn = document.getElementById('mobile-menu-close');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu && mobileMenuCloseBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
      // For RTL support
      if(document.documentElement.getAttribute('dir') === 'rtl') {
         mobileMenu.classList.remove('-translate-x-full');
      }
    });

    mobileMenuCloseBtn.addEventListener('click', () => {
       const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
       if(isRtl) {
           mobileMenu.classList.add('-translate-x-full');
       } else {
           mobileMenu.classList.add('translate-x-full');
       }
    });
  }

  // Sticky Navbar
  const header = document.querySelector('header');
  if (header) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // Counter Animation
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const countTo = parseInt(target.getAttribute('data-count'), 10);
          let currentCount = 0;
          const increment = Math.ceil(countTo / 50);
          
          const updateCounter = () => {
            currentCount += increment;
            if (currentCount < countTo) {
              target.innerText = currentCount + '+';
              requestAnimationFrame(updateCounter);
            } else {
              target.innerText = countTo + '+';
            }
          };
          updateCounter();
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
  }

  // Remove Dropdowns (Home and Treks)
  const desktopHome = document.querySelector('nav ul li a[href="index.html"]');
  if (desktopHome && desktopHome.parentElement.classList.contains('group')) {
      desktopHome.innerHTML = 'Home 1'; // Change to Home 1
      if (desktopHome.nextElementSibling) desktopHome.nextElementSibling.remove(); // Remove dropdown div
      desktopHome.parentElement.classList.remove('relative', 'group');
      
      const isHome2Active = window.location.pathname.endsWith('home-2.html');
      if (isHome2Active) {
          desktopHome.classList.remove('text-accent');
      }
      
      const home2Li = document.createElement('li');
      home2Li.innerHTML = `<a href="home-2.html" class="hover:text-accent transition-colors py-2 ${isHome2Active ? 'text-accent' : ''}">Home 2</a>`;
      desktopHome.parentElement.after(home2Li);
  }
  
  const desktopTreks = document.querySelector('nav ul li a[href="treks.html"]');
  if (desktopTreks && desktopTreks.parentElement.classList.contains('group')) {
      desktopTreks.innerHTML = 'Treks'; // Remove chevron
      if (desktopTreks.nextElementSibling) desktopTreks.nextElementSibling.remove(); // Remove dropdown div
      desktopTreks.parentElement.classList.remove('relative', 'group');
  }

  const mobileMenuEl = document.getElementById('mobile-menu');
  if (mobileMenuEl) {
      const divs = Array.from(mobileMenuEl.querySelectorAll('div'));
      
      const homeDiv = divs.find(d => d.textContent.trim() === 'Home');
      if (homeDiv) {
          const li = homeDiv.parentElement;
          const isHome2Active = window.location.pathname.endsWith('home-2.html');
          const isActive = homeDiv.classList.contains('text-accent') && !isHome2Active;
          
          li.innerHTML = `<a href="index.html" class="block hover:text-accent border-b border-gray-100 dark:border-gray-800 pb-2 ${isActive ? 'text-accent' : ''}">Home 1</a>`;
          
          const home2Li = document.createElement('li');
          home2Li.innerHTML = `<a href="home-2.html" class="block hover:text-accent border-b border-gray-100 dark:border-gray-800 pb-2 ${isHome2Active ? 'text-accent' : ''}">Home 2</a>`;
          li.after(home2Li);
      }
      
      const treksDiv = divs.find(d => d.textContent.trim() === 'Treks');
      if (treksDiv) {
          const li = treksDiv.parentElement;
          const isActive = treksDiv.classList.contains('text-accent');
          li.innerHTML = `<a href="treks.html" class="block hover:text-accent border-b border-gray-100 dark:border-gray-800 pb-2 ${isActive ? 'text-accent' : ''}">Treks</a>`;
      }
  }

});
