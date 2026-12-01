exports.handler = async (event) => {
  const headers = { 'Content-Type': 'application/json' };
  if(event.httpMethod !== 'POST'){
    return { statusCode: 405, headers, body: JSON.stringify({ ok:false, error:'Method not allowed' }) };
  }

  let body;
  try { body = JSON.parse(event.body || '{}'); }
  catch { return { statusCode: 400, headers, body: JSON.stringify({ ok:false, error:'Invalid JSON' }) }; }

  const name = (body.customer_name || '').trim();
  const whatsapp = (body.whatsapp || '').trim();
  const city = (body.city || '').trim();
  
  if(!name || !whatsapp || !city){
    return { statusCode: 400, headers, body: JSON.stringify({ ok:false, error:'Missing required fields' }) };
  }

  const reference = 'INQ-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-4);

  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SERVICE_KEY  = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const BREVO_KEY    = process.env.BREVO_API_KEY;
  const TO_EMAIL     = process.env.NOTIFY_EMAIL;

  // Agar koi key missing hai toh foran error dein
  if(!SUPABASE_URL || !SERVICE_KEY) {
      return { statusCode: 500, headers, body: JSON.stringify({ ok:false, error:'Environment Variables missing in Netlify!' }) };
  }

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
      const errorText = await res.text();
      // ASAL ERROR YAHAN SE MILEGA
      return { statusCode: 500, headers, body: JSON.stringify({ ok:false, error: 'Supabase Error: ' + errorText }) };
    }
  } catch(err){
    return { statusCode: 500, headers, body: JSON.stringify({ ok:false, error: 'Network Error: ' + err.message }) };
  }

  // Email bhejne ka code (agar fail bhi ho toh form na rukay)
  try{
    if(BREVO_KEY && TO_EMAIL) {
        await fetch('https://api.brevo.com/v3/smtp/email', {
          method: 'POST',
          headers: {
            'accept': 'application/json',
            'api-key': BREVO_KEY,
            'content-type': 'application/json'
          },
          body: JSON.stringify({
            sender: { name: 'Hamdan Mobiles', email: 'Abdullah.kamboh.1721@gmail.com' },
            to: [{ email: TO_EMAIL, name: 'Hamdan Mobiles Admin' }],
            subject: `New Inquiry: ${record.product_name || 'General'} — ${name}`,
            htmlContent: `<p><strong>Name:</strong> ${name}</p><p><strong>WhatsApp:</strong> ${whatsapp}</p><p><strong>City:</strong> ${city}</p>`
          })
        });
    }
  } catch(err){
    console.error('Email failed', err);
  }

  return { statusCode: 200, headers, body: JSON.stringify({ ok:true, reference }) };
};
