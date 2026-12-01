(function(){
  const grid = document.getElementById('shopGrid');
  const countEl = document.getElementById('resultCount');
  const priceEl = document.getElementById('priceFilter');
  const priceLabel = document.getElementById('priceLabel');
  const sortEl = document.getElementById('sortSelect');
  if(!grid) return;

  let allProducts = [];
  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  function priceHTML(p){
    if(p.price_type === 'exact' && p.price_exact) return fmt(p.price_exact);
    if(p.price_min && p.price_max) return `${fmt(p.price_min)} – ${fmt(p.price_max)}`;
    return 'Ask for price';
  }

  function card(p){
    const badge = p.stock_status !== 'Available'
      ? `<span class="pc-badge ${p.stock_status.toLowerCase()}">${p.stock_status}</span>` : '';
    return `
    <a class="product-card" href="/product.html?id=${p.id}">
      <div class="pc-media">
        <img src="${p.image_url || ''}" alt="${p.name}" loading="lazy">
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
        <div class="pc-price"><b>${priceHTML(p)}</b><small>${p.warranty || ''}</small></div>
      </div>
    </a>`;
  }

  function getChecked(id){
    return Array.from(document.querySelectorAll(`#${id} input:checked`)).map(i => i.value);
  }

  function applyFilters(){
    const brands = getChecked('brandFilter');
    const ptas = getChecked('ptaFilter');
    const conds = getChecked('condFilter');
    const storage = document.getElementById('storageFilter').value;
    const maxPrice = Number(priceEl.value);
    const sort = sortEl.value;

    let list = allProducts.filter(p => {
      if(brands.length && !brands.includes(p.brand)) return false;
      if(ptas.length && !ptas.includes(p.pta_status)) return false;
      if(conds.length && !conds.includes(p.condition)) return false;
      if(storage && p.storage !== storage) return false;
      const top = p.price_max || p.price_exact || 0;
      if(top && top > maxPrice) return false;
      return true;
    });

    if(sort === 'price-asc') list.sort((a,b) => (a.price_min||a.price_exact||0) - (b.price_min||b.price_exact||0));
    if(sort === 'price-desc') list.sort((a,b) => (b.price_max||b.price_exact||0) - (a.price_max||a.price_exact||0));
    if(sort === 'newest') list.sort((a,b) => new Date(b.created_at) - new Date(a.created_at));
    if(sort === 'featured') list.sort((a,b) => (b.featured?1:0) - (a.featured?1:0));

    countEl.textContent = `${list.length} phone${list.length === 1 ? '' : 's'} found`;
    grid.innerHTML = list.length ? list.map(card).join('')
      : `<div class="empty-state" style="grid-column:1/-1">No phones match these filters. Try clearing a few, or ask us on WhatsApp.</div>`;
  }

  priceEl.addEventListener('input', () => {
    priceLabel.textContent = 'Rs ' + (Number(priceEl.value)/1000).toFixed(0) + 'k';
    applyFilters();
  });
  sortEl.addEventListener('change', applyFilters);
  ['brandFilter','ptaFilter','condFilter'].forEach(id => {
    document.getElementById(id).addEventListener('change', applyFilters);
  });
  document.getElementById('storageFilter').addEventListener('change', applyFilters);
  document.getElementById('clearFilters').addEventListener('click', () => {
    document.querySelectorAll('.filters input[type=checkbox]').forEach(i => i.checked = false);
    document.getElementById('storageFilter').value = '';
    priceEl.value = 600000; priceLabel.textContent = 'Rs 600k';
    applyFilters();
  });

  // URL param presets (?pta=, ?brand=)
  const params = new URLSearchParams(location.search);
  const presetPta = params.get('pta');
  const presetBrand = params.get('brand');
  if(presetPta){
    const box = document.querySelector(`#ptaFilter input[value="${presetPta}"]`);
    if(box) box.checked = true;
  }
  if(presetBrand){
    const box = document.querySelector(`#brandFilter input[value="${presetBrand}"]`);
    if(box) box.checked = true;
  }

  supabase.from('products').select('*').then(({ data, error }) => {
    if(error || !data){ grid.innerHTML = `<div class="empty-state">Could not load phones. Please refresh or contact us.</div>`; return; }
    allProducts = data;
    applyFilters();
  });
})();
