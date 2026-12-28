/* MmaRose & Friends — vanilla JavaScript interactions */
(() => {
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

  // Responsive mobile navigation.
  const navToggle = $('.nav-toggle');
  const nav = $('#primary-nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    $$('a', nav).forEach(link => link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    }));
  }

  // Interactive 3D logo tilt for mouse devices; ambient CSS float remains on touch.
  const logo = $('.tilt-logo');
  const motionOK = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (logo && motionOK && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const stage = logo.closest('.hero-logo-stage');
    stage.addEventListener('mousemove', event => {
      const rect = stage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      logo.style.animation = 'none';
      logo.style.transform = `translateY(-5px) rotateX(${(-y * 13).toFixed(2)}deg) rotateY(${(x * 17).toFixed(2)}deg)`;
    });
    stage.addEventListener('mouseleave', () => {
      logo.style.transform = '';
      logo.style.animation = '';
    });
  }

  // Map hover/focus preview and click-through to dedicated edition pages.
  const mapData = {
    1: { title: 'The beginning', date: '28 March 2026', venue: '2966 Manyeleti Temba', href: 'event-1.html' },
    2: { title: 'Kota Street Vibes 2.0', date: 'Date to be confirmed', venue: 'Lapologa Resort · Blosplas', href: 'event-2.html' },
    3: { title: 'The next chapter', date: '20 March 2027 · Planned', venue: 'Maphutha-Dichaba Resort · Hammanskraal', href: 'event-3.html' }
  };
  const preview = $('#map-preview');
  $$('.map-pin').forEach(pin => {
    const data = mapData[pin.dataset.event];
    const show = () => {
      $$('.map-pin').forEach(item => item.classList.toggle('is-active', item === pin));
      if (preview) {
        const id = pin.dataset.event;
        preview.innerHTML = `<span class="preview-kicker mono">EDITION / 0${id}</span><strong>${data.title}</strong><span>${data.date}<br>${data.venue}</span>`;
      }
    };
    pin.addEventListener('mouseenter', show);
    pin.addEventListener('focus', show);
    pin.addEventListener('click', () => { window.location.href = data.href; });
  });

  // Trigger route-line progress animation when the map becomes visible.
  const route = $('.route-progress');
  if (route && 'IntersectionObserver' in window && motionOK) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        route.style.animationPlayState = 'running';
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(route);
  }

  // Gallery lightbox with Escape, close button and focus return.
  const galleryButtons = $$('.gallery-item');
  if (galleryButtons.length) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Photo viewer');
    lightbox.innerHTML = '<button class="lightbox-close" type="button" aria-label="Close photo viewer">×</button><img alt="Expanded event photograph">';
    document.body.appendChild(lightbox);
    const image = $('img', lightbox);
    const closeButton = $('.lightbox-close', lightbox);
    let previousFocus = null;
    const close = () => {
      lightbox.classList.remove('is-open');
      image.removeAttribute('src');
      if (previousFocus) previousFocus.focus();
    };
    galleryButtons.forEach(button => button.addEventListener('click', () => {
      if (button.classList.contains('image-placeholder')) return;
      const thumb = $('img', button);
      previousFocus = button;
      image.src = button.dataset.full;
      image.alt = thumb ? thumb.alt : 'Event photograph';
      lightbox.classList.add('is-open');
      closeButton.focus();
    }));
    closeButton.addEventListener('click', close);
    lightbox.addEventListener('click', event => { if (event.target === lightbox) close(); });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && lightbox.classList.contains('is-open')) close();
    });
  }

  // Mark missing gallery images as intentional editable placeholders.
  $$('.gallery-item img').forEach(img => {
    img.addEventListener('error', () => img.closest('.gallery-item')?.classList.add('image-placeholder'));
  });
})();

// Drop down menu for events
function toggleEvents() {
    const menu = document.getElementById("eventsMenu");
    const dropdown = document.querySelector(".events-dropdown");

    menu.classList.toggle("show");
    dropdown.classList.toggle("active");
}

// Close dropdown when clicking outside
document.addEventListener("click", function(event) {
    const dropdown = document.querySelector(".events-dropdown");

    if (!dropdown.contains(event.target)) {
        document.getElementById("eventsMenu").classList.remove("show");
        dropdown.classList.remove("active");
    }
});