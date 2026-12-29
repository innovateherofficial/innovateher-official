// Shared founder authentication helpers.
(() => {
  const client = window.innovateHerSupabase;

  function showMessage(element, message, isError = true) {
    if (!element) return;
    element.textContent = message;
    element.hidden = !message;
    element.classList.toggle("is-error", isError);
    element.classList.toggle("is-success", !isError);
  }

  async function requireFounder() {
    if (!client) {
      window.location.replace("founder-login.html?error=connection");
      return null;
    }

    const { data: { session }, error: sessionError } = await client.auth.getSession();
    if (sessionError || !session) {
      window.location.replace("founder-login.html");
      return null;
    }

    const { data: profile, error } = await client
      .from("profiles")
      .select("id, full_name, is_founder")
      .eq("id", session.user.id)
      .maybeSingle();

    if (error || !profile?.is_founder) {
      await client.auth.signOut();
      window.location.replace("founder-login.html?error=unauthorized");
      return null;
    }

    return { session, profile };
  }

  window.InnovateHERAuth = { client, showMessage, requireFounder };
})();