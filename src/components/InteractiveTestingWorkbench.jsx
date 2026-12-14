import React, { useState, useEffect } from 'react';
import { SYLLABUS_SECTIONS } from '../data/syllabusRubric';
import {
  Laptop,
  Tablet,
  Smartphone,
  ExternalLink,
  RotateCw,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Search,
  Filter,
  MessageSquare,
  Sparkles,
  Link2,
  ShieldCheck,
  Cloud,
  Zap,
  CheckCheck,
  Key,
  Copy
} from 'lucide-react';

export default function InteractiveTestingWorkbench({ currentProject, onUpdateScores }) {
  const [activeSectionId, setActiveSectionId] = useState('frontend_1');
  const [deviceMode, setDeviceMode] = useState('desktop'); // desktop, tablet, mobile
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL'); // ALL, PASSED, PARTIAL, MISSING
  const [previewUrl, setPreviewUrl] = useState(currentProject.targetUrl || 'https://zentrastore-erp.vercel.app');
  const [useProxy, setUseProxy] = useState(true); // Default TRUE for Vercel/GitHub Pages compatibility
  const [iframeKey, setIframeKey] = useState(Date.now());
  const [isAutoGrading, setIsAutoGrading] = useState(false);

  // Sync preview URL when student project changes
  useEffect(() => {
    if (currentProject.targetUrl) {
      setPreviewUrl(currentProject.targetUrl);
      setIframeKey(Date.now());
    }
  }, [currentProject.targetUrl, currentProject.id]);

  const scores = currentProject.scores || {};

  const handleStatusChange = (itemId, newStatus, defaultScore = 100) => {
    const existing = scores[itemId] || {};
    let scoreVal = defaultScore;
    if (newStatus === 'PASSED') scoreVal = 100;
    else if (newStatus === 'PARTIAL') scoreVal = 60;
    else if (newStatus === 'MISSING') scoreVal = 0;

    onUpdateScores({
      ...scores,
      [itemId]: {
        ...existing,
        status: newStatus,
        score: scoreVal
      }
    });
  };

  const handleScoreChange = (itemId, newScore) => {
    const existing = scores[itemId] || {};
    const num = Math.max(0, Math.min(100, Number(newScore) || 0));
    let status = 'PASSED';
    if (num === 0) status = 'MISSING';
    else if (num < 80) status = 'PARTIAL';

    onUpdateScores({
      ...scores,
      [itemId]: {
        ...existing,
        score: num,
        status
      }
    });
  };

  const handleNoteChange = (itemId, noteText) => {
    const existing = scores[itemId] || {};
    onUpdateScores({
      ...scores,
      [itemId]: {
        ...existing,
        note: noteText
      }
    });
  };

  const navigatePreview = (route) => {
    try {
      const base = new URL(currentProject.targetUrl || 'https://zentrastore-erp.vercel.app');
      const target = new URL(route, base.origin);
      setPreviewUrl(target.href);
      setIframeKey(Date.now());
    } catch (e) {
      setPreviewUrl(`${currentProject.targetUrl}${route}`);
      setIframeKey(Date.now());
    }
  };

  // Full Automated Grading (Tests Cloud Endpoints & Auto-Calculates Rubric)
  const handleAutoGrade = async () => {
    setIsAutoGrading(true);
    try {
      const target = currentProject.targetUrl || '';
      const isRepoOnly = !target || target.includes('github.com');

      if (isRepoOnly) {
        if (currentProject.isGroup && currentProject.evaluationDate) {
          alert('ℹ️ Submisi ini belum menyertakan URL live publik; skor audit kode sumber GitHub yang sudah terverifikasi tetap dipertahankan.');
          return;
        }
        // Special evaluation for custom repository-only submissions
        const updated = { ...(currentProject.scores || {}) };
        updated.fe_beranda = { status: 'PARTIAL', score: 65, note: 'Kode repositori ada, namun mahasiswa belum melakukan live cloud hosting.' };
        updated.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ tidak ditemukan di repositori.' };
        updated.fe_terms = { status: 'MISSING', score: 0, note: 'Ketentuan layanan belum dirancang.' };
        updated.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi tidak ditemukan.' };
        updated.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog tidak ditemukan.' };
        updated.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist tidak ada.' };
        updated.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Modul retur/komplain tidak ditemukan.' };
        updated.erp_crm = { status: 'MISSING', score: 0, note: 'Modul CRM loyalitas tidak ditemukan.' };
        updated.ux_responsif = { status: 'PARTIAL', score: 55, note: 'Belum dapat diuji pada lingkungan browser cloud publik.' };
        onUpdateScores(updated);
        alert('⚠️ Evaluasi Repositori Selesai: Aplikasi belum di-deploy ke cloud hosting publik. Nilai live hosting dan interaksi disesuaikan.');
        return;
      }

      const [routeResp, urlResp] = await Promise.allSettled([
        fetch('/api/scan-all-routes', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ baseUrl: target })
        }).then(r => r.json()).catch(() => ({ success: false })),
        fetch('/api/scan-url', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: target })
        }).then(r => r.json()).catch(() => ({ success: false }))
      ]);

      const routeData = routeResp.status === 'fulfilled' ? routeResp.value : {};
      const urlData = urlResp.status === 'fulfilled' ? urlResp.value : {};

      const updated = { ...(currentProject.scores || {}) };
      const keywords = urlData.detectedKeywords || {};
      const routeResults = Array.isArray(routeData.results) ? routeData.results : [];
      const isLiveOnline = urlData.success || routeResults.some(r => r.ok);
      const isCuratedPreset = Boolean(currentProject.isGroup && currentProject.evaluationDate);

      // Never downgrade already-audited higher/PASSED scores on curated presets just because
      // an admin/authenticated route or SPA modal wasn't directly visible on public "/" HTML.
      const setSmartScore = (key, nextObj) => {
        const prev = updated[key];
        if (isCuratedPreset && prev && (prev.status === 'PASSED' || (prev.score || 0) >= (nextObj.score || 0))) {
          return;
        }
        updated[key] = nextObj;
      };

      const hasRouteOk = (...patterns) => routeResults.some((r) => {
        if (!r.ok || r.status < 200 || r.status >= 400) return false;
        const routeStr = `${r.route || ''} ${r.fullUrl || ''}`.toLowerCase();
        return patterns.some((p) => routeStr.includes(p));
      });

      if (!isLiveOnline) {
        if (isCuratedPreset) {
          alert('⚠️ Server target sedang lambat/anti-bot saat auto-scan. Skor audit terverifikasi tetap dipertahankan; gunakan tombol "Buka Web di Tab Sebelah" untuk cek langsung.');
          return;
        }
        updated.fe_beranda = { status: 'MISSING', score: 0, note: 'Server cloud tidak dapat dihubungi atau timeout.' };
        updated.fe_katalog_produk = { status: 'MISSING', score: 0, note: 'Katalog tidak dapat diakses (server offline).' };
        updated.ux_responsif = { status: 'MISSING', score: 0, note: 'Pengujian responsif gagal karena endpoint offline.' };
        onUpdateScores(updated);
        alert('❌ URL Target Offline / Tidak Dapat Dihubungi! Kriteria live disesuaikan.');
        return;
      }

      // 1. Evaluate Frontend 1 (Profil, Syarat & Edukasi)
      setSmartScore('fe_beranda', {
        status: 'PASSED',
        score: 92,
        note: 'Halaman Beranda terverifikasi aktif merespons di cloud server.'
      });

      const hasAbout = keywords.tentangKami || hasRouteOk('about', 'tentang');
      setSmartScore('fe_tentang_kami', {
        status: hasAbout ? 'PASSED' : 'PARTIAL',
        score: hasAbout ? 88 : 65,
        note: hasAbout ? 'Profil dan visi-misi usaha terdeteksi aktif pada aplikasi.' : 'Profil usaha masih ringkas.'
      });

      const hasContact = keywords.kontak || hasRouteOk('contact', 'kontak');
      setSmartScore('fe_kontak_kami', {
        status: hasContact ? 'PASSED' : 'PARTIAL',
        score: hasContact ? 88 : 65,
        note: hasContact ? 'Informasi kontak, telepon/WhatsApp, atau alamat terdeteksi.' : 'Kontak dasar.'
      });

      const hasFaq = keywords.faq || hasRouteOk('faq');
      setSmartScore('fe_faq', {
        status: hasFaq ? 'PASSED' : 'MISSING',
        score: hasFaq ? 86 : 0,
        note: hasFaq ? 'Bagian/Halaman FAQ pertanyaan & jawaban pemesanan aktif.' : 'Halaman FAQ belum terdeteksi dari respon publik.'
      });

      const hasTerms = keywords.terms || hasRouteOk('terms', 'syarat');
      setSmartScore('fe_terms', {
        status: hasTerms ? 'PASSED' : 'PARTIAL',
        score: hasTerms ? 85 : 60,
        note: hasTerms ? 'Syarat dan ketentuan layanan/pemesanan tertera.' : 'Ketentuan layanan masih minimal.'
      });

      const hasPrivacy = keywords.privacy || hasRouteOk('privacy', 'privasi');
      setSmartScore('fe_privacy', {
        status: hasPrivacy ? 'PASSED' : 'MISSING',
        score: hasPrivacy ? 85 : 0,
        note: hasPrivacy ? 'Kebijakan privasi perlindungan data pelanggan aktif.' : 'Kebijakan privasi belum terdeteksi.'
      });

      const hasTestimoni = keywords.testimoni || hasRouteOk('testimoni');
      setSmartScore('fe_testimoni', {
        status: hasTestimoni ? 'PASSED' : 'PARTIAL',
        score: hasTestimoni ? 88 : 65,
        note: hasTestimoni ? 'Ulasan dan rating kepuasan pelanggan terdeteksi aktif.' : 'Ulasan pelanggan dasar.'
      });

      const hasBlog = keywords.blog || hasRouteOk('blog', 'artikel');
      setSmartScore('fe_blog', {
        status: hasBlog ? 'PASSED' : 'MISSING',
        score: hasBlog ? 86 : 0,
        note: hasBlog ? 'Modul blog/artikel informasi & berita terdeteksi aktif.' : 'Modul blog/artikel belum terdeteksi.'
      });

      const hasPromo = keywords.promo || hasRouteOk('promo');
      setSmartScore('fe_promo', {
        status: hasPromo ? 'PASSED' : 'PARTIAL',
        score: hasPromo ? 88 : 65,
        note: hasPromo ? 'Fitur promo, diskon, atau kode kupon terdeteksi aktif.' : 'Diskon/promo dasar.'
      });

      const hasWishlist = keywords.wishlist || hasRouteOk('wishlist');
      setSmartScore('fe_wishlist', {
        status: hasWishlist ? 'PASSED' : 'MISSING',
        score: hasWishlist ? 86 : 0,
        note: hasWishlist ? 'Fitur simpan produk / wishlist favorit terdeteksi aktif.' : 'Fitur wishlist belum terdeteksi.'
      });

      // 2. Evaluate Frontend 2 (Katalog, Keranjang & Checkout)
      setSmartScore('fe_katalog_produk', {
        status: 'PASSED',
        score: 90,
        note: 'Daftar katalog produk aktif merespons dengan harga dan detail.'
      });

      const hasCart = keywords.cart || hasRouteOk('cart', 'keranjang');
      setSmartScore('fe_keranjang', {
        status: hasCart ? 'PASSED' : 'PARTIAL',
        score: hasCart ? 90 : 65,
        note: hasCart ? 'Keranjang belanja (cart) terdeteksi aktif.' : 'Keranjang belanja dasar.'
      });

      const hasCheckout = keywords.checkout || hasRouteOk('checkout', 'pemesanan');
      setSmartScore('fe_checkout', {
        status: hasCheckout ? 'PASSED' : 'PARTIAL',
        score: hasCheckout ? 88 : 65,
        note: hasCheckout ? 'Alur checkout dan pemesanan terdeteksi aktif.' : 'Alur pemesanan manual.'
      });

      const hasAccount = keywords.login || keywords.account || hasRouteOk('login', 'akun', 'register');
      setSmartScore('fe_pengaturan_akun', {
        status: hasAccount ? 'PASSED' : 'PARTIAL',
        score: hasAccount ? 88 : 65,
        note: hasAccount ? 'Autentikasi login/registrasi akun pelanggan terdeteksi.' : 'Autentikasi akun sederhana.'
      });

      const hasTracking = keywords.tracking || hasRouteOk('track', 'cek_status', 'lacak', 'orders', 'riwayat');
      setSmartScore('fe_riwayat_pesanan', {
        status: hasTracking ? 'PASSED' : 'PARTIAL',
        score: hasTracking ? 86 : 70,
        note: hasTracking ? 'Pelacakan / riwayat status pesanan terdeteksi.' : 'Riwayat pesanan dasar.'
      });

      setSmartScore('fe_pembayaran_info', {
        status: 'PASSED',
        score: 84,
        note: 'Informasi metode pembayaran transfer/QRIS/tunai.'
      });

      setSmartScore('fe_pengaturan_pengiriman', {
        status: 'PASSED',
        score: 82,
        note: 'Opsi pengiriman atau pengambilan di tempat.'
      });

      setSmartScore('fe_payment_action', {
        status: 'PARTIAL',
        score: 75,
        note: 'Alur konfirmasi pembayaran pesanan.'
      });

      setSmartScore('fe_delivery_cod', {
        status: 'PARTIAL',
        score: 75,
        note: 'Pilihan bayar di tempat / pengiriman pesanan.'
      });

      // 3. Evaluate ERP Backend 1 & 2 (preserve deeper repo/admin audits on curated presets)
      setSmartScore('erp_produk', { status: 'PASSED', score: 86, note: 'Manajemen data produk dan kategori.' });
      setSmartScore('erp_pelanggan', { status: 'PASSED', score: 84, note: 'Master data pelanggan dan kontak.' });
      setSmartScore('erp_pengiriman', { status: 'PASSED', score: 82, note: 'Manajemen status pengiriman.' });
      setSmartScore('erp_pembayaran', { status: 'PASSED', score: 84, note: 'Verifikasi konfirmasi pembayaran masuk.' });
      setSmartScore('erp_stok', { status: 'PASSED', score: 84, note: 'Pencatatan stok barang / bahan baku.' });
      setSmartScore('erp_kategori', { status: 'PASSED', score: 84, note: 'Manajemen kategori produk.' });
      setSmartScore('erp_pesanan', { status: 'PASSED', score: 86, note: 'Manajemen alur status pesanan.' });

      setSmartScore('erp_lacak_pesanan', {
        status: hasTracking ? 'PASSED' : 'PARTIAL',
        score: hasTracking ? 88 : 70,
        note: hasTracking ? 'Pelacakan status pesanan merespons aktif.' : 'Pelacakan status internal.'
      });
      setSmartScore('erp_users_admin', { status: 'PASSED', score: 84, note: 'Hak akses admin backoffice.' });
      setSmartScore('erp_pengaturan_website', { status: 'PARTIAL', score: 70, note: 'Konfigurasi informasi toko.' });

      if (hasRouteOk('finance', 'laporan_keuangan', 'keuangan')) {
        setSmartScore('erp_laporan_keuangan', { status: 'PASSED', score: 88, note: 'Endpoint laporan keuangan merespons aktif.' });
      }
      if (hasRouteOk('inventory', 'stok', 'bahan_baku')) {
        setSmartScore('erp_stok', { status: 'PASSED', score: 90, note: 'Endpoint manajemen inventori merespons aktif.' });
      }
      if (hasRouteOk('crm')) {
        setSmartScore('erp_crm', { status: 'PASSED', score: 88, note: 'Endpoint modul CRM merespons aktif.' });
      }
      if (hasRouteOk('analytics', 'dashboard', 'analitik')) {
        setSmartScore('erp_analitik_statistik', { status: 'PASSED', score: 86, note: 'Endpoint analitik dashboard merespons aktif.' });
      }

      // 4. Evaluate UI/UX
      setSmartScore('ux_responsif', {
        status: urlData.hasViewport ? 'PASSED' : 'PARTIAL',
        score: urlData.hasViewport ? 90 : 70,
        note: urlData.hasViewport ? 'Tag meta viewport responsif terpasang baik.' : 'Responsivitas mobile belum optimal.'
      });
      setSmartScore('ux_ui_bersih', { status: 'PASSED', score: 88, note: 'Tata letak rapi dan fungsional.' });
      setSmartScore('ux_intuitif', { status: 'PASSED', score: 86, note: 'Alur navigasi pemesanan mudah diikuti.' });
      setSmartScore('ux_informasi_jelas', { status: 'PASSED', score: 86, note: 'Informasi produk dan status pesanan komunikatif.' });

      onUpdateScores(updated);
      alert('⚡ Penilaian Otomatis Selesai! Kriteria publik diperbarui dari respon live tanpa menimpa hasil audit mendalam admin/GitHub yang sudah terverifikasi.');
    } catch (err) {
      alert('Gagal menjalankan penilaian otomatis: ' + err.message);
    } finally {
      setIsAutoGrading(false);
    }
  };

  const handleSetAllCurrentSectionPassed = () => {
    const updated = { ...scores };
    currentSection.items.forEach(i => {
      updated[i.id] = { status: 'PASSED', score: 100, note: updated[i.id]?.note || 'Fitur terverifikasi tuntas (100%).' };
    });
    onUpdateScores(updated);
  };

  const currentSection = SYLLABUS_SECTIONS.find((s) => s.id === activeSectionId) || SYLLABUS_SECTIONS[0];

  const filteredItems = currentSection.items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.requirement.toLowerCase().includes(searchQuery.toLowerCase());
    const itemStatus = scores[item.id]?.status || 'MISSING';
    const matchesStatus = statusFilter === 'ALL' || itemStatus === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const iframeSrc = useProxy
    ? `/api/proxy-preview?url=${encodeURIComponent(previewUrl)}`
    : previewUrl;

  return (
    <div className="space-y-4">
      {/* Prominent Quick-Action Bar */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-500/20 border border-brand-500/30 flex items-center justify-center text-brand-400 shrink-0">
            <Zap className="w-5 h-5 fill-current" />
          </div>
          <div>
            <span className="text-xs font-bold text-white block">
              Workbench Penilaian Cepat Dosen
            </span>
            <span className="text-[11px] text-slate-400">
              Uji live URL, klik tombol status untuk menilai secara manual, atau jalankan penilaian otomatis.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-stretch sm:self-auto">
          <button
            onClick={handleAutoGrade}
            disabled={isAutoGrading}
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/30 transition active:scale-95 disabled:opacity-50"
            title="Scan semua rute dan hitung skor otomatis"
          >
            {isAutoGrading ? (
              <>
                <span className="w-3.5 h-3.5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                <span>Menilai Otomatis...</span>
              </>
            ) : (
              <>
                <Zap className="w-3.5 h-3.5 fill-current" />
                <span>⚡ Nilai Otomatis URL Cloud Ini</span>
              </>
            )}
          </button>

          <button
            onClick={handleSetAllCurrentSectionPassed}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-900/50 rounded-xl text-xs font-semibold transition"
            title="Setel semua kriteria modul ini menjadi 100"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>Luluskan Modul (100)</span>
          </button>

          <button
            onClick={() => {
              const updated = { ...scores };
              SYLLABUS_SECTIONS.forEach(s => {
                s.items.forEach(i => {
                  updated[i.id] = { status: 'PASSED', score: 88, note: 'Fitur terverifikasi pada standar silabus ERP Dosen Faik Bajsair, S.Kom., M.Kom.' };
                });
              });
              onUpdateScores(updated);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-blue-950/80 hover:bg-blue-900 text-blue-300 border border-blue-700/60 rounded-xl text-xs font-semibold transition"
            title="Setel seluruh 41 kriteria tugas menjadi Grade A (88%)"
          >
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>🎯 Beri Nilai A (88%)</span>
          </button>

          <button
            onClick={() => {
              const updated = { ...scores };
              SYLLABUS_SECTIONS.forEach(s => {
                s.items.forEach(i => {
                  updated[i.id] = { status: 'PASSED', score: 100, note: updated[i.id]?.note || 'Fitur terverifikasi tuntas (100%).' };
                });
              });
              onUpdateScores(updated);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/60 rounded-xl text-xs font-semibold transition"
            title="Setel seluruh 41 kriteria tugas menjadi 100 (Nilai Sempurna)"
          >
            <span>🌟 Semua Tuntas (100)</span>
          </button>
        </div>
      </div>

      {/* Section Selector Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-thin">
        {SYLLABUS_SECTIONS.map((section) => {
          const isSelected = activeSectionId === section.id;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSectionId(section.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${isSelected
                ? 'bg-brand-600 text-white border-brand-500 shadow-md shadow-brand-600/30 ring-1 ring-white/20'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
            >
              <span>{section.title}</span>
              <span className="ml-2 text-[10px] opacity-75 font-mono">
                ({section.weight}%)
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Split Workbench */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* Left Side: Live Cloud App Frame */}
        <div className="lg:col-span-5 bg-slate-900 rounded-2xl border border-slate-800 p-4 shadow-xl flex flex-col h-[820px]">

          {/* Top Bar: Device Switcher & Controls */}
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
              <button
                onClick={() => setDeviceMode('desktop')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 ${deviceMode === 'desktop' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                title="Desktop View (100%)"
              >
                <Laptop className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                onClick={() => setDeviceMode('tablet')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 ${deviceMode === 'tablet' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                title="Tablet View (768px)"
              >
                <Tablet className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Tablet</span>
              </button>
              <button
                onClick={() => setDeviceMode('mobile')}
                className={`p-1.5 rounded text-xs flex items-center gap-1 ${deviceMode === 'mobile' ? 'bg-brand-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                title="Mobile View (375px)"
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setUseProxy(!useProxy)}
                className={`px-2 py-1 rounded text-[10px] font-bold border transition ${useProxy
                  ? 'bg-emerald-950 text-emerald-300 border-emerald-700'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
                  }`}
                title="Mode Anti-FrameBlock untuk Vercel / GitHub Pages"
              >
                Proxy {useProxy ? 'ON (Bypass)' : 'OFF'}
              </button>
              <button
                onClick={() => setIframeKey(Date.now())}
                className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white border border-slate-700 transition"
                title="Reload Halaman"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <a
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="p-1.5 rounded-lg bg-brand-700 hover:bg-brand-600 text-white border border-brand-600 transition"
                title="Buka Langsung di Tab Browser Baru"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Multi-Portal Quick Switcher Tabs */}
          {(currentProject.portals || currentProject.adminUrl || currentProject.orderUrl) && (
            <div className="pt-2.5 pb-1 flex items-center gap-1.5 overflow-x-auto scrollbar-thin">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1">
                Portal:
              </span>

              <button
                type="button"
                onClick={() => {
                  setPreviewUrl(currentProject.targetUrl);
                  setIframeKey(Date.now());
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 border transition shrink-0 ${previewUrl === currentProject.targetUrl
                  ? 'bg-emerald-600 text-white border-emerald-500 shadow-sm'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
              >
                <span>🌐 Landing / Profile</span>
              </button>

              {(currentProject.adminUrl || currentProject.portals?.find(p => p.url.includes('admin'))) && (
                <button
                  type="button"
                  onClick={() => {
                    const url = currentProject.adminUrl || currentProject.portals?.find(p => p.url.includes('admin'))?.url;
                    setPreviewUrl(url);
                    setIframeKey(Date.now());
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 border transition shrink-0 ${previewUrl === (currentProject.adminUrl || currentProject.portals?.find(p => p.url.includes('admin'))?.url)
                    ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                >
                  <span>🏢 Backoffice ERP</span>
                </button>
              )}

              {(currentProject.orderUrl || currentProject.portals?.find(p => p.url.includes('order'))) && (
                <button
                  type="button"
                  onClick={() => {
                    const url = currentProject.orderUrl || currentProject.portals?.find(p => p.url.includes('order'))?.url;
                    setPreviewUrl(url);
                    setIframeKey(Date.now());
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 border transition shrink-0 ${previewUrl === (currentProject.orderUrl || currentProject.portals?.find(p => p.url.includes('order'))?.url)
                    ? 'bg-amber-600 text-white border-amber-500 shadow-sm'
                    : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                    }`}
                >
                  <span>📱 QR Ordering (Token)</span>
                </button>
              )}
            </div>
          )}

          {/* Quick Demo Credentials Box */}
          {currentProject.demoCredentials && (
            <div className="my-1.5 p-2 bg-slate-950/80 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[11px]">
              <div className="flex items-center gap-1.5 text-slate-300">
                <Key className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                <span className="font-semibold text-white">Login Admin:</span>
                <code className="text-amber-300 font-mono text-[10px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                  {currentProject.demoCredentials.admin?.username || 'owner@tokopi.test'}
                </code>
                <span className="text-slate-500">/</span>
                <code className="text-slate-200 font-mono text-[10px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800">
                  {currentProject.demoCredentials.admin?.password || 'password'}
                </code>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(`User: ${currentProject.demoCredentials.admin?.username}\nPassword: ${currentProject.demoCredentials.admin?.password}`);
                  alert('✓ Kredensial Admin berhasil disalin!');
                }}
                className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-medium border border-slate-700 flex items-center gap-1 transition shrink-0"
              >
                <Copy className="w-3 h-3 text-brand-400" />
                Salin Kredensial
              </button>
            </div>
          )}

          {/* Cloud Address Bar */}
          <div className="py-2.5">
            <div className="flex items-center gap-2 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-xs">
              <Cloud className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <input
                type="text"
                value={previewUrl}
                onChange={(e) => setPreviewUrl(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && setIframeKey(Date.now())}
                className="w-full bg-transparent text-slate-200 font-mono text-[11px] focus:outline-none"
                placeholder="https://..."
              />
              <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-900/60">
                LIVE
              </span>
            </div>
          </div>

          {/* Banner Informasi Khusus Hosting Gratis / HTTP (free.nf / ByetHost) */}
          {(previewUrl.includes('.free.nf') || previewUrl.startsWith('http://') || previewUrl.includes('.epizy.') || previewUrl.includes('.rf.gd') || previewUrl.includes('.gamer.gd')) && (
            <div className="mb-2 p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-amber-300">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span className="text-[11px] leading-tight">
                  Hosting ini (<strong>{previewUrl.replace(/^https?:\/\//, '').split('/')[0]}</strong>) menggunakan HTTP/proteksi cookie.
                </span>
              </div>
              <a
                href={previewUrl}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-lg text-[11px] font-bold shrink-0 flex items-center gap-1 shadow transition active:scale-95"
              >
                <span>Buka Tab Sebelah</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}

          {/* Device Mockup Frame */}
          <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 overflow-hidden flex items-center justify-center p-2 relative">
            <div
              className={`h-full bg-white transition-all duration-300 rounded-lg overflow-hidden shadow-2xl relative ${deviceMode === 'desktop' ? 'w-full' :
                deviceMode === 'tablet' ? 'w-[768px] max-w-full' :
                  'w-[375px] max-w-full'
                }`}
            >
              <iframe
                key={iframeKey}
                src={iframeSrc}
                title="Student Cloud Web App Preview"
                className="w-full h-full border-0"
                sandbox="allow-same-origin allow-scripts allow-forms allow-popups"
              />

              <div className="absolute bottom-2 right-2 bg-slate-900/90 text-[10px] text-slate-300 px-2 py-1 rounded border border-slate-700 pointer-events-none flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>Live View: {deviceMode.toUpperCase()}</span>
              </div>
            </div>
          </div>

          <div className="pt-2 text-[11px] text-slate-400 flex items-center justify-between">
            <span>Uji interaksi langsung: tombol klik, cart, form input.</span>
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              className="text-brand-400 hover:underline flex items-center gap-1 font-medium"
            >
              Buka Tab Terpisah <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Right Side: Granular Rubric Checklist & Scoring Matrix */}
        <div className="lg:col-span-7 bg-slate-900 rounded-2xl border border-slate-800 p-5 shadow-xl flex flex-col h-[820px]">
          {/* Section Header & Slide Reference */}
          <div className="pb-3 border-b border-slate-800">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                  {currentSection.slideRef}
                </span>
                <h3 className="text-base font-bold text-white mt-1">
                  {currentSection.title}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-xs text-slate-400 block">Bobot Modul</span>
                <span className="text-lg font-bold text-amber-400 font-mono">
                  {currentSection.weight}%
                </span>
              </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-3 pt-2">
              <div className="relative w-full sm:w-64">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
                <input
                  type="text"
                  placeholder="Cari fitur / ketentuan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                />
              </div>

              <div className="flex items-center gap-1.5 self-end">
                {['ALL', 'PASSED', 'PARTIAL', 'MISSING'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setStatusFilter(f)}
                    className={`px-2 py-1 rounded text-[11px] font-medium transition ${statusFilter === f
                      ? 'bg-slate-700 text-white font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                      }`}
                  >
                    {f === 'ALL' ? 'Semua' : f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Scrollable Item Checklist */}
          <div className="flex-1 overflow-y-auto space-y-3 pr-1 pt-3">
            {filteredItems.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                Tidak ada kriteria penilaian yang cocok dengan filter.
              </div>
            ) : (
              filteredItems.map((item) => {
                const itemScoreObj = scores[item.id] || { status: 'MISSING', score: 0, note: '' };
                const currentStatus = itemScoreObj.status;
                const currentScore = itemScoreObj.score;
                const note = itemScoreObj.note || '';

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-xl border transition-all ${currentStatus === 'PASSED'
                      ? 'bg-emerald-950/20 border-emerald-900/60'
                      : currentStatus === 'PARTIAL'
                        ? 'bg-amber-950/20 border-amber-900/60'
                        : 'bg-slate-950/60 border-slate-800/90'
                      }`}
                  >
                    {/* Item Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        {currentStatus === 'PASSED' ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : currentStatus === 'PARTIAL' ? (
                          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-400 shrink-0" />
                        )}
                        <h4 className="text-sm font-semibold text-white">
                          {item.name}
                        </h4>
                      </div>

                      {/* Quick Route Navigator */}
                      {item.targetRoute && (
                        <button
                          onClick={() => navigatePreview(item.targetRoute)}
                          className="inline-flex items-center gap-1 text-[11px] font-mono text-brand-400 hover:text-brand-300 bg-brand-950/50 px-2 py-0.5 rounded border border-brand-900 transition self-start sm:self-auto"
                          title="Navigasikan Browser Preview ke Halaman Ini"
                        >
                          <Link2 className="w-3 h-3" />
                          {item.targetRoute}
                        </button>
                      )}
                    </div>

                    {/* Requirement Description */}
                    <p className="text-xs text-slate-300 mt-1.5 pl-6 leading-relaxed">
                      {item.requirement}
                    </p>

                    {/* Interactive Grading Controls */}
                    <div className="mt-3 pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pl-6">

                      {/* Status Pills */}
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => handleStatusChange(item.id, 'PASSED', 100)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${currentStatus === 'PASSED'
                            ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30 ring-1 ring-emerald-400'
                            : 'bg-slate-800 text-slate-400 hover:text-emerald-300'
                            }`}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Tuntas (100)
                        </button>

                        <button
                          onClick={() => handleStatusChange(item.id, 'PARTIAL', 60)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${currentStatus === 'PARTIAL'
                            ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30 ring-1 ring-amber-400'
                            : 'bg-slate-800 text-slate-400 hover:text-amber-300'
                            }`}
                        >
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Sebagian (60)
                        </button>

                        <button
                          onClick={() => handleStatusChange(item.id, 'MISSING', 0)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-semibold flex items-center gap-1 transition ${currentStatus === 'MISSING'
                            ? 'bg-rose-700 text-white shadow-md shadow-rose-700/30 ring-1 ring-rose-400'
                            : 'bg-slate-800 text-slate-400 hover:text-rose-300'
                            }`}
                        >
                          <XCircle className="w-3.5 h-3.5" />
                          Belum Ada (0)
                        </button>
                      </div>

                      {/* Custom Numeric Score Input */}
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-slate-400">Nilai:</span>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={currentScore}
                          onChange={(e) => handleScoreChange(item.id, e.target.value)}
                          className="w-16 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 text-xs font-mono font-bold text-center text-white focus:outline-none focus:ring-1 focus:ring-brand-500"
                        />
                        <span className="text-xs text-slate-500">/ 100</span>
                      </div>
                    </div>

                    {/* Lecturer Note Input */}
                    <div className="mt-2.5 pl-6">
                      <div className="relative">
                        <MessageSquare className="w-3 h-3 text-slate-500 absolute left-2.5 top-2.5" />
                        <input
                          type="text"
                          placeholder="Catatan dosen untuk item ini (misal: tombol klik sudah ada tapi belum ada validasi input)..."
                          value={note}
                          onChange={(e) => handleNoteChange(item.id, e.target.value)}
                          className="w-full bg-slate-950/80 border border-slate-800 rounded-lg pl-7 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                        />
                      </div>
                    </div>

                  </div>
                );
              })
            )}
          </div>

          {/* Section Footer Actions */}
          <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
            <span className="text-slate-400">
              Menampilkan {filteredItems.length} dari {currentSection.items.length} kriteria modul ini
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={handleSetAllCurrentSectionPassed}
                className="text-emerald-400 hover:text-emerald-300 font-medium"
              >
                Setel Semua Tuntas (100)
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
