// Shared Supabase client config for every SinkOS module.
// This is the ONLY file that should hold the Supabase URL/key pair for
// client-side (browser) code — every page loads this before its own script
// and reads window.SINKOS_CONFIG instead of hardcoding its own copy.
//
// SUPABASE_PUBLISHABLE_KEY is safe to ship in the browser: it carries the
// same low privileges the old anon key did, and Row Level Security still
// applies. NEVER put a secret key (sb_secret_...) in this file — that
// belongs only in server-side env vars (see server.py).
window.SINKOS_CONFIG = Object.freeze({
  SUPABASE_URL: "https://okknkixdbjsnqrwlfgzn.supabase.co",
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_0Axc0hmKuwVwVWD7tyIwKA_mZr7QJst",
});
