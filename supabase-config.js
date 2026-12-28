const SUPABASE_URL = 'https://bjubogkymmbxfbbdhldo.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_0ZGvPQVR9L624GpuEnUSZg_CwoElCvb';

if (window.supabase && typeof window.supabase.createClient === 'function') {
  window.supabaseClient = window.supabase.createClient(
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
}
