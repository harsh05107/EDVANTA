const SUPABASE_URL = "https://uozaqnwkifkmsoczbiaw.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_-xYnWLDEveOw_HzByNXr7w_BJCAhE1Z";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log("EDVANTA Supabase Connected Successfully!");
