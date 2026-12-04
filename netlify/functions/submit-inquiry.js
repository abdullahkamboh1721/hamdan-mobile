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
    console.error("JSON Parse Error:", err);
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'Invalid JSON' }) };
  }

  const name = (body.customer_name || '').trim();
  const whatsapp = (body.whatsapp || '').trim();
  const city = (body.city || '').trim();

  if (!name || !whatsapp || !city) {
    console.log("Validation Failed: Missing fields");
    return { statusCode: 400, headers, body: JSON.stringify({ ok: false, error: 'Missing required fields' }) };
  }

  const reference = 'INQ-' + new Date().getFullYear() + '-' + String(Date.now()).slice(-4);

  const SUPABASE_URL = process.env.SUPABASE_URL;
  const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const BREVO_KEY = process.env.BREVO_API_KEY;
  const TO_EMAIL = process.env.NOTIFY_EMAIL;

  console.log("Env Check:", { 
    hasSupabaseUrl: !!SUPABASE_URL, 
    hasServiceKey: !!SERVICE_KEY, 
    hasBrevoKey: !!BREVO_KEY, 
    hasNotifyEmail: !!TO_EMAIL 
  });

  if (!SUPABASE_URL || !SERVICE_KEY) {
    console.error("Missing Supabase Keys");
    return { statusCode: 500, headers, body: JSON.stringify({ ok: false, error: 'Keys missing in Netlify Env Variables' }) };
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

  if (BREVO_KEY && TO_EMAIL) {
    console.log("Attempting Brevo Email...");
    try {
      const emailRes = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'accept': 'application/json',
          'api-key': BREVO_KEY,
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          sender: { name: 'Hamdan Mobiles', email: 'Abdullah.kamboh.1721@gmail.com' },
          to: [{ email: TO_EMAIL }],
          subject: `New Lead: ${record.product_name || 'General'}`,
          htmlContent: `<p>Name: ${name}</p><p>WhatsApp: ${whatsapp}</p><p>City: ${city}</p>`
        })
      });

      if (!emailRes.ok) {
        const emailErr = await emailRes.text();
        console.error("Brevo Email Error:", emailErr);
      } else {
        console.log("Brevo Email Sent Successfully!");
      }
    } catch (err) {
      console.error("Brevo Fetch Error:", err);
    }
  }

  return { statusCode: 200, headers, body: JSON.stringify({ ok: true, reference }) };
};
