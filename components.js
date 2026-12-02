// ── BELCHIOR HARMONIA – Componentes compartilhados ──────

const NAV_HTML = `
<nav>
  <div class="nav-in">
    <a href="index.html" class="logo"><img src="logo.png" alt="Belchior Harmonia" class="nav-logo-img"/><span>Belchior</span> Harmonia</a>
    <ul class="nav-links">
      <li><a href="index.html">Página Inicial</a></li>
      <li><a href="aulas-particulares.html">Aulas Particulares</a></li>
      <li><a href="samba-sem-misterio.html">Samba sem Mistério</a></li>
      <li><a href="https://www.youtube.com/@belchiorharmonia" target="_blank">Canal do Youtube</a></li>
      <li><a href="https://www.instagram.com/belchiorharmonia/" target="_blank">Instagram</a></li>
    </ul>
    <button class="ham" id="ham"><span></span><span></span><span></span></button>
  </div>
</nav>
<div id="mmenu">
  <button class="mclose" id="mclose">✕</button>
  <a href="index.html">Página Inicial</a>
  <a href="aulas-particulares.html">Aulas Particulares</a>
  <a href="samba-sem-misterio.html">Samba sem Mistério</a>
  <a href="https://www.youtube.com/@belchiorharmonia" target="_blank">Canal do Youtube</a>
  <a href="https://www.instagram.com/belchiorharmonia/" target="_blank">Instagram</a>
</div>`;

const FOOTER_HTML = `
<footer>
  <div class="foot-in">
    <div class="foot-brand"><img src="logo.png" alt="Belchior Harmonia" style="width:28px;height:28px;object-fit:contain;vertical-align:middle;margin-right:.5rem"/><span>Belchior</span> Harmonia</div>
    <div class="foot-copy">© 2026 Belchior Harmonia · João G. Belchior · Rio de Janeiro – RJ</div>
    <div class="foot-links">
      <a href="https://www.instagram.com/belchiorharmonia/" target="_blank">📷 Instagram</a>
      <a href="https://www.youtube.com/@belchiorharmonia" target="_blank">▶️ YouTube</a>
    </div>
  </div>
</footer>`;

const NAV_CSS = `
nav{background:#111111;position:sticky;top:0;z-index:999;padding:0 2rem}
.nav-in{max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;height:56px}
.logo{font-family:'Montserrat',sans-serif;font-weight:900;font-size:1rem;color:#FFFFFF;text-decoration:none;display:flex;align-items:center;gap:.5rem}
.logo span{color:#F26522}
.nav-logo-img{width:32px;height:32px;object-fit:contain;flex-shrink:0}
.nav-links{display:flex;gap:1.75rem;list-style:none}
.nav-links a{color:rgba(255,255,255,.75);font-size:.8rem;font-weight:600;letter-spacing:.04em;text-transform:uppercase;transition:color .2s;text-decoration:none}
.nav-links a:hover{color:#F26522}
.nav-links a.active{color:#F26522}
.ham{display:none;background:none;border:none;cursor:pointer;flex-direction:column;gap:5px;padding:4px}
.ham span{display:block;width:22px;height:2px;background:#FFFFFF}
#mmenu{display:none;position:fixed;inset:0;background:rgba(17,17,17,.97);z-index:998;flex-direction:column;align-items:center;justify-content:center;gap:2rem}
#mmenu.open{display:flex}
#mmenu a{font-family:'Montserrat',sans-serif;font-size:1.5rem;font-weight:700;color:#FFFFFF;transition:color .2s;text-decoration:none}
#mmenu a:hover{color:#F26522}
.mclose{position:absolute;top:1.5rem;right:1.5rem;background:none;border:none;color:#FFFFFF;font-size:1.8rem;cursor:pointer}
footer{background:#111111;border-top:1px solid rgba(255,255,255,.06);padding:2rem}
.foot-in{max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
.foot-brand{font-family:'Montserrat',sans-serif;font-weight:900;font-size:.95rem;color:#FFFFFF;display:flex;align-items:center}
.foot-brand span{color:#F26522}
.foot-copy{font-size:.78rem;color:rgba(255,255,255,.3)}
.foot-links{display:flex;gap:1.25rem}
.foot-links a{font-size:.78rem;font-weight:600;color:rgba(255,255,255,.4);letter-spacing:.05em;text-transform:uppercase;transition:color .2s;text-decoration:none}
.foot-links a:hover{color:#F26522}
@media(max-width:768px){.nav-links{display:none}.ham{display:flex}.foot-in{flex-direction:column;text-align:center}}`;

// Preço do curso enviado nos eventos do Meta (único lugar pra trocar)
const PRECO_CURSO = 97;

// ── CAPI Worker ──────────────────────────────────────────
const CAPI_URL = 'https://meta-capi-belchior.piresbelchior.workers.dev/';

function generateEventId() {
  return 'evt_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function getCookie(name) {
  const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
  return match ? match[2] : null;
}

function sendCAPI(event_name, extra = {}, event_id = null) {
  const eid = event_id || generateEventId();
  fetch(CAPI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event_name,
      event_id: eid,
      event_source_url: window.location.href,
      client_user_agent: navigator.userAgent,
      fbp: getCookie('_fbp'),
      fbc: getCookie('_fbc'),
      ...extra
    }),
  }).catch(() => {});
  return eid;
}

// ── Vídeo da página (01/12) ───────────────────────────────
// Mede quem dá play e quem vê metade do vídeo de apresentação (a meta da fase 1 do tráfego é "assistir o vídeo").
// GA4: video_play / video_50 (precisam estar no acionador "Eventos BH" do GTM). Meta: VideoPlay / Video50.
// Cada um dispara 1 vez por visita. Só na samba-sem-misterio: a fluencia-no-samba já controla o player dela.
function rastrearVideoPagina() {
  const ifr = document.querySelector('iframe[src*="youtube.com/embed/9Chb0Y6kuj0"]');
  if (!ifr) return;
  if (!/enablejsapi=1/.test(ifr.src)) ifr.src += (ifr.src.includes('?') ? '&' : '?') + 'enablejsapi=1&origin=' + encodeURIComponent(location.origin);
  if (!ifr.id) ifr.id = 'videoPagina';
  const feito = {};
  const marcar = (nomeGa, nomeMeta) => {
    if (feito[nomeGa]) return;
    feito[nomeGa] = true;
    bhEvento(nomeGa, { video: 'apresentacao' });
    const eid = generateEventId();
    if (window.fbq) fbq('trackCustom', nomeMeta, { video: 'apresentacao' }, { eventID: eid });
    sendCAPI(nomeMeta, { video: 'apresentacao' }, eid);
  };
  let timer = null;
  const iniciar = () => {
    const p = new YT.Player(ifr.id, { events: { onStateChange: e => {
      if (e.data !== YT.PlayerState.PLAYING) return;
      marcar('video_play', 'VideoPlay');
      if (!timer) timer = setInterval(() => {
        const d = p.getDuration(), t = p.getCurrentTime();
        if (d > 0 && t / d >= 0.5) { marcar('video_50', 'Video50'); clearInterval(timer); }
      }, 5000);
    } } });
  };
  if (window.YT && YT.Player) return iniciar();
  const antes = window.onYouTubeIframeAPIReady;
  window.onYouTubeIframeAPIReady = () => { if (antes) antes(); iniciar(); };
  const s = document.createElement('script');
  s.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(s);
}

// ── Rastreamento de leads: origem + GCLID → planilha ─────
const LEADS_ENDPOINT = 'https://script.google.com/macros/s/AKfycby9CWyVatI_542994ATqsbNMOdp_UXtz6Ei3ppBcUZrmsQHuyVUcoXwAiNSQUn02X9h4g/exec';

function setCookie(name, value, dias) {
  const d = new Date(); d.setTime(d.getTime() + dias * 864e5);
  document.cookie = name + '=' + encodeURIComponent(value) + ';expires=' + d.toUTCString() + ';path=/;SameSite=Lax';
}

function decodeSafe(s) { try { return decodeURIComponent(s || ''); } catch (e) { return s || ''; } }

// ── GA4 (via GTM) ─────────────────────────────────────────
// Eventos no formato do GTM ({ event, ...parâmetros }). No GTM, o acionador "Eventos BH" e a tag
// "GA4 - eventos BH" repassam ao GA4 (testado em 29/11: comandos gtag() da página não eram enviados).
// (29/11) view_item e click_checkout = curso · click_whatsapp separa curso × aulas × site.
function bhEvento(nome, params) { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: nome }, params)); }
const PRODUTO_CURSO = { item_id: '8720438', item_name: 'Samba sem Mistério' };

function capturarOrigem() {
  const q = new URLSearchParams(window.location.search);
  if (q.get('gclid')) { setCookie('bh_gclid', q.get('gclid'), 90); try { sessionStorage.setItem('bh_gclid_visita', '1'); } catch (e) {} }
  if (q.get('utm_campaign')) setCookie('bh_campanha', q.get('utm_campaign'), 90);
  if (q.get('utm_source')) setCookie('bh_utm_source', q.get('utm_source'), 90);
  if (q.get('utm_medium')) setCookie('bh_utm_medium', q.get('utm_medium'), 90);
  if (q.get('utm_content')) setCookie('bh_utm_content', q.get('utm_content'), 90);
  if (!getCookie('bh_referrer')) setCookie('bh_referrer', document.referrer || '(direto)', 90);
}

function leadOrigem(paraCheckout) {
  // 1) Google pago. No checkout do curso, só conta se o gclid veio NESTA visita
  // (um clique antigo em anúncio de aulas não pode virar a origem de uma venda do curso).
  let gclidDaVisita = false;
  try { gclidDaVisita = !!sessionStorage.getItem('bh_gclid_visita'); } catch (e) {}
  if (getCookie('bh_gclid') && (!paraCheckout || gclidDaVisita)) return 'Google Ads';

  // utm_source tem prioridade sobre o referrer (ex.: utm_source=chatgpt.com)
  const utm = (getCookie('bh_utm_source') || '').toLowerCase();
  const alvo = utm || (getCookie('bh_referrer') || '').toLowerCase();

  // 2) Busca por IA / GEO
  if (/chatgpt|openai/.test(alvo)) return 'ChatGPT/IA';
  if (/perplexity/.test(alvo)) return 'Perplexity/IA';
  if (/gemini|bard/.test(alvo)) return 'Gemini/IA';
  if (/copilot|\bbing\b/.test(alvo)) return 'Copilot/IA';
  if (/claude|anthropic/.test(alvo)) return 'Claude/IA';

  // 3) Redes / canais
  if (/youtube|youtu\.be/.test(alvo)) return 'YouTube';
  if (/instagram/.test(alvo)) return 'Instagram';
  if (/facebook|fb\.com|fb\.me/.test(alvo)) return 'Facebook';
  if (/tiktok/.test(alvo)) return 'TikTok';

  // 4) Busca orgânica do Google
  if (/google\./.test(alvo)) return 'Google Orgânico';

  // 5) Qualquer outro utm_source explícito
  if (utm) return utm;

  // 6) Fallback pelo referrer
  const r = (getCookie('bh_referrer') || '').toLowerCase();
  if (!r || r.indexOf('(direto)') > -1) return 'Direto';
  if (r.indexOf('belchiorharmonia') > -1) return 'Interno';
  try { return new URL(decodeSafe(getCookie('bh_referrer'))).hostname.replace(/^www\./, ''); } catch (e) { return 'Outro'; }
}

// Texto curto e seguro pra URL (ex.: "Google Ads" → "google-ads")
function slugOrigem(s) {
  return decodeSafe(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);
}

// Leva a origem da visita pro checkout da Hotmart: src = canal, sck = campanha.criativo (utm_content)
function marcarOrigemCheckout() {
  document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(btn => {
    try {
      const u = new URL(btn.href);
      u.searchParams.set('src', slugOrigem(leadOrigem(true)) || 'direto');
      const camp = slugOrigem(getCookie('bh_campanha'));
      const criativo = slugOrigem(getCookie('bh_utm_content')).slice(0, 25);
      if (camp) u.searchParams.set('sck', criativo ? camp + '.' + criativo : camp);
      btn.href = u.toString();
    } catch (e) {}
  });
}

function registrarLead() {
  if (sessionStorage.getItem('bh_wa_logado')) return;
  const dados = {
    gclid: getCookie('bh_gclid') || '',
    origem: leadOrigem(),
    campanha: getCookie('bh_campanha') || '',
    pagina: window.location.pathname,
    referrer: decodeSafe(getCookie('bh_referrer'))
  };
  try {
    navigator.sendBeacon(LEADS_ENDPOINT, new Blob([JSON.stringify(dados)], { type: 'text/plain' }));
    sessionStorage.setItem('bh_wa_logado', '1');
  } catch (e) {
    fetch(LEADS_ENDPOINT, { method: 'POST', body: JSON.stringify(dados), keepalive: true });
  }
}

// ── Injetar componentes ──────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  capturarOrigem();

  // CSS
  const style = document.createElement('style');
  style.textContent = NAV_CSS;
  document.head.appendChild(style);

  // Nav
  const navPlaceholder = document.getElementById('nav-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = NAV_HTML;

  // Footer
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;

  // Mobile menu
  const ham = document.getElementById('ham');
  const mm = document.getElementById('mmenu');
  const mc = document.getElementById('mclose');
  if (ham) ham.addEventListener('click', () => mm.classList.add('open'));
  if (mc) mc.addEventListener('click', () => mm.classList.remove('open'));
  if (mm) mm.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mm.classList.remove('open')));

  // Link ativo
  // O site serve as páginas sem ".html" (/samba-sem-misterio): normaliza pra comparação
  let currentPage = window.location.pathname.split('/').pop() || 'index.html';
  if (!currentPage.includes('.')) currentPage += '.html';
  document.querySelectorAll('.nav-links a, #mmenu a').forEach(a => {
    if (a.getAttribute('href') === currentPage) a.classList.add('active');
  });

  // ── EVENTOS META PIXEL + CAPI ──────────────────────────

  const paginaCurso = currentPage === 'samba-sem-misterio.html' || currentPage === 'fluencia-no-samba.html';
  const negocio = paginaCurso ? 'curso' : currentPage === 'aulas-particulares.html' ? 'aulas' : 'site';

  // ViewContent — Samba sem Mistério (as duas páginas do curso)
  if (paginaCurso) {
    bhEvento('view_item', { currency: 'BRL', value: PRECO_CURSO, item_id: PRODUTO_CURSO.item_id, item_name: PRODUTO_CURSO.item_name });
    const eid = generateEventId();
    if (window.fbq) fbq('track', 'ViewContent', {
      content_name: 'Samba sem Mistério',
      content_category: 'Curso Online',
      currency: 'BRL',
      value: PRECO_CURSO
    }, { eventID: eid });
    sendCAPI('ViewContent', {
      content_name: 'Samba sem Mistério',
      value: PRECO_CURSO,
      currency: 'BRL'
    }, eid);
  }

  // ViewContent — Aulas Particulares
  if (currentPage === 'aulas-particulares.html') {
    const eid = generateEventId();
    if (window.fbq) fbq('track', 'ViewContent', {
      content_name: 'Aulas Particulares de Violão',
      content_category: 'Aulas',
    }, { eventID: eid });
    sendCAPI('ViewContent', {
      content_name: 'Aulas Particulares de Violão'
    }, eid);
  }

  // CAPI — PageView server-side
  sendCAPI('PageView');

  // Vídeo da página do curso: deu play / viu metade (GA4 + Meta)
  if (currentPage === 'samba-sem-misterio.html') rastrearVideoPagina();

  // InitiateCheckout — Hotmart
  marcarOrigemCheckout();
  document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const val = PRECO_CURSO;
      let src = '', sck = '';
      try { const u = new URL(btn.href); src = u.searchParams.get('src') || ''; sck = u.searchParams.get('sck') || ''; } catch (e) {}
      bhEvento('click_checkout', { currency: 'BRL', value: val, src, sck, pagina: window.location.pathname });
      const eid = generateEventId();
      // (01/12) No Meta vira 'ClickCheckout' (evento próprio): o InitiateCheckout fica só com a Hotmart,
      // sem contar o mesmo clique duas vezes. É o evento da campanha de conversão do dia 14 (doc 64).
      if (window.fbq) fbq('trackCustom', 'ClickCheckout', {
        content_name: 'Samba sem Mistério',
        currency: 'BRL',
        value: val
      }, { eventID: eid });
      sendCAPI('ClickCheckout', {
        content_name: 'Samba sem Mistério',
        value: val,
        currency: 'BRL'
      }, eid);
    });
  });

  // Contact — WhatsApp
  document.querySelectorAll('a[href*="wa.me"]').forEach(btn => {
    btn.addEventListener('click', () => {
      const cname = negocio === 'aulas' ? 'Aulas Particulares' : negocio === 'curso' ? 'Samba sem Mistério' : 'Site';
      bhEvento('click_whatsapp', { negocio, pagina: window.location.pathname });
      const eid = generateEventId();
      if (window.fbq) fbq('track', 'Contact', { content_name: cname }, { eventID: eid });
      sendCAPI('Contact', { content_name: cname }, eid);
      registrarLead();
    });
  });

});
