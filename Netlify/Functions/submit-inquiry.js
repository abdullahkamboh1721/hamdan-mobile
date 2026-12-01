// Netlify Function — lead receive karta hai, Supabase mein save karta hai, Brevo se email bhejta hai
exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json' };
  if(event.httpMethod !== 'POST'){
    return { statusCode: 405, headers, body: JSON.stringify({ ok:false, error:'Method not allowed' }) };
  }

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { return { statusCode: 400, headers, body: JSON.stringify({ ok:false, error:'Invalid JSON' }) }; }

  // Basic validation
  const name = (body.customer_name || '').trim();
  const whatsapp = (body.whatsapp || '').trim();
  const city = (body.city || '').trim();
  if(!name || !whatsapp || !city){
    return { statusCode: 400, headers, body: JSON.stringify({ ok:false, error:'Missing required fields' }) };
  }
  if(name.length > 80 || whatsapp.length > 20 || city.length > 60){
    return { statusCode: 400, headers, body: JSON.stringify({ ok:false, error:'Field too long' }) };
  }
  if(body._gotcha){ return { statusCode: 200, headers, body: JSON.stringify({ ok:true, reference:'SPAM' }) }; }

  const reference = 'INQ-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-4);

  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const BREVO_KEY    = process.env.BREVO_API_KEY;
  const TO_EMAIL     = process.env.NOTIFY_EMAIL;
  const FROM_EMAIL   = process.env.FROM_EMAIL || 'no-reply@hamdanmobiles.com';

  const record = {
    reference,
    product_id: body.product_id ? Number(body.product_id) : null,
    product_name: body.product_name || null,
    customer_name: name,
    whatsapp,
    city,
    pta_preference: body.pta_preference || null,
    budget_range: body.budget_range || null,
    message: body.message || null,
    status: 'New'
  };

  try{
    // Save to Supabase using REST (service role bypasses RLS)
    const res = await fetch(`${SUPABASE_URL}/rest/v1/inquiries`, {
      method: 'POST',
      headers: {
        'apikey': SERVICE_KEY,
        'Authorization': `Bearer ${SERVICE_KEY}`,
        'Content-Type': 'application/json',
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(record)
    });
    if(!res.ok){
      const t = await res.text();
      console.error('Supabase insert failed', t);
      throw new Error('DB insert failed');
    }
  } catch(err){
    console.error(err);
    return { statusCode: 500, headers, body: JSON.stringify({ ok:false, error:'Could not save inquiry' }) };
  }

  // Send email via Brevo (non-blocking — even if it fails, lead is saved)
  try{
    await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'api-key': BREVO_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        sender: { name: 'Hamdan Mobiles', email: FROM_EMAIL },
        to: [{ email: TO_EMAIL, name: 'Hamdan Mobiles Admin' }],
        subject: `New Inquiry: ${record.product_name || 'General'} — ${name} (${city})`,
        htmlContent: `
          <h2 style="font-family:Inter,sans-serif">New Inquiry — Hamdan Mobiles</h2>
          <p><strong>Reference:</strong> ${reference}</p>
          <p><strong>Product:</strong> ${record.product_name || '—'}</p>
          <p><strong>Customer:</strong> ${name}</p>
          <p><strong>WhatsApp:</strong> ${whatsapp}</p>
          <p><strong>City:</strong> ${city}</p>
          <p><strong>PTA preference:</strong> ${record.pta_preference || '—'}</p>
          <p><strong>Budget:</strong> ${record.budget_range || '—'}</p>
          <p><strong>Message:</strong><br>${(record.message || '—').replace(/\n/g,'<br>')}</p>
          <hr>
          <p><a href="https://YOUR-SITE.netlify.app/admin/index.html">Open Admin Panel</a></p>
        `
      })
    });
  } catch(err){
    console.error('Email send failed', err);
  }

  return { statusCode: 200, headers, body: JSON.stringify({ ok:true, reference }) };
};
