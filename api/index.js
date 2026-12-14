import express from 'express';
import cors from 'cors';
import crypto from 'crypto';

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    app: 'APEX-QA™ Serverless Engine (Vercel)',
    auditor: 'Faik Bajsair, S.Kom., M.Kom.',
    prodi: 'Sistem Informasi',
    timestamp: new Date().toISOString()
  });
});

// Cache session cookies for InfinityFree / ByetHost domains to reuse across asset requests
const domainSessionCache = new Map();

function saveDomainSession(targetUrl, cookie, userAgent) {
  try {
    const host = new URL(targetUrl).hostname;
    domainSessionCache.set(host, {
      cookie,
      userAgent: userAgent || 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 APEX-QA-Auditor/1.0 (Lecturer Evaluation Engine; Faik Bajsair, S.Kom., M.Kom.)',
      timestamp: Date.now()
    });
  } catch (e) { }
}

// Helper: Universal Fetcher with Auto-Fallback (HTTPS -> HTTP) and InfinityFree Anti-Bot Solver
async function fetchWithBypass(rawUrl, options = {}) {
  let targetUrl = rawUrl.trim();
  const timeoutMs = options.timeoutMs || 8000;

  const urlsToTry = [];
  if (targetUrl.startsWith('http://') || targetUrl.startsWith('https://')) {
    urlsToTry.push(targetUrl);
    if (targetUrl.startsWith('https://') && (targetUrl.includes('.free.nf') || targetUrl.includes('.epizy.') || targetUrl.includes('.rf.gd') || targetUrl.includes('.gamer.gd') || targetUrl.includes('.page.gd') || targetUrl.includes('.42web.io') || targetUrl.includes('.wuaze.com') || targetUrl.includes('.site.je') || targetUrl.includes('.free.je') || targetUrl.includes('.ct.ws') || targetUrl.includes('infinityfree'))) {
      urlsToTry.push(targetUrl.replace('https://', 'http://'));
    }
  } else {
    if (targetUrl.includes('.free.nf') || targetUrl.includes('.epizy.') || targetUrl.includes('.rf.gd') || targetUrl.includes('.gamer.gd') || targetUrl.includes('.page.gd') || targetUrl.includes('.42web.io') || targetUrl.includes('.wuaze.com') || targetUrl.includes('.site.je') || targetUrl.includes('.free.je') || targetUrl.includes('.ct.ws') || targetUrl.includes('infinityfree')) {
      urlsToTry.push('http://' + targetUrl);
      urlsToTry.push('https://' + targetUrl);
    } else {
      urlsToTry.push('https://' + targetUrl);
      urlsToTry.push('http://' + targetUrl);
    }
  }

  let lastError = null;
  for (const url of urlsToTry) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), timeoutMs);

      const userAgent = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 APEX-QA-Auditor/1.0 (Lecturer Evaluation Engine; Faik Bajsair, S.Kom., M.Kom.)';

      const resp = await fetch(url, {
        signal: controller.signal,
        headers: {
          'User-Agent': userAgent,
          ...(options.headers || {})
        }
      });
      clearTimeout(timeout);

      let html = await resp.text();
      let finalUrl = resp.url || url;
      let finalHeaders = Object.fromEntries(resp.headers.entries());

      // Save cookie if available
      const setCookie = resp.headers.get('set-cookie');
      if (setCookie) {
        saveDomainSession(finalUrl, setCookie, userAgent);
      }

      // Check for InfinityFree / ByetHost AES anti-bot challenge
      if (html.includes('/aes.js') && html.includes('toNumbers(')) {
        const matches = [...html.matchAll(/toNumbers\(["']([a-f0-9]+)["']\)/g)];
        if (matches.length >= 3) {
          const keyHex = matches[0][1];
          const ivHex = matches[1][1];
          const cipherHex = matches[2][1];

          try {
            const key = Buffer.from(keyHex, 'hex');
            const iv = Buffer.from(ivHex, 'hex');
            const cipher = Buffer.from(cipherHex, 'hex');
            const decipher = crypto.createDecipheriv('aes-128-cbc', key, iv);
            decipher.setAutoPadding(false);
            const decryptedHex = Buffer.concat([decipher.update(cipher), decipher.final()]).toString('hex');

            // Save solved __test cookie in domain session cache immediately!
            saveDomainSession(finalUrl, `__test=${decryptedHex}`, userAgent);

            const cleanBase = finalUrl.replace(/\/+$/, '');
            const nextUrl = finalUrl.includes('?') ? `${finalUrl}&i=1` : `${cleanBase}/?i=1`;
            const controller2 = new AbortController();
            const timeout2 = setTimeout(() => controller2.abort(), timeoutMs);
            const resp2 = await fetch(nextUrl, {
              signal: controller2.signal,
              headers: {
                'User-Agent': userAgent,
                'Cookie': `__test=${decryptedHex}`,
                ...(options.headers || {})
              }
            });
            clearTimeout(timeout2);

            html = await resp2.text();
            finalUrl = (resp2.url || nextUrl).replace(/([^:]\/)\/+/g, '$1');
            finalHeaders = Object.fromEntries(resp2.headers.entries());

            if (resp2.headers.get('set-cookie')) {
              saveDomainSession(finalUrl, `__test=${decryptedHex}; ${resp2.headers.get('set-cookie')}`, userAgent);
            }
          } catch (e) {
            console.warn('InfinityFree AES solve failed:', e.message);
          }
        }
      }

      return {
        ok: true,
        url: finalUrl,
        workingUrl: finalUrl,
        status: resp.status,
        headers: finalHeaders,
        html
      };
    } catch (err) {
      lastError = err;
    }
  }

  throw lastError || new Error(`Gagal menghubungi ${rawUrl}`);
}

// Fetcher for subresources (CSS, JS, images) with domain session cookie support
async function fetchAssetWithBypass(assetUrl, referer = '') {
  let hostname = '';
  try {
    hostname = new URL(assetUrl).hostname;
  } catch (e) {
    throw new Error('Invalid URL');
  }

  const session = domainSessionCache.get(hostname);
  const defaultUA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36 APEX-QA-Auditor/1.0 (Lecturer Evaluation Engine; Faik Bajsair, S.Kom., M.Kom.)';
  const userAgent = session?.userAgent || defaultUA;

  const headers = {
    'User-Agent': userAgent,
    'Accept': '*/*',
    'Referer': referer || assetUrl,
  };
  if (session?.cookie) {
    headers['Cookie'] = session.cookie;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);
  try {
    const resp = await fetch(assetUrl, {
      signal: controller.signal,
      headers
    });
    clearTimeout(timeout);

    const contentType = resp.headers.get('content-type') || '';

    // Check if challenge HTML was returned instead of the real asset
    if (contentType.includes('text/html') || contentType.includes('application/xhtml+xml')) {
      const text = await resp.text();
      if (text.includes('/aes.js') && text.includes('toNumbers(')) {
        const solved = await fetchWithBypass(assetUrl, { timeoutMs: 6000 });
        return {
          status: solved.status,
          contentType: solved.headers['content-type'] || 'text/plain',
          data: Buffer.from(solved.html, 'utf-8'),
          text: solved.html,
          isHtmlChallenge: false
        };
      }
      return {
        status: resp.status,
        contentType,
        data: Buffer.from(text, 'utf-8'),
        text,
        isHtmlChallenge: text.includes('<html') || text.includes('<!DOCTYPE')
      };
    }

    const arrayBuffer = await resp.arrayBuffer();
    return {
      status: resp.status,
      contentType: contentType || 'application/octet-stream',
      data: Buffer.from(arrayBuffer),
      text: null,
      isHtmlChallenge: false
    };
  } finally {
    clearTimeout(timeout);
  }
}

// Helper: Hosting detection
function detectHostingPlatform(targetUrl, headers) {
  const urlLower = targetUrl.toLowerCase();
  const headerKeys = Object.keys(headers).map(k => k.toLowerCase());
  const serverHeader = (headers['server'] || '').toLowerCase();

  if (urlLower.includes('.free.nf') || urlLower.includes('.epizy.') || urlLower.includes('.rf.gd') || urlLower.includes('.gamer.gd') || urlLower.includes('.page.gd') || urlLower.includes('.42web.io') || urlLower.includes('.wuaze.com') || urlLower.includes('.site.je') || urlLower.includes('.free.je') || urlLower.includes('.ct.ws') || urlLower.includes('infinityfree')) {
    return {
      provider: 'InfinityFree / Free Web Hosting',
      badge: 'InfinityFree Web Server',
      isModernCloud: false,
      description: 'Aplikasi di-hosting pada layanan gratis InfinityFree (ByetHost). Menggunakan protokol HTTP dan proteksi cookie anti-bot.'
    };
  }
  if (urlLower.includes('railway.app') || urlLower.includes('up.railway.app')) {
    return {
      provider: 'Railway Cloud',
      badge: 'Railway Cloud PaaS',
      isModernCloud: true,
      description: 'Aplikasi dideploy pada platform cloud Railway PaaS modern dengan container environment dan koneksi database terisolasi.'
    };
  }
  if (urlLower.includes('wasmer.app') || urlLower.includes('.wasmer.app')) {
    return {
      provider: 'Wasmer Edge Cloud',
      badge: 'Wasmer Edge Serverless',
      isModernCloud: true,
      description: 'Aplikasi dideploy pada platform cloud Wasmer Edge dengan WebAssembly / container virtualized server environment.'
    };
  }
  if (urlLower.includes('cloudflare') || serverHeader.includes('cloudflare') || headerKeys.includes('cf-ray') || urlLower.includes('kanalab.live')) {
    return {
      provider: 'Hostinger + Cloudflare CDN',
      badge: 'Cloudflare Protected VPS',
      isModernCloud: true,
      description: 'Aplikasi dideploy pada Cloud Hosting / VPS Hostinger dengan akselerasi dan proteksi Cloudflare CDN global.'
    };
  }
  if (urlLower.includes('.vercel.app') || headerKeys.includes('x-vercel-id')) {
    return {
      provider: 'Vercel',
      badge: 'Vercel Edge Network',
      isModernCloud: true,
      description: 'Aplikasi di-deploy pada infrastruktur serverless Vercel dengan Edge CDN global.'
    };
  }
  if (urlLower.includes('.github.io') || serverHeader.includes('github.com')) {
    return {
      provider: 'GitHub Pages',
      badge: 'GitHub Pages CDN',
      isModernCloud: true,
      description: 'Aplikasi web statis / SPA di-hosting di GitHub Pages.'
    };
  }
  if (urlLower.includes('.netlify.app') || headerKeys.includes('x-nf-request-id')) {
    return {
      provider: 'Netlify',
      badge: 'Netlify Cloud CDN',
      isModernCloud: true,
      description: 'Aplikasi di-hosting pada Netlify Jamstack CDN.'
    };
  }
  return {
    provider: 'Cloud Hosting / VPS',
    badge: 'Cloud Deployed',
    isModernCloud: true,
    description: 'Server cloud dengan protokol web standar.'
  };
}

// 1. URL Scanner
app.post('/api/scan-url', async (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'URL target wajib diisi' });

  const startTime = Date.now();
  const rawTargetUrl = url.trim();

  try {
    const fetchRes = await fetchWithBypass(rawTargetUrl, { timeoutMs: 9000 });
    const targetUrl = fetchRes.workingUrl;
    const html = fetchRes.html;
    const responseTime = Date.now() - startTime;
    const headers = fetchRes.headers;

    const hosting = detectHostingPlatform(targetUrl, headers);
    const isHttps = targetUrl.startsWith('https://');
    const hasViewport = /<meta\s+name=["']viewport["']/i.test(html);
    const hasTitle = /<title>(.*?)<\/title>/i.test(html);
    const pageTitle = hasTitle ? html.match(/<title>(.*?)<\/title>/i)[1].trim() : 'Tidak ditemukan judul';

    const securityHeaders = {
      xFrameOptions: !!headers['x-frame-options'],
      contentSecurityPolicy: !!headers['content-security-policy'],
      strictTransportSecurity: !!headers['strict-transport-security'],
      xContentTypeOptions: !!headers['x-content-type-options'],
      referrerPolicy: !!headers['referrer-policy']
    };

    const allButtons = (html.match(/<button\b[^>]*>([\s\S]*?)<\/button>/gi) || []);
    const deadButtons = allButtons.filter(b => !/onclick|type=["']submit["']|data-|wire:|@click|v-on/i.test(b));
    const allLinks = (html.match(/<a\b[^>]*href=["']([^"']*)["'][^>]*>/gi) || []);
    const hashLinks = (html.match(/href=["']#["']/gi) || []).length;
    const javascriptVoidLinks = (html.match(/href=["']javascript:void\(0\)["']/gi) || []).length;

    const allForms = (html.match(/<form\b[^>]*>([\s\S]*?)<\/form>/gi) || []);
    const formAudit = allForms.map((formHtml, idx) => {
      const hasCsrf = /csrf|token|_token/i.test(formHtml);
      const method = (formHtml.match(/method=["']([^"']+)["']/i) || [])[1] || 'GET';
      const inputs = (formHtml.match(/<input\b[^>]*>/gi) || []);
      const inputsWithoutName = inputs.filter(inp => !/name=["'][^"']+["']/i.test(inp)).length;
      return {
        formId: idx + 1,
        method: method.toUpperCase(),
        inputCount: inputs.length,
        hasCsrf,
        inputsWithoutName
      };
    });

    const detectedKeywords = {
      beranda: /beranda|home|hero|katalog|produk|menu|chicken|food|resto|toko/i.test(html),
      tentangKami: /tentang kami|tentang\b|about us|\babout\b|visi.*misi|profil usaha|profil kami/i.test(html),
      kontak: /kontak|contact|hubungi|telepon|whatsapp|alamat|email/i.test(html),
      faq: /\bfaq\b|frequently asked|tanya jawab|pertanyaan umum/i.test(html),
      terms: /syarat.*ketentuan|terms.*condition|ketentuan.*(layanan|po|order)|aturan/i.test(html),
      privacy: /kebijakan privasi|privacy policy|privasi/i.test(html),
      testimoni: /testimoni|review|ulasan|rating|kata pelanggan/i.test(html),
      blog: /blog|artikel|berita|news|tips & trik|inspirasi/i.test(html),
      promo: /promo|diskon|voucher|coupon|hemat|cashback/i.test(html),
      wishlist: /wishlist|favorit|simpan menu|simpan produk/i.test(html),
      cart: /keranjang|cart|troli|pesanan/i.test(html),
      checkout: /checkout|bayar sekarang|pesan sekarang|proses pesanan/i.test(html),
      account: /akun|profile|profil|pengaturan|register|daftar/i.test(html),
      login: /login|masuk|sign in/i.test(html),
      admin: /admin|dashboard|kelola|manajemen/i.test(html),
      tracking: /lacak|tracking|cek status|status pesanan|resi/i.test(html),
    };

    res.json({
      success: true,
      url: targetUrl,
      isHttps,
      hosting,
      status: fetchRes.status,
      statusText: fetchRes.status === 200 ? 'OK' : 'Active',
      responseTime: `${responseTime} ms`,
      pageTitle,
      hasViewport,
      securityHeaders,
      stats: {
        htmlSizeKb: (Buffer.byteLength(html, 'utf8') / 1024).toFixed(2),
        totalButtons: allButtons.length,
        deadButtonsCount: deadButtons.length,
        totalLinks: allLinks.length,
        deadLinksCount: hashLinks + javascriptVoidLinks,
        formsCount: allForms.length
      },
      formAudit,
      detectedKeywords
    });
  } catch (err) {
    res.json({
      success: false,
      url: rawTargetUrl,
      error: err.name === 'AbortError' ? 'Koneksi timeout (>9 detik)' : err.message
    });
  }
});

// 2. Multi-Route Scanner
app.post('/api/scan-all-routes', async (req, res) => {
  const { baseUrl, routes } = req.body;
  if (!baseUrl) return res.status(400).json({ error: 'Base URL wajib diisi' });

  let base = baseUrl.trim().replace(/\/+$/, '');

    const routesToTest = routes || [
      { route: '/', name: 'Halaman Beranda', section: 'Frontend 1' },
      { route: '/about', altRoutes: ['/tentang.php', '/tentang.html', '/about.php', '/about.html'], name: 'Halaman Tentang Kami', section: 'Frontend 1' },
      { route: '/contact', altRoutes: ['/kontak.php', '/kontak.html', '/contact.php', '/contact.html'], name: 'Halaman Kontak Kami', section: 'Frontend 1' },
      { route: '/faq', altRoutes: ['/faq.php', '/faq.html'], name: 'Halaman FAQ', section: 'Frontend 1' },
      { route: '/terms', altRoutes: ['/syarat.php', '/syarat-ketentuan.php', '/terms.php', '/terms.html'], name: 'Halaman Syarat & Ketentuan', section: 'Frontend 1' },
      { route: '/privacy', altRoutes: ['/privasi.php', '/privacy.php', '/privacy.html'], name: 'Halaman Kebijakan Privasi', section: 'Frontend 1' },
      { route: '/testimonials', altRoutes: ['/testimoni.php', '/testimoni.html'], name: 'Halaman Testimoni Pelanggan', section: 'Frontend 1' },
      { route: '/blog', altRoutes: ['/blog.php', '/blog.html', '/artikel.php'], name: 'Halaman Blog / Berita', section: 'Frontend 1' },
      { route: '/promo', altRoutes: ['/promo.php', '/promo.html'], name: 'Halaman Promo & Diskon', section: 'Frontend 1' },
      { route: '/wishlist', altRoutes: ['/wishlist.php', '/wishlist.html'], name: 'Halaman Wishlist', section: 'Frontend 1' },
      { route: '/products', altRoutes: ['/produk.php', '/menu.php', '/katalog.php', '/shop.php'], name: 'Halaman Katalog Produk', section: 'Frontend 2' },
      { route: '/cart', altRoutes: ['/keranjang.php', '/cart.php'], name: 'Halaman Keranjang (Cart)', section: 'Frontend 2' },
      { route: '/checkout', altRoutes: ['/checkout.php', '/pemesanan.php'], name: 'Halaman Checkout', section: 'Frontend 2' },
      { route: '/login.php', altRoutes: ['/login', '/login.html', '/akun.php'], name: 'Halaman Login / Akun', section: 'Frontend 2' },
      { route: '/account/orders', altRoutes: ['/riwayat.php', '/orders.php', '/pesanan.php'], name: 'Halaman Riwayat Pesanan', section: 'Frontend 2' },
      { route: '/track-order', altRoutes: ['/cek_status.php', '/lacak.php', '/lacak.html', '/status.php'], name: 'Halaman Lacak Pesanan', section: 'ERP Backend 2' },
      { route: '/admin/products', altRoutes: ['/admin/', '/admin.php', '/login_admin.php'], name: 'Manajemen Produk (CRUD)', section: 'ERP Backend 1' },
      { route: '/admin/customers', altRoutes: ['/admin/pelanggan.php', '/admin/crm_pelanggan.php'], name: 'Manajemen Pelanggan', section: 'ERP Backend 1' },
      { route: '/admin/inventory', altRoutes: ['/admin/stok.php', '/admin/bahan_baku.php'], name: 'Manajemen Stok & Alert', section: 'ERP Backend 1' },
      { route: '/admin/orders', altRoutes: ['/admin/pesanan.php', '/admin/orders.php'], name: 'Manajemen Pesanan', section: 'ERP Backend 1' },
      { route: '/admin/finance', altRoutes: ['/admin/laporan_keuangan.php', '/admin/keuangan.php', '/admin/laporan.php'], name: 'Laporan Keuangan', section: 'ERP Backend 2' },
      { route: '/admin/crm', altRoutes: ['/admin/crm_pelanggan.php', '/admin/crm.php'], name: 'Modul CRM & Leads', section: 'ERP Backend 2' },
      { route: '/admin/analytics', altRoutes: ['/admin/analitik.php', '/admin/dashboard.php'], name: 'Analitik & Statistik', section: 'ERP Backend 2' }
    ];

  const promises = routesToTest.map(async (item) => {
    const candidates = [item.route, ...(item.altRoutes || [])];
    const start = Date.now();
    let lastStatus = 0;
    let lastUrl = `${base}${item.route}`;
    for (const candidate of candidates) {
      const fullUrl = `${base}${candidate}`;
      lastUrl = fullUrl;
      try {
        const fetchRes = await fetchWithBypass(fullUrl, { timeoutMs: 3500 });
        lastStatus = fetchRes.status;
        if (fetchRes.status >= 200 && fetchRes.status < 400) {
          const htmlText = fetchRes.html || '';
          return {
            ...item,
            route: candidate,
            fullUrl: fetchRes.workingUrl,
            status: fetchRes.status,
            statusText: fetchRes.status === 200 ? 'OK' : 'Active',
            ok: true,
            duration: `${Date.now() - start} ms`,
            sizeKb: (Buffer.byteLength(htmlText, 'utf8') / 1024).toFixed(1)
          };
        }
      } catch (e) {
        lastStatus = 0;
      }
    }
    return {
      ...item,
      fullUrl: lastUrl,
      status: lastStatus,
      statusText: lastStatus === 404 ? '404 Not Found' : (lastStatus ? `HTTP ${lastStatus}` : 'Unreachable'),
      ok: false,
      duration: `${Date.now() - start} ms`,
      sizeKb: '0'
    };
  });

  const resolved = await Promise.all(promises);
  res.json({
    success: true,
    baseUrl: base,
    totalScanned: resolved.length,
    passedCount: resolved.filter(r => r.ok).length,
    failedCount: resolved.filter(r => !r.ok).length,
    results: resolved
  });
});

// 3. Reverse Proxy with Frame-Busting, Anti-Bot Bypass & Mixed-Content Inliner
app.get('/api/proxy-preview', async (req, res) => {
  const targetUrl = req.query.url;
  if (!targetUrl) return res.status(400).send('Param ?url= wajib diisi');

  try {
    const result = await fetchWithBypass(targetUrl, { timeoutMs: 9000 });
    let html = result.html;
    const rawWorking = result.workingUrl || targetUrl;
    const workingUrl = rawWorking.replace(/([^:]\/)\/+/g, '$1');

    let targetOrigin = '';
    try {
      const u = new URL(workingUrl);
      targetOrigin = u.origin;
    } catch (e) {
      targetOrigin = targetUrl.startsWith('http') ? targetUrl : 'http://' + targetUrl;
    }

    // 0. Remove any frame-blocking or CSP meta tags and strip <base>
    html = html.replace(/<meta\b[^>]*http-equiv=["'](?:Content-Security-Policy|X-Frame-Options)["'][^>]*>/gi, '');
    html = html.replace(/<base\b[^>]*>/gi, '');

    // 1. Process and Inline Stylesheets (with relative URL rewriting to avoid Mixed Content)
    const linkMatches = [...html.matchAll(/<link\b([^>]*)\/?>/gi)];
    for (const match of linkMatches) {
      const fullTag = match[0];
      const attrs = match[1];
      const hrefMatch = attrs.match(/href=["']([^"']+)["']/i);
      const relMatch = attrs.match(/rel=["']([^"']+)["']/i);
      if (!hrefMatch) continue;

      const cssHref = hrefMatch[1];
      const isCss = cssHref.includes('.css') || (relMatch && relMatch[1].toLowerCase().includes('stylesheet'));
      if (!isCss) continue;

      let fullCssUrl = cssHref;
      try {
        fullCssUrl = new URL(cssHref, workingUrl).href.replace(/([^:]\/)\/+/g, '$1');
      } catch (e) {
        fullCssUrl = (cssHref.startsWith('http') ? cssHref : (targetOrigin + (cssHref.startsWith('/') ? '' : '/') + cssHref)).replace(/([^:]\/)\/+/g, '$1');
      }

      try {
        const cssRes = await fetchAssetWithBypass(fullCssUrl, workingUrl);
        if (cssRes.text && !cssRes.isHtmlChallenge && !cssRes.text.includes('/aes.js') && !cssRes.text.includes('<html')) {
          // Rewrite relative url(...) in the CSS to /api/proxy-asset?url=...
          let inlinedCss = cssRes.text.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (m, quote, innerUrl) => {
            innerUrl = innerUrl.trim();
            if (innerUrl.startsWith('data:') || innerUrl.startsWith('#')) return m;
            try {
              const absAssetUrl = new URL(innerUrl, fullCssUrl).href.replace(/([^:]\/)\/+/g, '$1');
              return `url('/api/proxy-asset?url=${encodeURIComponent(absAssetUrl)}')`;
            } catch (e) {
              return m;
            }
          });
          html = html.replace(fullTag, `<style data-source="${cssHref}">/* Inlined by APEX-QA */\n${inlinedCss}\n</style>`);
        } else {
          html = html.replace(fullTag, `<link rel="stylesheet" href="/api/proxy-asset?url=${encodeURIComponent(fullCssUrl)}">`);
        }
      } catch (e) {
        html = html.replace(fullTag, `<link rel="stylesheet" href="/api/proxy-asset?url=${encodeURIComponent(fullCssUrl)}">`);
      }
    }

    // 2. Process and Inline Scripts (Prevent Mixed-Content blocks on HTTP scripts)
    const scriptMatches = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    for (const match of scriptMatches) {
      const fullTag = match[0];
      const attrs = match[1];
      const srcMatch = attrs.match(/src=["']([^"']+)["']/i);
      if (!srcMatch) continue;

      const jsSrc = srcMatch[1];
      let fullJsUrl = jsSrc;
      try {
        fullJsUrl = new URL(jsSrc, workingUrl).href.replace(/([^:]\/)\/+/g, '$1');
      } catch (e) {
        fullJsUrl = (jsSrc.startsWith('http') ? jsSrc : (targetOrigin + (jsSrc.startsWith('/') ? '' : '/') + jsSrc)).replace(/([^:]\/)\/+/g, '$1');
      }

      try {
        const jsRes = await fetchAssetWithBypass(fullJsUrl, workingUrl);
        if (jsRes.text && !jsRes.isHtmlChallenge && !jsRes.text.includes('/aes.js') && !jsRes.text.includes('<html')) {
          html = html.replace(fullTag, `<script data-source="${jsSrc}">/* Inlined by APEX-QA */\n${jsRes.text}\n</script>`);
        } else {
          html = html.replace(fullTag, `<script src="/api/proxy-asset?url=${encodeURIComponent(fullJsUrl)}"></script>`);
        }
      } catch (e) {
        html = html.replace(fullTag, `<script src="/api/proxy-asset?url=${encodeURIComponent(fullJsUrl)}"></script>`);
      }
    }

    // 3. Rewrite Images (src & srcset) to Proxy-Asset
    html = html.replace(/(<img\b[^>]*?\bsrc=["'])([^"']+)(["'][^>]*>)/gi, (m, p1, srcVal, p3) => {
      if (srcVal.startsWith('data:')) return m;
      try {
        const absImgUrl = new URL(srcVal, workingUrl).href.replace(/([^:]\/)\/+/g, '$1');
        return `${p1}/api/proxy-asset?url=${encodeURIComponent(absImgUrl)}${p3}`;
      } catch (e) {
        return m;
      }
    });

    // 4. Rewrite Favicons
    html = html.replace(/(<link\b[^>]*?\bhref=["'])([^"']+)(["'][^>]*>)/gi, (m, p1, hrefVal, p3) => {
      if (hrefVal.startsWith('data:') || hrefVal.startsWith('#')) return m;
      if (m.toLowerCase().includes('icon')) {
        try {
          const abs = new URL(hrefVal, workingUrl).href.replace(/([^:]\/)\/+/g, '$1');
          return `${p1}/api/proxy-asset?url=${encodeURIComponent(abs)}${p3}`;
        } catch (e) {
          return m;
        }
      }
      return m;
    });

    // 5. Rewrite inline style background url(...)
    html = html.replace(/style=["']([^"']*background(?:-image)?\s*:\s*url\([^)]+\)[^"']*)["']/gi, (m, styleContent) => {
      const rewritten = styleContent.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/gi, (uMatch, quote, inner) => {
        if (inner.startsWith('data:') || inner.startsWith('#')) return uMatch;
        try {
          const abs = new URL(inner.trim(), workingUrl).href.replace(/([^:]\/)\/+/g, '$1');
          return `url('/api/proxy-asset?url=${encodeURIComponent(abs)}')`;
        } catch (e) {
          return uMatch;
        }
      });
      return `style="${rewritten}"`;
    });

    // 6. Rewrite <meta http-equiv="refresh"> tags to route through proxy-preview
    html = html.replace(/<meta\b[^>]*http-equiv=["']refresh["'][^>]*content=["']([^"']+)["'][^>]*>/gi, (match, content) => {
      const parts = content.split(/;\s*url=/i);
      if (parts.length === 2) {
        const delay = parts[0];
        const target = parts[1].trim().replace(/^['"]|['"]$/g, '');
        try {
          const abs = new URL(target, workingUrl).href;
          return `<meta http-equiv="refresh" content="${delay};url=/api/proxy-preview?url=${encodeURIComponent(abs)}">`;
        } catch (e) {
          return match;
        }
      }
      return match;
    });

    // 7. Rewrite Relative Links <a href="..."> and Forms <form action="...">
    html = html.replace(/(<a\b[^>]*?\bhref=["'])([^"']+)(["'][^>]*>)/gi, (m, p1, hrefVal, p3) => {
      const trimmed = hrefVal.trim();
      if (trimmed.startsWith('#') || trimmed.startsWith('javascript:') || trimmed.startsWith('mailto:') || trimmed.startsWith('tel:') || trimmed.startsWith('/api/proxy-preview')) return m;
      try {
        const absUrl = new URL(trimmed, workingUrl).href;
        return `${p1}/api/proxy-preview?url=${encodeURIComponent(absUrl)}${p3}`;
      } catch (e) {
        return m;
      }
    });

    html = html.replace(/(<form\b[^>]*?\baction=["'])([^"']+)(["'][^>]*>)/gi, (m, p1, actVal, p3) => {
      const trimmed = actVal.trim();
      if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('javascript:') || trimmed.startsWith('/api/proxy-preview')) return m;
      try {
        const absUrl = new URL(trimmed, workingUrl).href;
        return `${p1}/api/proxy-preview?url=${encodeURIComponent(absUrl)}${p3}`;
      } catch (e) {
        return m;
      }
    });

    // 8. Inject Security, Navigation Interception & Breakout Prevention Header
    const helperHeader = `
<meta name="referrer" content="no-referrer">
<script>
(function() {
  window.onbeforeunload = null;
  const baseUrl = ${JSON.stringify(workingUrl)};
  try {
    document.cookie = 'apex_proxy_base=' + encodeURIComponent(baseUrl) + '; path=/api; SameSite=Lax';
  } catch (e) {}

  // Intercept all link clicks so relative links don't hit /api/
  document.addEventListener('click', function(e) {
    const a = e.target.closest('a');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('javascript:') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (href.startsWith('/api/proxy-preview')) return;
    e.preventDefault();
    try {
      const abs = new URL(href, baseUrl).href;
      window.location.href = '/api/proxy-preview?url=' + encodeURIComponent(abs);
    } catch(err) {
      window.location.href = href;
    }
  }, true);

  // Intercept form submissions
  document.addEventListener('submit', function(e) {
    const form = e.target;
    const act = form.getAttribute('action') || '';
    if (act.startsWith('/api/proxy-preview')) return;
    const method = (form.method || 'GET').toUpperCase();
    if (method === 'GET') {
      e.preventDefault();
      try {
        const abs = new URL(act || window.location.href, baseUrl);
        const formData = new FormData(form);
        for (const [k, v] of formData.entries()) {
          abs.searchParams.set(k, v);
        }
        window.location.href = '/api/proxy-preview?url=' + encodeURIComponent(abs.href);
      } catch(err){}
    }
  }, true);
})();
</script>
`;
    if (html.includes('<head>')) {
      html = html.replace('<head>', `<head>${helperHeader}`);
    } else if (html.includes('<html>')) {
      html = html.replace('<html>', `<html><head>${helperHeader}</head>`);
    }

    // Strip frame-blocking and upgrade headers, and store proxy base cookie for relative JS navigations (e.g. window.location.href = 'login.php')
    res.removeHeader('X-Frame-Options');
    res.removeHeader('Content-Security-Policy');
    res.setHeader('Set-Cookie', `apex_proxy_base=${encodeURIComponent(workingUrl)}; Path=/api; SameSite=Lax`);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(html);
  } catch (err) {
    res.status(502).send(`
      <div style="font-family:sans-serif;padding:24px;background:#090d16;color:#f87171;min-height:100vh;">
        <h3 style="color:#ef4444;margin-bottom:8px;">⚠️ Preview Tidak Dapat Dimuat Lewat Iframe</h3>
        <p style="color:#cbd5e1;font-size:14px;line-height:1.6;">
          Target URL: <code style="background:#1e293b;padding:2px 6px;border-radius:4px;color:#38bdf8;">${targetUrl}</code>
        </p>
        <p style="color:#94a3b8;font-size:13px;line-height:1.6;margin-top:12px;">
          Penyebab: Hosting mahasiswa menggunakan proteksi khusus atau membatasi koneksi server-side.<br/>
          <strong>Solusi Terbaik:</strong> Klik tombol <strong>"Buka Web di Tab Sebelah ↗"</strong> di atas panel untuk melihat dan menguji web mahasiswa langsung di browser sambil mengisi nilai di sini.
        </p>
      </div>
    `);
  }
});

// 3b. Proxy Asset (Serves images, fonts, and subresources over HTTPS with session cookie)
app.get('/api/proxy-asset', async (req, res) => {
  const assetUrl = req.query.url;
  if (!assetUrl) return res.status(400).send('Param ?url= wajib diisi');

  try {
    const cleanUrl = assetUrl.replace(/([^:]\/)\/+/g, '$1');
    const assetResult = await fetchAssetWithBypass(cleanUrl);

    // Auto-detect correct MIME type based on file extension to avoid text/plain blocks
    const ext = cleanUrl.split('?')[0].split('.').pop().toLowerCase();
    let contentType = assetResult.contentType;
    if (ext === 'css') contentType = 'text/css; charset=utf-8';
    else if (ext === 'js') contentType = 'application/javascript; charset=utf-8';
    else if (['jpg', 'jpeg'].includes(ext)) contentType = 'image/jpeg';
    else if (ext === 'png') contentType = 'image/png';
    else if (ext === 'gif') contentType = 'image/gif';
    else if (ext === 'webp') contentType = 'image/webp';
    else if (ext === 'svg') contentType = 'image/svg+xml';
    else if (['woff', 'woff2', 'ttf', 'otf'].includes(ext)) contentType = `font/${ext}`;

    res.setHeader('Content-Type', contentType);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(assetResult.data);
  } catch (err) {
    res.status(404).send('Asset not found');
  }
});

// 4. Remote GitHub Scanner
app.post('/api/scan-github-repo', async (req, res) => {
  const { repoUrl } = req.body;
  if (!repoUrl) return res.status(400).json({ error: 'URL GitHub wajib diisi' });

  const match = repoUrl.match(/github\.com\/([^/]+)\/([^/]+)/);
  if (!match) return res.status(400).json({ error: 'Format URL GitHub tidak valid' });

  const owner = match[1];
  const repo = match[2].replace(/\.git$/, '');

  try {
    const apiUrl = `https://api.github.com/repos/${owner}/${repo}`;
    const treeUrl = `https://api.github.com/repos/${owner}/${repo}/git/trees/main?recursive=1`;

    const repoResp = await fetch(apiUrl, {
      headers: { 'User-Agent': 'APEX-QA-Auditor' }
    });
    if (!repoResp.ok) return res.status(404).json({ error: 'Repositori tidak ditemukan atau bersifat Private.' });

    const repoInfo = await repoResp.json();
    let treeResp = await fetch(treeUrl, { headers: { 'User-Agent': 'APEX-QA-Auditor' } });
    if (!treeResp.ok) {
      treeResp = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees/master?recursive=1`, {
        headers: { 'User-Agent': 'APEX-QA-Auditor' }
      });
    }

    const treeData = await treeResp.json();
    const files = (treeData.tree || []).map(f => f.path);

    let framework = 'Web Application';
    if (files.some(f => f.includes('artisan') || f.includes('app/Http/Controllers'))) framework = 'PHP / Laravel MVC';
    else if (files.some(f => f.includes('next.config'))) framework = 'Node.js / Next.js';
    else if (files.some(f => f.includes('vite.config'))) framework = 'Vite / React SPA';

    const findings = [];
    if (files.some(f => f === '.env' || f.endsWith('/.env'))) {
      findings.push({
        rule: 'EXPOSED_ENV_FILE',
        severity: 'CRITICAL',
        file: '.env',
        description: 'File .env ditemukan ter-commit ke GitHub publik! Kredensial rahasia bocor.',
        remediation: 'Segera hapus .env dari git cache dan masukkan ke .gitignore.'
      });
    }

    res.json({
      success: true,
      repo: `${owner}/${repo}`,
      htmlUrl: repoInfo.html_url,
      description: repoInfo.description || '',
      stars: repoInfo.stargazers_count,
      framework,
      totalFiles: files.length,
      hasGitignore: files.some(f => f === '.gitignore'),
      hasReadme: files.some(f => f.toLowerCase() === 'readme.md'),
      hasMigrations: files.some(f => f.includes('migrations') || f.includes('schema.sql')),
      findings
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 5. Flow Simulator
app.post('/api/simulate-erp-flow', (req, res) => {
  const { testType, params } = req.body;
  if (testType === 'inventory-sync') {
    const initialStock = Number(params?.initialStock || 15);
    const orderQty = Number(params?.orderQty || 3);
    const threshold = Number(params?.threshold || 5);
    const finalStock = initialStock - orderQty;
    res.json({
      success: true,
      finalStock,
      isLowStock: finalStock <= threshold,
      status: finalStock >= 0 ? 'PASSED' : 'FAILED',
      auditLog: [`Stok awal: ${initialStock}, dibeli: ${orderQty}, sisa: ${finalStock}.`]
    });
  } else if (testType === 'finance-sync') {
    const amount = Number(params?.amount || 750000);
    const cogs = Number(params?.cogs || 450000);
    res.json({
      success: true,
      grossProfit: amount - cogs,
      journalEntries: [
        { akun: 'Kas / Bank', debit: amount, kredit: 0 },
        { akun: 'Pendapatan', debit: 0, kredit: amount }
      ],
      status: 'PASSED'
    });
  } else {
    res.status(400).json({ error: 'Unknown test type' });
  }
});

// 6. Catch-all fallback for relative navigations & subresources from proxied iframe (e.g. /api/tamu.html or /api/login.php)
app.all('/api/*', async (req, res) => {
  const referer = req.headers.referer || '';
  let targetBaseUrl = '';

  if (referer) {
    try {
      const refUrl = new URL(referer);
      targetBaseUrl = refUrl.searchParams.get('url') || '';
    } catch (e) {
      const match = referer.match(/[?&]url=([^&]+)/);
      if (match) targetBaseUrl = decodeURIComponent(match[1]);
    }
  }

  // Stateless cookie fallback (crucial when <meta name="referrer" content="no-referrer"> strips Referer across Vercel lambdas)
  if (!targetBaseUrl && req.headers.cookie) {
    const cookieMatch = req.headers.cookie.match(/(?:^|;\s*)apex_proxy_base=([^;]+)/);
    if (cookieMatch) {
      try {
        targetBaseUrl = decodeURIComponent(cookieMatch[1]);
      } catch (e) {}
    }
  }

  // Fallback to domainSessionCache if available
  if (!targetBaseUrl && domainSessionCache.size > 0) {
    const lastHost = [...domainSessionCache.keys()].pop();
    if (lastHost) targetBaseUrl = 'http://' + lastHost;
  }

  if (targetBaseUrl) {
    try {
      const subpath = req.path.replace(/^\/api\//, '');
      const search = req._parsedUrl ? (req._parsedUrl.search || '') : '';
      const resolvedTarget = new URL(subpath + search, targetBaseUrl).href;

      const isAsset = /\.(css|js|png|jpg|jpeg|gif|svg|woff|woff2|ttf|ico|webp)$/i.test(subpath);
      if (isAsset) {
        return res.redirect(302, `/api/proxy-asset?url=${encodeURIComponent(resolvedTarget)}`);
      }
      return res.redirect(302, `/api/proxy-preview?url=${encodeURIComponent(resolvedTarget)}`);
    } catch (err) {
      console.error('Fallback proxy routing error:', err);
    }
  }

  res.status(404).send(`Cannot ${req.method} ${req.path}`);
});

export default app;
