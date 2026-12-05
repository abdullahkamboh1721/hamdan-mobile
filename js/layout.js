(async function(){
  let cfg = { ...window.SHOP_CONFIG }; // Fallback to config.js
  
  // Helper: Sleep function for Retry
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  window.settingsPromise = (async () => {
    let retries = 3;
    while(retries > 0) {
      try {
        const { data, error } = await supabase.from('settings').select('*');
        if(error) throw error;
        if(data) { data.forEach(row => { if(row.value) cfg[row.key] = row.value; }); }
        break; // Success, break loop
      } catch(e) { 
        console.log("Retrying settings load...", retries);
        retries--; await sleep(2000); 
      }
    }
    window.DYNAMIC_CFG = cfg;
    return cfg;
  })();

  const initLayout = async () => {
    const c = await window.settingsPromise;
    
    const logoHTML = c.logo_url 
      ? `<img src="${c.logo_url}" style="height:34px; border-radius:6px; object-fit:cover;" alt="Logo">` 
      : `<span class="brand-mark">HM</span>`;

    const headerHTML = `
    <header class="site-header">
      <div class="container nav">
        <a href="/index.html" class="brand">
          ${logoHTML}
          <span>${c.shop_name || 'Hamdan Mobiles'}<small>Rawalpindi · Since 2019</small></span>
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
          <a href="https://wa.me/${(c.whatsapp||'').replace(/\D/g,'')}" target="_blank" class="btn btn-gold btn-sm">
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
              <span>${c.shop_name || 'Hamdan Mobiles'}<small style="color:var(--gold-soft)">${c.city || 'Rawalpindi'}</small></span>
            </div>
            <p style="margin-top:14px;max-width:32ch">${c.tagline || 'Every phone checked before it leaves the shop.'}</p>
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
            <p>${c.address || 'Singapore Plaza, Saddar, Rawalpindi'}</p>
            <a href="tel:${(c.phone||'').replace(/\s/g,'')}">${c.phone || '+92 300 0000000'}</a>
            <a href="mailto:${c.email}">${c.email}</a>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} ${c.shop_name || 'Hamdan Mobiles'}. All rights reserved.</span>
        </div>
      </div>
    </footer>
    <a class="wa-float" href="https://wa.me/${(c.whatsapp||'').replace(/\D/g,'')}" target="_blank">
      <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3.5A11 11 0 003.3 17.3L2 22l4.9-1.3A11 11 0 1020.5 3.5zM12 20a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8.9-.3.2-.5.1a6.5 6.5 0 01-1.9-1.2 7.3 7.3 0 01-1.3-1.7c-.1-.2 0-.3.1-.4l.3-.4.2-.3a1 1 0 000-.3l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 00-.7.3 3 3 0 00-1 2.2 5.3 5.3 0 001.1 2.8 11.9 11.9 0 004.5 4 5.4 5.4 0 002.5.5 2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3l-.5-.2z"/></svg>
    </a>`;
    <div class="mobile-sticky-bar">
  <a href="tel:${(c.phone||'').replace(/\s/g,'')}">
    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
    Call Now
  </a>
  <a href="https://wa.me/${(c.whatsapp||'').replace(/\D/g,'')}" target="_blank">
    <svg fill="currentColor" viewBox="0 0 24 24"><path d="M20.5 3.5A11 11 0 003.3 17.3L2 22l4.9-1.3A11 11 0 1020.5 3.5zM12 20a8 8 0 01-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1112 20zm4.4-6c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.5.1-.6.8-.8.9-.3.2-.5.1a6.5 6.5 0 01-1.9-1.2 7.3 7.3 0 01-1.3-1.7c-.1-.2 0-.3.1-.4l.3-.4.2-.3a1 1 0 000-.3l-.7-1.7c-.2-.4-.4-.4-.5-.4h-.5a1 1 0 00-.7.3 3 3 0 00-1 2.2 5.3 5.3 0 001.1 2.8 11.9 11.9 0 004.5 4 5.4 5.4 0 002.5.5 2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3l-.5-.2z"/></svg>
    WhatsApp
  </a>
  <a href="/sell.html">
    <svg fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
    Sell Phone
  </a>
</div>

    document.getElementById('site-header').innerHTML = headerHTML;
    document.getElementById('site-footer').innerHTML = footerHTML;
    document.getElementById('navToggle')?.addEventListener('click', () => document.getElementById('navLinks').classList.toggle('open'));
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLayout);
  else initLayout();
})();
