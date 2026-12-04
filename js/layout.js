(async function(){
  let cfg = window.SHOP_CONFIG;
  
  // Ek global promise banayein taake baqi files wait kar sakein
  window.settingsPromise = (async () => {
    try {
      const { data } = await supabase.from('settings').select('*');
      if(data) {
        data.forEach(row => { if(row.value) cfg[row.key] = row.value; });
      }
    } catch(e) { console.log("Settings load error:", e); }
    
    // Save to global object
    window.DYNAMIC_CFG = cfg;
    return cfg;
  })();

  const initLayout = async () => {
    const cfg = await window.settingsPromise; // Data ka wait karein
    
    // Logo
    const logoHTML = cfg.logo_url 
      ? `<img src="${cfg.logo_url}" style="height:34px; border-radius:6px; object-fit:cover;" alt="Logo">` 
      : `<span class="brand-mark">HM</span>`;

    const headerHTML = `
    <header class="site-header">
      <div class="container nav">
        <a href="/index.html" class="brand">
          ${logoHTML}
          <span>${cfg.shop_name}<small>Rawalpindi · Since 2019</small></span>
        </a>
        <nav class="nav-links" id="navLinks">
          <a href="/shop.html">Shop</a>
          <a href="/how-to-buy.html">How to Buy</a>
          <a href="/warranty.html">Warranty</a>
          <a href="/about.html">About</a>
          <a href="/faq.html">FAQ</a>
          <a href="/contact.html">Contact</a>
        </nav>
        <div class="nav-cta">
          <a href="https://wa.me/${(cfg.whatsapp||'').replace(/\D/g,'')}" target="_blank" class="btn btn-gold btn-sm">
            <span class="hide-sm">WhatsApp</span> →
          </a>
          <button class="nav-toggle" id="navToggle" aria-label="Menu">☰</button>
        </div>
      </div>
    </header>`;

    const footerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div class="brand" style="color:var(--paper)">
               ${logoHTML}
              <span>${cfg.shop_name}<small style="color:var(--gold-soft)">${cfg.city}</small></span>
            </div>
            <p style="margin-top:14px;max-width:32ch">${cfg.tagline}. Every phone checked before it leaves the shop.</p>
          </div>
          <div>
            <h4>Shop</h4>
            <a href="/shop.html">All Phones</a>
            <a href="/shop.html?pta=PTA%20Approved">PTA Approved</a>
            <a href="/shop.html?pta=Non-PTA">Non-PTA</a>
          </div>
          <div>
            <h4>Info</h4>
            <a href="/how-to-buy.html">How to Buy</a>
            <a href="/warranty.html">Warranty</a>
            <a href="/contact.html">Contact</a>
          </div>
          <div>
            <h4>Visit</h4>
            <p>${cfg.address}</p>
            <a href="tel:${(cfg.phone||'').replace(/\s/g,'')}">${cfg.phone}</a>
            <a href="mailto:${cfg.email}">${cfg.email}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${cfg.shop_name}. All rights reserved.</span>
        </div>
      </div>
    </footer>
    <a class="wa-float" href="https://wa.me/${(cfg.whatsapp||'').replace(/\D/g,'')}" target="_blank">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 003.3 17.3L2 22l4.9-1.3A11 11 0 1020.5 3.5zM12 20a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8.9-.3.2-.5.1a6.5 6.5 0 01-1.9-1.2 7.3 7.3 0 01-1.3-1.7c-.1-.2 0-.3.1-.4l.3-.4.2-.3a1 1 0 000-.3l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 00-.7.3 3 3 0 00-1 2.2 5.3 5.3 0 001.1 2.8 11.9 11.9 0 004.5 4 5.4 5.4 0 002.5.5 2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3l-.5-.2z"/></svg>
    </a>`;

    const h = document.getElementById('site-header');
    const f = document.getElementById('site-footer');
    if(h) h.innerHTML = headerHTML;
    if(f) f.innerHTML = footerHTML;
    
    document.getElementById('navToggle')?.addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLayout);
  } else {
    initLayout();
  }
})();
