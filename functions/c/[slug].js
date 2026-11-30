// Hidden campaign landing page: /c/<slug> opens that campaign's ServiceTitan scheduler.
// The slug -> scheduler_id mapping lives in the shared D1 'campaigns' table, written by the
// Tools dashboard (tools.culliganofchico.com). These pages are noindex and unlinked, so only
// ad/email traffic reaches them.
export async function onRequest(context) {
  const { params, env } = context;
  const slug = String(params.slug || "").toLowerCase().replace(/[^a-z0-9-]/g, "").slice(0, 60);
  const noindex = { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex, nofollow" };

  let row = null;
  try {
    if (env.DB && slug) {
      row = await env.DB.prepare("SELECT scheduler_id, active FROM campaigns WHERE slug = ?").bind(slug).first();
    }
  } catch (e) { /* fall through to 404 */ }

  const schedId = row && row.active ? String(row.scheduler_id || "") : "";
  if (!/^sched_[a-z0-9]+$/i.test(schedId)) {
    return new Response(page404(), { status: 404, headers: noindex });
  }
  return new Response(pageHtml(schedId), { status: 200, headers: { ...noindex, "cache-control": "no-store" } });
}

function pageHtml(schedId) {
  const src = "/sched.html?id=" + schedId;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<!-- Google Tag Manager -->
<script async src="https://www.googletagmanager.com/gtm.js?id=GTM-KV82BDN2"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
</script>
<!-- End Google Tag Manager -->
<title>Book with Culligan of Chico</title>
<link rel="icon" type="image/png" href="/img/favicon-drop.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@500;600;700;800&display=swap">
<style>
  *{box-sizing:border-box}
  html,body{margin:0;height:100%}
  body{background:#0b1220;font-family:"Hanken Grotesk",system-ui,sans-serif;color:#eaf1ff}
  .cnav{position:fixed;top:0;left:0;right:0;height:62px;z-index:6;display:flex;align-items:center;gap:18px;
    padding:0 max(16px,env(safe-area-inset-right)) 0 max(16px,env(safe-area-inset-left));
    background:#080b11;border-bottom:1px solid rgba(255,255,255,.08)}
  .cnav .logo{display:flex;align-items:center}
  .cnav .logo img{height:28px;width:auto;display:block}
  .cnav nav{display:flex;gap:18px;margin-left:6px}
  .cnav nav a{color:#9fb3cc;text-decoration:none;font-size:14.5px;font-weight:600}
  .cnav nav a:hover{color:#fff}
  .cnav .call{margin-left:auto;color:#eaf1ff;text-decoration:none;font-weight:700;font-size:14.5px;
    border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:8px 16px;white-space:nowrap}
  .cnav .call:hover{background:rgba(255,255,255,.08)}
  @media(max-width:560px){ .cnav nav{display:none} }
  /* iframes don't stretch via top/bottom like divs do — set an explicit height. */
  #sf{position:fixed;top:62px;left:0;right:0;width:100%;height:calc(100vh - 62px);height:calc(100dvh - 62px);border:0;background:#0b1220}
  .reopen{position:fixed;inset:62px 0 0 0;z-index:4;display:none;flex-direction:column;align-items:center;
    justify-content:center;gap:16px;text-align:center;padding:24px;background:#0b1220}
  .reopen.show{display:flex}
  .reopen p{color:#9fb3cc;margin:0;font-size:17px}
  .reopen button{background:#2f6bff;color:#fff;border:none;border-radius:999px;padding:13px 26px;font-size:16px;
    font-weight:700;cursor:pointer;font-family:inherit}
  .reopen button:hover{background:#2158e0}
</style>
</head>
<body>
<header class="cnav">
  <a class="logo" href="https://culliganofchico.com/"><img src="/img/logo-ofchico-white.svg" width="450" height="116" alt="Culligan of Chico"></a>
  <nav>
    <a href="https://culliganofchico.com/">Home</a>
    <a href="https://culliganofchico.com/#products">What We Do</a>
    <a href="https://culliganofchico.com/#faq">FAQ</a>
    <a href="https://culliganofchico.com/#contact">Contact</a>
  </nav>
  <a class="call" href="tel:+15303435100">Call 530-343-5100</a>
</header>
<iframe id="sf" title="Book with Culligan of Chico" src="${src}" allow="geolocation"></iframe>
<div class="reopen" id="reopen"><p>Your scheduler was closed.</p><button type="button" id="reopenBtn">Open scheduler again</button></div>
<script>
  var SRC = ${JSON.stringify(src)};
  var f = document.getElementById("sf"), ro = document.getElementById("reopen");
  window.addEventListener("message", function(e){ if(e && e.data === "sched-close"){ ro.classList.add("show"); } });
  document.getElementById("reopenBtn").onclick = function(){ ro.classList.remove("show"); f.src = SRC + "&r=" + Date.now(); };
</script>
</body>
</html>`;
}

function page404() {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow">
<title>Booking link not active</title>
<style>body{margin:0;min-height:100vh;display:flex;flex-direction:column;align-items:center;justify-content:center;
gap:12px;background:#0b1220;color:#eaf1ff;font-family:system-ui,sans-serif;text-align:center;padding:24px}
a{color:#7fa8ff}</style></head>
<body><h1 style="margin:0;font-size:22px">This booking link isn't active.</h1>
<p style="color:#9fb3cc;margin:0">It may have ended, or the address is mistyped.</p>
<p><a href="https://culliganofchico.com/">Go to culliganofchico.com &rarr;</a></p></body></html>`;
}
