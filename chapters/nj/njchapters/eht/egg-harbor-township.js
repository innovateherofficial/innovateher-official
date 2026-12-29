// =====================================================
// EGG HARBOR TOWNSHIP CHAPTER
// Handles leadership bios and the events slideshow.
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------
  // 1. LEADERSHIP BIO POP-UP
  // ---------------------------------------------------

  const bioModal = document.getElementById('bio-modal');
  const bioClose = document.getElementById('bio-close');

  const bioName = document.getElementById('bio-name');
  const bioRole = document.getElementById('bio-role');
  const bioDescription = document.getElementById('bio-description');

  const bioButtons = document.querySelectorAll('.bio-trigger');

  if (bioModal && bioClose) {

    bioButtons.forEach(button => {
      button.addEventListener('click', () => {

        bioName.textContent = button.dataset.name;
        bioRole.textContent = button.dataset.role;
        bioDescription.textContent = button.dataset.bio;

        bioModal.showModal();

      });
    });

    bioClose.addEventListener('click', () => {
      bioModal.close();
    });

    // Close the modal when the background is clicked.
    bioModal.addEventListener('click', event => {
      if (event.target === bioModal) {
        bioModal.close();
      }
    });

  }


  // ---------------------------------------------------
  // 2. EVENTS SLIDESHOW
  // ---------------------------------------------------

  const slides = Array.from(
    document.querySelectorAll('.event-slide')
  );

  const dotsContainer = document.getElementById('event-dots');
  const carousel = document.getElementById('event-carousel');

  const nextButton = document.getElementById('event-next');
  const previousButton = document.getElementById('event-prev');

  // Stop if the slideshow elements are missing.
  if (
    !slides.length ||
    !dotsContainer ||
    !carousel ||
    !nextButton ||
    !previousButton
  ) {
    return;
  }

  let currentSlide = 0;
  let slideshowTimer;


  // Display a selected event.
  function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });

    Array.from(dotsContainer.children).forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);

      dot.setAttribute(
        'aria-current',
        i === currentSlide ? 'true' : 'false'
      );
    });

  }


  // Create navigation dots.
  slides.forEach((slide, index) => {

    const dot = document.createElement('button');

    dot.className = 'event-dot';
    dot.type = 'button';

    dot.setAttribute(
      'aria-label',
      `Show event ${index + 1}`
    );

    dot.addEventListener('click', () => {
      showSlide(index);
      restartSlideshow();
    });

    dotsContainer.appendChild(dot);

  });


  // Move to the next event.
  function nextSlide() {
    showSlide(currentSlide + 1);
  }


  // Move to the previous event.
  function previousSlide() {
    showSlide(currentSlide - 1);
  }


  // Restart automatic slideshow rotation.
  function restartSlideshow() {

    clearInterval(slideshowTimer);

    if (
      !window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      slideshowTimer = setInterval(nextSlide, 5000);
    }

  }


  // ---------------------------------------------------
  // 3. EVENT BUTTONS
  // ---------------------------------------------------

  nextButton.addEventListener('click', () => {
    nextSlide();
    restartSlideshow();
  });

  previousButton.addEventListener('click', () => {
    previousSlide();
    restartSlideshow();
  });


  // ---------------------------------------------------
  // 4. PAUSE WHEN THE USER INTERACTS
  // ---------------------------------------------------

  carousel.addEventListener('mouseenter', () => {
    clearInterval(slideshowTimer);
  });

  carousel.addEventListener('mouseleave', restartSlideshow);

  carousel.addEventListener('focusin', () => {
    clearInterval(slideshowTimer);
  });

  carousel.addEventListener('focusout', restartSlideshow);


  // Start the slideshow.
  showSlide(0);
  restartSlideshow();

});
