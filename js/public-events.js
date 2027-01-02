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
    const ageRange = event.age_min != null && event.age_max != null
      ? `Ages ${event.age_min}–${event.age_max}`
      : event.age_min != null ? `Ages ${event.age_min}+` : "";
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
            <div class="meta-row"><span class="meta-label">Date</span><span class="meta-value">${escapeHTML(formatDate(event.event_date))}</span></div>
            ${time ? `<div class="meta-row"><span class="meta-label">Time</span><span class="meta-value">${escapeHTML(time)}</span></div>` : ""}
            ${ageRange ? `<div class="meta-row"><span class="meta-label">Ages</span><span class="meta-value">${escapeHTML(ageRange.replace(/^Ages\\s*/, ""))}</span></div>` : ""}
            ${event.spots_available != null ? `<div class="meta-row"><span class="meta-label">Availability</span><span class="meta-value">${escapeHTML(event.spots_available)} spots</span></div>` : ""}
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
