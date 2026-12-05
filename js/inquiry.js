(function(){
  const form = document.getElementById('inquiryForm');
  if(!form) return;
  const success = document.getElementById('formSuccess');
  const errorEl = document.getElementById('formError');
  const btn = document.getElementById('submitBtn');
  const pdfBtn = document.getElementById('downloadPdfBtn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    success.style.display = 'none'; errorEl.style.display = 'none'; pdfBtn.style.display = 'none';
    const payload = Object.fromEntries(new FormData(form).entries());

    btn.disabled = true; btn.textContent = 'Sending...';

    try{
      const res = await fetch('/.netlify/functions/submit-inquiry', {
        method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify(payload)
      });
      const data = await res.json();
      if(!res.ok || !data.ok) throw new Error(data.error || 'Unknown server error');

      success.innerHTML = `Request received. Ref: <strong>${data.reference}</strong>. Our team will contact you shortly on WhatsApp.`;
      success.style.display = 'block';
      
      // --- PDF Logic ---
      document.getElementById('pdf_ref').textContent = data.reference;
      document.getElementById('pdf_date').textContent = new Date().toLocaleDateString();
      document.getElementById('pdf_name').textContent = payload.customer_name;
      document.getElementById('pdf_phone').textContent = payload.whatsapp;
      document.getElementById('pdf_city').textContent = payload.city;
      document.getElementById('pdf_product').textContent = payload.product_name;
      document.getElementById('pdf_pta').textContent = payload.pta_preference || 'Same as listed';
      document.getElementById('pdf_budget').textContent = payload.budget_range || 'Not specified';
      document.getElementById('pdf_message').textContent = payload.message || 'None';
      
      pdfBtn.style.display = 'flex'; // Show download button
      form.reset(); btn.textContent = 'Sent ✓';
    } catch(err){
      errorEl.textContent = 'Error: ' + err.message;
      errorEl.style.display = 'block';
      btn.disabled = false; btn.textContent = 'Send inquiry →';
    }
  });

  // PDF Download Trigger
  pdfBtn.addEventListener('click', () => {
    const element = document.getElementById('pdfTemplate');
    const opt = {
      margin:       10,
      filename:     `Hamdan_Mobiles_Inquiry_${document.getElementById('pdf_ref').textContent}.pdf`,
      image:        { type: 'jpeg', quality: 0.98 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  });
})();
