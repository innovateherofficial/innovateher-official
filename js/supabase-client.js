// InnovateHER Supabase browser client.
// The publishable key is designed for browser use. Never place a service-role key here.
(() => {
  const SUPABASE_URL = "https://shfufqqefpxckbqdhkkf.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_1RtnI4pOtVrWAFFsVIoRfQ_6PgOqBT_";

  if (!window.supabase?.createClient) {
    console.error("Supabase library did not load.");
    return;
  }

  window.innovateHerSupabase = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY,
    {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    }
  );
})();