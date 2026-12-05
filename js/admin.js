(function(){
  const loginView = document.getElementById('loginView');
  const dashView = document.getElementById('dashboardView');
  const fmt = n => n ? 'Rs ' + Number(n).toLocaleString('en-PK') : '—';
  
  let cropper = null;
  let currentUploadTarget = null; 
  let uploadedImagesArray = []; 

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
    const btn = document.getElementById('cropSaveBtn');
    btn.textContent = 'Uploading...'; btn.disabled = true;

    cropper.getCroppedCanvas().toBlob(async (blob) => {
      cropModal.style.display = 'none';
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.jpg`;
      
      const { data, error } = await supabase.storage.from('shop-images').upload(fileName, blob, { contentType: 'image/jpeg' });
      
      if(error) { alert("Upload failed: " + error.message); btn.textContent = 'Crop & Upload'; btn.disabled = false; return; }
      
      const { data: urlData } = supabase.storage.from('shop-images').getPublicUrl(fileName);
      const publicUrl = urlData.publicUrl;

      if(currentUploadTarget === 'product') {
        uploadedImagesArray.push(publicUrl);
        renderImagePreviews();
      }
      if(currentUploadTarget === 'logo') document.getElementById('set_logo_url').value = publicUrl;
      if(currentUploadTarget === 'hero') document.getElementById('set_hero_image_url').value = publicUrl;
      
      btn.textContent = 'Crop & Upload'; btn.disabled = false;
    }, 'image/jpeg', 0.85);
  });

  document.getElementById('pf_imageFile').addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    if(files.length > 0) {
      openCropper(files[0], 'product');
      if(files.length > 1) alert("Multiple images selected. Please crop them one by one. (1st image loaded)");
    }
  });

  function renderImagePreviews() {
    const el = document.getElementById('imagePreviewArea');
    el.innerHTML = uploadedImagesArray.map((url, i) => `
      <div style="position:relative; display:inline-block; margin:5px;">
        <img src="${url}" style="width:60px; height:60px; object-fit:cover; border-radius:8px;">
        <button type="button" onclick="removeImg(${i})" style="position:absolute; top:-5px; right:-5px; background:red; color:white; border-radius:50%; width:20px; height:20px; font-size:12px;">x</button>
      </div>
    `).join('');
  }

  window.removeImg = (index) => {
    uploadedImagesArray.splice(index, 1);
    renderImagePreviews();
  };

  document.getElementById('set_logoFile').addEventListener('change', (e) => { if(e.target.files[0]) openCropper(e.target.files[0], 'logo'); });
  document.getElementById('set_heroFile').addEventListener('change', (e) => { if(e.target.files[0]) openCropper(e.target.files[0], 'hero'); });

  // --- AUTHENTICATION ---
  document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email: document.getElementById('loginEmail').value, password: document.getElementById('loginPassword').value });
    if(error) { document.getElementById('loginError').textContent = error.message; document.getElementById('loginError').style.display = 'block'; }
  });

  document.getElementById('logoutBtn').addEventListener('click', async () => { await supabase.auth.signOut(); location.reload(); });

  supabase.auth.getSession().then(({ data }) => {
    if(data.session){ 
      loginView.style.display = 'none'; dashView.style.display = 'block'; 
      loadProducts(); loadInquiries(); loadSettings(); loadSellRequests(); 
    }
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

  async function openProductForm(p){
    formWrap.style.display = 'block';
    const F = id => document.getElementById(id);
    F('pf_id').value = p?.id || ''; F('pf_name').value = p?.name || ''; F('pf_brand').value = p?.brand || 'Apple'; F('pf_storage').value = p?.storage || ''; F('pf_pta').value = p?.pta_status || 'PTA Approved'; F('pf_condition').value = p?.condition || 'New'; F('pf_battery').value = p?.battery_health || ''; F('pf_pricetype').value = p?.price_type || 'range'; F('pf_warranty').value = p?.warranty || 'No warranty'; F('pf_min').value = p?.price_min || ''; F('pf_max').value = p?.price_max || ''; F('pf_exact').value = p?.price_exact || ''; F('pf_image').value = p?.image_url || ''; F('pf_stock').value = p?.stock_status || 'Available'; F('pf_featured').value = p?.featured ? 'true' : 'false';
    formWrap.scrollIntoView({behavior:'smooth'});

    uploadedImagesArray = [];
    if(p?.id) {
      const { data } = await supabase.from('product_images').select('*').eq('product_id', p.id);
      if(data) {
        uploadedImagesArray = data.map(img => img.image_url);
        renderImagePreviews();
      }
    } else {
      document.getElementById('imagePreviewArea').innerHTML = '';
    }
  }

  document.getElementById('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const F = id => document.getElementById(id).value;
    const coverImage = uploadedImagesArray.length > 0 ? uploadedImagesArray[0] : (F('pf_image') || null);
    
    const payload = { name: F('pf_name'), brand: F('pf_brand'), storage: F('pf_storage')||null, pta_status: F('pf_pta'), condition: F('pf_condition'), battery_health: F('pf_battery')||null, price_type: F('pf_pricetype'), warranty: F('pf_warranty'), price_min: F('pf_min')?Number(F('pf_min')):null, price_max: F('pf_max')?Number(F('pf_max')):null, price_exact: F('pf_exact')?Number(F('pf_exact')):null, image_url: coverImage, stock_status: F('pf_stock'), featured: F('pf_featured')==='true' };
    
    const id = F('pf_id');
    let productId = id;

    if(id) {
      await supabase.from('products').update(payload).eq('id', id);
      await supabase.from('product_images').delete().eq('product_id', id); 
    } else {
      const { data } = await supabase.from('products').insert(payload).select().single();
      if(data) productId = data.id;
    }

    if(productId && uploadedImagesArray.length > 0) {
      const imgRecords = uploadedImagesArray.map(url => ({ product_id: productId, image_url: url }));
      await supabase.from('product_images').insert(imgRecords);
    }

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
    for(let item of updates) { await supabase.from('settings').upsert({ key: item.key, value: item.value }); }
    btn.textContent = 'Saved!'; setTimeout(() => { btn.textContent = 'Save Settings'; btn.disabled = false; }, 2000);
  });

  // --- INQUIRIES ---
  let allInquiries = []; 

  async function loadInquiries(){
    const { data } = await supabase.from('inquiries').select('*').order('created_at', {ascending:false});
    if(!data) return;
    allInquiries = data;
    renderInquiries(allInquiries);
  }

  function renderInquiries(list) {
    const el = document.getElementById('inquiriesList');
    if(list.length === 0){ el.innerHTML = '<div class="empty-state">No inquiries found.</div>'; return; }
    
    el.innerHTML = `<table class="admin-table"><thead><tr><th>Ref & Date</th><th>Customer</th><th>Details</th><th>Status</th><th>Action</th></tr></thead><tbody>${list.map(i => `
      <tr>
        <td>
          <strong>${i.reference}</strong><br>
          <small>${new Date(i.created_at).toLocaleDateString()}</small>
        </td>
        <td>
          ${i.customer_name}<br>
          <small><a href="https://wa.me/${(i.whatsapp||'').replace(/\D/g,'')}" target="_blank">${i.whatsapp}</a></small><br>
          <small>${i.city}</small>
        </td>
        <td style="max-width:300px; font-size:0.85rem;">
          <strong>Phone:</strong> ${i.product_name||'General'}<br>
          <strong>PTA:</strong> ${i.pta_preference || 'Same as listed'}<br>
          <strong>Budget:</strong> ${i.budget_range || '—'}<br>
          <span style="color:var(--muted); font-style:italic;">"${i.message || 'No message'}"</span>
        </td>
        <td>
          <select onchange="updateInquiryStatus(${i.id}, this.value)" style="padding:4px;">
            ${['New','Contacted','Confirmed','Cancelled'].map(s => `<option ${s===i.status?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
        <td>
          <button class="btn btn-primary btn-sm" onclick="downloadAdminPDF('${encodeURIComponent(JSON.stringify(i))}')">Receipt</button>
        </td>
      </tr>`).join('')}</tbody></table>`;
  }

  document.getElementById('adminSearch').addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase();
    const filtered = allInquiries.filter(i => 
      (i.reference||'').toLowerCase().includes(q) || 
      (i.customer_name||'').toLowerCase().includes(q) || 
      (i.whatsapp||'').includes(q)
    );
    renderInquiries(filtered);
  });

  window.updateInquiryStatus = async (id, status) => {
    await supabase.from('inquiries').update({ status }).eq('id', id);
    loadInquiries();
  };

  window.downloadAdminPDF = (encodedJSON) => {
    const i = JSON.parse(decodeURIComponent(encodedJSON));
    const html = `
      <div style="padding: 30px; font-family: sans-serif;">
        <h2 style="color:#0B0B0F; margin-bottom:5px;">Hamdan Mobiles</h2>
        <p style="font-size:12px; color:#666; margin-top:0;">Inquiry Receipt</p>
        <hr style="border:1px solid #ddd; margin:15px 0;">
        <p><strong>Ref:</strong> ${i.reference}</p>
        <p><strong>Customer:</strong> ${i.customer_name} (${i.whatsapp})</p>
        <p><strong>City:</strong> ${i.city}</p>
        <p><strong>Product:</strong> ${i.product_name || 'General Inquiry'}</p>
        <p><strong>PTA Pref:</strong> ${i.pta_preference || 'N/A'}</p>
        <p><strong>Budget:</strong> ${i.budget_range || 'N/A'}</p>
        <p><strong>Message:</strong> ${i.message || 'None'}</p>
        <hr style="border:1px solid #ddd; margin:15px 0;">
        <p style="font-size:12px;">Date: ${new Date(i.created_at).toLocaleString()}</p>
      </div>
    `;
    const opt = { margin: 0, filename: `Receipt_${i.reference}.pdf`, html2canvas: { scale: 2 }, jsPDF: { unit: 'mm', format: 'a5', orientation: 'portrait' } };
    html2pdf().set(opt).from(html).save();
  };

  // --- SELL REQUESTS ---
  async function loadSellRequests(){
    const el = document.getElementById('sellList');
    const { data } = await supabase.from('sell_requests').select('*').order('created_at', {ascending:false});
    if(!data || data.length === 0){ el.innerHTML = '<div class="empty-state">No sell requests yet.</div>'; return; }
    
    el.innerHTML = `<table class="admin-table"><thead><tr><th>Date</th><th>Customer</th><th>Phone Details</th><th>Expected Price</th><th>Status</th></tr></thead><tbody>${data.map(r => `
      <tr>
        <td><small>${new Date(r.created_at).toLocaleDateString()}</small></td>
        <td>${r.customer_name}<br><small><a href="https://wa.me/${(r.whatsapp||'').replace(/\D/g,'')}" target="_blank">${r.whatsapp}</a> (${r.city})</small></td>
        <td><strong>${r.phone_model}</strong><br><small>${r.pta_status} · ${r.condition}</small><br><span style="font-size:0.75rem; color:var(--muted)">${r.message||''}</span></td>
        <td>${r.expected_price || '—'}</td>
        <td>
          <select onchange="updateSellStatus(${r.id}, this.value)" style="padding:4px;">
            ${['New','Contacted','Done','Cancelled'].map(s => `<option ${s===r.status?'selected':''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>`).join('')}</tbody></table>`;
  }

  window.updateSellStatus = async (id, status) => {
    await supabase.from('sell_requests').update({ status }).eq('id', id);
    loadSellRequests();
  };
})();
