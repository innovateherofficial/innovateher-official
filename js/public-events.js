// Public InnovateHER events — only approved, upcoming submissions are displayed.
(() => {
  const grid = document.getElementById("events-grid");
  const emptyState = document.getElementById("events-empty");
  const client = window.innovateHerSupabase;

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
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minuteText} ${suffix}`;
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
            <div class="meta-row"><span aria-hidden="true">📅</span><span>${escapeHTML(formatDate(event.event_date))}</span></div>
            ${time ? `<div class="meta-row"><span aria-hidden="true">🕒</span><span>${escapeHTML(time)}</span></div>` : ""}
            ${ageRange ? `<div class="meta-row"><span aria-hidden="true">👧</span><span>${escapeHTML(ageRange)}</span></div>` : ""}
            ${event.spots_available != null ? `<div class="meta-row"><span aria-hidden="true">✦</span><span>${escapeHTML(event.spots_available)} spots available</span></div>` : ""}
          </div>
          ${registrationUrl ? `<a class="btn btn-primary event-register-link" href="${escapeHTML(registrationUrl)}" target="_blank" rel="noopener noreferrer">Register</a>` : ""}
        </article>
      </div>`;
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
      const events = data || [];
      grid.innerHTML = events.length
        ? events.map(renderEvent).join("")
        : '<p class="events-loading">No upcoming events just yet — check back soon!</p>';
      if (emptyState) emptyState.style.display = "none";
    } catch (error) {
      console.error("Could not load public InnovateHER events:", error);
      grid.innerHTML = '<p class="events-loading">We could not load events right now. Please try again soon.</p>';
    }
  }

  loadPublicEvents();
})();