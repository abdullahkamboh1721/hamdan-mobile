(function(){
  const wrap = document.getElementById('productWrap');
  if(!wrap) return;

  const id = new URLSearchParams(location.search).get('id');
  if(!id){ wrap.innerHTML = `<div class="empty-state">No phone selected. <a href="/shop.html">Browse all phones</a>.</div>`; return; }

  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  function priceHTML(p){
    if(p.price_type === 'exact' && p.price_exact) return fmt(p.price_exact) + '<small>Final price confirmed on call</small>';
    if(p.price_min && p.price_max) return `${fmt(p.price_min)} – ${fmt(p.price_max)}<small>Price depends on condition</small>`;
    return 'Ask for price';
  }

  async function loadProduct() {
    const { data: p, error } = await supabase.from('products').select('*').eq('id', id).single();
    if(error || !p){
      wrap.innerHTML = `<div class="empty-state">Phone not found. <a href="/shop.html">Back to shop</a>.</div>`;
      return;
    }
    document.title = `${p.name} — Hamdan Mobiles`;
    
    // Fetch extra images
    let allImages = [p.image_url].filter(Boolean);
    const { data: extraImgs } = await supabase.from('product_images').select('image_url').eq('product_id', id);
    if(extraImgs && extraImgs.length > 0) {
      extraImgs.forEach(img => { if(!allImages.includes(img.image_url)) allImages.push(img.image_url); });
    }

    const badge = p.stock_status !== 'Available' ? `<span class="pc-badge ${p.stock_status.toLowerCase()}" style="position:static;display:inline-block;margin-bottom:12px">${p.stock_status}</span>` : '';

    const thumbsHTML = allImages.length > 1 ? `
      <div class="thumb-gallery">
        ${allImages.map((img, i) => `<img src="${img}" class="${i===0?'active':''}" onclick="changeMainImg(this, '${img}')">`).join('')}
      </div>
    ` : '';

    wrap.innerHTML = `
      <div class="pd-layout">
        <div class="reveal">
          <div class="pd-media">
            <img src="${allImages[0] || ''}" id="mainProductImg" alt="${p.name}">
          </div>
          ${thumbsHTML}
        </div>
        <div class="pd-info reveal">
          ${badge}
          <div class="eyebrow">${p.brand}${p.storage ? ' · ' + p.storage : ''}</div>
          <h1>${p.name}</h1>
          <div class="pd-price">${priceHTML(p)}</div>

          <dl class="pd-specs">
            <div><dt>PTA Status</dt><dd>${p.pta_status || '—'}</dd></div>
            <div><dt>Condition</dt><dd>${p.condition || '—'}</dd></div>
            <div><dt>Storage</dt><dd>${p.storage || '—'}</dd></div>
            <div><dt>Battery</dt><dd>${p.battery_health || '—'}</dd></div>
            <div><dt>Warranty</dt><dd>${p.warranty || 'No warranty'}</dd></div>
            <div><dt>Stock</dt><dd>${p.stock_status}</dd></div>
          </dl>

          <div class="pd-actions">
            <a href="#inquirySection" class="btn btn-gold" id="goInquiry">Inquire about this phone →</a>
            <a href="https://wa.me/${(window.DYNAMIC_CFG?.whatsapp||'').replace(/\D/g,'')}?text=${encodeURIComponent('Hi, I want to ask about ' + p.name)}" class="btn btn-ghost" target="_blank">Ask on WhatsApp</a>
          <div class="pd-actions">
  <a href="#inquirySection" class="btn btn-gold" id="goInquiry">Inquire about this phone →</a>
  <a href="https://wa.me/${(window.DYNAMIC_CFG?.whatsapp||'').replace(/\D/g,'')}?text=${encodeURIComponent('Hi, I want to ask about ' + p.name)}" class="btn btn-ghost" target="_blank">Ask on WhatsApp</a>
  
  <!-- Share Button -->
  <button class="btn btn-ghost" onclick="shareProduct('${p.name.replace(/'/g, "\\'")}')">🔗 Share</button>
</div>
          </div>

          <div class="pd-note">
            Prices and availability are confirmed by our team before any payment. COD only in Rawalpindi.
          </div>
        </div>
      </div>`;

    document.getElementById('productId').value = p.id;
    document.getElementById('productName').value = p.name;
    document.getElementById('inquirySection').style.display = 'block';
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  }

  window.changeMainImg = (el, src) => {
    document.getElementById('mainProductImg').src = src;
    document.querySelectorAll('.thumb-gallery img').forEach(img => img.classList.remove('active'));
    el.classList.add('active');
  };
window.shareProduct = (productName) => {
  const url = window.location.href;
  if (navigator.share) {
    navigator.share({
      title: productName + ' - Hamdan Mobiles',
      text: 'Check out this ' + productName + ' at Hamdan Mobiles!',
      url: url
    }).catch(console.error);
  } else {
    navigator.clipboard.writeText(url);
    alert('Product link copied to clipboard!');
  }
};
  loadProduct();
})();
