// Mainland chapter page: live approved events and leadership biography behavior.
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

  const carousel = document.getElementById('event-carousel');
  const track = document.getElementById('chapter-event-track');
  const controls = document.getElementById('chapter-event-controls');
  const client = window.innovateHerSupabase;
  if (!carousel || !track) return;

  const chapterId = carousel.dataset.chapterId;
  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, char => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[char]);

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function formatDate(value) {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(undefined, {
      weekday:'long', month:'long', day:'numeric', year:'numeric'
    });
  }

  function formatTime(value) {
    if (!value) return '';
    const [hourText, minuteText] = value.split(':');
    const hour = Number(hourText);
    return `${hour % 12 || 12}:${minuteText} ${hour >= 12 ? 'PM' : 'AM'}`;
  }

  function safeRegistrationUrl(value) {
    if (!value) return '';
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : '';
    } catch {
      return '';
    }
  }

  function eventMarkup(event) {
    const location = [event.city, event.state].filter(Boolean).join(', ');
    const time = [formatTime(event.start_time), formatTime(event.end_time)].filter(Boolean).join(' – ');
    const registrationUrl = safeRegistrationUrl(event.registration_url);
    const ageRange = event.age_min != null && event.age_max != null
      ? `Ages ${escapeHTML(event.age_min)}–${escapeHTML(event.age_max)}`
      : event.age_min != null ? `Ages ${escapeHTML(event.age_min)}+` : 'All ages';
    return `
      <article class="event-slide">
        <div class="event-image">InnovateHER Chapter Event</div>
        <div class="event-content">
          <span class="event-label">${escapeHTML(event.event_type || 'Chapter Event')}</span>
          <h3>${escapeHTML(event.title)}</h3>
          <p>${escapeHTML(event.description || 'Join the Mainland Chapter for this upcoming event.')}</p>
          <p class="chapter-event-details">
            ${escapeHTML(formatDate(event.event_date))}
            ${time ? `<span> · ${escapeHTML(time)}</span>` : ''}
            <br>${escapeHTML(location || 'Location to be announced')}
            <br>${ageRange}
            ${event.spots_available != null ? `<br>${escapeHTML(event.spots_available)} spots available` : ''}
          </p>
          ${registrationUrl ? `<a class="chapter-button" href="${escapeHTML(registrationUrl)}" target="_blank" rel="noopener noreferrer">Register</a>` : ''}
        </div>
      </article>`;
  }

  function showEmptyState(message, heading = 'No Upcoming Events Yet') {
    track.innerHTML = `
      <article class="event-slide active">
        <div class="event-content">
          <span class="event-label">Mainland Chapter</span>
          <h3>${escapeHTML(heading)}</h3>
          <p>${escapeHTML(message)}</p>
        </div>
      </article>`;
    if (controls) controls.hidden = true;
  }

  function initializeCarousel() {
    const slides = Array.from(track.querySelectorAll('.event-slide'));
    const dotsWrap = document.getElementById('event-dots');
    const prev = document.getElementById('event-prev');
    const next = document.getElementById('event-next');
    if (slides.length < 2 || !dotsWrap || !prev || !next) {
      if (controls) controls.hidden = true;
      return;
    }

    if (controls) controls.hidden = false;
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
        dot.className = 'event-dot';
        dot.setAttribute('aria-label', 'Show event cards starting at position ' + (i + 1));
        dot.addEventListener('click', () => { show(i); restart(); });
        dotsWrap.appendChild(dot);
      }
    }

    function show(index) {
      current = (index + maxStart + 1) % (maxStart + 1);
      const styles = getComputedStyle(track);
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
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
  }

  async function loadChapterEvents() {
    if (!client) {
      showEmptyState('Events are temporarily unavailable. Please check back soon.', 'Events Unavailable');
      return;
    }
    try {
      const { data, error } = await client.from('events')
        .select('id,title,description,event_type,event_date,start_time,end_time,city,state,country,age_min,age_max,spots_available,registration_url')
        .eq('chapter_id', chapterId)
        .eq('status', 'approved')
        .gte('event_date', localDateString())
        .order('event_date', { ascending: true })
        .order('start_time', { ascending: true });

      if (error) throw error;
      const events = data || [];
      if (!events.length) {
        showEmptyState('New workshops and activities will appear here as soon as they are approved.');
        return;
      }
      track.innerHTML = events.map(eventMarkup).join('');
      initializeCarousel();
    } catch (error) {
      console.error('Could not load Mainland Chapter events:', error);
      showEmptyState('We could not load events right now. Please check back soon.', 'Events Unavailable');
    }
  }

  loadChapterEvents();
});
