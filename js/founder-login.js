(() => {
  const form = document.getElementById("founderLoginForm");
  const message = document.getElementById("loginMessage");
  const submit = document.getElementById("loginSubmit");
  const client = window.innovateHerSupabase;

  const params = new URLSearchParams(window.location.search);
  if (params.get("error") === "unauthorized") {
    window.InnovateHERAuth?.showMessage(message, "This account does not have founder access. Contact the organization administrator.");
  } else if (params.get("error") === "connection") {
    window.InnovateHERAuth?.showMessage(message, "The secure sign-in service could not load. Refresh the page and try again.");
  }

  if (!form || !client) {
    if (!client) window.InnovateHERAuth?.showMessage(message, "Sign-in is temporarily unavailable. Please refresh the page.");
    return;
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    submit.textContent = "Signing in…";
    window.InnovateHERAuth.showMessage(message, "");

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) {
      window.InnovateHERAuth.showMessage(message, "We couldn't sign you in. Check your email and password and try again.");
      submit.disabled = false;
      submit.textContent = "Sign in";
      return;
    }

    const { data: profile, error: profileError } = await client
      .from("profiles")
      .select("is_founder")
      .eq("id", data.user.id)
      .maybeSingle();

    if (profileError || !profile?.is_founder) {
      await client.auth.signOut();
      window.InnovateHERAuth.showMessage(message, "This account does not have founder access.");
      submit.disabled = false;
      submit.textContent = "Sign in";
      return;
    }

    window.location.replace("founder-dashboard.html");
  });
})();