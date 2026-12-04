(function(){
  const grid = document.getElementById('shopGrid');
  const countEl = document.getElementById('resultCount');
  const priceEl = document.getElementById('priceFilter');
  const priceLabel = document.getElementById('priceLabel');
  const sortEl = document.getElementById('sortSelect');
  const searchInput = document.getElementById('searchInput');
  if(!grid) return;

  let allProducts = [];
  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  // Mobile filter toggle (Show/Hide)
  document.getElementById('mobileFilterBtn')?.addEventListener('click', () => {
    document.getElementById('filterSidebar').classList.toggle('show-mobile');
  });

  function card(p){
    return `
    <a class="product-card" href="/product.html?id=${p.id}">
      <div class="pc-media">
        <img src="${p.image_url || ''}" alt="${p.name}" loading="lazy">
        ${p.stock_status !== 'Available' ? `<span class="pc-badge ${p.stock_status.toLowerCase()}">${p.stock_status}</span>` : ''}
      </div>
      <div class="pc-body">
        <div class="pc-brand">${p.brand}</div>
        <div class="pc-name">${p.name}</div>
        <div class="pc-meta"><span class="chip">${p.pta_status}</span></div>
        <div class="pc-price">
          <b>${p.price_type==='exact' ? fmt(p.price_exact) : fmt(p.price_min)+' – '+fmt(p.price_max)}</b>
        </div>
      </div>
    </a>`;
  }

  function getChecked(id){ 
    return Array.from(document.querySelectorAll(`#${id} input:checked`)).map(i => i.value); 
  }

  function applyFilters(){
    const brands = getChecked('brandFilter');
    const ptas = getChecked('ptaFilter');
    const maxPrice = Number(priceEl.value);
    const sort = sortEl.value;
    const query = searchInput.value.toLowerCase().trim();

    let list = allProducts.filter(p => {
      // Brand Filter
      if(brands.length && !brands.includes(p.brand)) return false;
      
      // PTA Filter
      if(ptas.length && !ptas.includes(p.pta_status)) return false;
      
      // Price Filter
      const top = p.price_max || p.price_exact || 0;
      if(top && top > maxPrice) return false;
      
      // Search Filter
      if(query && !p.name.toLowerCase().includes(query) && !p.brand.toLowerCase().includes(query)) return false;
      
      return true;
    });

    // Sorting
    if(sort === 'price-asc') list.sort((a,b) => (a.price_min||a.price_exact||0) - (b.price_min||b.price_exact||0));
    if(sort === 'price-desc') list.sort((a,b) => (b.price_max||b.price_exact||0) - (a.price_max||a.price_exact||0));
    if(sort === 'featured') list.sort((a,b) => (b.featured?1:0) - (a.featured?1:0));

    countEl.textContent = `${list.length} phone${list.length === 1 ? '' : 's'} found`;
    grid.innerHTML = list.length ? list.map(card).join('') : `<div class="empty-state" style="grid-column:1/-1">No phones match your search.</div>`;
  }

  // Event Listeners
  priceEl.addEventListener('input', () => {
    const val = Number(priceEl.value);
    priceLabel.textContent = val >= 1000000 ? 'Rs ' + (val/100000).toFixed(1) + ' Lakh' : 'Rs ' + (val/1000).toFixed(0) + 'k';
    applyFilters();
  });
  
  sortEl.addEventListener('change', applyFilters);
  searchInput.addEventListener('input', applyFilters);
  document.getElementById('searchBtn')?.addEventListener('click', applyFilters);
  
  ['brandFilter','ptaFilter'].forEach(id => {
    document.getElementById(id).addEventListener('change', applyFilters);
  });
  
  document.getElementById('clearFilters').addEventListener('click', () => {
    document.querySelectorAll('.filters input[type=checkbox]').forEach(i => i.checked = false);
    priceEl.value = 2000000; 
    priceLabel.textContent = 'Rs 20 Lakh';
    searchInput.value = '';
    applyFilters();
  });

  // Fetch Data from Supabase
  supabase.from('products').select('*').then(({ data, error }) => {
    if(error || !data) { 
      grid.innerHTML = `<div class="empty-state">Error loading products.</div>`; 
      return; 
    }
    allProducts = data; 
    applyFilters();
  });
})();
