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
      </tr>`).join("") : '<tr><td colspan="5" class="table-empty">No chapters yet. Add your first chapter above.</td></tr>';
  }

  async function loadLeaderAssignments() {
    const userSelect = document.getElementById("leaderUserId");
    const chapterSelect = document.getElementById("leaderChapterId");
    const assignmentsBody = document.getElementById("leaderAssignmentsBody");
    const [profilesResult, membershipsResult, chaptersResult] = await Promise.all([
      client.from("profiles").select("id,full_name,email,is_founder").order("full_name", {ascending:true}),
      client.from("chapter_memberships").select("id,user_id,chapter_id,role,created_at").eq("role", "chapter_leader").order("created_at", {ascending:false}),
      client.from("chapters").select("id,name,country,state,city,status").order("name", {ascending:true})
    ]);

    if (profilesResult.error) throw profilesResult.error;
    if (membershipsResult.error) throw membershipsResult.error;
    if (chaptersResult.error) throw chaptersResult.error;

    const profiles = profilesResult.data || [];
    const memberships = membershipsResult.data || [];
    const chapters = chaptersResult.data || [];
    const profileById = Object.fromEntries(profiles.map(profile => [profile.id, profile]));
    const chapterById = Object.fromEntries(chapters.map(chapter => [chapter.id, chapter]));
    const assignedUserIds = new Set(memberships.map(item => item.user_id));
    const availableProfiles = profiles.filter(profile => !profile.is_founder && !assignedUserIds.has(profile.id));
    const activeChapters = chapters.filter(chapter => chapter.status === "active");

    userSelect.innerHTML = '<option value="">Choose an account…</option>' + availableProfiles.map(profile => {
      const label = profile.full_name || profile.email || `Account ${profile.id.slice(0, 8)}`;
      const detail = profile.full_name && profile.email ? ` — ${profile.email}` : "";
      return `<option value="${escapeHTML(profile.id)}">${escapeHTML(label + detail)}</option>`;
    }).join("");
    chapterSelect.innerHTML = '<option value="">Choose a chapter…</option>' + activeChapters.map(chapter =>
      `<option value="${escapeHTML(chapter.id)}">${escapeHTML(chapter.name)} — ${escapeHTML([chapter.city, chapter.state].filter(Boolean).join(", "))}</option>`
    ).join("");

    userSelect.disabled = availableProfiles.length === 0;
    chapterSelect.disabled = activeChapters.length === 0;
    document.getElementById("assignLeaderButton").disabled = availableProfiles.length === 0 || activeChapters.length === 0;

    if (!availableProfiles.length) {
      userSelect.innerHTML = '<option value="">No unassigned leader accounts available</option>';
    }
    if (!activeChapters.length) {
      chapterSelect.innerHTML = '<option value="">No active chapters available</option>';
    }

    assignmentsBody.innerHTML = memberships.length ? memberships.map(membership => {
      const profile = profileById[membership.user_id];
      const chapter = chapterById[membership.chapter_id];
      const leaderName = profile?.full_name || "Name not provided";
      const email = profile?.email || "Email unavailable";
      const chapterName = chapter?.name || "Chapter unavailable";
      return `<tr>
        <td><strong>${escapeHTML(leaderName)}</strong></td>
        <td>${escapeHTML(email)}</td>
        <td>${escapeHTML(chapterName)}</td>
        <td><button class="btn btn-secondary leader-remove-button" data-membership-id="${escapeHTML(membership.id)}" type="button">Remove access</button></td>
      </tr>`;
    }).join("") : '<tr><td colspan="4" class="table-empty">No chapter leaders have been assigned yet.</td></tr>';
  }

  document.getElementById("leaderAssignmentForm").addEventListener("submit", async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const userId = form.elements.user_id.value;
    const chapterId = form.elements.chapter_id.value;
    if (!userId || !chapterId) return;

    const button = document.getElementById("assignLeaderButton");
    button.disabled = true;
    button.textContent = "Assigning…";
    try {
      const {data, error} = await client.from("chapter_memberships")
        .insert({user_id:userId, chapter_id:chapterId, role:"chapter_leader"})
        .select("id")
        .maybeSingle();
      if (error) {
        if (error.code === "23505") throw new Error("This account already has a chapter assignment. Remove its current access before assigning it elsewhere.");
        throw error;
      }
      if (!data) throw new Error("The assignment could not be confirmed. Refresh and check the assignments list.");
      form.reset();
      auth.showMessage(message, "Chapter leader access assigned successfully.", false);
      await loadLeaderAssignments();
    } catch (error) {
      auth.showMessage(message, error.message || "Could not assign chapter access.");
    } finally {
      button.textContent = "Assign chapter access";
      button.disabled = document.getElementById("leaderUserId").disabled || document.getElementById("leaderChapterId").disabled;
    }
  });

  document.getElementById("leaderAssignmentsBody").addEventListener("click", async event => {
    const button = event.target.closest(".leader-remove-button");
    if (!button) return;
    const membershipId = button.dataset.membershipId;
    if (!membershipId || !window.confirm("Remove this person's chapter leader access? They will no longer be able to open the chapter portal.")) return;

    button.disabled = true;
    button.textContent = "Removing…";
    try {
      const {data, error} = await client.from("chapter_memberships")
        .delete()
        .eq("id", membershipId)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("No assignment was removed. Refresh and check that you still have international leadership access.");
      auth.showMessage(message, "Chapter leader access removed.", false);
      await loadLeaderAssignments();
    } catch (error) {
      auth.showMessage(message, error.message || "Could not remove chapter access.");
      button.disabled = false;
      button.textContent = "Remove access";
    }
  });

  async function loadEvents() {
    const filter = document.getElementById("eventStatusFilter").value;
    let query = client.from("events")
      .select("id,chapter_id,title,description,event_date,start_time,end_time,city,state,country,status,review_notes,reviewed_at,created_at")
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
          ${event.review_notes ? `<p class="event-review-note"><strong>Review feedback:</strong> ${escapeHTML(event.review_notes)}</p>` : ""}
        </div>
        <div class="event-card-actions">
          ${event.status === "pending" ? `
            <button class="btn btn-primary event-action" data-status="approved" type="button">Approve</button>
            <button class="btn btn-secondary event-action" data-status="changes_requested" type="button">Request changes</button>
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

  const eventReviewDialog = document.getElementById("eventReviewDialog");
  const eventReviewForm = document.getElementById("eventReviewForm");
  let reviewTarget = null;

  function closeEventReviewDialog() {
    eventReviewDialog.close();
    eventReviewForm.reset();
    reviewTarget = null;
  }

  document.getElementById("eventReviewClose").addEventListener("click", closeEventReviewDialog);
  document.getElementById("eventReviewCancel").addEventListener("click", closeEventReviewDialog);

  eventReviewForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (!reviewTarget) return;
    const notes = eventReviewForm.elements.review_notes.value.trim();
    if (!notes) {
      eventReviewForm.elements.review_notes.focus();
      return;
    }

    const {eventId, nextStatus, button} = reviewTarget;
    const submitButton = document.getElementById("eventReviewSubmit");
    submitButton.disabled = true;
    submitButton.textContent = nextStatus === "changes_requested" ? "Sending request…" : "Rejecting…";
    try {
      const {data, error} = await client.from("events")
        .update({status:nextStatus, review_notes:notes, reviewed_by:founderUser.id, reviewed_at:new Date().toISOString()})
        .eq("id", eventId)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("The event was not updated. Refresh and confirm you still have international leadership access.");
      closeEventReviewDialog();
      auth.showMessage(message, nextStatus === "changes_requested" ? "Changes requested. Your feedback has been sent to the chapter leader." : "Event rejected. Your feedback has been sent to the chapter leader.", false);
      await Promise.all([loadEvents(), loadOverview()]);
    } catch (error) {
      auth.showMessage(message, error.message || "Could not update this event.");
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = "Send feedback";
      if (button?.isConnected) button.disabled = false;
    }
  });

  eventsList.addEventListener("click", async event => {
    const button = event.target.closest(".event-action");
    if (!button) return;
    const card = button.closest("[data-event-id]");
    const eventId = card?.dataset.eventId;
    const nextStatus = button.dataset.status;
    if (!eventId || !["approved","rejected","changes_requested"].includes(nextStatus)) return;

    if (nextStatus !== "approved") {
      reviewTarget = {eventId, nextStatus, button};
      const isChangeRequest = nextStatus === "changes_requested";
      document.getElementById("eventReviewTitle").textContent = isChangeRequest ? "Request event changes" : "Reject event submission";
      document.getElementById("eventReviewPrompt").textContent = isChangeRequest
        ? "Tell the chapter leader exactly what needs to be updated before this event can be approved."
        : "Explain why this submission cannot move forward. The chapter leader will receive your feedback.";
      document.getElementById("eventReviewSubmit").textContent = isChangeRequest ? "Send change request" : "Confirm rejection";
      eventReviewDialog.showModal();
      document.getElementById("eventReviewNotes").focus();
      return;
    }

    if (!window.confirm("Approve this event? It will become visible as an approved event.")) return;
    button.disabled = true;
    button.textContent = "Approving…";
    try {
      const {data, error} = await client.from("events")
        .update({status:"approved", review_notes:null, reviewed_by:founderUser.id, reviewed_at:new Date().toISOString()})
        .eq("id", eventId)
        .select("id")
        .maybeSingle();
      if (error) throw error;
      if (!data) throw new Error("The event was not updated. Refresh and confirm you still have international leadership access.");
      auth.showMessage(message, "Event approved and marked ready for publication.", false);
      await Promise.all([loadEvents(), loadOverview()]);
    } catch (error) {
      auth.showMessage(message, error.message || "Could not approve this event.");
      button.disabled = false;
      button.textContent = "Approve";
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
      await Promise.all([loadOverview(), loadLeaderAssignments(), loadEvents()]);
    } catch (error) {
      auth.showMessage(message, error.message || "The dashboard could not load.");
    }
  })();
})();