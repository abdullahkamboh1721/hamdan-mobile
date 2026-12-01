// Inquiry form submit — Netlify Function ke through
(function(){
  const form = document.getElementById('inquiryForm');
  if(!form) return;

  const success = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');
  const btn = document.getElementById('submitBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    success.style.display = 'none';
    errorEl.style.display = 'none';

    const fd = new FormData(form);
    const payload = Object.fromEntries(fd.entries());

    if(!payload.customer_name || !payload.whatsapp || !payload.city){
      errorEl.textContent = 'Please fill name, WhatsApp number, and city.';
      errorEl.style.display = 'block';
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Sending…';

    try{
      const res = await fetch('/.netlify/functions/submit-inquiry', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if(!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong');

      success.textContent = `Request received. Reference: ${data.reference}. Our team will contact you shortly on WhatsApp from the shop.`;
      success.style.display = 'block';
      form.reset();
      btn.textContent = 'Sent ✓';
      setTimeout(() => { btn.disabled = false; btn.textContent = 'Send inquiry →'; }, 4000);
    } catch(err){
      errorEl.textContent = 'Could not submit right now. Please WhatsApp us directly at ' + window.SHOP_CONFIG.phone;
      errorEl.style.display = 'block';
      btn.disabled = false;
      btn.textContent = 'Send inquiry →';
    }
  });
})();
