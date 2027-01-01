(() => {
  const client = window.innovateHerSupabase;
  const form = document.getElementById("resetPasswordForm");
  const message = document.getElementById("resetMessage");
  const submit = document.getElementById("resetSubmit");
  let recoverySessionReady = false;

  const show = (text, isError = true) => {
    window.InnovateHERAuth?.showMessage(message, text, isError);
  };

  if (!client || !form) {
    show("The secure password-reset service could not load. Refresh the page and try again.");
    return;
  }

  const showRecoveryForm = () => {
    if (recoverySessionReady) return;
    recoverySessionReady = true;
    form.hidden = false;
    show("Your recovery link is verified. Enter a new password below.", false);
  };

  client.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY" && session) showRecoveryForm();
  });

  client.auth.getSession().then(({ data, error }) => {
    if (error) {
      show("We couldn't verify this recovery link. Request a new password-reset email.");
      return;
    }
    if (data.session) {
      showRecoveryForm();
      return;
    }

    const hashParams = new URLSearchParams(window.location.hash.slice(1));
    if (hashParams.get("error") || hashParams.get("error_code")) {
      show("This recovery link is invalid or expired. Return to Leadership Login and request a new one.");
      return;
    }
    show("This recovery link is invalid or expired. Return to Leadership Login and request a new one.");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const password = document.getElementById("newPassword").value;
    const confirmation = document.getElementById("confirmPassword").value;

    if (password.length < 8) {
      show("Choose a password with at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      show("Those passwords don't match. Please try again.");
      return;
    }

    submit.disabled = true;
    submit.textContent = "Updating password…";
    const { error } = await client.auth.updateUser({ password });

    if (error) {
      show("We couldn't update your password. Please try again.");
      submit.disabled = false;
      submit.textContent = "Update password";
      return;
    }

    form.hidden = true;
    show("Your password has been updated. You can now sign in with your new password.", false);
    await client.auth.signOut();
    window.setTimeout(() => window.location.replace("founder-login.html?password=updated"), 1800);
  });
})();