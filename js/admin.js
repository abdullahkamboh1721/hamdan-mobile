(function(){
  const loginView = document.getElementById('loginView');
  const dashView = document.getElementById('dashboardView');
  const fmt = n => n ? 'Rs ' + Number(n).toLocaleString('en-PK') : '—';
  
  let cropper = null;
  let currentUploadTarget = null; // 'product', 'logo', 'hero'

  // --- CROPPER LOGIC ---
  const cropModal = document.getElementById('cropModal');
  const imageToCrop = document.getElementById('imageToCrop');

  function openCropper(file, target) {
    currentUploadTarget = target;
    const reader = new FileReader();
    reader.onload = (e) => {
      imageToCrop.src = e.target.result;
      cropModal.style.display = 'flex';
      if(cropper) cropper.destroy();
      cropper = new Cropper(imageToCrop, { aspectRatio: target === 'product' ? 4/5 : NaN, viewMode: 1 });
    };
    reader.readAsDataURL(file);
  }

  document.getElementById('cropCancelBtn').addEventListener('click', () => {
    cropModal.style.display = 'none';
    if(cropper) cropper.destroy();
  });

  document.getElementById('cropSaveBtn').addEventListener('click', () => {
    if(!cropper) return;
    cropper.getCroppedCanvas().toBlob(async (blob) => {
      cropModal.style.display = 'none';
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      
      // Upload to Supabase Storage
      const { data, error } = await supabase.storage.from('shop-images').upload(fileName, blob, { contentType: 'image/jpeg' });
      
      if(error) { alert("Upload failed: " + error.message); return; }
      
      const { data: urlData } = supabase.storage.from('shop-images').getPublicUrl(fileName);
      const publicUrl = urlData.publicUrl;

      if(currentUploadTarget === 'product') document.getElementById('pf_image').value = publicUrl;
      if(currentUploadTarget === 'logo') document.getElementById('set_logo_url').value = publicUrl;
      if(currentUploadTarget === 'hero') document.getElementById('set_hero_image_url').value = publicUrl;
      
    }, 'image/jpeg', 0.85);
  });

  // File input listeners
  document.getElementById('pf_imageFile').addEventListener('change', (e) => {
    if(e.target.files[0]) openCropper(e.target.files[0], 'product');
  });
  document.getElementById('set_logoFile').addEventListener('change', (e) => {
    if(e.target.files[0]) openCropper(e.target.files[0], 'logo');
  });
  document.getElementById('set_heroFile').addEventListener('change', (e) => {
    if(e.target.files[0]) openCropper(e.target.files[0], 'hero');
  });

  // --- AUTHENTICATION ---
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email: document.getElementById('loginEmail').value, password: document.getElementById('loginPassword').value });
    if(error) { document.getElementById('loginError').textContent = error.message; document.getElementById('loginError').style.display = 'block'; }
  });

  document.getElementById('logoutBtn').addEventListener('click', async () => { await supabase.auth.signOut(); location.reload(); });

  supabase.auth.getSession().then(({ data }) => {
    if(data.session){ loginView.style.display = 'none'; dashView.style.display = 'block'; loadProducts(); loadInquiries(); loadSettings(); }
  });

  // --- TABS ---
  document.querySelectorAll('.admin-tabs button').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tabs button').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');
      btn.classList.add('active');
      document.getElementById('tab-' + btn.dataset.tab).style.display = 'block';
    });
  });

  // --- PRODUCTS ---
  async function loadProducts(){
    const el = document.getElementById('productsList');
    const { data } = await supabase.from('products').select('*').order('created_at', {ascending:false});
    if(!data || data.length === 0){ el.innerHTML = '<div class="empty-state">No products found.</div>'; return; }
    
    el.innerHTML = `<table class="admin-table"><thead><tr><th></th><th>Name</th><th>Price</th><th>Stock</th><th></th></tr></thead><tbody>${data.map(p => `
      <tr>
        <td><img class="thumb" src="${p.image_url||''}"></td>
        <td><strong>${p.name}</strong><br><small>${p.brand}</small></td>
        <td>${p.price_type==='exact' ? fmt(p.price_exact) : fmt(p.price_min)+' – '+fmt(p.price_max)}</td>
        <td><span class="tag ${p.stock_status==='Available'?'Confirmed':'Cancelled'}">${p.stock_status}</span></td>
        <td><button class="btn btn-ghost btn-sm" data-edit='${JSON.stringify(p).replace(/'/g, "&#39;")}'>Edit</button></td>
      </tr>`).join('')}</tbody></table>`;

    el.querySelectorAll('[data-edit]').forEach(b => b.addEventListener('click', () => openProductForm(JSON.parse(b.dataset.edit))));
  }

  const formWrap = document.getElementById('productFormWrap');
  document.getElementById('addProductBtn').addEventListener('click', () => openProductForm(null));
  document.getElementById('cancelProductBtn').addEventListener('click', () => formWrap.style.display = 'none');

  function openProductForm(p){
    formWrap.style.display = 'block';
    const F = id => document.getElementById(id);
    F('pf_id').value = p?.id || ''; F('pf_name').value = p?.name || ''; F('pf_brand').value = p?.brand || 'Apple'; F('pf_storage').value = p?.storage || ''; F('pf_pta').value = p?.pta_status || 'PTA Approved'; F('pf_condition').value = p?.condition || 'New'; F('pf_battery').value = p?.battery_health || ''; F('pf_pricetype').value = p?.price_type || 'range'; F('pf_warranty').value = p?.warranty || 'No warranty'; F('pf_min').value = p?.price_min || ''; F('pf_max').value = p?.price_max || ''; F('pf_exact').value = p?.price_exact || ''; F('pf_image').value = p?.image_url || ''; F('pf_stock').value = p?.stock_status || 'Available'; F('pf_featured').value = p?.featured ? 'true' : 'false';
    formWrap.scrollIntoView({behavior:'smooth'});
  }

  document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const F = id => document.getElementById(id).value;
    const payload = { name: F('pf_name'), brand: F('pf_brand'), storage: F('pf_storage')||null, pta_status: F('pf_pta'), condition: F('pf_condition'), battery_health: F('pf_battery')||null, price_type: F('pf_pricetype'), warranty: F('pf_warranty'), price_min: F('pf_min')?Number(F('pf_min')):null, price_max: F('pf_max')?Number(F('pf_max')):null, price_exact: F('pf_exact')?Number(F('pf_exact')):null, image_url: F('pf_image')||null, stock_status: F('pf_stock'), featured: F('pf_featured')==='true' };
    
    const id = F('pf_id');
    const res = id ? await supabase.from('products').update(payload).eq('id', id) : await supabase.from('products').insert(payload);
    if(res.error){ alert('Error: ' + res.error.message); return; }
    formWrap.style.display = 'none'; loadProducts();
  });

  // --- SETTINGS ---
  async function loadSettings(){
    const { data } = await supabase.from('settings').select('*');
    if(!data) return;
    data.forEach(row => {
      const input = document.getElementById('set_' + row.key);
      if(input) input.value = row.value || '';
    });
  }

  document.getElementById('settingsForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = document.getElementById('saveSettingsBtn');
    btn.textContent = 'Saving...'; btn.disabled = true;

    const keys = ['shop_name','phone','whatsapp','email','address','hours','hero_title','hero_subtitle','logo_url','hero_image_url'];
    const updates = keys.map(k => ({ key: k, value: document.getElementById('set_' + k).value }));

    for(let item of updates) {
      await supabase.from('settings').upsert({ key: item.key, value: item.value });
    }
    btn.textContent = 'Saved!'; setTimeout(() => { btn.textContent = 'Save Settings'; btn.disabled = false; }, 2000);
  });

  // --- INQUIRIES ---
  async function loadInquiries(){
    const el = document.getElementById('inquiriesList');
    const { data } = await supabase.from('inquiries').select('*').order('created_at', {ascending:false});
    if(!data || data.length === 0){ el.innerHTML = '<div class="empty-state">No inquiries.</div>'; return; }
    el.innerHTML = `<table class="admin-table"><thead><tr><th>Ref</th><th>Customer</th><th>WhatsApp</th><th>Status</th></tr></thead><tbody>${data.map(i => `
      <tr>
        <td><strong>${i.reference}</strong><br><small>${i.product_name||'General'}</small></td>
        <td>${i.customer_name}<br><small>${i.city}</small></td>
        <td><a href="https://wa.me/${(i.whatsapp||'').replace(/\D/g,'')}" target="_blank">${i.whatsapp}</a></td>
        <td>
          <select onchange="updateInquiryStatus(${i.id}, this.value)" style="padding:4px;">
            ${['New','Contacted','Confirmed','Cancelled'].map(s => `<option ${s===i.status?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>`).join('')}</tbody></table>`;
  }

  window.updateInquiryStatus = async (id, status) => {
    await supabase.from('inquiries').update({ status }).eq('id', id);
  };
})();
