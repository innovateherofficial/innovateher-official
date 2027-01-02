// Public InnovateHER events — only approved, upcoming submissions are displayed.
(() => {
  const grid = document.getElementById("events-grid");
  const emptyState = document.getElementById("events-empty");
  const resultsCount = document.getElementById("events-results-count");
  const client = window.innovateHerSupabase;
  const controls = {
    search: document.getElementById("event-search"),
    location: document.getElementById("event-location"),
    date: document.getElementById("event-date-filter"),
    category: document.getElementById("event-category-filter"),
    sort: document.getElementById("event-sort")
  };
  let allEvents = [];

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[char]);

  function localDateString(date = new Date()) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  function formatDate(value) {
    const [year, month, day] = value.split("-").map(Number);
    return new Date(year, month - 1, day).toLocaleDateString(undefined, {
      weekday:"long", month:"long", day:"numeric", year:"numeric"
    });
  }

  function formatTime(value) {
    if (!value) return "";
    const [hourText, minuteText] = value.split(":");
    const hour = Number(hourText);
    const suffix = hour >= 12 ? "PM" : "AM";
    return `${hour % 12 || 12}:${minuteText} ${suffix}`;
  }

  function categorySlug(value) {
    const normalized = String(value || "workshop").trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    if (normalized.includes("info")) return "info-session";
    if (normalized.includes("conference")) return "conference";
    if (normalized.includes("showcase")) return "showcase";
    return "workshop";
  }

  function safeRegistrationUrl(value) {
    if (!value) return null;
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : null;
    } catch {
      return null;
    }
  }

  function renderEvent(event) {
    const category = categorySlug(event.event_type);
    const location = [event.city, event.state].filter(Boolean).join(", ");
    const time = [formatTime(event.start_time), formatTime(event.end_time)].filter(Boolean).join(" – ");
    const registrationUrl = safeRegistrationUrl(event.registration_url);
    const description = String(event.description || "").trim();
    const usefulDescription = description.length >= 35 ? `<p>${escapeHTML(description)}</p>` : "";

    return `
      <div class="event-card-link" data-event-category="${category}">
        <article class="event-card">
          <div class="top-row">
            <span class="tag">${escapeHTML(event.event_type || "Workshop")}</span>
            <span class="location">${escapeHTML(location || "Location to be announced")}</span>
          </div>
          <h3>${escapeHTML(event.title)}</h3>
          ${usefulDescription}
          <div class="event-meta">
            <div class="meta-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
              ${escapeHTML(formatDate(event.event_date))}
            </div>
            ${time ? `<div class="meta-row"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${escapeHTML(time)}</div>` : ""}
            <div class="meta-row">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              ${event.age_min != null && event.age_max != null ? `Ages ${escapeHTML(event.age_min)}–${escapeHTML(event.age_max)}` : event.age_min != null ? `Ages ${escapeHTML(event.age_min)}+` : "All ages"}
            </div>
            ${event.spots_available != null ? `<div class="meta-row"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>${escapeHTML(event.spots_available)} spots available</div>` : ""}
          </div>
          ${registrationUrl ? `<a class="btn btn-primary event-register-link" href="${escapeHTML(registrationUrl)}" target="_blank" rel="noopener noreferrer">Register</a>` : ""}
        </article>
      </div>`;
  }

  function renderFilteredEvents() {
    const searchTerm = controls.search.value.trim().toLowerCase();
    const locationTerm = controls.location.value.trim().toLowerCase();
    const category = controls.category.value;
    const dateWindow = controls.date.value;
    const today = localDateString();
    const lastDate = dateWindow === "any" ? null : new Date();
    if (lastDate) lastDate.setDate(lastDate.getDate() + Number(dateWindow));
    const lastDateString = lastDate ? localDateString(lastDate) : null;

    let visibleEvents = allEvents.filter(event => {
      const searchableText = [event.title, event.description, event.event_type, event.city, event.state, event.country]
        .filter(Boolean).join(" ").toLowerCase();
      const locationText = [event.city, event.state, event.country].filter(Boolean).join(" ").toLowerCase();
      const matchesSearch = !searchTerm || searchableText.includes(searchTerm);
      const matchesLocation = !locationTerm || locationText.includes(locationTerm);
      const matchesCategory = category === "all" || categorySlug(event.event_type) === category;
      const matchesDate = !lastDateString || (event.event_date >= today && event.event_date <= lastDateString);
      return matchesSearch && matchesLocation && matchesCategory && matchesDate;
    });

    if (controls.sort.value === "latest") {
      visibleEvents.sort((a,b) => b.event_date.localeCompare(a.event_date) || String(b.start_time || "").localeCompare(String(a.start_time || "")));
    } else if (controls.sort.value === "az") {
      visibleEvents.sort((a,b) => String(a.title || "").localeCompare(String(b.title || "")));
    } else {
      visibleEvents.sort((a,b) => a.event_date.localeCompare(b.event_date) || String(a.start_time || "").localeCompare(String(b.start_time || "")));
    }

    grid.innerHTML = visibleEvents.length
      ? visibleEvents.map(renderEvent).join("")
      : "";
    emptyState.hidden = visibleEvents.length > 0;
    resultsCount.textContent = `${visibleEvents.length} ${visibleEvents.length === 1 ? "event" : "events"} found`;
  }

  async function loadPublicEvents() {
    if (!client) {
      grid.innerHTML = '<p class="events-loading">Events are temporarily unavailable. Please check back soon.</p>';
      return;
    }

    try {
      const {data, error} = await client.from("events")
        .select("id,title,description,event_type,event_date,start_time,end_time,city,state,country,age_min,age_max,spots_available,registration_url")
        .eq("status", "approved")
        .gte("event_date", localDateString())
        .order("event_date", {ascending:true})
        .order("start_time", {ascending:true});

      if (error) throw error;
      allEvents = data || [];
      renderFilteredEvents();
    } catch (error) {
      console.error("Could not load public InnovateHER events:", error);
      grid.innerHTML = '<p class="events-loading">We could not load events right now. Please try again soon.</p>';
      resultsCount.textContent = "";
    }
  }

  Object.values(controls).forEach(control => {
    control.addEventListener("input", renderFilteredEvents);
    control.addEventListener("change", renderFilteredEvents);
  });

  loadPublicEvents();
})();
