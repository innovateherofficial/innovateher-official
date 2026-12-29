// mainland.js

// Controls the Mainland Chapter events carousel.

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('event-carousel');

  if (!carousel) return;

  const slides = [...carousel.querySelectorAll('.event-slide')];
  const dotsWrap = document.getElementById('event-dots');
  const prev = document.getElementById('event-prev');
  const next = document.getElementById('event-next');

  if (!slides.length || !dotsWrap || !prev || !next) return;

  let current = 0;
  let timer;

  // Create one navigation dot for each event slide.
  const dots = slides.map((_, index) => {
    const dot = document.createElement('button');

    dot.type = 'button';
    dot.className = 'event-dot';
    dot.setAttribute('aria-label', `Go to event ${index + 1}`);

    dot.addEventListener('click', () => {
      show(index);
      restart();
    });

    dotsWrap.append(dot);

    return dot;
  });

  // Display the selected slide and update its navigation dot.
  function show(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === current);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
  }

  // Restart automatic rotation.
  function restart() {
    clearInterval(timer);

    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      timer = setInterval(() => {
        show(current + 1);
      }, 6000);
    }
  }

  // Previous and next buttons.
  prev.addEventListener('click', () => {
    show(current - 1);
    restart();
  });

  next.addEventListener('click', () => {
    show(current + 1);
    restart();
  });

  // Pause automatic rotation while someone is interacting.
  carousel.addEventListener('mouseenter', () => clearInterval(timer));
  carousel.addEventListener('mouseleave', restart);
  carousel.addEventListener('focusin', () => clearInterval(timer));
  carousel.addEventListener('focusout', restart);

  show(0);
  restart();
});
