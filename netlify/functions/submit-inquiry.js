exports.handler = async (event) => {
  console.log("=== Function Started ===");
  const headers = { 'Content-Type': 'application/json' };

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ ok: false, error: 'Method Not Allowed' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body || '{}');
  } catch (err) {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'Invalid JSON' }) };
  }

  const name = (body.customer_name || '').trim();
  const whatsapp = (body.whatsapp || '').trim();
  const city = (body.city || '').trim();

  if (!name || !whatsapp || !city) {
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'Missing required fields' }) };
  }

  const reference = 'INQ-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-4);

  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  
  // RESEND KEY from Netlify Environment Variables
  const RESEND_KEY = process.env.RESEND_API_KEY; 
  const TO_EMAIL = process.env.NOTIFY_EMAIL;

  console.log("Env Check:", { 
    hasSupabaseUrl: !!SUPABASE_URL, 
    hasServiceKey: !!SERVICE_KEY, 
    hasResendKey: !!RESEND_KEY, 
    hasNotifyEmail: !!TO_EMAIL 
  });

  if (!SUPABASE_URL || !SERVICE_KEY) {
    return { statusCode: 500, headers, body: JSON.stringify({ ok: false, error: 'Supabase keys missing in Netlify Env Variables' }) };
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

  // 1. Save to Supabase
  console.log("Attempting Supabase Insert...");
  try {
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

    if (!res.ok) {
      const errorText = await res.text();
      console.error("Supabase Insert Error:", errorText);
      return { statusCode: 500, headers, body: JSON.stringify({ ok: false, error: 'Supabase DB Error: ' + errorText }) };
    }
    console.log("Supabase Insert Success!");
  } catch (err) {
    console.error("Network Fetch Error:", err);
    return { statusCode: 500, headers, body: JSON.stringify({ ok: false, error: 'Fetch Error: ' + err.message }) };
  }

  // 2. Send Email via Resend
  if (RESEND_KEY && TO_EMAIL) {
    console.log("Attempting Resend Email...");
    try {
      const emailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${RESEND_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Hamdan Mobiles <onboarding@resend.dev>',
          to: [TO_EMAIL],
          subject: `New Lead: ${record.product_name || 'General'}`,
          html: `<p><strong>Name:</strong> ${name}</p><p><strong>WhatsApp:</strong> ${whatsapp}</p><p><strong>City:</strong> ${city}</p>`
        })
      });

      if (!emailRes.ok) {
        const emailErr = await emailRes.text();
        console.error("Resend Email Error:", emailErr);
      } else {
        console.log("Resend Email Sent Successfully!");
      }
    } catch (err) {
      console.error("Resend Fetch Error:", err);
    }
  }

  return { statusCode: 200, headers, body: JSON.stringify({ ok: true, reference }) };
};
