/* ============ Hamdan Mobiles — Stylesheet ============ */
:root{
  --ink:#0B0B0F; --ink-soft:#1A1A22;
  --paper:#FAF7F2; --paper-2:#F1ECE3;
  --line:#E5DED2; --muted:#6B6459;
  --gold:#B8894A; --gold-soft:#D9B57C; --gold-deep:#8A5F27;
  --green:#1F7A5A; --red:#B13A3A; --amber:#A9772B;
  --radius:14px; --radius-lg:22px;
  --shadow:0 12px 34px -18px rgba(11,11,15,.28);
  --shadow-sm:0 4px 14px -8px rgba(11,11,15,.2);
  --container:1180px;
  --font:'Inter Tight',system-ui,-apple-system,Segoe UI,Roboto,sans-serif;
  --font-head:'Space Grotesk','Inter Tight',sans-serif;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{
  font-family:var(--font);background:var(--paper);color:var(--ink);
  line-height:1.6;-webkit-font-smoothing:antialiased;
}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
button{font-family:inherit;cursor:pointer;border:none;background:none}
.container{max-width:var(--container);margin:0 auto;padding:0 22px}

/* ---- Typography ---- */
h1,h2,h3,h4{font-family:var(--font-head);line-height:1.15;letter-spacing:-.02em}
h1{font-size:clamp(2.2rem,5vw,3.6rem);font-weight:600}
h2{font-size:clamp(1.7rem,3.4vw,2.4rem);font-weight:600}
h3{font-size:1.15rem;font-weight:600}
.eyebrow{
  font-size:.72rem;letter-spacing:.22em;text-transform:uppercase;
  color:var(--gold-deep);font-weight:600;margin-bottom:14px;
}
.lead{font-size:1.05rem;color:var(--muted);max-width:56ch}

/* ---- Buttons ---- */
.btn{
  display:inline-flex;align-items:center;gap:8px;
  padding:13px 22px;border-radius:999px;font-weight:600;font-size:.92rem;
  transition:transform .18s ease, box-shadow .25s ease, background .2s ease;
  white-space:nowrap;
}
.btn:hover{transform:translateY(-2px)}
.btn-primary{background:var(--ink);color:var(--paper)}
.btn-primary:hover{background:var(--ink-soft);box-shadow:0 14px 30px -12px rgba(11,11,15,.5)}
.btn-gold{background:var(--gold);color:#fff}
.btn-gold:hover{background:var(--gold-deep);box-shadow:0 14px 30px -12px rgba(184,137,74,.6)}
.btn-ghost{background:transparent;border:1px solid var(--line);color:var(--ink)}
.btn-ghost:hover{border-color:var(--ink);background:var(--paper-2)}
.btn-sm{padding:8px 14px;font-size:.82rem}

/* ---- Header ---- */
.site-header{
  position:sticky;top:0;z-index:80;background:rgba(250,247,242,.85);
  backdrop-filter:saturate(180%) blur(14px);border-bottom:1px solid var(--line);
}
.nav{display:flex;align-items:center;justify-content:space-between;height:70px}
.brand{display:flex;align-items:center;gap:10px;font-family:var(--font-head);
  font-weight:700;font-size:1.08rem;letter-spacing:-.01em}
.brand-mark{
  width:34px;height:34px;border-radius:9px;background:var(--ink);color:var(--gold-soft);
  display:grid;place-items:center;font-size:.9rem;font-weight:700;letter-spacing:.02em;
}
.brand small{display:block;font-family:var(--font);font-weight:400;
  font-size:.65rem;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}
.nav-links{display:flex;align-items:center;gap:26px;font-size:.92rem;font-weight:500}
.nav-links a{color:var(--ink-soft);transition:color .15s}
.nav-links a:hover{color:var(--gold-deep)}
.nav-cta{display:flex;align-items:center;gap:10px}
.nav-toggle{display:none;font-size:1.5rem}
@media(max-width:900px){
  .nav-links{display:none;position:absolute;top:70px;left:0;right:0;
    flex-direction:column;align-items:flex-start;gap:0;background:var(--paper);
    border-bottom:1px solid var(--line);padding:8px 22px 18px}
  .nav-links a{padding:12px 0;width:100%;border-bottom:1px solid var(--line)}
  .nav-links.open{display:flex}
  .nav-toggle{display:block}
  .nav-cta .btn span.hide-sm{display:none}
}

/* ---- Hero ---- */
.hero{padding:clamp(48px,7vw,90px) 0 70px;position:relative;overflow:hidden}
.hero-grid{display:grid;grid-template-columns:1.05fr .95fr;gap:54px;align-items:center}
.hero h1 span{color:var(--gold-deep)}
.hero .lead{margin:20px 0 30px;font-size:1.08rem}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap}
.hero-tags{display:flex;gap:8px;flex-wrap:wrap;margin-top:34px}
.chip{
  font-size:.74rem;padding:6px 12px;border-radius:999px;
  background:var(--paper-2);border:1px solid var(--line);color:var(--ink-soft);
  letter-spacing:.02em;
}
.hero-visual{position:relative}
.hero-visual img{
  width:100%;aspect-ratio:4/5;object-fit:cover;border-radius:var(--radius-lg);
  box-shadow:var(--shadow);transform:rotate(-1.2deg);
}
.hero-badge{
  position:absolute;bottom:22px;left:-18px;background:var(--ink);color:var(--paper);
  padding:14px 18px;border-radius:14px;box-shadow:var(--shadow);font-size:.82rem;
  max-width:220px;
}
.hero-badge b{color:var(--gold-soft);display:block;font-family:var(--font-head);
  font-size:1.4rem;line-height:1}
@media(max-width:860px){
  .hero-grid{grid-template-columns:1fr;gap:36px}
  .hero-visual img{transform:none;max-width:420px;margin:0 auto}
  .hero-badge{position:static;margin-top:14px;display:inline-block}
}

/* ---- Sections ---- */
section{padding:70px 0}
.section-head{display:flex;align-items:flex-end;justify-content:space-between;
  gap:24px;margin-bottom:38px;flex-wrap:wrap}
.section-head p{color:var(--muted);max-width:52ch;margin-top:8px}
.bg-soft{background:var(--paper-2)}
.bg-ink{background:var(--ink);color:var(--paper)}
.bg-ink .muted,.bg-ink .lead{color:rgba(250,247,242,.68)}
.bg-ink .eyebrow{color:var(--gold-soft)}

/* ---- Categories ---- */
.cat-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px}
.cat-card{
  padding:24px;border:1px solid var(--line);border-radius:var(--radius);
  background:var(--paper);transition:transform .22s ease,box-shadow .25s ease,border-color .2s;
  display:block;
}
.cat-card:hover{transform:translateY(-4px);box-shadow:var(--shadow);border-color:var(--gold-soft)}
.cat-card .num{font-family:var(--font-head);color:var(--gold);font-size:.78rem;
  letter-spacing:.16em}
.cat-card h3{margin:10px 0 6px;font-size:1rem}
.cat-card p{font-size:.85rem;color:var(--muted);line-height:1.5}

/* ---- Product Cards ---- */
.product-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:22px}
.product-card{
  background:var(--paper);border:1px solid var(--line);border-radius:var(--radius);
  overflow:hidden;display:flex;flex-direction:column;
  transition:transform .25s ease, box-shadow .3s ease, border-color .2s;
}
.product-card:hover{transform:translateY(-5px);box-shadow:var(--shadow);border-color:var(--gold-soft)}
.pc-media{position:relative;aspect-ratio:4/5;background:var(--paper-2);overflow:hidden}
.pc-media img{width:100%;height:100%;object-fit:cover;transition:transform .6s ease}
.product-card:hover .pc-media img{transform:scale(1.05)}
.pc-badge{position:absolute;top:12px;left:12px;background:var(--ink);color:var(--paper);
  font-size:.66rem;padding:4px 10px;border-radius:999px;letter-spacing:.06em;text-transform:uppercase}
.pc-badge.sold{background:var(--red)}
.pc-badge.reserved{background:var(--amber)}
.pc-body{padding:16px;display:flex;flex-direction:column;gap:6px;flex:1}
.pc-brand{font-size:.7rem;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.pc-name{font-family:var(--font-head);font-weight:600;font-size:1rem;line-height:1.3}
.pc-meta{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px}
.pc-meta .chip{font-size:.66rem;padding:3px 8px}
.pc-price{margin-top:auto;padding-top:12px;display:flex;justify-content:space-between;align-items:baseline}
.pc-price b{font-family:var(--font-head);font-size:1rem}
.pc-price small{color:var(--muted);font-size:.7rem}

/* ---- Filters ---- */
.shop-layout{display:grid;grid-template-columns:260px 1fr;gap:36px;align-items:start}
@media(max-width:860px){.shop-layout{grid-template-columns:1fr}}
.filters{
  border:1px solid var(--line);border-radius:var(--radius);padding:22px;
  background:var(--paper);position:sticky;top:90px;
}
.filters h3{font-size:.82rem;text-transform:uppercase;letter-spacing:.14em;
  color:var(--muted);margin-bottom:12px}
.filter-group{margin-bottom:22px}
.filter-group:last-child{margin-bottom:0}
.filter-group label{display:flex;align-items:center;gap:9px;font-size:.88rem;
  padding:6px 0;cursor:pointer;color:var(--ink-soft)}
.filter-group input[type=checkbox]{accent-color:var(--gold-deep)}
.filter-group select,.filter-group input[type=range]{width:100%;padding:9px 11px;
  border:1px solid var(--line);border-radius:10px;font-family:inherit;font-size:.88rem;
  background:var(--paper);color:var(--ink)}
.empty-state{padding:60px 20px;text-align:center;color:var(--muted);
  border:1px dashed var(--line);border-radius:var(--radius)}

/* ---- Product Detail ---- */
.pd-layout{display:grid;grid-template-columns:1.05fr 1fr;gap:48px;align-items:start}
@media(max-width:860px){.pd-layout{grid-template-columns:1fr;gap:32px}}
.pd-media{border-radius:var(--radius-lg);overflow:hidden;background:var(--paper-2);
  aspect-ratio:4/5;border:1px solid var(--line)}
.pd-media img{width:100%;height:100%;object-fit:cover}
.pd-info h1{font-size:clamp(1.7rem,3.6vw,2.4rem)}
.pd-price{font-family:var(--font-head);font-size:1.7rem;font-weight:600;
  color:var(--gold-deep);margin:10px 0 4px}
.pd-price small{color:var(--muted);font-size:.8rem;font-weight:400;
  font-family:var(--font);display:block;margin-top:4px}
.pd-specs{display:grid;grid-template-columns:repeat(2,1fr);gap:1px;
  background:var(--line);border:1px solid var(--line);border-radius:var(--radius);
  overflow:hidden;margin:24px 0}
.pd-specs div{background:var(--paper);padding:14px 16px}
.pd-specs dt{font-size:.7rem;text-transform:uppercase;letter-spacing:.12em;color:var(--muted)}
.pd-specs dd{font-weight:600;margin-top:3px;font-size:.92rem}
.pd-actions{display:flex;gap:12px;margin-top:22px;flex-wrap:wrap}
.pd-note{margin-top:14px;font-size:.8rem;color:var(--muted);
  padding:12px 14px;background:var(--paper-2);border-radius:10px;border-left:3px solid var(--gold)}

/* ---- Forms ---- */
.form-card{background:var(--paper);border:1px solid var(--line);
  border-radius:var(--radius-lg);padding:28px;box-shadow:var(--shadow-sm)}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}
@media(max-width:640px){.form-row{grid-template-columns:1fr}}
.field{display:flex;flex-direction:column;gap:6px;margin-bottom:14px}
.field label{font-size:.8rem;font-weight:600;color:var(--ink-soft)}
.field input,.field textarea,.field select{
  padding:11px 13px;border:1px solid var(--line);border-radius:10px;
  font-family:inherit;font-size:.92rem;background:var(--paper);color:var(--ink);
  transition:border-color .15s, box-shadow .2s;
}
.field input:focus,.field textarea:focus,.field select:focus{
  outline:none;border-color:var(--gold);box-shadow:0 0 0 3px rgba(184,137,74,.15);
}
.field textarea{resize:vertical;min-height:88px}
.field .hint{font-size:.74rem;color:var(--muted)}
.form-success{background:rgba(31,122,90,.08);border:1px solid rgba(31,122,90,.28);
  color:var(--green);padding:16px;border-radius:12px;font-size:.9rem;margin-top:16px}
.form-error{background:rgba(177,58,58,.08);border:1px solid rgba(177,58,58,.28);
  color:var(--red);padding:14px;border-radius:12px;font-size:.86rem;margin-top:14px}

/* ---- Steps ---- */
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
@media(max-width:760px){.steps{grid-template-columns:1fr}}
.step{padding:28px;border-radius:var(--radius);background:var(--paper);
  border:1px solid var(--line)}
.step .n{width:38px;height:38px;border-radius:50%;background:var(--ink);color:var(--gold-soft);
  display:grid;place-items:center;font-family:var(--font-head);font-weight:600;margin-bottom:14px}
.step h3{margin-bottom:8px}
.step p{font-size:.9rem;color:var(--muted)}

/* ---- Trust bar ---- */
.trust{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;
  background:var(--line);border:1px solid var(--line);border-radius:var(--radius);
  overflow:hidden}
.trust div{background:var(--paper);padding:22px 18px;text-align:center}
.trust b{font-family:var(--font-head);font-size:1.35rem;display:block;color:var(--ink)}
.trust small{font-size:.74rem;color:var(--muted);letter-spacing:.06em;text-transform:uppercase}
@media(max-width:640px){.trust{grid-template-columns:1fr 1fr}}

/* ---- Footer ---- */
.site-footer{background:var(--ink);color:var(--paper);padding:56px 0 24px;margin-top:20px}
.footer-grid{display:grid;grid-template-columns:1.4fr 1fr 1fr 1fr;gap:36px}
@media(max-width:860px){.footer-grid{grid-template-columns:1fr 1fr}}
@media(max-width:520px){.footer-grid{grid-template-columns:1fr}}
.site-footer h4{font-size:.72rem;text-transform:uppercase;letter-spacing:.16em;
  color:var(--gold-soft);margin-bottom:14px}
.site-footer a,.site-footer p{color:rgba(250,247,242,.72);font-size:.88rem;
  display:block;padding:4px 0;transition:color .15s}
.site-footer a:hover{color:var(--gold-soft)}
.footer-bottom{margin-top:40px;padding-top:22px;border-top:1px solid rgba(255,255,255,.1);
  display:flex;justify-content:space-between;font-size:.78rem;
  color:rgba(250,247,242,.5);flex-wrap:wrap;gap:8px}

/* ---- Floating WhatsApp ---- */
.wa-float{position:fixed;bottom:22px;right:22px;width:56px;height:56px;
  border-radius:50%;background:#25D366;color:#fff;display:grid;place-items:center;
  box-shadow:0 12px 30px -8px rgba(37,211,102,.55);z-index:90;transition:transform .2s}
.wa-float:hover{transform:scale(1.08)}
.wa-float svg{width:28px;height:28px}

/* ---- Animations ---- */
.reveal{opacity:0;transform:translateY(22px);
  transition:opacity .7s ease, transform .7s cubic-bezier(.2,.7,.2,1)}
.reveal.in{opacity:1;transform:none}
@media(prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important}
  .reveal{opacity:1;transform:none}
}

/* ---- Admin ---- */
.admin-wrap{max-width:1180px;margin:32px auto;padding:0 22px}
.admin-login{max-width:420px;margin:80px auto;background:var(--paper);
  border:1px solid var(--line);border-radius:var(--radius-lg);padding:32px;box-shadow:var(--shadow)}
.admin-tabs{display:flex;gap:6px;border-bottom:1px solid var(--line);margin-bottom:24px;flex-wrap:wrap}
.admin-tabs button{padding:11px 16px;font-weight:600;font-size:.88rem;color:var(--muted);
  border-bottom:2px solid transparent}
.admin-tabs button.active{color:var(--ink);border-bottom-color:var(--gold)}
.admin-table{width:100%;border-collapse:collapse;font-size:.86rem}
.admin-table th{text-align:left;padding:10px 12px;font-size:.72rem;letter-spacing:.1em;
  text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--line)}
.admin-table td{padding:12px;border-bottom:1px solid var(--line);vertical-align:top}
.admin-table tr:hover td{background:var(--paper-2)}
.admin-table img.thumb{width:40px;height:48px;object-fit:cover;border-radius:6px}
.tag{display:inline-block;padding:3px 9px;border-radius:999px;font-size:.7rem;font-weight:600}
.tag.New{background:rgba(184,137,74,.15);color:var(--gold-deep)}
.tag.Contacted{background:rgba(31,90,122,.15);color:#1F5A7A}
.tag.Confirmed{background:rgba(31,122,90,.15);color:var(--green)}
.tag.Cancelled{background:rgba(177,58,58,.12);color:var(--red)}
.tag.Spam{background:var(--paper-2);color:var(--muted)}
