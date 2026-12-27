// Shared Family Vault — one Supabase project for all collector apps.
// Project: panelbook (hub) · ref oaonarmpqybbvtldlusx
// Only the public anon key belongs here — never the service_role key.
window.FAMILY_VAULT = {
  url: "https://oaonarmpqybbvtldlusx.supabase.co",
  anonKey:
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9hb25hcm1wcXliYnZ0bGRsdXN4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM4NDM1MDksImV4cCI6MjA5OTQxOTUwOX0.VIYP8fNvEieHbFNLNRiTrTR-YNZP0IYkW1UmhIxgnqA",
  table: "family_list_items",
  // Shared family login. The password is asked once per phone, never stored here.
  email: "family@family-vault.app",
};
