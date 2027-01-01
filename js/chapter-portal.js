// InnovateHER chapter leader authentication and portal access.
(() => {
  const client = window.innovateHerSupabase;
  const loginForm = document.getElementById("chapterLoginForm");
  const loginMessage = document.getElementById("chapterLoginMessage");
  const portalPage = document.querySelector(".portal-dashboard");

  function showLoginMessage(message, isError = true) {
    if (!loginMessage) return;
    loginMessage.textContent = message;
    loginMessage.hidden = !message;
    loginMessage.classList.toggle("is-error", isError);
    loginMessage.classList.toggle("is-success", !isError);
  }

  function loginErrorMessage() {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    if (error === "unauthorized") {
      return "This account is not assigned to an active chapter. Please contact international leadership.";
    }
    if (error === "multiple") {
      return "This account is assigned to more than one chapter. Please contact international leadership so your workspace can be configured.";
    }
    if (error === "connection") {
      return "The secure sign-in service could not load. Refresh the page and try again.";
    }
    return "";
  }

  async function getChapterAccess() {
    if (!client) throw new Error("The secure sign-in service could not load.");

    const { data: { user }, error: userError } = await client.auth.getUser();
    if (userError || !user) throw new Error("Please sign in to continue.");

    const { data: memberships, error: membershipError } = await client
      .from("chapter_memberships")
      .select("chapter_id")
      .eq("user_id", user.id)
      .eq("role", "chapter_leader")
      .limit(2);

    if (membershipError) throw new Error("We couldn't verify your chapter access. Please try again.");
    if (!memberships?.length) throw new Error("This account is not assigned to a chapter.");
    if (memberships.length > 1) throw new Error("This account is assigned to more than one chapter.");

    const { data: chapter, error: chapterError } = await client
      .from("chapters")
      .select("id,name,country,state,city,status")
      .eq("id", memberships[0].chapter_id)
      .maybeSingle();

    if (chapterError || !chapter || chapter.status !== "active") {
      throw new Error("Your chapter is not currently active or could not be found. Please contact international leadership.");
    }

    return { user, chapter };
  }

  if (loginForm) {
    showLoginMessage(loginErrorMessage());

    if (!client) {
      showLoginMessage("Sign-in is temporarily unavailable. Please refresh the page.");
      return;
    }

    loginForm.addEventListener("submit", async event => {
      event.preventDefault();
      const button = loginForm.querySelector('button[type="submit"]');
      const email = loginForm.elements.email.value.trim();
      const password = loginForm.elements.password.value;

      button.disabled = true;
      button.textContent = "Signing in…";
      showLoginMessage("");

      try {
        const { error: signInError } = await client.auth.signInWithPassword({ email, password });
        if (signInError) throw new Error("We couldn't sign you in. Check your email and password and try again.");

        await getChapterAccess();
        window.location.replace("chapter-portal.html");
      } catch (error) {
        await client.auth.signOut();
        showLoginMessage(error.message || "We couldn't verify your chapter access.");
        button.disabled = false;
        button.textContent = "Sign in";
      }
    });
  }

  if (portalPage) {
    const signOutButton = document.getElementById("chapterSignOutButton");

    if (!client) {
      window.location.replace("chapter-login.html?error=connection");
      return;
    }

    if (signOutButton) {
      signOutButton.addEventListener("click", async () => {
        signOutButton.disabled = true;
        signOutButton.textContent = "Signing out…";
        await client.auth.signOut();
        window.location.replace("chapter-login.html");
      });
    }

    (async () => {
      try {
        const { user, chapter } = await getChapterAccess();
        document.getElementById("chapterName").textContent = chapter.name;
        document.getElementById("chapterLocation").textContent =
          [chapter.city, chapter.state, chapter.country].filter(Boolean).join(", ");
        const identity = document.getElementById("chapterLeaderIdentity");
        if (identity) identity.textContent = user.email || "Chapter leader";
      } catch (error) {
        await client.auth.signOut();
        const destination = error.message.includes("more than one chapter")
          ? "chapter-login.html?error=multiple"
          : "chapter-login.html?error=unauthorized";
        window.location.replace(destination);
      }
    })();
  }
})();
