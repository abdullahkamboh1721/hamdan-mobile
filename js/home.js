(function(){
  // Wait for settings to load from layout.js
  window.settingsPromise.then((cfg) => {
    const titleEl = document.getElementById('dyn-hero-title');
    const subEl = document.getElementById('dyn-hero-subtitle');
    const imgEl = document.getElementById('dyn-hero-img');

    if(titleEl) titleEl.innerHTML = (cfg.hero_title || 'Phones you can actually trust.').replace('trust', '<span>trust</span>');
    if(subEl) subEl.textContent = cfg.hero_subtitle || 'We sell iPhones, Samsung latest S-series, and Google Pixel.';
    
    // Agar image na mile toh default Unsplash image lagayein
    if(imgEl) {
      imgEl.src = cfg.hero_image_url || 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&q=80';
    }
  }).catch(err => console.error("Home settings error:", err));

  // Load Products
  const grid = document.getElementById('featuredGrid');
  if(!grid) return;
  
  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  function card(p){
    return `
    <a class="product-card reveal" href="/product.html?id=${p.id}">
      <div class="pc-media">
        <img src="${p.image_url || ''}" alt="${p.name}" loading="lazy">
        ${p.stock_status !== 'Available' ? `<span class="pc-badge ${p.stock_status.toLowerCase()}">${p.stock_status}</span>` : ''}
      </div>
      <div class="pc-body">
        <div class="pc-brand">${p.brand}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-meta"><span class="chip">${p.pta_status}</span></div>
        <div class="pc-price"><b>${p.price_type==='exact' ? fmt(p.price_exact) : fmt(p.price_min)+' – '+fmt(p.price_max)}</b></div>
      </div>
    </a>`;
  }

  supabase.from('products')
    .select('*')
    .eq('stock_status', 'Available')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(8)
    .then(({ data, error }) => {
      if(error || !data || data.length === 0){
        grid.innerHTML = `<div class="empty-state">No phones listed yet.</div>`;
        return;
      }
      grid.innerHTML = data.map(card).join('');
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    });
})();
