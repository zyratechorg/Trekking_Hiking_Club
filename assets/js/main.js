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

  const pathname = window.location.pathname;
  const isHome1Active = pathname.endsWith('/') || pathname.endsWith('index.html');
  const isHome2Active = pathname.endsWith('home-2.html');

  // Desktop Menu: Flatten Dropdowns
  const desktopHome = document.querySelector('nav ul li a[href="index.html"]');
  if (desktopHome && desktopHome.parentElement.classList.contains('group')) {
      desktopHome.innerHTML = 'Home 1';
      if (desktopHome.nextElementSibling) desktopHome.nextElementSibling.remove();
      desktopHome.parentElement.classList.remove('relative', 'group');
      
      const home2Li = document.createElement('li');
      home2Li.innerHTML = `<a href="home-2.html" class="hover:text-accent transition-colors py-2">Home 2</a>`;
      desktopHome.parentElement.after(home2Li);
  }
  
  const desktopTreks = document.querySelector('nav ul li a[href="treks.html"]');
  if (desktopTreks && desktopTreks.parentElement.classList.contains('group')) {
      desktopTreks.innerHTML = 'Treks';
      if (desktopTreks.nextElementSibling) desktopTreks.nextElementSibling.remove();
      desktopTreks.parentElement.classList.remove('relative', 'group');
  }

  // Mobile Menu: Flatten Dropdowns
  const mobileMenuEl = document.getElementById('mobile-menu');
  if (mobileMenuEl) {
      const divs = Array.from(mobileMenuEl.querySelectorAll('div'));
      
      const homeDiv = divs.find(d => d.textContent.trim() === 'Home');
      if (homeDiv) {
          const li = homeDiv.parentElement;
          li.innerHTML = `<a href="index.html" class="block hover:text-accent border-b border-gray-100 dark:border-gray-800 pb-2">Home 1</a>`;
          
          const home2Li = document.createElement('li');
          home2Li.innerHTML = `<a href="home-2.html" class="block hover:text-accent border-b border-gray-100 dark:border-gray-800 pb-2">Home 2</a>`;
          li.after(home2Li);
      }
      
      const treksDiv = divs.find(d => d.textContent.trim() === 'Treks');
      if (treksDiv) {
          const li = treksDiv.parentElement;
          li.innerHTML = `<a href="treks.html" class="block hover:text-accent border-b border-gray-100 dark:border-gray-800 pb-2">Treks</a>`;
      }
  }

  // Set Active Classes Dynamically for ALL nav links (Desktop & Mobile)
  const allNavLinks = document.querySelectorAll('nav ul a, #mobile-menu ul a');
  allNavLinks.forEach(a => {
      a.classList.remove('text-accent'); // Clear hardcoded active classes
      const href = a.getAttribute('href');
      
      if (!href) return;
      
      let shouldBeActive = false;
      if (href === 'index.html' && isHome1Active) shouldBeActive = true;
      else if (href === 'home-2.html' && isHome2Active) shouldBeActive = true;
      else if (href !== 'index.html' && href !== 'home-2.html' && pathname.endsWith(href)) shouldBeActive = true;
      
      if (shouldBeActive) {
          a.classList.add('text-accent');
      }
  });

});
