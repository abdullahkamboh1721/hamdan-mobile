// Supabase client — config.js se keys uthata hai
(function(){
  const cfg = window.SHOP_CONFIG;
  if(!cfg) { 
    console.error("config.js not loaded properly"); 
    return; 
  }

  // Check karein ke Supabase ki library load hui hai ya nahi
  if (window.supabase && typeof window.supabase.createClient === 'function') {
    // Client initialize karein aur global variable ko update karein
    window.supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
  } else {
    console.error("Supabase library CDN load nahi hui.");
  }
})();
