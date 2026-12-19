window.SUPABASE_CONFIG={
  url:"https://byyojkpraqrtcetwwvzl.supabase.co",
  publishableKey:"sb_publishable_HPYokoDMcP8ghQeWiC8tZA_1uxGor56"
};

window.solasaSupabase=null;
if(window.supabase&&window.supabase.createClient){
  window.solasaSupabase=window.supabase.createClient(
    window.SUPABASE_CONFIG.url,
    window.SUPABASE_CONFIG.publishableKey
  );
}
