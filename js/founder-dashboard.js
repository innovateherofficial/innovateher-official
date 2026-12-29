(() => {
  const auth = window.InnovateHERAuth;
  if (!auth?.client) {
    window.location.replace("founder-login.html?error=connection");
    return;
  }

  const client = auth.client;
  const message = document.getElementById("dashboardMessage");
  const chaptersBody = document.getElementById("chaptersTableBody");
  const eventsList = document.getElementById("eventsList");
  let founderUser = null;
  let currentChapters = [];

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const formatDate = value => value
    ? new Date(value + (value.length === 10 ? "T00:00:00" : "")).toLocaleDateString(undefined, {month:"short",day:"numeric",year:"numeric"})
    : "—";

  async function loadOverview() {
    const [chaptersResult, pendingResult] = await Promise.all([
      client.from("chapters").select("id,name,country,state,city,status,created_at").order("created_at", {ascending:false}),
      client.from("events").select("id", {count:"exact",head:true}).eq("status","pending")
    ]);

    if (chaptersResult.error) throw chaptersResult.error;
    if (pendingResult.error) throw pendingResult.error;

    const chapters = chaptersResult.data || [];
    currentChapters = chapters;
    document.getElementById("activeChapterCount").textContent = chapters.filter(c => c.status === "active").length;
    document.getElementById("totalChapterCount").textContent = chapters.length;
    document.getElementById("pendingEventCount").textContent = pendingResult.count ?? 0;

    chaptersBody.innerHTML = chapters.length ? chapters.map(chapter => `
      <tr>
        <td><strong>${escapeHTML(chapter.name)}</strong></td>
        <td>${escapeHTML([chapter.city, chapter.state, chapter.country].filter(Boolean).join(", "))}</td>
        <td><span class="status-pill status-${escapeHTML(chapter.status)}">${escapeHTML(chapter.status)}</span></td>
        <td>${formatDate(chapter.created_at)}</td>
        <td><button class="btn btn-secondary chapter-edit-button" data-chapter-id="${escapeHTML(chapter.id)}" type="button">Edit</button></td>
      </tr>`).join("") : '<tr><td colspan="4" class="table-empty">No chapters yet. Add your first chapter above.</td></tr>';
  }

  async function loadEvents() {
    const filter = document.getElementById("eventStatusFilter").value;
    let query = client.from("events")
      .select("id,chapter_id,title,description,event_date,start_time,end_time,city,state,country,status,created_at")
      .order("event_date", {ascending:true});

    if (filter !== "all") query = query.eq("status", filter);
    const {data, error} = await query;
    if (error) throw error;

    const events = data || [];
    if (!events.length) {
      eventsList.innerHTML = '<p class="table-empty">No events found for this filter.</p>';
      return;
    }

    const chapterIds = [...new Set(events.map(event => event.chapter_id))];
    const {data: chapters, error: chapterError} = await client.from("chapters").select("id,name").in("id", chapterIds);
    if (chapterError) throw chapterError;
    const chapterNames = Object.fromEntries((chapters || []).map(chapter => [chapter.id, chapter.name]));

    eventsList.innerHTML = events.map(event => `
      <article class="founder-event-card" data-event-id="${escapeHTML(event.id)}">
        <div class="event-card-main">
          <div class="event-card-meta"><span class="status-pill status-${escapeHTML(event.status)}">${escapeHTML(event.status)}</span><span>${formatDate(event.event_date)}</span></div>
          <h3>${escapeHTML(event.title)}</h3>
          <p class="event-card-chapter">${escapeHTML(chapterNames[event.chapter_id] || "Chapter")} · ${escapeHTML([event.city,event.state,event.country].filter(Boolean).join(", "))}</p>
          <p class="event-card-description">${escapeHTML(event.description || "")}</p>
        </div>
        <div class="event-card-actions">
          ${event.status === "pending" ? `
            <button class="btn btn-primary event-action" data-status="approved" type="button">Approve</button>
            <button class="btn btn-secondary event-action" data-status="rejected" type="button">Reject</button>
          ` : ""}
          ${event.status === "approved" ? '<span class="event-approved-note">Visible as an approved event</span>' : ""}
        </div>
      </article>`).join("");
  }

  chaptersBody.addEventListener("click", event => {
    const button = event.target.closest(".chapter-edit-button");
    if (!button) return;
    const chapter = currentChapters.find(item => item.id === button.dataset.chapterId);
    if (!chapter) {
      auth.showMessage(message, "That chapter could not be found. Refresh the dashboard and try again.");
      return;
    }
    const form = document.getElementById("chapterEditForm");
    const dialog = document.getElementById("chapterEditDialog");
    for (const field of ["name", "country", "state", "city", "description", "status"]) {
      form.elements[field].value = chapter[field] ?? "";
    }
    dialog.dataset.chapterId = chapter.id;
    dialog.showModal();
  });

  document.getElementById("chapterEditForm").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const dialog = document.getElementById("chapterEditDialog");
    const chapterId = dialog.dataset.chapterId;
    if (!chapterId) return;
    const values = Object.fromEntries(new FormData(form).entries());
    values.name = values.name.trim();
    values.country = values.country.trim();
    values.state = values.state.trim() || null;
    values.city = values.city.trim();
    values.description = values.description.trim() || null;
    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Saving…";
    try {
      const {data, error} = await client.from("chapters")
        .update(values).eq("id", chapterId).select("id").maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("No chapter was updated. Refresh and confirm you still have founder access.");
      dialog.close();
      auth.showMessage(message, "Chapter changes saved successfully.", false);
      await loadOverview();
    } catch (error) {
      auth.showMessage(message, error.message || "Could not save chapter changes.");
    } finally {
      button.disabled = false;
      button.textContent = "Save changes";
    }
  });

  document.getElementById("chapterEditCancel").addEventListener("click", () => {
    document.getElementById("chapterEditDialog").close();
  });
  document.getElementById("chapterEditCancelSecondary").addEventListener("click", () => {
    document.getElementById("chapterEditDialog").close();
  });

  document.getElementById("chapterForm").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    values.name = values.name.trim();
    values.country = values.country.trim();
    values.state = values.state.trim() || null;
    values.city = values.city.trim();
    values.description = values.description.trim() || null;

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    button.textContent = "Creating…";
    try {
      const {error} = await client.from("chapters").insert(values);
      if (error) throw error;
      form.reset();
      form.elements.country.value = "United States";
      auth.showMessage(message, "Chapter created successfully.", false);
      await loadOverview();
    } catch (error) {
      auth.showMessage(message, error.message || "Could not create the chapter.");
    } finally {
      button.disabled = false;
      button.textContent = "Create chapter";
    }
  });

  document.getElementById("eventStatusFilter").addEventListener("change", async () => {
    try { await loadEvents(); }
    catch (error) { auth.showMessage(message, error.message || "Could not load events."); }
  });

  eventsList.addEventListener("click", async event => {
    const button = event.target.closest(".event-action");
    if (!button) return;
    const card = button.closest("[data-event-id]");
    const eventId = card?.dataset.eventId;
    const nextStatus = button.dataset.status;
    if (!eventId || !["approved","rejected"].includes(nextStatus)) return;

    button.disabled = true;
    button.textContent = nextStatus === "approved" ? "Approving…" : "Rejecting…";
    const {error} = await client.from("events")
      .update({status:nextStatus, reviewed_by:founderUser.id})
      .eq("id", eventId);
    if (error) {
      auth.showMessage(message, error.message || "Could not update this event.");
      button.disabled = false;
      button.textContent = nextStatus === "approved" ? "Approve" : "Reject";
      return;
    }

    auth.showMessage(message, `Event ${nextStatus}.`, false);
    try {
      await Promise.all([loadEvents(), loadOverview()]);
    } catch (loadError) {
      auth.showMessage(message, loadError.message || "The event was updated, but the dashboard could not refresh.");
    }
  });

  document.getElementById("signOutButton").addEventListener("click", async () => {
    await client.auth.signOut();
    window.location.replace("founder-login.html");
  });

  (async () => {
    try {
      const access = await auth.requireFounder();
      if (!access) return;
      founderUser = access.session.user;
      document.getElementById("founderIdentity").textContent = access.profile.full_name || "Founder";
      await Promise.all([loadOverview(), loadEvents()]);
    } catch (error) {
      auth.showMessage(message, error.message || "The dashboard could not load.");
    }
  })();
})();