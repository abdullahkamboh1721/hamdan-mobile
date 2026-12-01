// Homepage — featured phones load karta hai
(function(){
  const grid = document.getElementById('featuredGrid');
  if(!grid) return;

  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  function priceHTML(p){
    if(p.price_type === 'exact' && p.price_exact) return fmt(p.price_exact);
    if(p.price_min && p.price_max) return `${fmt(p.price_min)} – ${fmt(p.price_max)}`;
    return 'Ask for price';
  }

  function card(p){
    const badge = p.stock_status !== 'Available'
      ? `<span class="pc-badge ${p.stock_status.toLowerCase()}">${p.stock_status}</span>`
      : (p.featured ? `<span class="pc-badge">Featured</span>` : '');
    return `
    <a class="product-card reveal" href="/product.html?id=${p.id}">
      <div class="pc-media">
        <img src="${p.image_url || 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=600&q=80'}" alt="${p.name}">
        ${badge}
      </div>
      <div class="pc-body">
        <div class="pc-brand">${p.brand}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-meta">
          ${p.pta_status ? `<span class="chip">${p.pta_status}</span>` : ''}
          ${p.storage ? `<span class="chip">${p.storage}</span>` : ''}
          ${p.condition ? `<span class="chip">${p.condition}</span>` : ''}
        </div>
        <div class="pc-price">
          <b>${priceHTML(p)}</b>
          <small>${p.warranty || 'No warranty'}</small>
        </div>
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
        grid.innerHTML = `<div class="empty-state">No phones listed yet. Please check back soon or contact us on WhatsApp.</div>`;
        return;
      }
      grid.innerHTML = data.map(card).join('');
      // re-observe new elements
      document.querySelectorAll('.reveal').forEach(el => {
        if(!el.classList.contains('in')){
          const r = el.getBoundingClientRect();
          if(r.top < window.innerHeight - 60) el.classList.add('in');
        }
      });
    });
})();
