
const SUPABASE_URL = "https://ryecmhooslhowtkxbzmt.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_f-fkye415kKxRpifhrUraQ_N4r1WSqT";

const supabaseClient = window.supabase.createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);

async function testSupabase() {
  const { data, error } = await supabaseClient.auth.getSession();

  if (error) {
    console.error("Koneksi Supabase gagal:", error.message);
  } else {
    console.log("Koneksi Supabase berhasil!", data);
  }
}

testSupabase();
