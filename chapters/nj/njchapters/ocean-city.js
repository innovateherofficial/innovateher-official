// =====================================================
// OCEAN CITY CHAPTER
// Handles leadership bios and the events slideshow.
// =====================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------------------------------------------------
  // 1. LEADERSHIP BIO MODAL
  // ---------------------------------------------------

  const bioModal = document.getElementById('bio-modal');
  const bioClose = document.getElementById('bio-close');

  const bioName = document.getElementById('bio-name');
  const bioRole = document.getElementById('bio-role');
  const bioDescription = document.getElementById('bio-description');

  const bioButtons = document.querySelectorAll('.leader-card button');

  if (bioModal && bioClose) {

    bioButtons.forEach(button => {

      button.addEventListener('click', () => {

        bioName.textContent = button.dataset.name;
        bioRole.textContent = button.dataset.role;
        bioDescription.textContent = button.dataset.bio;

        bioModal.showModal();

      });

    });

    // Close the modal with its close button.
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

  const slideshow = document.getElementById('events-slideshow');

  if (!slideshow) return;

  const slides = slideshow.querySelectorAll('.event-slide');
  const dots = slideshow.querySelectorAll('.slide-dot');

  const previousButton = document.getElementById('prev-slide');
  const nextButton = document.getElementById('next-slide');

  if (
    !slides.length ||
    !dots.length ||
    !previousButton ||
    !nextButton
  ) {
    return;
  }

  let currentSlide = 0;
  let slideshowTimer;


  // Display the selected event.
  function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle('active', i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
      dot.setAttribute(
        'aria-current',
        i === currentSlide ? 'true' : 'false'
      );
    });

  }


  // Move to the next event.
  function nextSlide() {
    showSlide(currentSlide + 1);
  }


  // Move to the previous event.
  function previousSlide() {
    showSlide(currentSlide - 1);
  }


  // Stop automatic rotation.
  function stopSlideshow() {
    clearInterval(slideshowTimer);
  }


  // Start or restart automatic rotation.
  function startSlideshow() {

    stopSlideshow();

    if (
      !window.matchMedia(
        '(prefers-reduced-motion: reduce)'
      ).matches
    ) {
      slideshowTimer = setInterval(nextSlide, 5000);
    }

  }


  // ---------------------------------------------------
  // 3. SLIDESHOW BUTTONS
  // ---------------------------------------------------

  nextButton.addEventListener('click', () => {
    nextSlide();
    startSlideshow();
  });

  previousButton.addEventListener('click', () => {
    previousSlide();
    startSlideshow();
  });


  // ---------------------------------------------------
  // 4. SLIDESHOW NAVIGATION DOTS
  // ---------------------------------------------------

  dots.forEach((dot, index) => {

    dot.addEventListener('click', () => {
      showSlide(index);
      startSlideshow();
    });

  });


  // ---------------------------------------------------
  // 5. PAUSE WHILE THE USER INTERACTS
  // ---------------------------------------------------

  slideshow.addEventListener('mouseenter', stopSlideshow);
  slideshow.addEventListener('mouseleave', startSlideshow);

  slideshow.addEventListener('focusin', stopSlideshow);
  slideshow.addEventListener('focusout', startSlideshow);


  // Start on the first slide.
  showSlide(0);
  startSlideshow();

});
