(function(){
  // Load Dynamic Hero
  setTimeout(() => {
    const cfg = window.DYNAMIC_CFG || {};
    if(cfg.hero_title) document.getElementById('dyn-hero-title').innerHTML = cfg.hero_title.replace('trust', '<span>trust</span>');
    if(cfg.hero_subtitle) document.getElementById('dyn-hero-subtitle').textContent = cfg.hero_subtitle;
    if(cfg.hero_image_url) document.getElementById('dyn-hero-img').src = cfg.hero_image_url;
  }, 500);

  const grid = document.getElementById('featuredGrid');
  if(!grid) return;
  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  function card(p){
    return `
    <a class="product-card reveal" href="/product.html?id=${p.id}">
      <div class="pc-media">
        <img src="${p.image_url || ''}" alt="${p.name}">
        ${p.stock_status !== 'Available' ? `<span class="pc-badge ${p.stock_status.toLowerCase()}">${p.stock_status}</span>` : ''}
      </div>
      <div class="pc-body">
        <div class="pc-brand">${p.brand}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-meta">
          <span class="chip">${p.pta_status}</span>
        </div>
        <div class="pc-price"><b>${p.price_type==='exact' ? fmt(p.price_exact) : fmt(p.price_min)+' – '+fmt(p.price_max)}</b></div>
      </div>
    </a>`;
  }

  supabase.from('products').select('*').eq('stock_status', 'Available').order('featured', { ascending: false }).limit(8).then(({ data }) => {
      if(!data || data.length === 0){
        grid.innerHTML = `<div class="empty-state">No phones listed yet.</div>`;
        return;
      }
      grid.innerHTML = data.map(card).join('');
      document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    });
})();
