// Supabase client — config.js se keys uthata hai
(function(){
  const cfg = window.SHOP_CONFIG;
  if(!cfg) { console.error("config.js not loaded"); return; }
  if(!window.supabase){
    window.supabase = supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  }
})();
