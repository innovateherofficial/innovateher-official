// Shared chapter event carousel and leadership biography behavior.
document.addEventListener('DOMContentLoaded', () => {
  // Centered leadership biography dialog.
  const bioModal = document.getElementById('bio-modal');
  const bioClose = document.getElementById('bio-close');
  if (bioModal && bioClose) {
    const name = document.getElementById('bio-name');
    const role = document.getElementById('bio-role');
    const description = document.getElementById('bio-description');
    document.querySelectorAll('.leader-card [data-name]').forEach(button => {
      button.addEventListener('click', () => {
        name.textContent = button.dataset.name || '';
        role.textContent = button.dataset.role || '';
        description.textContent = button.dataset.bio || '';
        bioModal.showModal();
      });
    });
    bioClose.addEventListener('click', () => bioModal.close());
    bioModal.addEventListener('click', event => {
      if (event.target === bioModal) bioModal.close();
    });
  }

  // Two-card desktop carousel, one-card mobile carousel.
  const carousel = document.querySelector('.event-carousel, .slideshow');
  if (!carousel) return;
  const track = carousel.querySelector('.event-track');
  const slides = Array.from(track ? track.querySelectorAll('.event-slide') : []);
  if (!track || slides.length < 2) return;

  // Mainland/EHT place controls just outside the clipped carousel viewport.
  const dotsWrap = document.querySelector('.event-dots, .slide-dots');
  const prev = document.getElementById('event-prev') || document.getElementById('prev-slide');
  const next = document.getElementById('event-next') || document.getElementById('next-slide');
  if (!dotsWrap || !prev || !next) return;

  let current = 0;
  let timer = null;
  let visible = window.matchMedia('(max-width: 640px)').matches ? 1 : 2;
  let maxStart = Math.max(0, slides.length - visible);

  function buildDots() {
    dotsWrap.innerHTML = '';
    maxStart = Math.max(0, slides.length - visible);
    for (let i = 0; i <= maxStart; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = dotsWrap.classList.contains('slide-dots') ? 'slide-dot' : 'event-dot';
      dot.setAttribute('aria-label', 'Show event cards starting at position ' + (i + 1));
      dot.addEventListener('click', () => { show(i); restart(); });
      dotsWrap.appendChild(dot);
    }
  }

  function show(index) {
    current = (index + maxStart + 1) % (maxStart + 1);
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
    const step = slides[0].getBoundingClientRect().width + gap;
    track.style.transform = 'translate3d(' + (-current * step) + 'px, 0, 0)';
    slides.forEach((slide, i) => {
      slide.setAttribute('aria-hidden', (i < current || i >= current + visible) ? 'true' : 'false');
    });
    Array.from(dotsWrap.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
      dot.setAttribute('aria-current', i === current ? 'true' : 'false');
    });
  }

  function stop() { if (timer) clearInterval(timer); timer = null; }
  function restart() {
    stop();
    if (maxStart > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => show(current === maxStart ? 0 : current + 1), 5000);
    }
  }

  prev.addEventListener('click', () => { show(current === 0 ? maxStart : current - 1); restart(); });
  next.addEventListener('click', () => { show(current === maxStart ? 0 : current + 1); restart(); });
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', restart);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', event => {
    if (!carousel.contains(event.relatedTarget)) restart();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      const nextVisible = window.matchMedia('(max-width: 640px)').matches ? 1 : 2;
      if (nextVisible !== visible) {
        visible = nextVisible;
        current = 0;
        buildDots();
      }
      show(current);
      restart();
    }, 120);
  });

  buildDots();
  show(0);
  restart();
});
