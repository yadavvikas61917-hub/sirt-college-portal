const SUPABASE_URL = 'https://bjubogkymmbxfbbdhldo.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_0ZGvPQVR9L624GpuEnUSZg_CwoElCvb';

window.supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_PUBLISHABLE_KEY
);
