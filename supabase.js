const SUPABASE_URL = 'https://afrmafzxowqvesdkmlqv.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Zr9jodwMHK34nG2xIX6D3Q_2ppJ3ef7';

// Public client: never uses a saved login
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false }
});

async function sendToVoid(row) {
  const { error } = await db.from('submissions').insert(row);
  if (error) {
    console.error(error);
    return false;
  }
  return true;
}