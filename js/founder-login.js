(() => {
  const form = document.getElementById("founderLoginForm");
  const message = document.getElementById("loginMessage");
  const submit = document.getElementById("loginSubmit");
  const forgotLink = document.getElementById("forgotPasswordLink");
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

  forgotLink?.addEventListener("click", async (event) => {
    event.preventDefault();
    const email = document.getElementById("email").value.trim();
    if (!email) {
      window.InnovateHERAuth.showMessage(message, "Enter your leadership email address first, then select Forgot your password.");
      document.getElementById("email").focus();
      return;
    }

    forgotLink.textContent = "Sending recovery email…";
    forgotLink.setAttribute("aria-disabled", "true");
    const redirectTo = new URL("reset-password.html", window.location.href).href;
    const { error } = await client.auth.resetPasswordForEmail(email, { redirectTo });

    if (error) {
      window.InnovateHERAuth.showMessage(message, "We couldn't send the recovery email. Please try again in a moment.");
      forgotLink.textContent = "Forgot your password?";
      forgotLink.removeAttribute("aria-disabled");
      return;
    }

    window.InnovateHERAuth.showMessage(message, "If that email belongs to an account, a password-reset link is on its way. Check your inbox.", false);
    forgotLink.textContent = "Recovery email sent";
  });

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