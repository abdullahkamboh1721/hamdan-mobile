(function(){
  const wrap = document.getElementById('productWrap');
  if(!wrap) return;

  const id = new URLSearchParams(location.search).get('id');
  if(!id){ wrap.innerHTML = `<div class="empty-state">No phone selected. <a href="/shop.html">Browse all phones</a>.</div>`; return; }

  const fmt = n => 'Rs ' + Number(n).toLocaleString('en-PK');

  function priceHTML(p){
    if(p.price_type === 'exact' && p.price_exact) return fmt(p.price_exact) + '<small>Final price confirmed on call</small>';
    if(p.price_min && p.price_max) return `${fmt(p.price_min)} – ${fmt(p.price_max)}<small>Price depends on condition — confirmed on call</small>`;
    return 'Ask for price<small>Contact us for current price</small>';
  }

  supabase.from('products').select('*').eq('id', id).single().then(({ data: p, error }) => {
    if(error || !p){
      wrap.innerHTML = `<div class="empty-state">Phone not found. <a href="/shop.html">Back to shop</a>.</div>`;
      return;
    }
    document.title = `${p.name} — Hamdan Mobiles`;
    const badge = p.stock_status !== 'Available' ? `<span class="pc-badge ${p.stock_status.toLowerCase()}" style="position:static;display:inline-block;margin-bottom:12px">${p.stock_status}</span>` : '';

    wrap.innerHTML = `
      <div class="pd-layout">
        <div class="pd-media reveal">
          <img src="${p.image_url || ''}" alt="${p.name}">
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
            <a href="https://wa.me/${(window.SHOP_CONFIG.whatsapp||'').replace(/\\D/g,'')}?text=${encodeURIComponent('Hi, I want to ask about ' + p.name)}" class="btn btn-ghost" target="_blank">Ask on WhatsApp</a>
          </div>

          <div class="pd-note">
            Prices and availability are confirmed by our team before any payment. COD only in Rawalpindi. Other cities require advance payment.
            <br><br>
            <strong>Note:</strong> The image shown is representative. Actual unit photos are shared on WhatsApp before dispatch.
          </div>
        </div>
      </div>`;

    document.getElementById('productId').value = p.id;
    document.getElementById('productName').value = p.name;
    document.getElementById('inquirySection').style.display = 'block';
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  });
})();
