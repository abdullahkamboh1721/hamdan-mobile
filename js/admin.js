(function(){
  const loginView = document.getElementById('loginView');
  const dashView = document.getElementById('dashboardView');

  const fmt = n => n ? 'Rs ' + Number(n).toLocaleString('en-PK') : '—';

  // ---- Login ----
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('loginError');
    errEl.style.display = 'none';
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if(error){
      errEl.textContent = error.message;
      errEl.style.display = 'block';
    }
  });

  document.getElementById('logoutBtn').addEventListener('click', async () => {
    await supabase.auth.signOut();
    location.reload();
  });

  // ---- Session check ----
  supabase.auth.getSession().then(({ data }) => {
    if(data.session){ showDashboard(data.session.user); }
    else { loginView.style.display = 'block'; dashView.style.display = 'none'; }
  });

  function showDashboard(user){
    loginView.style.display = 'none';
    dashView.style.display = 'block';
    document.getElementById('adminEmail').textContent = user.email;
    loadProducts();
    loadInquiries();
    loadOrders();
  }

  // ---- Tabs ----
  document.querySelectorAll('.admin-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tabs button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).style.display = 'block';
    });
  });

  // ---- Products ----
  async function loadProducts(){
    const el = document.getElementById('productsList');
    const { data, error } = await supabase.from('products').select('*').order('created_at', {ascending:false});
    if(error || !data){ el.innerHTML = `<div class="empty-state">Could not load products</div>`; return; }
    if(data.length === 0){ el.innerHTML = `<div class="empty-state">No products yet. Click "Add product" to add the first one.</div>`; return; }
    el.innerHTML = `<table class="admin-table">
      <thead><tr><th></th><th>Name</th><th>PTA</th><th>Price</th><th>Stock</th><th></th></tr></thead>
      <tbody>${data.map(p => `
        <tr>
          <td><img class="thumb" src="${p.image_url||''}" alt=""></td>
          <td><strong>${p.name}</strong><br><small>${p.brand} · ${p.storage||'—'}</small></td>
          <td>${p.pta_status||'—'}</td>
          <td>${p.price_type==='exact' ? fmt(p.price_exact) : (p.price_min?fmt(p.price_min)+' – '+fmt(p.price_max):'—')}</td>
          <td><span class="tag ${p.stock_status==='Available'?'Confirmed':'Cancelled'}">${p.stock_status}</span></td>
          <td>
            <button class="btn btn-ghost btn-sm" data-edit="${p.id}">Edit</button>
            <button class="btn btn-ghost btn-sm" data-del="${p.id}" style="color:var(--red)">Delete</button>
          </td>
        </tr>`).join('')}
      </tbody></table>`;

    el.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => openProductForm(data.find(x => x.id == b.dataset.edit))));
    el.querySelectorAll('[data-del]').forEach(b => b.addEventListener('click', async () => {
      if(!confirm('Delete this product?')) return;
      await supabase.from('products').delete().eq('id', b.dataset.del);
      loadProducts();
    }));
  }

  const formWrap = document.getElementById('productFormWrap');
  document.getElementById('addProductBtn').addEventListener('click', () => openProductForm(null));
  document.getElementById('cancelProductBtn').addEventListener('click', () => formWrap.style.display = 'none');

  function openProductForm(p){
    formWrap.style.display = 'block';
    const F = id => document.getElementById(id);
    F('pf_id').value = p?.id || '';
    F('pf_name').value = p?.name || '';
    F('pf_brand').value = p?.brand || 'Apple';
    F('pf_storage').value = p?.storage || '';
    F('pf_pta').value = p?.pta_status || 'PTA Approved';
    F('pf_condition').value = p?.condition || 'New';
    F('pf_battery').value = p?.battery_health || '';
    F('pf_pricetype').value = p?.price_type || 'range';
    F('pf_warranty').value = p?.warranty || 'No warranty';
    F('pf_min').value = p?.price_min || '';
    F('pf_max').value = p?.price_max || '';
    F('pf_exact').value = p?.price_exact || '';
    F('pf_image').value = p?.image_url || '';
    F('pf_stock').value = p?.stock_status || 'Available';
    F('pf_featured').value = p?.featured ? 'true' : 'false';
    formWrap.scrollIntoView({behavior:'smooth', block:'start'});
  }

  document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const F = id => document.getElementById(id).value;
    const payload = {
      name: F('pf_name'),
      brand: F('pf_brand'),
      storage: F('pf_storage') || null,
      pta_status: F('pf_pta'),
      condition: F('pf_condition'),
      battery_health: F('pf_battery') || null,
      price_type: F('pf_pricetype'),
      warranty: F('pf_warranty') || 'No warranty',
      price_min: F('pf_min') ? Number(F('pf_min')) : null,
      price_max: F('pf_max') ? Number(F('pf_max')) : null,
      price_exact: F('pf_exact') ? Number(F('pf_exact')) : null,
      image_url: F('pf_image') || null,
      stock_status: F('pf_stock'),
      featured: F('pf_featured') === 'true'
    };
    const id = F('pf_id');
    const res = id
      ? await supabase.from('products').update(payload).eq('id', id)
      : await supabase.from('products').insert(payload);
    if(res.error){ alert('Error: ' + res.error.message); return; }
    formWrap.style.display = 'none';
    loadProducts();
  });

  // ---- Inquiries ----
  async function loadInquiries(){
    const el = document.getElementById('inquiriesList');
    const { data, error } = await supabase.from('inquiries').select('*').order('created_at', {ascending:false});
    if(error || !data){ el.innerHTML = `<div class="empty-state">Could not load inquiries</div>`; return; }
    const newCount = data.filter(i => i.status === 'New').length;
    document.getElementById('newBadge').textContent = newCount ? `(${newCount})` : '';
    if(data.length === 0){ el.innerHTML = `<div class="empty-state">No inquiries yet. When a customer submits the form, it will appear here.</div>`; return; }
    el.innerHTML = `<table class="admin-table">
      <thead><tr><th>Ref</th><th>Customer</th><th>Phone</th><th>Status</th><th>Date</th><th>Notes</th></tr></thead>
      <tbody>${data.map(i => `
        <tr>
          <td><strong>${i.reference||'—'}</strong><br><small>${i.product_name||'General'}</small></td>
          <td>${i.customer_name}<br><small>${i.city}</small></td>
          <td><a href="https://wa.me/${(i.whatsapp||'').replace(/\D/g,'')}" target="_blank">${i.whatsapp}</a></td>
          <td>
            <select data-status="${i.id}" style="padding:6px 8px;border:1px solid var(--line);border-radius:8px;font-family:inherit;font-size:.8rem">
              ${['New','Contacted','Confirmed','Cancelled','Spam'].map(s => `<option ${s===i.status?'selected':''}>${s}</option>`).join('')}
            </select>
          </td>
          <td><small>${new Date(i.created_at).toLocaleString()}</small></td>
          <td><small>${i.message || ''}</small></td>
        </tr>`).join('')}
      </tbody></table>`;

    el.querySelectorAll('[data-status]').forEach(sel => {
      sel.addEventListener('change', async () => {
        await supabase.from('inquiries').update({ status: sel.value }).eq('id', sel.dataset.status);
        loadInquiries();
      });
    });
  }

  // ---- Orders (simple list) ----
  async function loadOrders(){
    const el = document.getElementById('ordersList');
    const { data, error } = await supabase.from('orders').select('*').order('created_at', {ascending:false});
    if(error || !data){ el.innerHTML = `<div class="empty-state">Could not load orders</div>`; return; }
    if(data.length === 0){ el.innerHTML = `<div class="empty-state">No orders yet. Orders are created after an inquiry is confirmed on call.</div>`; return; }
    el.innerHTML = `<table class="admin-table">
      <thead><tr><th>ID</th><th>Price</th><th>Payment</th><th>Status</th><th>Date</th></tr></thead>
      <tbody>${data.map(o => `
        <tr>
          <td>#${o.id}</td>
          <td>${fmt(o.agreed_price)}</td>
          <td>${o.payment_method||'—'}</td>
          <td>${o.payment_status||'—'}</td>
          <td><small>${new Date(o.created_at).toLocaleString()}</small></td>
        </tr>`).join('')}
      </tbody></table>`;
  }
})();
