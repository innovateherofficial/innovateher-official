// InnovateHER chapter leader authentication and dashboard.
(() => {
  const client = window.innovateHerSupabase;
  const loginForm = document.getElementById("chapterLoginForm");
  const loginMessage = document.getElementById("chapterLoginMessage");
  const portalPage = document.querySelector(".portal-shell");

  function showMessage(element, message, isError = false) {
    if (!element) return;
    element.textContent = message;
    element.hidden = !message;
    element.classList.toggle("is-error", isError);
    element.classList.toggle("is-success", Boolean(message) && !isError);
  }

  function loginErrorMessage() {
    const error = new URLSearchParams(window.location.search).get("error");
    if (error === "unauthorized") return "This account is not assigned to an active chapter. Please contact international leadership.";
    if (error === "multiple") return "This account is assigned to more than one chapter. Please contact international leadership.";
    if (error === "connection") return "The secure sign-in service could not load. Refresh the page and try again.";
    return "";
  }

  async function getChapterAccess() {
    if (!client) throw new Error("The secure sign-in service could not load.");
    const { data: { user }, error: userError } = await client.auth.getUser();
    if (userError || !user) throw new Error("Please sign in to continue.");
    const { data: memberships, error: membershipError } = await client
      .from("chapter_memberships").select("chapter_id").eq("user_id", user.id)
      .eq("role", "chapter_leader").limit(2);
    if (membershipError) throw new Error("We couldn't verify your chapter access. Please try again.");
    if (!memberships?.length) throw new Error("This account is not assigned to a chapter.");
    if (memberships.length > 1) throw new Error("This account is assigned to more than one chapter.");
    const { data: chapter, error: chapterError } = await client.from("chapters")
      .select("id,name,country,state,city,description,status,meeting_location,contact_email,contact_phone,website_url,instagram_url")
      .eq("id", memberships[0].chapter_id).maybeSingle();
    if (chapterError || !chapter || chapter.status !== "active") {
      throw new Error("Your chapter is not currently active or could not be found. Please contact international leadership.");
    }
    return { user, chapter };
  }

  if (loginForm) {
    showMessage(loginMessage, loginErrorMessage(), Boolean(loginErrorMessage()));
    if (!client) { showMessage(loginMessage, "Sign-in is temporarily unavailable. Please refresh the page.", true); return; }
    loginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const button = loginForm.querySelector('button[type="submit"]');
      button.disabled = true;
      button.textContent = "Signing in…";
      showMessage(loginMessage, "");
      try {
        const { error } = await client.auth.signInWithPassword({
          email: loginForm.elements.email.value.trim(),
          password: loginForm.elements.password.value
        });
        if (error) throw new Error("We couldn't sign you in. Check your email and password and try again.");
        await getChapterAccess();
        window.location.replace("chapter-portal.html");
      } catch (error) {
        await client.auth.signOut();
        showMessage(loginMessage, error.message || "We couldn't verify your chapter access.", true);
        button.disabled = false;
        button.textContent = "Sign in";
      }
    });
  }

  if (!portalPage) return;
  if (!client) { window.location.replace("chapter-login.html?error=connection"); return; }

  const signOutButton = document.getElementById("chapterSignOutButton");
  const sidebar = document.getElementById("portalSidebar");
  const scrim = document.getElementById("sidebarScrim");
  let currentUser = null;
  let currentChapter = null;

  function closeSidebar() {
    sidebar?.classList.remove("is-open");
    scrim?.classList.remove("is-visible");
  }

  function openSection(name) {
    document.querySelectorAll(".portal-panel").forEach(panel => {
      panel.classList.toggle("is-visible", panel.id === `section-${name}`);
    });
    document.querySelectorAll(".side-nav-link").forEach(link => {
      link.classList.toggle("is-active", link.dataset.section === name);
    });
    closeSidebar();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-section]").forEach(control => {
    control.addEventListener("click", () => openSection(control.dataset.section));
  });
  document.getElementById("sidebarToggle")?.addEventListener("click", () => {
    sidebar?.classList.add("is-open");
    scrim?.classList.add("is-visible");
  });
  scrim?.addEventListener("click", closeSidebar);

  signOutButton?.addEventListener("click", async () => {
    signOutButton.disabled = true;
    signOutButton.textContent = "Signing out…";
    await client.auth.signOut();
    window.location.replace("chapter-login.html");
  });

  function setValue(form, name, value) {
    const field = form.elements.namedItem(name);
    if (field) field.value = value || "";
  }

  function fillProfile(chapter) {
    const form = document.getElementById("profileForm");
    ["description","meeting_location","contact_email","contact_phone","website_url","instagram_url"]
      .forEach(name => setValue(form, name, chapter[name]));
    document.getElementById("profileChapterName").textContent = chapter.name;
    document.getElementById("lockedChapterLocation").textContent =
      [chapter.city, chapter.state, chapter.country].filter(Boolean).join(", ");
  }

  let editingEventId = null;

  async function loadEvents() {
    const list = document.getElementById("eventsList");
    list.replaceChildren();
    const { data, error } = await client.from("events")
      .select("id,title,description,event_date,start_time,end_time,status,city,state,event_type,age_min,age_max,spots_available,registration_url,review_notes")
      .eq("chapter_id", currentChapter.id)
      .order("event_date", { ascending: false });
    if (error) {
      const p = document.createElement("p");
      p.className = "portal-muted";
      p.textContent = "We couldn't load your event submissions. Please refresh and try again.";
      list.append(p);
      return null;
    }
    if (!data?.length) {
      const p = document.createElement("p");
      p.className = "portal-muted";
      p.textContent = "No events submitted yet. Your chapter's submissions will appear here.";
      list.append(p);
    } else {
      data.forEach(item => {
        const row = document.createElement("article");
        row.className = "event-row";
        const details = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = item.title;
        const meta = document.createElement("p");
        const date = new Date(`${item.event_date}T00:00:00`);
        meta.textContent = `${date.toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})}${item.start_time ? " · " + item.start_time.slice(0,5) : ""} · ${[item.city,item.state].filter(Boolean).join(", ")}`;
        details.append(title, meta);
        const status = document.createElement("span");
        status.className = `event-status ${String(item.status).toLowerCase()}`;
        status.textContent = item.status;
        row.append(details, status);
        if (item.review_notes) {
          const feedback = document.createElement("p");
          feedback.className = "event-review-feedback";
          feedback.textContent = `International Leadership feedback: ${item.review_notes}`;
          row.append(feedback);
        }
        if (["changes_requested", "rejected"].includes(item.status)) {
          const edit = document.createElement("button");
          edit.type = "button"; edit.className = "portal-secondary-button event-edit-button";
          edit.dataset.eventId = item.id; edit.textContent = "Edit & resubmit";
          row.append(edit);
        }
        list.append(row);
      });
    }
    return data || [];
  }

  async function refreshStats() {
    const events = await loadEvents();
    if (!events) return;
    document.getElementById("eventTotal").textContent = events.length;
    document.getElementById("eventPending").textContent = events.filter(item => ["pending","draft","changes_requested"].includes(item.status)).length;
    document.getElementById("eventApproved").textContent = events.filter(item => item.status === "approved").length;
  }

  const profileForm = document.getElementById("profileForm");
  const profileMessage = document.getElementById("profileMessage");
  profileForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = document.getElementById("profileSaveButton");
    const values = new FormData(profileForm);
    const payload = {
      description: values.get("description").trim() || null,
      meeting_location: values.get("meeting_location").trim() || null,
      contact_email: values.get("contact_email").trim() || null,
      contact_phone: values.get("contact_phone").trim() || null,
      website_url: values.get("website_url").trim() || null,
      instagram_url: values.get("instagram_url").trim() || null
    };
    button.disabled = true;
    button.textContent = "Saving…";
    showMessage(profileMessage, "");
    const { data, error } = await client.from("chapters").update(payload)
      .eq("id", currentChapter.id)
      .select("id,name,country,state,city,description,status,meeting_location,contact_email,contact_phone,website_url,instagram_url")
      .single();
    if (error) {
      showMessage(profileMessage, "Your profile couldn't be saved. Please try again or contact International Leadership.", true);
    } else {
      currentChapter = data;
      fillProfile(data);
      showMessage(profileMessage, "Your chapter profile has been saved.");
    }
    button.disabled = false;
    button.textContent = "Save chapter profile";
  });

  const eventForm = document.getElementById("eventForm");
  const cancelEventEdit = document.getElementById("cancelEventEdit");
  function stopEventEdit() {
    editingEventId = null;
    eventForm.reset();
    dateInput.min = localDateString();
    document.getElementById("eventSubmitButton").textContent = "Submit for review";
    cancelEventEdit.hidden = true;
  }
  document.getElementById("eventsList").addEventListener("click", async event => {
    const editButton = event.target.closest(".event-edit-button");
    if (!editButton) return;
    const {data, error} = await client.from("events")
      .select("id,title,description,event_date,start_time,end_time,event_type,age_min,age_max,spots_available,registration_url,status")
      .eq("id", editButton.dataset.eventId).eq("chapter_id", currentChapter.id).single();
    if (error || !data || !["changes_requested","rejected"].includes(data.status)) {
      showMessage(eventMessage, "This event is no longer available to edit. Refresh and try again.", true);
      return;
    }
    editingEventId = data.id;
    for (const field of ["title","description","event_date","start_time","end_time","event_type","age_min","age_max","spots_available","registration_url"]) {
      eventForm.elements[field].value = data[field] ?? "";
    }
    document.getElementById("eventSubmitButton").textContent = "Resubmit for review";
    cancelEventEdit.hidden = false;
    showMessage(eventMessage, "Update the event details below, then resubmit for review.");
    eventForm.scrollIntoView({behavior:"smooth",block:"start"});
  });
  cancelEventEdit.addEventListener("click", stopEventEdit);
  const eventMessage = document.getElementById("eventMessage");
  const dateInput = eventForm.elements.event_date;
  const localDateString = () => { const now = new Date(); return [now.getFullYear(), String(now.getMonth()+1).padStart(2,"0"), String(now.getDate()).padStart(2,"0")].join("-"); };
  dateInput.min = localDateString();

  eventForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = document.getElementById("eventSubmitButton");
    const values = new FormData(eventForm);
    const start = values.get("start_time") || null;
    const end = values.get("end_time") || null;
    if (start && end && end <= start) {
      showMessage(eventMessage, "The end time must be later than the start time.", true);
      return;
    }
    const ageMin = values.get("age_min");
    const ageMax = values.get("age_max");
    if (ageMin && ageMax && Number(ageMax) < Number(ageMin)) {
      showMessage(eventMessage, "Maximum age must be greater than or equal to minimum age.", true);
      return;
    }
    const payload = {
      chapter_id: currentChapter.id,
      title: values.get("title").trim(),
      description: values.get("description").trim(),
      event_date: values.get("event_date"),
      start_time: start,
      end_time: end,
      country: currentChapter.country,
      state: currentChapter.state,
      city: currentChapter.city,
      age_min: ageMin ? Number(ageMin) : null,
      age_max: ageMax ? Number(ageMax) : null,
      event_type: values.get("event_type") || null,
      registration_url: values.get("registration_url").trim() || null,
      spots_available: values.get("spots_available") ? Number(values.get("spots_available")) : null,
      status: "pending",
      created_by: currentUser.id
    };
    button.disabled = true;
    button.textContent = "Submitting…";
    showMessage(eventMessage, "");
    const wasEditing = Boolean(editingEventId);
    const result = editingEventId
      ? await client.from("events").update(payload).eq("id", editingEventId).eq("chapter_id", currentChapter.id)
      : await client.from("events").insert(payload);
    const {error} = result;
    if (error) {
      showMessage(eventMessage, "Your event couldn't be submitted. Please check the details and try again.", true);
    } else {
      stopEventEdit();
      showMessage(eventMessage, wasEditing ? "Your updated event has been resubmitted for International Leadership review." : "Your event has been submitted for International Leadership review.");
      await refreshStats();
    }
    button.disabled = false;
    button.textContent = editingEventId ? "Resubmit for review" : "Submit for review";
  });

  document.getElementById("refreshEvents").addEventListener("click", refreshStats);

  (async () => {
    try {
      const access = await getChapterAccess();
      currentUser = access.user;
      currentChapter = access.chapter;
      const location = [currentChapter.city,currentChapter.state,currentChapter.country].filter(Boolean).join(", ");
      document.getElementById("chapterName").textContent = currentChapter.name;
      document.getElementById("chapterLocation").textContent = location;
      document.getElementById("eventChapterLocation").textContent = location;
      document.getElementById("sidebarChapterName").textContent = currentChapter.name;
      document.getElementById("sidebarChapterLocation").textContent = location;
      document.getElementById("chapterLeaderIdentity").textContent = currentUser.email || "Chapter Leader";
      fillProfile(currentChapter);
      await refreshStats();
    } catch (error) {
      await client.auth.signOut();
      const destination = error.message.includes("more than one chapter")
        ? "chapter-login.html?error=multiple" : "chapter-login.html?error=unauthorized";
      window.location.replace(destination);
    }
  })();
})();