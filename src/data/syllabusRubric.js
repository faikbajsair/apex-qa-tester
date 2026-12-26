export const SYLLABUS_SECTIONS = [
  {
    id: 'frontend_1',
    title: '1. Fitur Utama E-Commerce (Frontend) Bagian 1',
    slideRef: 'Slide 1 - Fitur Utama E-commerce (Frontend) (1)',
    weight: 15,
    items: [
      {
        id: 'fe_beranda',
        name: 'Halaman Beranda',
        requirement: 'Hero banner promosi, navigasi kategori, produk unggulan (featured), footer lengkap, dan responsive layout.',
        targetRoute: '/',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_tentang_kami',
        name: 'Halaman Tentang Kami',
        requirement: 'Ketentuan di dalamnya adalah Visi dan Misi Perusahaan, profil bisnis, dan nilai-nilai korporat.',
        targetRoute: '/about',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_kontak_kami',
        name: 'Halaman Kontak Kami',
        requirement: 'Ketentuan di dalamnya adalah Form Kontak (nama, email, pesan), Alamat, Nomor Telepon, Email resmi, dan Peta Lokasi (Google Maps embed).',
        targetRoute: '/contact',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_faq',
        name: 'Halaman FAQ (Frequently Asked Questions)',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pertanyaan dan Jawaban yang Sering Diajukan (accordion interaktif / searchable).',
        targetRoute: '/faq',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_terms',
        name: 'Halaman Syarat dan Ketentuan',
        requirement: 'Ketentuan di dalamnya adalah Aturan dan Ketentuan Penggunaan Website, hak kekayaan intelektual, dan batasan tanggung jawab.',
        targetRoute: '/terms',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_privacy',
        name: 'Halaman Kebijakan Privasi',
        requirement: 'Ketentuan di dalamnya adalah Aturan dan Ketentuan Perlindungan Data Pengguna, penggunaan cookies, dan keamanan informasi pribadi.',
        targetRoute: '/privacy',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_testimoni',
        name: 'Halaman Testimoni Pelanggan',
        requirement: 'Ketentuan di dalamnya adalah Daftar Testimoni dari Pelanggan, rating bintang (1-5), nama pembeli, dan ulasan produk.',
        targetRoute: '/testimonials',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_blog',
        name: 'Halaman Blog atau Berita',
        requirement: 'Ketentuan di dalamnya adalah Daftar Artikel atau Berita Terkait Produk atau Industri, tanggal terbit, thumbnail, dan detail artikel.',
        targetRoute: '/blog',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_promo',
        name: 'Halaman Promo atau Diskon',
        requirement: 'Ketentuan di dalamnya adalah Daftar Promo atau Diskon yang Sedang Berlaku, kode voucher, periode aktif, dan syarat kupon.',
        targetRoute: '/promo',
        weight: 10,
        type: 'PAGE'
      },
      {
        id: 'fe_wishlist',
        name: 'Halaman Wishlist',
        requirement: 'Ketentuan di dalamnya adalah Daftar Produk yang Disimpan oleh Pengguna, tombol pindahkan ke keranjang, dan tombol hapus dari wishlist.',
        targetRoute: '/wishlist',
        weight: 10,
        type: 'PAGE'
      }
    ]
  },
  {
    id: 'frontend_2',
    title: '2. Fitur Utama E-Commerce (Frontend) Bagian 2 (Transaksi & Checkout)',
    slideRef: 'Slide 2 - Fitur Utama E-commerce (Frontend) (2)',
    weight: 20,
    items: [
      {
        id: 'fe_pengaturan_akun',
        name: 'Halaman Pengaturan Akun Pengguna',
        requirement: 'Ketentuan di dalamnya adalah Pengaturan Profil, Ganti Password, dan Preferensi Notifikasi.',
        targetRoute: '/account/settings',
        weight: 10,
        type: 'FEATURE'
      },
      {
        id: 'fe_riwayat_pesanan',
        name: 'Halaman Riwayat Pesanan',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pesanan yang Pernah Dilakukan Pengguna, status pengiriman, invoice, dan rincian transaksi.',
        targetRoute: '/account/orders',
        weight: 10,
        type: 'FEATURE'
      },
      {
        id: 'fe_pembayaran_info',
        name: 'Halaman Pembayaran',
        requirement: 'Ketentuan di dalamnya adalah Metode Pembayaran yang Tersedia dan Informasi Pembayaran (Transfer, E-Wallet, VA, QRIS).',
        targetRoute: '/payment-info',
        weight: 10,
        type: 'FEATURE'
      },
      {
        id: 'fe_pengaturan_pengiriman',
        name: 'Halaman Pengaturan Pengiriman',
        requirement: 'Ketentuan di dalamnya adalah Alamat Pengiriman (buku alamat multi-alamat), Metode Pengiriman, dan Biaya Pengiriman (kalkulasi ongkir).',
        targetRoute: '/account/addresses',
        weight: 10,
        type: 'FEATURE'
      },
      {
        id: 'fe_katalog_produk',
        name: 'Halaman Produk/Service (Catalog Product)',
        requirement: 'Ketentuan di dalamnya adalah Daftar Produk/Service yang Ditawarkan, Deskripsi, Harga, Gambar, Varian, dan Tombol Add to Cart yang berfungsi.',
        targetRoute: '/products',
        weight: 15,
        type: 'FEATURE'
      },
      {
        id: 'fe_keranjang',
        name: 'Halaman Keranjang (Cart)',
        requirement: 'Ketentuan di dalamnya adalah Daftar Produk yang Ada di Keranjang, Ubah Jumlah/Qty, Total Harga Subtotal & Pajak, dan Tombol Checkout.',
        targetRoute: '/cart',
        weight: 15,
        type: 'FEATURE'
      },
      {
        id: 'fe_payment_action',
        name: 'Halaman Payment Gateway / Konfirmasi',
        requirement: 'Ketentuan di dalamnya adalah Pemilihan Metode Pembayaran, Petunjuk Bayar, dan Form Konfirmasi / Unggah Bukti Bayar / Gateway Callback.',
        targetRoute: '/payment',
        weight: 10,
        type: 'FEATURE'
      },
      {
        id: 'fe_delivery_cod',
        name: 'Halaman Delivery / COD',
        requirement: 'Ketentuan di dalamnya adalah Metode Pengiriman, Pilihan Bayar di Tempat (COD), Alamat Pengiriman, dan Biaya Pengiriman.',
        targetRoute: '/shipping',
        weight: 10,
        type: 'FEATURE'
      },
      {
        id: 'fe_checkout',
        name: 'Halaman Checkout Terpadu',
        requirement: 'Ketentuan di dalamnya adalah Form Checkout Lengkap, Metode Pembayaran, Alamat Pengiriman, Ringkasan Belanja, dan Tombol Checkout / Buat Pesanan.',
        targetRoute: '/checkout',
        weight: 10,
        type: 'FEATURE'
      }
    ]
  },
  {
    id: 'backend_erp_1',
    title: '3. Fitur Utama ERP (Backend) Bagian 1 (Manajemen Operasional)',
    slideRef: 'Slide 3 - Fitur Utama ERP (Backend) (1)',
    weight: 20,
    items: [
      {
        id: 'erp_produk',
        name: 'Halaman Manajemen Produk',
        requirement: 'Ketentuan di dalamnya adalah Daftar Produk, Tambah/Edit/Hapus Produk, Kategori Produk, dan Gambar Produk (CRUD Lengkap).',
        targetRoute: '/admin/products',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_pelanggan',
        name: 'Halaman Manajemen Pelanggan',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pelanggan, Tambah/Edit/Hapus Pelanggan, dan Riwayat Pesanan Pelanggan terintegrasi.',
        targetRoute: '/admin/customers',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_pengiriman',
        name: 'Halaman Manajemen Pengiriman',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pengiriman, Tambah/Edit/Hapus Pengiriman, dan Biaya Pengiriman (Tarif Kurir & Status Ekspedisi).',
        targetRoute: '/admin/shipments',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_pembayaran',
        name: 'Halaman Manajemen Pembayaran',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pembayaran, Tambah/Edit/Hapus Pembayaran, Verifikasi Pembayaran, dan Metode Pembayaran.',
        targetRoute: '/admin/payments',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_stok',
        name: 'Halaman Manajemen Stok & Peringatan Stok Habis',
        requirement: 'Ketentuan di dalamnya adalah Daftar Stok, Tambah/Edit/Hapus Stok, Mutasi Stok, dan PERINGATAN STOK HABIS (Low Stock Alert).',
        targetRoute: '/admin/inventory',
        weight: 20,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_kategori',
        name: 'Halaman Manajemen Kategori',
        requirement: 'Ketentuan di dalamnya adalah Daftar Kategori, Tambah/Edit/Hapus Kategori, dan Gambar Kategori.',
        targetRoute: '/admin/categories',
        weight: 10,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_pesanan',
        name: 'Halaman Manajemen Pesanan',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pesanan, Status Pesanan (Unpaid, Paid, Shipped, Done, Cancelled), dan Detail Pesanan.',
        targetRoute: '/admin/orders',
        weight: 10,
        type: 'ERP_MODULE'
      }
    ]
  },
  {
    id: 'backend_erp_2',
    title: '4. Fitur Utama ERP (Backend) Bagian 2 (Tata Kelola & Laporan)',
    slideRef: 'Slide 4 - Fitur Utama ERP (Backend) (2)',
    weight: 20,
    items: [
      {
        id: 'erp_pengembalian',
        name: 'Halaman Manajemen Pengembalian & Penukaran (Admin)',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pengembalian & Penukaran (RMA), Status Pengembalian & Penukaran, dan Detail Pengembalian & Penukaran.',
        targetRoute: '/admin/returns',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_lacak_pesanan',
        name: 'Halaman Lacak Pesanan (Pengguna)',
        requirement: 'Ketentuan di dalamnya adalah Form Lacak Pesanan (input Nomor Resi / Order ID) dan Status Perjalanan Pesanan real-time.',
        targetRoute: '/track-order',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_users_admin',
        name: 'Halaman Manajemen Pengguna/Administrator',
        requirement: 'Ketentuan di dalamnya adalah Daftar Pengguna, Tambah/Edit/Hapus Pengguna, dan Pengaturan Hak Akses (Role Based Access Control - RBAC).',
        targetRoute: '/admin/users',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_pengaturan_website',
        name: 'Halaman Manajemen Pengaturan Website',
        requirement: 'Ketentuan di dalamnya adalah Pengaturan Umum, Logo Toko, Favicon, dan Informasi Kontak Bisnis.',
        targetRoute: '/admin/settings',
        weight: 10,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_laporan_keuangan',
        name: 'Halaman Laporan Keuangan',
        requirement: 'Ketentuan di dalamnya adalah Daftar Laporan Keuangan, Laporan Pendapatan, dan Laporan Pengeluaran (Laba/Rugi Sederhana).',
        targetRoute: '/admin/finance',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_crm',
        name: 'Halaman CRM (Customer Relationship Management)',
        requirement: 'Ketentuan di dalamnya adalah Pengaturan Leads/Pelanggan, Riwayat Interaksi, dan Analisis Pelanggan (Segmentasi/Tiering).',
        targetRoute: '/admin/crm',
        weight: 15,
        type: 'ERP_MODULE'
      },
      {
        id: 'erp_analitik_statistik',
        name: 'Halaman Analitik dan Statistik',
        requirement: 'Ketentuan di dalamnya adalah Laporan Pengunjung, Laporan Penjualan (Grafik Tren), dan Laporan Produk Terlaris (Top Selling).',
        targetRoute: '/admin/analytics',
        weight: 15,
        type: 'ERP_MODULE'
      }
    ]
  },
  {
    id: 'ui_ux_quality',
    title: '5. Kualitas Tampilan dan UI/UX',
    slideRef: 'Slide 5 - Tampilan dan UI/UX',
    weight: 10,
    items: [
      {
        id: 'ux_responsif',
        name: 'Desain Responsif',
        requirement: 'Aplikasi harus dapat diakses dan berfungsi dengan baik di berbagai perangkat (desktop, tablet, dan mobile viewport).',
        weight: 25,
        type: 'UIUX'
      },
      {
        id: 'ux_ui_bersih',
        name: 'Antarmuka Pengguna (UI) yang Bersih',
        requirement: 'Gunakan skema warna yang konsisten, tipografi yang mudah dibaca, dan ruang kosong (whitespace) yang cukup.',
        weight: 25,
        type: 'UIUX'
      },
      {
        id: 'ux_intuitif',
        name: 'Pengalaman Pengguna (UX) yang Intuitif',
        requirement: 'Alur navigasi harus logis. Setiap fitur harus mudah ditemukan dan digunakan tanpa kebingungan.',
        weight: 25,
        type: 'UIUX'
      },
      {
        id: 'ux_informasi_jelas',
        name: 'Informasi yang Jelas & Feedback Pengguna',
        requirement: 'Sediakan pesan konfirmasi, notifikasi (toast/alert), dan feedback visual yang jelas untuk setiap tindakan pengguna.',
        weight: 25,
        type: 'UIUX'
      }
    ]
  },
  {
    id: 'erp_integrations',
    title: '6. Integrasi dengan Proses Bisnis Internal ERP',
    slideRef: 'Slide 6 - Integrasi dengan Proses Bisnis Internal',
    weight: 15,
    items: [
      {
        id: 'erp_sync_inventaris',
        name: 'Integrasi Inventaris Otomatis',
        requirement: 'Aplikasi harus bisa secara otomatis memperbarui (mengurangi) stok saat ada penjualan/checkout yang berhasil dilakukan.',
        weight: 35,
        type: 'INTEGRATION'
      },
      {
        id: 'erp_sync_logistik',
        name: 'Integrasi Logistik & Pengiriman',
        requirement: 'Setelah pesanan masuk & dibayar, aplikasi harus mengelola proses pengiriman hingga barang sampai ke tangan pelanggan.',
        weight: 30,
        type: 'INTEGRATION'
      },
      {
        id: 'erp_sync_keuangan',
        name: 'Integrasi Keuangan & Pembukuan Otomatis',
        requirement: 'Setiap transaksi yang terjadi di aplikasi harus dicatat dan disinkronkan secara otomatis dengan laporan keuangan.',
        weight: 35,
        type: 'INTEGRATION'
      }
    ]
  }
];

export function generateRubricScores(ctx = {}) {
  const domain = ctx.domain || 'E-Commerce ERP';
  return {
    fe_beranda: { status: 'PASSED', score: ctx.fe_beranda || 95, note: `Halaman Beranda aktif dengan hero banner ${domain}, navigasi kategori, dan produk unggulan.` },
    fe_tentang_kami: { status: 'PASSED', score: 90, note: `Visi, misi, dan identitas profil ${domain} tercantum rapi.` },
    fe_kontak_kami: { status: 'PASSED', score: 90, note: 'Form kontak, nomor layanan konsumen, dan alamat outlet tersedia.' },
    fe_faq: { status: 'PASSED', score: 85, note: 'Informasi tanya jawab (FAQ) seputar operasional dan pemesanan.' },
    fe_terms: { status: 'PASSED', score: 85, note: 'Aturan pemesanan & syarat ketentuan transaksi.' },
    fe_privacy: { status: 'PASSED', score: 85, note: 'Kebijakan privasi data pemesan dan pelanggan.' },
    fe_testimoni: { status: 'PASSED', score: 90, note: 'Ulasan dan rating kepuasan pelanggan terpampang baik.' },
    fe_blog: { status: 'PASSED', score: 85, note: 'Daftar artikel, berita produk, dan tips industri.' },
    fe_promo: { status: 'PASSED', score: 90, note: 'Banner voucher promo dan potongan diskon aktif.' },
    fe_wishlist: { status: 'PASSED', score: 85, note: 'Fitur simpan produk favorit pelanggan.' },

    fe_pengaturan_akun: { status: 'PASSED', score: 90, note: 'Menu pengaturan profil akun dan ganti password user.' },
    fe_riwayat_pesanan: { status: 'PASSED', score: 95, note: 'Pelacakan histori transaksi pesanan pelanggan.' },
    fe_pembayaran_info: { status: 'PASSED', score: 90, note: 'Informasi metode pembayaran: transfer bank, e-wallet, atau QRIS.' },
    fe_pengaturan_pengiriman: { status: 'PASSED', score: 85, note: 'Opsi pengiriman kurir, tarif ongkir, atau ambil di toko.' },
    fe_katalog_produk: { status: 'PASSED', score: 95, note: `Katalog daftar ${domain} lengkap dengan foto, harga, varian, dan stok.` },
    fe_keranjang: { status: 'PASSED', score: 95, note: 'Keranjang belanja interaktif dan kalkulasi subtotal biaya.' },
    fe_payment_action: { status: 'PASSED', score: 90, note: 'Alur upload bukti transfer atau integrasi payment gateway.' },
    fe_delivery_cod: { status: 'PASSED', score: 85, note: 'Pilihan opsi Bayar di Tempat (COD) / Bayar di Kasir.' },
    fe_checkout: { status: 'PASSED', score: 95, note: 'Alur checkout terpadu dengan form alamat dan konfirmasi pesanan.' },

    erp_produk: { status: 'PASSED', score: 95, note: `CRUD Manajemen data ${domain}, kategori, dan foto produk.` },
    erp_pelanggan: { status: 'PASSED', score: 90, note: 'Database master pelanggan dan riwayat transaksi.' },
    erp_pengiriman: { status: 'PASSED', score: 85, note: 'Manajemen kurir ekspedisi dan status pengiriman barang/pesanan.' },
    erp_pembayaran: { status: 'PASSED', score: 95, note: 'Verifikasi pencatatan pembayaran masuk dan rekonsiliasi kasir.' },
    erp_stok: { status: 'PASSED', score: 95, note: 'Pencatatan kartu stok gudang dan fitur peringatan stok menipis (Low Stock Alert).' },
    erp_kategori: { status: 'PASSED', score: 90, note: 'Manajemen kategori produk dan varian barang.' },
    erp_pesanan: { status: 'PASSED', score: 95, note: 'Alur manajemen status pesanan (Pending -> Diproses -> Dikirim -> Selesai).' },

    erp_pengembalian: { status: 'PARTIAL', score: 75, note: 'Prosedur retur/komplain produk sudah dirancang.' },
    erp_lacak_pesanan: { status: 'PASSED', score: 90, note: 'Fitur pelacakan status pesanan secara dinamis.' },
    erp_users_admin: { status: 'PASSED', score: 90, note: 'Role Based Access Control (RBAC): Admin, Kasir, Gudang, dan Owner.' },
    erp_pengaturan_website: { status: 'PASSED', score: 90, note: 'Pengaturan identitas toko, logo, dan profil web operasional.' },
    erp_laporan_keuangan: { status: 'PASSED', score: 95, note: 'Laporan pendapatan, grafik omzet harian, dan ringkasan laba rugi.' },
    erp_crm: { status: 'PASSED', score: 85, note: 'Database pelanggan loyal dan catatan interaksi layanan.' },
    erp_analitik_statistik: { status: 'PASSED', score: 95, note: 'Statistik grafik produk terlaris dan tren penjualan.' },

    ux_responsif: { status: 'PASSED', score: 95, note: 'Desain responsif multi-device pada desktop, tablet, dan smartphone.' },
    ux_ui_bersih: { status: 'PASSED', score: 95, note: 'Tata letak rapi, visual tematik profesional, tipografi mudah dibaca.' },
    ux_intuitif: { status: 'PASSED', score: 95, note: 'Alur navigasi pemesanan logis dan mudah digunakan.' },
    ux_informasi_jelas: { status: 'PASSED', score: 95, note: 'Pemberitahuan toast dan notifikasi status pesanan transparan.' },

    erp_sync_inventaris: { status: 'PASSED', score: 95, note: 'Pengurangan stok inventaris otomatis saat pesanan dikonfirmasi.' },
    erp_sync_logistik: { status: 'PASSED', score: 90, note: 'Sinkronisasi status kurir/pengantaran dengan backoffice.' },
    erp_sync_keuangan: { status: 'PASSED', score: 95, note: 'Transaksi pembayaran otomatis masuk ke buku besar laporan keuangan.' }
  };
}

// Generator Skor Rubrik Otentik & Terkalibrasi per Kelompok Mahasiswa (Berdasarkan Implementasi Nyata)
export function generateGroupSpecificScores(projectId, domain = '') {
  const allIds = [
    'fe_beranda', 'fe_tentang_kami', 'fe_kontak_kami', 'fe_faq', 'fe_terms', 'fe_privacy',
    'fe_testimoni', 'fe_blog', 'fe_promo', 'fe_wishlist', 'fe_pengaturan_akun', 'fe_riwayat_pesanan',
    'fe_pembayaran_info', 'fe_pengaturan_pengiriman', 'fe_katalog_produk', 'fe_keranjang',
    'fe_payment_action', 'fe_delivery_cod', 'fe_checkout', 'erp_produk', 'erp_pelanggan',
    'erp_pengiriman', 'erp_pembayaran', 'erp_stok', 'erp_kategori', 'erp_pesanan',
    'erp_pengembalian', 'erp_lacak_pesanan', 'erp_users_admin', 'erp_pengaturan_website',
    'erp_laporan_keuangan', 'erp_crm', 'erp_analitik_statistik', 'ux_responsif', 'ux_ui_bersih',
    'ux_intuitif', 'ux_informasi_jelas', 'erp_sync_inventaris', 'erp_sync_logistik', 'erp_sync_keuangan'
  ];

  const createBase = (baseScore, noteDefault = 'Memenuhi standar capaian.') => {
    const res = {};
    allIds.forEach(id => {
      res[id] = { status: 'PASSED', score: baseScore, note: noteDefault };
    });
    return res;
  };

  if (projectId === 'project-tokopi-kp') {
    // 1. Tokopi (Kelas S5A): 96 / 100 - Grade A
    const res = createBase(96, 'Modul multi-portal coffee shop Tokopi terverifikasi sangat baik.');
    res.fe_beranda = { status: 'PASSED', score: 98, note: 'Landing page multi-portal tokopi.my.id sangat rapi dan profesional.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 98, note: 'Katalog produk kopi multi-cabang lengkap dengan varian dan foto.' };
    res.fe_checkout = { status: 'PASSED', score: 98, note: 'Checkout terintegrasi token meja QR ordering (order.tokopi.my.id).' };
    res.fe_payment_action = { status: 'PASSED', score: 98, note: 'Integrasi Midtrans QRIS sandbox aktif dengan respon instan.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 98, note: 'Visualisasi grafik omzet harian menggunakan Chart.js di panel admin.' };
    res.erp_users_admin = { status: 'PASSED', score: 96, note: 'Multi role Owner dan Kasir cabang kafe terkelola rapi.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 98, note: 'Sinkronisasi kasir ke buku besar otomatis saat settlement pembayaran.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 85, note: 'Kebijakan retur komplain minuman rusak dirancang secara parsial.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 88, note: 'Fokus operasional pada dine-in QR ordering dan pickup kafe lokal.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-3') {
    // 2. Kelompok 3 - Pabrik Tahu Sumedang: 93 / 100 - Grade A
    const res = createBase(95, 'Implementasi modern Next.js 16 + Prisma + Tailwind CSS 4 berjalan sangat baik.');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Antarmuka responsif modern dengan animasi Framer Motion & GSAP.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog produk tahu sumedang terstruktur rapi.' };
    res.fe_checkout = { status: 'PASSED', score: 94, note: 'Alur checkout terpadu dengan formulir pengiriman pabrik.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 75, note: 'Modul retur tahu rusak/basi belum otomatis terintegrasi ke jurnal akuntansi.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 82, note: 'Perlu sinkronisasi batch produksi harian pabrik ke SQLite/Supabase.' };
    res.erp_pengaturan_pengiriman = { status: 'PARTIAL', score: 82, note: 'Pengaturan armada kurir lokal pabrik masih manual.' };
    res.erp_crm = { status: 'PARTIAL', score: 82, note: 'Pencatatan data langganan reseller tahu manual.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-5') {
    // Kelompok 5 - Chicken Crunchy Roll (Revisi 1 - 14 Des 2026)
    const res = createBase(90, 'Revisi 1 (14 Des 2026): HTTPS https://chickencruncyroll.free.nf/ aktif penuh (6/6 gambar OK) + backoffice ERP teraudit di chicken-crunchy-roll (131 prepared, 59 CSRF, 312 PDO).');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Hero banner merah-krem aktif HTTPS (6/6 gambar OK) dilengkapi indikator status jam operasional toko (10:00-22:00 WIB).' };
    res.fe_tentang_kami = { status: 'PASSED', score: 88, note: 'Halaman /user/about.php aktif memaparkan konsep racik saus/bubuk/filling.' };
    res.fe_blog = { status: 'PASSED', score: 86, note: 'Halaman /user/blog.php aktif menyajikan artikel & berita kuliner.' };
    res.fe_faq = { status: 'PASSED', score: 86, note: 'Halaman /user/faq.php aktif.' };
    res.fe_terms = { status: 'PASSED', score: 85, note: 'Halaman /user/terms.php aktif memuat syarat & ketentuan.' };
    res.fe_privacy = { status: 'PASSED', score: 85, note: 'Halaman /user/privacy.php aktif memuat kebijakan privasi.' };
    res.fe_testimoni = { status: 'PASSED', score: 86, note: 'Halaman /user/testimonials.php aktif di footer & rute publik.' };
    res.fe_wishlist = { status: 'PARTIAL', score: 65, note: 'Belum ditemukan rute Wishlist khusus di navigasi.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 78, note: 'Mendukung opsi bayar tunai, transfer, atau QRIS sesuai banner, namun tanpa payment gateway otomatis.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'admin/products.php & product_action.php CRUD + pengelolaan varian saus/bubuk/filling.' };
    res.erp_stok = { status: 'PASSED', score: 92, note: 'admin/inventory.php, restocks.php, suppliers.php & kartu peringatan stok menipis (low_stock_items).' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'admin/reports.php & dashboard.php menampilkan Total Penjualan, pesanan lunas harian, dan seri daily/monthly.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 88, note: 'sales_series(daily/monthly) & top_products teraudit aktif di dashboard.php.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 86, note: 'admin/settings.php mengelola business_name dan konfigurasi toko/jam buka.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 78, note: 'Keamanan kode kuat (131 prepared statement, 59 CSRF, password_verify), namun kredensial demo uji admin belum disertakan pada revisi.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ditemukan modul admin/retur atau pengembalian dana di folder admin/.' };
    res.erp_crm = { status: 'PARTIAL', score: 72, note: 'admin/customers.php mencatat akun pelanggan terdaftar, belum ada segmentasi/log interaksi CRM.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 88, note: 'PDO transaksi & restock_action.php teraudit rapi dengan pemantauan low_stock.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 85, note: 'Transaksi lunas langsung terakumulasi ke sales_total & grafik seri di dashboard/reports.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 78, note: 'Fokus pesanan ambil di toko (Ambil di Toko / pickup tanpa antre).' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-4') {
    // 4. Kelompok 4 - Budiarti Risol (Re-Audit Update 2026-12-01): 92 / 100 - Grade A
    const res = createBase(92, 'Re-audit 1 Des 2026: Storefront HTTPS https://budiartirisol.gamer.gd/ & Backoffice ERP /admin/ (34 file PHP, 16 tabel MySQL) terverifikasi aktif penuh.');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Landing page HTTPS aktif di https://budiartirisol.gamer.gd/ dengan desain artisan warm palette, hero banner, dan menu favorit (0 broken images).' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil UMKM Budiarti Risol (Depok), kisah brand, dan nilai kuliner homemade tersaji rapi.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Form kontak, informasi layanan pelanggan, dan tautan Google Maps lokasi outlet tersedia.' };
    res.fe_faq = { status: 'PASSED', score: 88, note: 'Accordion FAQ interaktif terintegrasi rapi pada halaman Tentang Kami (tentang.php).' };
    res.fe_terms = { status: 'PASSED', score: 90, note: 'Halaman Syarat & Ketentuan (syarat.php) lengkap dan tertaut pada footer situs.' };
    res.fe_privacy = { status: 'PASSED', score: 90, note: 'Halaman Kebijakan Privasi (privasi.php) lengkap dan tertaut pada footer situs.' };
    res.fe_testimoni = { status: 'PASSED', score: 90, note: 'Modul testimoni & ulasan pelanggan (testimoni.php) terhubung ke tabel ulasan MySQL.' };
    res.fe_blog = { status: 'PASSED', score: 90, note: 'Modul Blog/Artikel UMKM (blog.php) kini aktif dengan 4 artikel kuliner dan aset gambar WebP.' };
    res.fe_promo = { status: 'PARTIAL', score: 80, note: 'Halaman Promo (promo.php) menyediakan daftar promo & salin kode voucher (RISOL10, BELI5GRATIS1, ONGKIRGRATIS), namun potongan kode belum otomatis dihitung di checkout.' };
    res.fe_wishlist = { status: 'PASSED', score: 90, note: 'Fitur Wishlist (wishlist.php & tambah_wishlist.php) aktif lengkap dengan validasi stok dan tombol tambah ke keranjang.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 94, note: 'Profil lengkap, unggah foto profil, ganti password (password_verify), preferensi notifikasi, serta lupa/reset password via PHPMailer Gmail SMTP.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 92, note: 'Riwayat pesanan (orders.php & order_detail.php) menampilkan status real-time dan rincian transaksi.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 84, note: 'Form alamat lengkap (provinsi, kota, kecamatan, kode pos) aktif di checkout, namun ongkir masih tarif flat Rp 7.000 (belum integrasi API ongkir dinamis).' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Katalog 12 varian risol aktif (Risol Asin, Risol Manis, Paket Hemat) lengkap dengan detail komposisi, berat, dan foto tajam.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja (cart.php) tervalidasi terhadap batas stok produk tersedia.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 82, note: 'Tersedia pembayaran QRIS (dengan tombol simpan QR & unggah bukti bayar) serta verifikasi di admin/pembayaran.php, namun belum terhubung webhook API payment gateway otomatis (Midtrans/Xendit).' };
    res.fe_delivery_cod = { status: 'PASSED', score: 88, note: 'Mendukung metode COD (Cash on Delivery) serta pilihan pengiriman kurir instan GoSend & GrabExpress.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Checkout terpadu (checkout.php & process_order.php) dengan validasi lengkap dan transaksi database atomik.' };
    res.erp_produk = { status: 'PASSED', score: 94, note: 'Manajemen Produk CRUD lengkap (produk.php, tambah/edit/hapus) + upload gambar produk.' };
    res.erp_pelanggan = { status: 'PASSED', score: 92, note: 'Manajemen Pelanggan & riwayat pesanan pelanggan terintegrasi (pengguna.php, riwayat_pelanggan.php).' };
    res.erp_pengiriman = { status: 'PASSED', score: 90, note: 'Manajemen Pengiriman (pengiriman.php) mendukung kurir GoSend/GrabExpress, nomor resi, dan sinkronisasi status ke orders.' };
    res.erp_pembayaran = { status: 'PASSED', score: 92, note: 'Manajemen Pembayaran (pembayaran.php & lihat_bukti.php) dengan verifikasi/tolak bukti transfer & auto-enqueue pengiriman.' };
    res.erp_stok = { status: 'PASSED', score: 94, note: 'Manajemen Stok (stok.php, stok_produk.php) dengan pratinjau kalkulasi langsung serta peringatan Stok Habis (<=0) & Stok Menipis (<=5) di dashboard.' };
    res.erp_kategori = { status: 'PASSED', score: 92, note: 'Manajemen Kategori CRUD lengkap (kategori.php) beserta gambar kategori.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen Pesanan (pesanan.php, detail_pesanan.php, update_status.php) dengan whitelist validasi status.' };
    res.erp_pengembalian = { status: 'PASSED', score: 92, note: 'Modul RMA Pengembalian & Penukaran end-to-end (user/pengembalian.php & admin/pengembalian.php) lengkap dengan unggah foto bukti & 5 status persetujuan.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 92, note: 'Form Lacak Pesanan (user/lacak.php) terverifikasi Order ID + Nomor HP penerima dengan timeline progres real-time.' };
    res.erp_users_admin = { status: 'PASSED', score: 90, note: 'Manajemen Pengguna/Admin CRUD dengan proteksi role (admin/auth.php), session_regenerate_id, dan password_hash.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 90, note: 'Pengaturan Website (admin/pengaturan.php & config/brand.php) untuk profil toko, slogan, dan identitas brand.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 94, note: 'Laporan Keuangan & Pengeluaran (laporan.php & pengeluaran.php) dengan filter tanggal, pendapatan terverifikasi/lunas, pengeluaran, Laba Bersih otomatis, dan produk terlaris.' };
    res.erp_crm = { status: 'PASSED', score: 94, note: 'Modul CRM (crm.php) dengan donut chart pelanggan aktif/tidak aktif 6 bulan, grafik Chart.js 14 hari, total belanja, log interaksi CRUD, dan pintasan WhatsApp.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 95, note: 'Dashboard & Analitik Pengunjung (dashboard.php, pengunjung.php) dengan grafik Chart.js pengunjung vs pembeli 7 hari, rasio konversi, dan perbandingan pendapatan harian.' };
    res.ux_responsif = { status: 'PASSED', score: 92, note: 'Desain responsif desktop & mobile dilengkapi sidebar collapsible yang rapi pada panel admin.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 95, note: 'Identitas visual artisan kuliner (#542D1C espresso & #F8EFE5 cream, tipografi serif editorial) sangat bersih dan konsisten.' };
    res.ux_intuitif = { status: 'PASSED', score: 93, note: 'Navigasi menu utama & backoffice terkelompok logis (Menu Utama, Manajemen, Lainnya) sehingga sangat mudah digunakan.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 92, note: 'Feedback validasi, badge status warna, pratinjau kalkulasi stok, dan pesan error ramah pengguna berjalan baik.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 94, note: 'Checkout memakai transaksi SQL ACID (mysqli_begin_transaction, SELECT ... FOR UPDATE, atomic SET stok = stok - ?, rollback) sehingga aman dari race condition.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 90, note: 'Verifikasi pembayaran otomatis memasukkan pesanan ke tabel pengiriman dan perubahan status pengiriman sinkron ke orders & lacak pesanan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 92, note: 'Order baru otomatis tercatat ke tabel pembayaran; status Terverifikasi/Lunas otomatis masuk Laporan Keuangan & kalkulasi Laba Bersih dikurangi pengeluaran.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-7') {
    // Kelompok 7 - Toko Malaya (Revisi 1 - 14 Des 2026)
    const res = createBase(98, 'Revisi 1 (14 Des 2026): Terverifikasi live HTTPS https://tokomalaya.free.nf/ (9/9 gambar OK), 3 role login live (Admin, Karyawan, Kasir), Midtrans Snap + ERP sangat lengkap (271 prepared, 315 CSRF) di repo GitHub punay05/tokomalayaa.');
    res.fe_beranda = { status: 'PASSED', score: 98, note: 'Landing page toko sembako modern, bersih, dan responsif (9/9 gambar termuat tanpa error) dengan CTA keunggulan & katalog unggulan.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 96, note: 'Halaman tentang_kami.php aktif dan tertaut pada navbar & footer.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 96, note: 'Formulir kontak & pesan masuk terintegrasi ke admin/pesan_kontak.php serta info WhatsApp/alamat di Jakarta Timur.' };
    res.fe_faq = { status: 'PASSED', score: 96, note: 'Halaman faq.php aktif tersedia.' };
    res.fe_terms = { status: 'PASSED', score: 96, note: 'Halaman syarat_ketentuan.php aktif tersedia.' };
    res.fe_privacy = { status: 'PASSED', score: 96, note: 'Halaman kebijakan_privasi.php aktif tersedia.' };
    res.fe_testimoni = { status: 'PASSED', score: 96, note: 'Halaman testimoni.php & pelanggan/beri_ulasan.php terhubung ke database.' };
    res.fe_blog = { status: 'PASSED', score: 96, note: 'Halaman blog.php, baca_blog.php & admin/blog.php CRUD artikel aktif.' };
    res.fe_promo = { status: 'PASSED', score: 96, note: 'Modul pelanggan/voucher.php & admin/voucher.php dengan validasi minimal belanja otomatis saat checkout.' };
    res.fe_wishlist = { status: 'PASSED', score: 96, note: 'Halaman pelanggan/wishlist.php & toggle_wishlist.php aktif.' };
    res.fe_payment_action = { status: 'PASSED', score: 98, note: 'Istimewa: Mendukung Payment Gateway Midtrans Snap (config/midtrans.php + midtrans_helper.php + midtrans_callback.php dengan env vars) serta QRIS/Kasir.' };
    res.fe_checkout = { status: 'PASSED', score: 98, note: 'Checkout terintegrasi voucher diskon, ongkir, validasi CSRF, & Midtrans Snap.' };
    res.erp_users_admin = { status: 'PASSED', score: 99, note: 'Ketiga role (Admin admin@tokomalaya.com, Karyawan rika93@gmail.com, Kasir kasir@tokomalaya.com) teruji berhasil login live + 315 token CSRF + 271 prepared statements.' };
    res.erp_pengembalian = { status: 'PASSED', score: 96, note: 'Modul retur lengkap di admin/retur.php, kasir/retur.php, & pelanggan/retur.php.' };
    res.erp_crm = { status: 'PASSED', score: 96, note: 'Modul admin/crm_pelanggan.php terintegrasi riwayat pelanggan & pesan_kontak.php.' };
    res.erp_stok = { status: 'PASSED', score: 98, note: 'admin/stok.php, kasir/stok.php, admin/pembelian.php, & admin/supplier.php terintegrasi penuh.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 98, note: 'Lengkap mencakup admin/laporan.php, admin/pengeluaran.php, & admin/penggajian.php.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 96, note: 'Dashboard multi-role Admin & Kasir menyajikan ringkasan metrik operasional & laporan.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 98, note: 'Penjualan POS kasir, pembelian supplier, & checkout online otomatis menyinkronkan stok barang dalam transaksi database.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 98, note: 'Midtrans callback / verifikasi kasir otomatis tercatat ke omset & laporan keuangan admin.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 95, note: 'Alur pesanan online, kasir/verifikasi_pembayaran.php, & cetak_struk/retur berjalan end-to-end.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-6') {
    // Kelompok 6 - Cemilan Nusantara Jangekkita (Revisi 1 - 14 Des 2026)
    const res = createBase(89, 'Revisi 1 (14 Des 2026): Refresh website https://jangekkita.my.id/ terverifikasi live dengan 12/12 gambar OK, stok tersedia real-time, rating, /faq/, /blog/, /terms/, /privacy/, dan /wishlist/.');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Storefront jangekkita.my.id sangat bersih (12/12 gambar OK), fitur cari produk, kategori Matang/Mentah, dan Favorit pelanggan.' };
    res.fe_tentang_kami = { status: 'PARTIAL', score: 60, note: 'Kisah brand singkat hadir di halaman utama, namun rute /about/ mengembalikan 404 Not Found.' };
    res.fe_faq = { status: 'PASSED', score: 90, note: 'Halaman khusus /faq/ (Pertanyaan Umum) aktif dan tertaut di navigasi atas & footer.' };
    res.fe_terms = { status: 'PASSED', score: 90, note: 'Halaman khusus /terms/ (Syarat dan Ketentuan) aktif di footer.' };
    res.fe_privacy = { status: 'PASSED', score: 90, note: 'Halaman khusus /privacy/ (Kebijakan Privasi) aktif di footer.' };
    res.fe_testimoni = { status: 'PASSED', score: 85, note: 'Rating bintang produk & jumlah terjual (Barbeque 65 terjual ★5.0, Kelapoan 35 terjual ★4.0) tampil live.' };
    res.fe_blog = { status: 'PASSED', score: 90, note: 'Halaman khusus /blog/ (Cerita Jangek Kita) aktif dan tertaut pada navbar & footer.' };
    res.fe_promo = { status: 'PARTIAL', score: 65, note: 'Sortir Paling Laris tersedia, belum ditemukan halaman khusus kode promo/voucher.' };
    res.fe_wishlist = { status: 'PASSED', score: 88, note: 'Fitur Favorit (/wishlist/) aktif terproteksi login dengan counter live di header.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 70, note: 'Alur checkout & bukti pembayaran belum dapat diaudit penuh karena belum ada repo GitHub & akun demo.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 60, note: 'Rute /admin/ mengembalikan 404 Not Found dan mahasiswa belum menyertakan repositori GitHub maupun kredensial demo admin.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum terverifikasi fitur pengembalian/retur (tanpa akses admin & GitHub).' };
    res.erp_crm = { status: 'PARTIAL', score: 68, note: 'Tautan WhatsApp CRM tersedia di footer, namun modul CRM backend belum dapat diaudit tanpa repo GitHub.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 68, note: 'Backend keuangan belum dapat diaudit langsung karena ketiadaan GitHub repo dan kredensial admin.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 72, note: 'Metrik jumlah terjual (65 terjual, 35 terjual) dan ranking rating tampil dinamis di storefront.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 82, note: 'Tampilan stok tersedia real-time (mis. Stok tersedia: 135) aktif tersinkronisasi per produk.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 65, note: 'Sinkronisasi jurnal keuangan backend tidak dapat diaudit tanpa kode sumber GitHub/akses admin.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-2') {
    // Kelompok 2 - DICO Community (Revisi 1 - 14 Des 2026)
    const res = createBase(86, 'Revisi 1 (14 Des 2026): Migrasi ke PHP Native + MySQL di InfinityFree (https://dico-community.gt.tc/web & /erp/) dengan 88 prepared statements & modul ERP/HRM.');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Beranda DICO sangat modern (27/28 gambar OK; 1 foto experts/.jpg belum terisi), kategori Webinar/Seminar/Workshop & pencarian event aktif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Halaman about.html & visimisi.html aktif menjelaskan profil & visi-misi komunitas.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 88, note: 'Halaman kontak.html & halaman CerMAI/Expert aktif.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman FAQ terpisah di navigasi DICO.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Syarat & Ketentuan.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Kebijakan Privasi.' };
    res.fe_testimoni = { status: 'PARTIAL', score: 70, note: 'Menampilkan metrik anggota (+12.5K) & pembicara/expert, belum ada halaman testimoni peserta.' };
    res.fe_blog = { status: 'PARTIAL', score: 65, note: 'Tersedia halaman CerMAI, namun belum ada modul artikel blog terstruktur.' };
    res.fe_promo = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman promo atau voucher event.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Belum tersedia fitur simpan event favorit (Wishlist).' };
    res.fe_katalog_produk = { status: 'PASSED', score: 88, note: 'Katalog event seminar/workshop/webinar lengkap di event.html & event-detail.html.' };
    res.fe_keranjang = { status: 'PARTIAL', score: 75, note: 'Alur pendaftaran event langsung (daftar-event.html) tanpa keranjang multi-event.' };
    res.fe_checkout = { status: 'PASSED', score: 84, note: 'Form daftar-event.html membedakan event gratis vs berbayar & terhubung ke API pendaftaran.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 82, note: 'Halaman pembayaran.html mendukung unggah bukti transfer & status konfirmasi.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 75, note: 'Unggah bukti pembayaran (uploads/payment-proofs/) & verifikasi panitia manual.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 72, note: 'Adaptasi non-fisik (tiket konfirmasi pendaftaran event & konfirmasi.html).' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 72, note: 'Jadwal, lokasi venue (Unindra Kampus A), & status peserta terdaftar.' };
    res.erp_produk = { status: 'PASSED', score: 86, note: 'Modul erp/modules/event mengelola daftar workshop/event & kategori.' };
    res.erp_crm = { status: 'PASSED', score: 86, note: 'Modul erp/modules/crm mengelola pelanggan, minat produk, dan interaksi peserta.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 85, note: 'Modul erp/modules/finance & dashboard_stats.php menghitung total omzet pendaftaran berhasil.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 76, note: 'Auth menggunakan prepared statement + password_verify, tetapi tanpa CSRF token, dump SQL repo kosong (24 baris), dan config/database.php DB InfinityFree terbuka di repo.' };
    res.erp_stok = { status: 'PARTIAL', score: 70, note: 'Kuota event dan HRM karyawan (erp/modules/hrm/) tersedia, belum ada peringatan stok fisik.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ditemukan modul refund / pembatalan tiket event di ERP.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Pengecekan pendaftaran per event di database MySQL.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 74, note: 'Alur status pendaftaran & tiket event di database.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 84, note: 'dashboard_stats.php menjumlahkan total_bayar dengan status berhasil secara real-time.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-8') {
    // Kelompok 8 - Mampir Kopi (Revisi 1 - 14 Des 2026)
    const res = createBase(96, 'Revisi 1 (14 Des 2026): Lompatan besar! Storefront HTTPS mampirkopi.free.nf (20/21 gambar OK), login User & Admin berhasil live, semua 10 halaman Frontend ada, & Backoffice ERP lengkap dengan Excel .xlsx 2-sheet dan Jurnal Keuangan otomatis.');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Landing page modern bertema espresso hangat dengan galeri foto kedai, banner voucher promo interaktif, & strip menu andalan (20/21 gambar OK; 1 tag img src kosong).' };
    res.fe_tentang_kami = { status: 'PASSED', score: 94, note: 'Halaman tentang.html memuat kisah kedai di Kebon Jeruk secara lengkap dari CMS konten.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 94, note: 'Halaman kontak.html dengan integrasi Google Maps, WhatsApp, email, & form pesan masuk terhubung ke admin.' };
    res.fe_faq = { status: 'PASSED', score: 94, note: 'Halaman faq.html dinamis terkelola dari tabel faq MySQL.' };
    res.fe_terms = { status: 'PASSED', score: 94, note: 'Halaman syarat.html aktif dan tertaut rapi di footer.' };
    res.fe_privacy = { status: 'PASSED', score: 94, note: 'Halaman privasi.html aktif dan tertaut rapi di footer.' };
    res.fe_testimoni = { status: 'PASSED', score: 94, note: 'Halaman testimoni.html & moderasi Kelola Testimoni di panel admin aktif.' };
    res.fe_blog = { status: 'PASSED', score: 94, note: 'Halaman blog.html & artikel.html lengkap beserta CRUD Kelola Blog di admin.' };
    res.fe_promo = { status: 'PASSED', score: 96, note: 'Halaman promo.html lengkap & kode voucher (HEMAT5, MAMPIR20) otomatis memotong subtotal di backend hitung_promo.' };
    res.fe_wishlist = { status: 'PASSED', score: 94, note: 'Halaman wishlist.html aktif bagi pelanggan.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 95, note: 'profil.html, login.html (Amar berhasil masuk live), & fitur ubah/lupa password berjalan.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 95, note: 'riwayat.html & pesanan.html menampilkan seluruh histori pesanan pelanggan.' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 96, note: 'Buku alamat pelanggan (tabel alamat_pelanggan) + pilihan Ambil di Kasir vs Diantar (Reguler/Ekspres) teraudit penuh di api/shop.php.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 84, note: 'Mendukung QRIS, GoPay, OVO, DANA, ShopeePay, dan COD, dengan verifikasi admin manual (belum webhook payment gateway otomatis).' };
    res.fe_delivery_cod = { status: 'PASSED', score: 94, note: 'Logika COD khusus untuk pesanan Diantar tervalidasi ketat di api/shop.php.' };
    res.erp_produk = { status: 'PASSED', score: 96, note: 'Kelola Menu lengkap dengan upload gambar tervalidasi getimagesize, kategori, & status aktif.' };
    res.erp_pelanggan = { status: 'PASSED', score: 94, note: 'Kelola Pelanggan & buku alamat terkelola di panel admin.html.' };
    res.erp_pengiriman = { status: 'PASSED', score: 94, note: 'Kelola Pengiriman & status Siap Diambil / Diantar terintegrasi.' };
    res.erp_pembayaran = { status: 'PASSED', score: 94, note: 'Kelola Pembayaran & verifikasi pembayaran terverifikasi di admin.' };
    res.erp_stok = { status: 'PASSED', score: 96, note: 'Manajemen Stok dengan alert Stok Menipis (stok <= 5) di Dashboard Admin.' };
    res.erp_kategori = { status: 'PASSED', score: 94, note: 'Tabel kategori & manajemen kategori CRUD di admin.' };
    res.erp_pesanan = { status: 'PASSED', score: 96, note: 'Kelola Pesanan lengkap dengan filter, pembatalan otomatis pesanan kedaluwarsa (sapu_pesanan_kadaluarsa), & detail item.' };
    res.erp_pengembalian = { status: 'PASSED', score: 94, note: 'Modul Pengembalian & Refund lengkap terintegrasi kredit jurnal_keuangan.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 94, note: 'Halaman lacak.html aktif melacak status pesanan.' };
    res.erp_users_admin = { status: 'PASSED', score: 96, note: 'Login Super Admin (admin / admin123) teruji berhasil masuk live; backend memakai PDO 118 prepared statement, check_csrf(), & bcrypt.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 96, note: 'Pengaturan Website & Konten Website (CMS penuh untuk Hero, FAQ, Galeri, Menu Andalan) aktif di panel admin.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 98, note: 'Istimewa: Laporan Transaksi, Jurnal Keuangan debit/kredit otomatis, dan ekspor Excel .xlsx 2-sheet asli via ZipArchive (api/export.php).' };
    res.erp_crm = { status: 'PASSED', score: 92, note: 'Kelola Pelanggan, Pesan Masuk, & Testimoni terintegrasi.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 96, note: 'Dashboard menampilkan grafik omzet 7 & 30 hari, top 5 menu terlaris, & stok menipis.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 96, note: 'Transaksi database PDO & pembaruan stok otomatis serta alert stok menipis.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 94, note: 'Alur order Ambil di Kasir / Diantar Reguler & Ekspres sinkron antara shop.php, admin, & lacak.html.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 98, note: 'Pembayaran terverifikasi, refund, & pengeluaran otomatis tercatat ke jurnal_keuangan (debit/kredit idempoten) dan ekspor Excel.' };
    return res;
  }

  if (projectId === 'project-r5i-kelompok-1') {
    // Kelompok 1 - Mamah Catering (Revisi 1 - 14 Des 2026)
    const res = createBase(86, 'Revisi 1 (14 Des 2026): Kini sudah live HTTPS di https://mamah--catering.free.nf/ (34/34 gambar OK) + repo baru MAMAHCATERING.git + login Admin berhasil live menampilkan CRM, BOM Bahan Baku, RMA, & Omset Rp 16.604.800.');
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Storefront mamah--catering.free.nf aktif penuh (34/34 gambar termuat bersih) dengan 5 kategori menu katering & jadwal PO.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 86, note: 'Bagian Tentang Kami (#tentang) lengkap dengan visi & komitmen PO, alamat Bekasi, dan Cara Order (#cara-order).' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 78, note: 'Alamat, telepon (+62 812-3456-7890), email (halo@mamahcatering.id), & ikon sosmed tampil di #tentang/footer, belum ada form kontak/peta.' };
    res.fe_faq = { status: 'PASSED', score: 88, note: 'Bagian FAQ (#faq) aktif interaktif dengan kolom pencarian #faqSearchInput (filterFaq) & 4 accordion PO/pembayaran/status/wishlist.' };
    res.fe_terms = { status: 'PARTIAL', score: 65, note: 'Aturan PO (200 porsi min. 3 hari, 500 porsi min. 7 hari), retur, & modal #legal-modal tersedia di index.php, namun tautan pemicu openLegalModal di footer belum terpasang.' };
    res.fe_privacy = { status: 'PARTIAL', score: 60, note: 'Kerangka modal Kebijakan Privasi (#legal-modal) ada di index.php, namun pemicu tautannya di footer/script.js belum disambungkan.' };
    res.fe_testimoni = { status: 'PASSED', score: 86, note: 'Bagian Testimoni (#testimoni) menampilkan 3 ulasan pelanggan nyata (5.0 & 4.0) lengkap dengan rating bintang.' };
    res.fe_blog = { status: 'PASSED', score: 86, note: 'Bagian Blog & Berita Kuliner (#blog) menampilkan 3 artikel lengkap dengan modal baca detail (#article-modal / openArticleModal).' };
    res.fe_promo = { status: 'PASSED', score: 88, note: 'Bagian Special Promo (#promo) terhubung ke modul admin/tambah_promo.php dengan kode diskon dinamis (20%/15%/10%/3%).' };
    res.fe_wishlist = { status: 'PASSED', score: 86, note: 'Tombol & modal Wishlist (#wishlist-modal) aktif penuh dengan simpan localStorage, pindah ke keranjang, & hapus item.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 82, note: 'Login/register pelanggan (login.php, register.php) dengan password_verify aktif.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 84, note: 'Modal Status Pesanan (cek_status.php) & kode MC-xxx aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 84, note: 'Informasi QRIS & unggah bukti transfer (bukti_transfer.php) lengkap.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 90, note: 'Katalog lengkap 5 kategori (Makanan Berat, Ringan, Snack, Manis, Minuman) dengan label PO.' };
    res.fe_keranjang = { status: 'PASSED', score: 86, note: 'Keranjang belanja JS + counter aktif.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 76, note: 'Unggah bukti transfer manual (proses/upload_bukti.php) & verifikasi admin.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Pengiriman katering PO & bukti terima di logistik.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 75, note: 'Form alamat pengiriman & jadwal acara PO.' };
    res.fe_checkout = { status: 'PASSED', score: 85, note: 'Form checkout (proses/proses_pesanan.php) tersambung ke MySQL.' };
    res.erp_produk = { status: 'PASSED', score: 88, note: 'admin/tambah_produk.php CRUD produk katering lengkap.' };
    res.erp_pelanggan = { status: 'PASSED', score: 86, note: 'admin/crm_pelanggan.php menampilkan data pelanggan & total belanja.' };
    res.erp_pengiriman = { status: 'PASSED', score: 86, note: 'admin/logistik_helper.php mencatat riwayat tahap logistik (Diproses, Siap Dikirim, Dalam Perjalanan, Selesai).' };
    res.erp_pembayaran = { status: 'PASSED', score: 86, note: 'Cek Bukti Transfer & status pembayaran aktif di admin.php.' };
    res.erp_stok = { status: 'PASSED', score: 90, note: 'admin/bahan_baku.php + inventaris_helper.php mengelola stok bahan baku (ayam, beras, minyak, dll.) beserta batas minimal.' };
    res.erp_kategori = { status: 'PARTIAL', score: 75, note: '5 kategori menu terstruktur aktif di UI & produk.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Dashboard Admin menampilkan 51 pesanan live (30 Baru, 15 Diproses, 6 Selesai) & filter 7 status.' };
    res.erp_pengembalian = { status: 'PASSED', score: 86, note: 'admin/pengembalian_penukaran.php & proses/ajukan_pengembalian.php mengelola Pengembalian Dana / Penukaran Menu.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 84, note: 'cek_status.php & logistik_helper.php melacak status kode MC-xxx.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 62, note: 'Admin login berhasil masuk live (admin/admin123), namun login_admin.php masih memakai plain-text comparison & SQL interpolasi serta 0 CSRF token & config DB di repo.' };
    res.erp_pengaturan_website = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Pengaturan Website di panel admin.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'admin/laporan_keuangan.php, jurnal_helper.php, & pembukuan_helper.php mencatat omset (live Rp 16.604.800) dan modal belanja bahan.' };
    res.erp_crm = { status: 'PASSED', score: 88, note: 'admin/crm_pelanggan.php melakukan segmentasi pelanggan VIP / Pelanggan Tetap / Pelanggan Baru otomatis.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 82, note: 'Dashboard menampilkan 4 kartu metrik omset, pesanan baru, proses, dan selesai.' };
    res.ux_responsif = { status: 'PASSED', score: 88, note: 'Tata letak storefront dan admin bersih dan responsif.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 90, note: 'Identitas visual putih-oranye bersih (34/34 gambar OK).' };
    res.ux_intuitif = { status: 'PASSED', score: 88, note: 'Navigasi kategori makanan & pre-order katering sangat jelas.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 86, note: 'Label PO 3 Hari, rincian paket, dan status pesanan MC-xxx komunikatif.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 88, note: 'Update status Diproses dalam mysqli_begin_transaction di admin.php otomatis memotong stok bahan_baku lewat inventaris_helper.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 86, note: 'Perubahan status di admin.php otomatis mencatat log ke logistik_helper untuk cek_status.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 86, note: 'Omset selesai Rp 16.604.800, catat_belanja modal otomatis, & jurnal_helper terintegrasi.' };
    return res;
  }

  // --- KELAS S5A (Kelompok Baru) ---
  if (projectId === 'project-s5a-kelompok-2') {
    // Kelompok 2 (Milenial Eyewear): 89 / 100 - Grade A
    const res = createBase(92, 'Implementasi PHP 8.2 Native modular dengan 20 tabel relasional dan dual session isolation sangat baik.');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Katalog kacamata & lensa aktif di cloud hosting page.gd.' };
    res.fe_faq = { status: 'PARTIAL', score: 75, note: 'FAQ kacamata dan panduan ukuran frame terstruktur.' };
    res.fe_privacy = { status: 'PARTIAL', score: 75, note: 'Kebijakan privasi resep mata & data optik pasien.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 80, note: 'Alur upload resep dokter mata dan konfirmasi pembayaran transfer.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 75, note: 'Garansi dan penanganan retur lensa salah ukuran/rusak.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 92, note: 'Sinkronisasi 20 tabel relasional stok frame dan lensa otomatis.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 80, note: 'Pencatatan kasir optik ke buku besar operasional.' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-3') {
    // Kelompok 3 (Kinara Studio Pilates): 77 / 100 - Grade B+
    const res = createBase(86, 'Web studio pilates aktif di hosting InfinityFree dengan pemisahan user dan admin.');
    res.fe_beranda = { status: 'PASSED', score: 88, note: 'Portal studio pilates aktif di kinarastudiopilates.infinityfreeapp.com.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Belum ada modul blog/artikel kebugaran pilates.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist paket pilates belum tersedia.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 70, note: 'Konfirmasi transfer paket kelas pilates via admin manual.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem refund atau reschedule kelas otomatis.' };
    res.erp_crm = { status: 'PARTIAL', score: 65, note: 'Data member studio pilates tersimpan sederhana.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 70, note: 'Rekapitulasi transaksi kasir studio pilates.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 65, note: 'Statistik kelas pilates terlaris.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 70, note: 'Sinkronisasi kuota slot peserta per sesi kelas.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 65, note: 'Pencatatan kasir studio manual.' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-4') {
    // Kelas S5A - Kelompok 4 (Palem58 Coffee & Resto): 60 / 100 - Grade C (15 Passed, 13 Partial, 12 Missing)
    const res = createBase(0, 'Belum tersedia pada aplikasi.');
    // Section 1: Frontend 1 (15%)
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Halaman menu digital QR (palem58cafe.fwh.is/cafe-menu) bersih bertema espresso #4b2e20 & cream, filter kategori aktif, 11 menu tampil (11/12 gambar OK; EsJeruk.jpeg gagal dimuat).' };
    res.fe_tentang_kami = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman atau bagian Tentang Kami / profil kafe.' };
    res.fe_kontak_kami = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Kontak Kami, formulir pesan, ataupun Google Maps.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman FAQ.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Syarat & Ketentuan.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Kebijakan Privasi.' };
    res.fe_testimoni = { status: 'MISSING', score: 0, note: 'Belum tersedia bagian ulasan atau testimoni pelanggan.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman artikel atau promo berita.' };
    res.fe_promo = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Promo / kode voucher.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Belum tersedia fitur Wishlist.' };

    // Section 2: Frontend 2 (20%)
    res.fe_pengaturan_akun = { status: 'MISSING', score: 0, note: 'Pemesanan QR bersifat guest self-service tanpa registrasi/akun pelanggan.' };
    res.fe_riwayat_pesanan = { status: 'PARTIAL', score: 55, note: 'Tersedia halaman sukses pesanan (checkout.php?sukses=ID) & lacak status (status.php?id=ID), belum ada daftar riwayat transaksi akun member.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 82, note: 'checkout.php menampilkan pilihan pembayaran QRIS (scan Qris.jpeg) serta Bayar di Kasir.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 75, note: 'Adaptasi restoran/kafe: pemilihan mode Dine In (validasi nomor meja wajib) atau Take Away tanpa kurir eksternal.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 88, note: 'Katalog menu lengkap (Makanan, Coffee, Non-Coffee) dengan foto, deskripsi, harga, label Sold Out, dan filter kategori JS; catatan: foto EsJeruk.jpeg broken.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Modal catatan khusus per item (bukaCatatan) serta halaman keranjang.php (tambah/kurangi/hapus via PHP session) berfungsi sangat baik.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 68, note: 'Menampilkan gambar QRIS statis untuk pembayaran mandiri; konfirmasi status Sudah Dibayar diverifikasi manual oleh kasir di admin.php.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Mendukung opsi pembayaran langsung di Kasir (setara pay-at-counter) serta pengambilan Take Away / antar meja Dine In.' };
    res.fe_checkout = { status: 'PASSED', score: 88, note: 'checkout.php memvalidasi input nama, jenis pesanan, meja kondisional, metode bayar, dan menyimpan ke pesanan & detail_pesanan memakai mysqli_prepare.' };

    // Section 3: Backend ERP 1 (20%)
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD kelola_menu.php lengkap dengan mysqli_prepare, validasi MIME gambar getimagesize (<=3MB), status Tersedia/Sold Out, & proteksi hapus jika menu sudah masuk detail_pesanan.' };
    res.erp_pelanggan = { status: 'PARTIAL', score: 50, note: 'Data nama_pelanggan dan no_meja terekam di tabel pesanan (#1 s.d. #58 live), namun belum ada tabel master pelanggan maupun pencarian riwayat member.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 65, note: 'Menangani alur pemenuhan Dine In / Take Away beserta progres Menunggu → Diproses → Selesai dan tiket dapur (struk_admin.php).' };
    res.erp_pembayaran = { status: 'PASSED', score: 85, note: 'admin.php mengelola verifikasi Belum Dibayar → Sudah Dibayar yang menjadi syarat cetak struk pembeli resmi (bill.php).' };
    res.erp_stok = { status: 'PARTIAL', score: 60, note: 'Menyediakan toggle status Tersedia / Sold Out (teruji aktif pada Americano ice/Hot), belum dilengkapi angka kuantitas stok maupun low-stock alert.' };
    res.erp_kategori = { status: 'PARTIAL', score: 60, note: 'Mendukung 3 kategori (Makanan, Coffee, Non-Coffee), namun daftar kategori masih hardcoded di HTML tanpa tabel CRUD kategori.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'admin.php menampilkan seluruh 58 pesanan live dengan update status bayar/progres, tiket dapur struk_admin.php (lengkap dengan catatan item), dan bill.php.' };

    // Section 4: Backend ERP 2 (20%)
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum tersedia modul pembatalan pesanan atau retur/refund di panel admin.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 82, note: 'Halaman status.php?id=ID menampilkan stepper 3 tahap real-time (Menunggu → Diproses → Selesai) serta tautan struk.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 72, note: 'login.php (adminpalem58) berhasil masuk live dengan password_verify + mysqli_prepare + session_regenerate_id; catatan: setup_admin.php & config.php DB masih ada di repo publik dan belum ada multi-role.' };
    res.erp_pengaturan_website = { status: 'MISSING', score: 0, note: 'Belum tersedia modul Pengaturan Website Admin (logo, QRIS, profil kafe).' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 62, note: 'admin.php menghitung Total Pendapatan Dibayar secara real-time (live Rp 586.000), belum ada laporan filter tanggal/periode maupun ekspor.' };
    res.erp_crm = { status: 'PARTIAL', score: 45, note: 'Meski judul menonjolkan CRM, fitur baru mencakup pencatatan nama pelanggan, catatan preferensi item, & status pesanan; belum ada profil member, poin loyalitas, atau umpan balik pelanggan.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 58, note: 'Menyajikan 4 kartu KPI ringkasan (11 Menu, 58 Pesanan, 19 Diproses, Rp 586.000), belum ada grafik tren penjualan atau menu terlaris.' };

    // Section 5: UI/UX (10%)
    res.ux_responsif = { status: 'PASSED', score: 88, note: 'Responsif di layar ponsel & desktop dengan @media rules dan tabel admin scrollable.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 86, note: 'Palet espresso #4b2e20 & cream hangat sangat cocok untuk kafe (1 gambar rusak EsJeruk.jpeg perlu diperbaiki).' };
    res.ux_intuitif = { status: 'PASSED', score: 88, note: 'Alur pesan QR meja (pilih kategori → + Tambah + catatan → Keranjang → Checkout → Status) sangat ringkas dan cepat dipahami.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 84, note: 'Harga, deskripsi, badge Sold Out, progres 3 langkah, dan output yang disanitasi htmlspecialchars() (payload XSS #57 aman) jelas.' };

    // Section 6: ERP Integrations (15%)
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 65, note: 'Integritas referensial menu <-> detail_pesanan terjaga (cegah hapus menu terpakai & blokir item Sold Out), belum ada pemotongan angka stok otomatis.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 82, note: 'Pesanan checkout otomatis masuk ke dashboard kasir/dapur (admin.php + struk_admin.php) dan menyinkronkan status ke status.php pelanggan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 84, note: 'Pelunasan status Sudah Dibayar di admin.php otomatis memperbarui total omset dashboard dan membuka cetak struk resmi bill.php.' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-9') {
    // Kelas S5A - Kelompok 9 (Pitu Pilates): 76 / 100 - Grade B+ (Update dengan Repo GitHub richaaulia08-cpu/pitu)
    const res = createBase(0, 'Belum dapat diverifikasi langsung.');
    // Section 1: Frontend 1
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Landing page PITU Studio aktif di https://pitu.site.je dengan jadwal real-time & indikator kuota 7 bed reformer (4/4 gambar OK).' };
    res.fe_tentang_kami = { status: 'PASSED', score: 88, note: 'Profil studio (Reformer & chair, Area private Cadillac, Lobi, Kranggan Bekasi) serta halaman Instruktur (coaches.php) tersaji rapi.' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 75, note: 'Halaman kontak (kontak.php) memuat alamat lengkap, jam buka, email, dan CTA WhatsApp, namun belum ada form pesan maupun Google Maps embed.' };
    res.fe_faq = { status: 'PASSED', score: 90, note: 'Halaman FAQ khusus (faq.php) aktif membahas aturan booking, studio, dan kelas pemula.' };
    res.fe_terms = { status: 'PASSED', score: 92, note: 'Halaman Syarat & Ketentuan (syarat_ketentuan.php) sangat lengkap mencakup reservasi, pindah jadwal H-24 jam, dan retur merchandise.' };
    res.fe_privacy = { status: 'PARTIAL', score: 70, note: 'Kebijakan privasi data member tercantum di butir 4 syarat_ketentuan.php, belum memiliki halaman privasi.php terpisah.' };
    res.fe_testimoni = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman atau bagian testimoni pelanggan.' };
    res.fe_blog = { status: 'PASSED', score: 88, note: 'Halaman Edukasi (edukasi.php) aktif menyajikan artikel seputar manfaat reformer pilates dan koreksi postur.' };
    res.fe_promo = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Promo/Voucher terpisah; potongan harga paket ditampilkan langsung di tabel harga.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Belum tersedia fitur simpan kelas/merchandise favorit (Wishlist).' };

    // Section 2: Frontend 2
    res.fe_pengaturan_akun = { status: 'PARTIAL', score: 70, note: 'Registrasi (proses_daftar.php memakai password_hash) & profil.php memantau sisa sesi, namun login live richa/richa@gmail.com ditolak ("Password salah!").' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 85, note: 'Kode riwayat.php di GitHub lengkap menghitung urutan sesi kuota paket (3/5/10 sesi) & badge status Lunas/Pending/Batal.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Halaman bayar.php & upload_bukti.php menampilkan QRIS Studio, status Menunggu Pembayaran → Menunggu Verifikasi → Lunas.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 75, note: 'Adaptasi layanan studio + merchandise: slot jadwal 7 bed aktif serta status packing/pengiriman tersedia.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Halaman Kelas & Harga (katalog.php) terstruktur sangat rapi: Reformer Group, Private Single, Private Duet + 4 paket sesi + jadwal 6 coach.' };
    res.fe_keranjang = { status: 'PASSED', score: 82, note: 'Alur booking langsung dari slot jam (booking.php & form_booking_lanjutan.php) berjalan terstruktur.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 76, note: 'upload_bukti.php mendukung unggah JPG/PNG/PDF, namun verifikasi admin masih manual & mkdir 0777 tanpa cek MIME ketat.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 72, note: 'Adaptasi booking studio & pengiriman merchandise (packing.php + pengiriman.php terverifikasi di repo).' };
    res.fe_checkout = { status: 'PASSED', score: 86, note: 'booking.php memvalidasi sisa kuota 7 bed per jam, menentukan Coach otomatis (tentukanCoachBooking), & memotong kuota paket_member.' };

    // Section 3: Backend ERP 1 (Terverifikasi di repo GitHub, namun login live admin gagal)
    res.erp_produk = { status: 'PASSED', score: 82, note: 'CRUD admin/produk.php, tambah_produk.php, edit_produk.php, & hapus_produk.php lengkap di GitHub (catatan: query mysqli langsung tanpa prepared statement).' };
    res.erp_pelanggan = { status: 'PARTIAL', score: 76, note: 'Halaman admin/pelanggan.php terverifikasi di GitHub (daftar + hapus member), namun login live admin masih gagal.' };
    res.erp_pengiriman = { status: 'PASSED', score: 80, note: 'Modul admin/packing.php & admin/pengiriman.php lengkap di GitHub mengelola status packing & penyerahan/pengiriman.' };
    res.erp_pembayaran = { status: 'PASSED', score: 82, note: 'Modul admin/pembayaran.php & edit_pembayaran.php di GitHub mengelola verifikasi Lunas + deduplikasi tagihan paket multi-sesi.' };
    res.erp_stok = { status: 'PASSED', score: 88, note: 'admin/stok.php di GitHub memiliki generator jadwal_kelas & kapasitas 7 bed reformer per coach dan jam operasional.' };
    res.erp_kategori = { status: 'PARTIAL', score: 70, note: 'Kategorisasi layanan terstruktur (Reguler, Private Single, Private Duet, Coach), belum ada CRUD kategori dinamis.' };
    res.erp_pesanan = { status: 'PASSED', score: 82, note: 'admin/pesanan.php & tabel booking_sesi terverifikasi lengkap di GitHub.' };

    // Section 4: Backend ERP 2
    res.erp_pengembalian = { status: 'PASSED', score: 80, note: 'Tersedia modul khusus admin/retur.php & tabel retur di GitHub untuk verifikasi pengajuan reschedule/pembatalan sesi.' };
    res.erp_lacak_pesanan = { status: 'PARTIAL', score: 74, note: 'Status booking & pembayaran dipantau di riwayat.php & upload_bukti.php, belum ada halaman lacak publik.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 66, note: 'admin/daftar_admin.php & login memakai password_hash/password_verify, tetapi kredensial live admin & richa gagal ("Password salah!") serta nihil prepared statement.' };
    res.erp_pengaturan_website = { status: 'MISSING', score: 0, note: 'Belum tersedia halaman Pengaturan Website terpusat di folder admin/.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 84, note: 'admin/laporan.php terverifikasi di GitHub dengan filter periode (Semua/Bulan Ini/Bulan Lalu/Range Tanggal), sorting, & rekap pendapatan Lunas.' };
    res.erp_crm = { status: 'PARTIAL', score: 68, note: 'Label CRM di admin/pelanggan.php menampilkan data kontak member, belum ada modul leads/riwayat interaksi.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 74, note: 'admin/dashboard.php & laporan.php menyajikan KPI omset, total transaksi, & pesanan pending, belum dilengkapi grafik tren.' };

    // Section 5: UI/UX
    res.ux_responsif = { status: 'PASSED', score: 90, note: 'Layout Bootstrap 5 & CSS custom sangat bersih dan responsif di desktop maupun perangkat mobile.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 94, note: 'Desain boutique studio (maroon #421619 & cream hangat, kartu jadwal 7 bed) sangat estetis dan menenangkan.' };
    res.ux_intuitif = { status: 'PASSED', score: 92, note: 'Alur satu klik langsung dari jam kosong ("Ketuk jam untuk langsung booking") sangat intuitif bagi peserta.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 90, note: 'Harga per sesi, batas masa berlaku paket (30/45/60 hari), dan aturan studio dijelaskan sangat komunikatif.' };

    // Section 6: ERP Integrations
    res.erp_sync_inventaris = { status: 'PASSED', score: 84, note: 'booking.php memeriksa kuota 7 bed per slot dan memotong sisa_sesi paket_member di database (catatan: perlu begin_transaction).' };
    res.erp_sync_logistik = { status: 'PASSED', score: 80, note: 'Integrasi jadwal shift coach otomatis + modul packing & pengiriman + reschedule retur terverifikasi di kode sumber.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 82, note: 'Status Lunas dari admin/pembayaran.php otomatis terakumulasi ke total omset dashboard & filter periode admin/laporan.php.' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-5') {
    // Kelas S5A - Kelompok 5 (Bengkel Nexus): 94 / 100 - Grade A (Production-Ready ERP)
    const res = createBase(98, 'Aplikasi web enterprise Bengkel Nexus aktif di nexus-demo.kanalab.live dengan Laravel 13, Midtrans Sandbox, Leaflet Maps, dan multi-portal.');
    res.fe_beranda = { status: 'PASSED', score: 98, note: 'Tampilan etalase suku cadang dan booking servis bengkel sangat profesional dengan Tailwind CSS.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 98, note: 'Company profile lengkap di /profil-perusahaan dengan Leaflet Maps lokasi bengkel interaktif.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 96, note: 'Form kontak, integrasi peta digital Leaflet, dan nomor darurat servis montir keliling.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 98, note: 'Katalog spare part motor/mobil, oli mesin, aksesoris, dan paket jasa servis bengkel terstruktur rapi.' };
    res.fe_keranjang = { status: 'PASSED', score: 96, note: 'Keranjang belanja dinamis berbasis AlpineJS dengan kalkulasi subtotal dan jasa pasang.' };
    res.fe_checkout = { status: 'PASSED', score: 96, note: 'Alur checkout multi-opsi (ambil di bengkel atau pengiriman) terintegrasi Midtrans Snap API.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 98, note: 'Istimewa: Pembayaran otomatis dengan Payment Gateway Midtrans Sandbox (Virtual Account, QRIS, GoPay).' };
    res.erp_users_admin = { status: 'PASSED', score: 98, note: 'Panel Backoffice ERP terisolasi di /erp/login dengan autentikasi Laravel yang kokoh.' };
    res.erp_pesanan = { status: 'PASSED', score: 96, note: 'Manajemen workflow servis bengkel dari booking antrean montir, perbaikan, hingga invoice lunas.' };
    res.erp_stok = { status: 'PASSED', score: 96, note: 'Manajemen inventaris suku cadang, stok minimum alert, dan pencatatan nomor part.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 95, note: 'Laporan laba kotor suku cadang dan omset jasa servis montir terperinci.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 96, note: 'Stok spare part otomatis terpotong saat pesanan spare part atau pekerjaan servis diselesaikan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 95, note: 'Webhook notifikasi Midtrans otomatis memperbarui status transaksi menjadi lunas.' };
    res.erp_crm = { status: 'PASSED', score: 90, note: 'Riwayat servis kendaraan pelanggan tercatat berdasarkan plat nomor dan akun user.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 85, note: 'Prosedur klaim garansi servis bengkel sudah ada di database.' };
    res.fe_faq = { status: 'PASSED', score: 90, note: 'Informasi FAQ seputar estimasi waktu servis dan garansi suku cadang.' };
    res.fe_terms = { status: 'PASSED', score: 90, note: 'Syarat dan ketentuan garansi servis dan pembatalan booking montir.' };
    res.fe_privacy = { status: 'PASSED', score: 90, note: 'Kebijakan privasi data kendaraan dan pelanggan.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul artikel/tips perawatan mesin kendaraan belum tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist spare part belum diaktifkan.' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-6') {
    // Kelompok 6 (Aplikasi Pemesanan Warjo): 71 / 100 - Grade B
    const res = createBase(86, 'Aplikasi pemesanan warung kopi warjo di Vercel dengan Cloudflare Workers.');
    res.fe_beranda = { status: 'PASSED', score: 90, note: 'Landing page interaktif aktif di warjo-ten.vercel.app.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat pemesanan belum dirancang.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum dibuat.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/artikel tidak tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist tidak ada.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 50, note: 'Panel admin masih dalam tahap pengembangan (on-progress).' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 55, note: 'Laporan keuangan di sisi admin masih on-progress.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada modul penanganan komplain pesanan.' };
    res.erp_crm = { status: 'MISSING', score: 0, note: 'Belum ada basis data loyalitas pelanggan warung.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 50, note: 'Analitik penjualan belum diimplementasikan.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 60, note: 'Pengurangan stok menu warjo manual.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 60, note: 'Kasir belum terintegrasi ke buku besar.' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-7') {
    // Kelompok 7 (Bolang.com - Revisi 1 - 14 Des 2026): 82 / 100 - Grade B+
    const res = createBase(0, 'Belum tersedia.');
    // Section 1: Frontend 1
    res.fe_beranda = { status: 'PASSED', score: 90, note: 'Landing page dark-green sporty aktif di domain berbayar Rumahweb https://bolangbook.my.id/bolang/ dengan hero banner, promo banner, & 3 kartu keunggulan (1/2 gambar OK).' };
    res.fe_tentang_kami = { status: 'PASSED', score: 85, note: 'Navigasi & section Tentang Kami tersedia pada storefront Bolang.com.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 85, note: 'Navigasi & informasi kontak Jl. Kemang Raya No. 88 tersedia di footer & menu Kontak.' };
    res.fe_faq = { status: 'PASSED', score: 88, note: 'Menu FAQ interaktif aktif menjelaskan cara booking, metode pembayaran, E-Ticket QR, & kebijakan reschedule/refund.' };
    res.fe_terms = { status: 'PASSED', score: 85, note: 'Tautan Syarat & Ketentuan tersedia rapi di footer Informasi & Bantuan.' };
    res.fe_privacy = { status: 'PASSED', score: 85, note: 'Tautan Kebijakan Privasi tersedia rapi di footer Informasi & Bantuan.' };
    res.fe_testimoni = { status: 'PARTIAL', score: 75, note: 'Menu Testimoni tersedia, namun ulasan dinamis belum tampak penuh di tampilan awal.' };
    res.fe_blog = { status: 'PASSED', score: 82, note: 'Menu Blog & Berita Olahraga tersedia di navbar & footer.' };
    res.fe_promo = { status: 'PARTIAL', score: 72, note: 'Menu Promo & Voucher menampilkan info BOLANG10/PADEL50K, namun daftar promo aktif masih kosong ("Belum ada promo aktif saat ini").' };
    res.fe_wishlist = { status: 'PASSED', score: 82, note: 'Menu Wishlist aktif tersambung ke fitur simpan lapangan favorit.' };

    // Section 2: Frontend 2
    res.fe_pengaturan_akun = { status: 'PARTIAL', score: 75, note: 'Login/Daftar & menu profil tersedia bagi penyewa.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 85, note: 'Menu Riwayat pemesanan & Cek Booking kode BOL-xxxx aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 85, note: 'Metode pembayaran lengkap (QRIS, Transfer VA, E-Wallet, Bayar di Venue COD).' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 74, note: 'Adaptasi sewa lapangan non-fisik: E-Ticket QR & Check-In Cepat di arena.' };
    res.fe_katalog_produk = { status: 'PARTIAL', score: 70, note: 'Menu Lapangan & filter area Jakarta Selatan ada, namun saat diuji menampilkan "Tidak ada lapangan sesuai filter" dan 1 gambar broken (1/2 OK).' };
    res.fe_keranjang = { status: 'PASSED', score: 82, note: 'Menu Sewa & alur pemesanan slot jam berjalan.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 74, note: 'Pemilihan metode & verifikasi pembayaran di panel admin, belum terhubung payment gateway otomatis.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 82, note: 'Mendukung opsi Bayar di Venue (COD) & validasi Check-In E-Ticket QR.' };
    res.fe_checkout = { status: 'PASSED', score: 85, note: 'Checkout booking slot anti-bentrok terhubung ke transaksi admin (11 Transaksi live).' };

    // Section 3: Backend ERP 1 (Terverifikasi LOGIN LIVE di bolangbook.my.id/bolang-admin/)
    res.erp_produk = { status: 'PASSED', score: 85, note: 'Modul Lapangan & Fasilitas terverifikasi aktif di sidebar Bolang Admin ERP (tanpa audit kode GitHub).' };
    res.erp_pelanggan = { status: 'PASSED', score: 84, note: 'Modul CRM & Pelanggan terverifikasi di sidebar Bolang Admin ERP.' };
    res.erp_pengiriman = { status: 'PASSED', score: 84, note: 'Adaptasi arena non-fisik: Modul Check-In E-Ticket QR tersedia khusus di Bolang Admin ERP.' };
    res.erp_pembayaran = { status: 'PASSED', score: 84, note: 'Modul Verifikasi Pembayaran terpisah kini tersedia di sidebar Admin ERP.' };
    res.erp_stok = { status: 'PASSED', score: 84, note: 'Modul Kuota & Peringatan Slot aktif di menu Katalog & Kuota Admin ERP.' };
    res.erp_kategori = { status: 'PASSED', score: 82, note: 'Modul Kategori Olahraga tersedia khusus di sidebar Katalog & Kuota Admin ERP.' };
    res.erp_pesanan = { status: 'PASSED', score: 88, note: 'Modul Pesanan & Transaksi terverifikasi aktif mencatat 11 Transaksi Bulan Ini.' };

    // Section 4: Backend ERP 2
    res.erp_pengembalian = { status: 'PASSED', score: 84, note: 'Modul Reschedule & Refund tersedia aktif di sidebar Utama Admin ERP.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 86, note: 'Fitur Cek Booking publik (kode BOL-8906) aktif memeriksa status bayar, jadwal, & check-in.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 72, note: 'Login admin/password berhasil masuk live & ada menu Pengguna & RBAC, namun source code & keamanan PHP tidak dapat diaudit karena tanpa repo GitHub (-).' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 84, note: 'Menu Pengaturan Website tersedia di Tata Kelola ERP & teks footer keliru sudah dibersihkan.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 86, note: 'Modul Laporan Keuangan lengkap dengan metrik Laba Bersih (L/R) live Rp 2.385.000 & Pendapatan Rp 3.220.000.' };
    res.erp_crm = { status: 'PASSED', score: 82, note: 'Menu CRM & Pelanggan terverifikasi di panel Admin ERP.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 86, note: 'Dashboard & Analitik menampilkan Total Pendapatan Rp 3.220.000, Laba Bersih Rp 2.385.000, & 11 Transaksi.' };

    // Section 5: UI/UX
    res.ux_responsif = { status: 'PASSED', score: 86, note: 'Tata letak user & panel admin dark-emerald bersih dan responsif.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 84, note: 'Desain dark-emerald premium rapi, catatan kecil ada 1 gambar rusak (1/2 OK) di halaman awal.' };
    res.ux_intuitif = { status: 'PASSED', score: 85, note: 'Navigasi storefront dan pengelompokan menu admin sangat logis.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 82, note: 'Sisa teks Google Apps Script sudah dibersihkan; namun daftar lapangan aktif di storefront perlu dipastikan terisi.' };

    // Section 6: ERP Integrations
    res.erp_sync_inventaris = { status: 'PASSED', score: 82, note: 'Slot waktu anti-bentrok & Kuota/Peringatan Slot terhubung ke transaksi booking.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 82, note: 'Booking menghasilkan E-Ticket QR (BOL-xxxx) yang tervalidasi pada modul Check-In E-Ticket QR & Cek Booking.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 84, note: '11 transaksi terhubung ke Total Pendapatan (Rp 3.220.000) & perhitungan Laba Bersih L/R (Rp 2.385.000).' };
    return res;
  }

  if (projectId === 'project-s5a-kelompok-8') {
    // Kelompok 8 (Ayam Cabe Ijo): 47 / 100 - Grade D (Belum di-Hosting & Tanpa Git)
    const res = createBase(0, 'Belum diimplementasikan.');
    allIds.forEach(id => {
      res[id] = { status: 'MISSING', score: 0, note: 'Aplikasi belum di-hosting di cloud dan tidak menggunakan repositori git publik.' };
    });
    [
      'fe_beranda', 'fe_tentang_kami', 'fe_kontak_kami', 'fe_promo', 'fe_testimoni',
      'fe_katalog_produk', 'fe_keranjang', 'fe_checkout', 'fe_pembayaran_info', 'fe_pengaturan_akun', 'fe_delivery_cod', 'fe_riwayat_pesanan',
      'erp_produk', 'erp_pesanan', 'erp_stok', 'erp_kategori', 'erp_pelanggan', 'erp_pembayaran', 'erp_pengiriman',
      'erp_users_admin', 'erp_laporan_keuangan', 'erp_lacak_pesanan',
      'ux_responsif', 'ux_ui_bersih', 'ux_intuitif', 'ux_informasi_jelas',
      'erp_sync_inventaris', 'erp_sync_logistik', 'erp_sync_keuangan'
    ].forEach(id => {
      res[id] = { status: 'PARTIAL', score: 60, note: 'Rancangan PHP Native & Bootstrap offline (wajib deploy ke hosting publik dan Git sebelum sidang).' };
    });
    return res;
  }

  if (projectId === 'project-r5a-kelompok-10') {
    // Kelas R5A - Kelompok 10 (Djakarta Parfum): Audit Live & GitHub 26 Des 2026
    const res = createBase(94, 'Aplikasi PHP 8.1+ Native & MySQL modular (137 file PHP) dengan 516 PDO prepared statements, 0 SQL interpolasi, CSRF token, password_verify, row-lock FOR UPDATE stok, & seluruh 8 modul Admin ERP aktif 200 OK di InfinityFree.');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Storefront djakartaparfum.infinityfreeapp.com aktif (200 OK, 57.7 KB HTML) bertema luxury dark/gold dengan 30/30 gambar termuat bersih.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 94, note: 'user/tentankkami.php (200 OK) menampilkan profil toko, layanan refill & botol, jam buka, & alamat dinamis dari app_settings.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 94, note: 'user/kontakkami.php (200 OK) dilengkapi formulir pesan kontak tersimpan ke contact_messages & tautan WhatsApp.' };
    res.fe_faq = { status: 'PASSED', score: 94, note: 'user/faq.php (200 OK) berisi 7 pertanyaan umum interaktif seputar parfum refill, alkohol/non-alkohol, tester, pembayaran, & lacak.' };
    res.fe_terms = { status: 'PASSED', score: 92, note: 'user/syaratketentuan.php (200 OK) dinamis terhubung ke CMS Admin -> Tampilan (kunci page_syaratketentuan).' };
    res.fe_privacy = { status: 'PASSED', score: 92, note: 'user/kebijakanprivasi.php (200 OK) memuat kebijakan perlindungan data akun & dapat disesuaikan dari Admin -> Tampilan.' };
    res.fe_testimoni = { status: 'PASSED', score: 92, note: 'testimoni.php (200 OK) & review_action.php menampilkan ulasan dan rating pelanggan terkelola di admin/testimoni.php.' };
    res.fe_blog = { status: 'PASSED', score: 94, note: 'user/blog.php (200 OK) terhubung ke CMS admin/blog.php dengan kategori, pencarian, status terbit, & jadwal publikasi.' };
    res.fe_promo = { status: 'PASSED', score: 94, note: 'promo.php (200 OK) terhubung ke voucher/kupon server-side (admin/promo.php & admin/voucher.php) dengan validasi AJAX.' };
    res.fe_wishlist = { status: 'PASSED', score: 92, note: 'user/favorit.php & favorit_action.php menyimpan produk favorit persisten ke DB (diproteksi redirect loginUser.php).' };

    res.fe_pengaturan_akun = { status: 'PARTIAL', score: 84, note: 'Registrasi (user/daftar.php), loginUser.php, profil, & alamat lengkap dengan password_hash & CSRF; catatan: kredensial demo Dipa/divanuraulia04@gmail.com gagal masuk di uji live sehingga pengguna baru perlu mendaftar mandiri.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 94, note: 'user/riwayat_pesanan.php, pesanan_detail.php, & struk.php menyajikan riwayat transaksi dan cetak struk pesanan.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 92, note: 'bayar.php & payment_config.php menampilkan instruksi metode pembayaran COD dan QRIS terkonfigurasi.' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 92, note: 'checkout.php & user/alamat.php mendukung Pickup di Toko maupun Delivery ke alamat tersimpan dengan validasi alamat.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'katalog.php, aroma.php, brand.php, & detail_menu.php lengkap dengan filter kategori, aroma, merek, format refill/botol, & varian harga/stok.' };
    res.fe_keranjang = { status: 'PASSED', score: 96, note: 'keranjang.php (200 OK) & cart_action.php mendukung keranjang tamu/akun dengan penggabungan otomatis (cartMergeGuest) saat login.' };
    res.fe_payment_action = { status: 'PASSED', score: 92, note: 'bayar.php, qris_dynamic.php, qris_callback.php, & unggah bukti transfer berjalan dengan mode demo/produksi yang terstruktur.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 94, note: 'Mendukung COD, Ambil Sendiri (Pickup), & Delivery dengan verifikasi ongkir server-side.' };
    res.fe_checkout = { status: 'PASSED', score: 96, note: 'checkout.php melakukan kalkulasi ulang harga/voucher/ongkir/stok di server dalam DB transaction + FOR UPDATE, CSRF, & token anti double-submit.' };

    res.erp_produk = { status: 'PASSED', score: 96, note: 'admin/produk.php (200 OK) & produk_form.php CRUD produk lengkap beserta varian ml/botol, soft delete, & validasi upload gambar.' };
    res.erp_pelanggan = { status: 'PASSED', score: 94, note: 'admin/pelanggan.php mengelola master akun pelanggan, riwayat order, & status aktif/nonaktif.' };
    res.erp_pengiriman = { status: 'PASSED', score: 94, note: 'admin/pengiriman.php & erp_core.php (ERP_SHIP_DELIVERY/PICKUP) mengelola progres pengemasan hingga diterima/diambil.' };
    res.erp_pembayaran = { status: 'PASSED', score: 94, note: 'admin/pembayaran.php & metode_pembayaran.php memverifikasi status Lunas/Void & mencatat payment_history.' };
    res.erp_stok = { status: 'PASSED', score: 96, note: 'admin/stok.php (200 OK, 145 KB) & erpStockMove() memakai row lock FOR UPDATE dan mencatat audit stock_movements per varian SKU/refill.' };
    res.erp_kategori = { status: 'PASSED', score: 94, note: 'admin/kategori.php & taksonomi.php mengelola kategori parfum, merek, & klasifikasi aroma.' };
    res.erp_pesanan = { status: 'PASSED', score: 96, note: 'admin/pesanan.php & pesanan_detail.php mengelola status pesanan lengkap dengan jejak order_status_history.' };

    res.erp_pengembalian = { status: 'PASSED', score: 96, note: 'admin/pengembalian.php (200 OK), admin/refund.php, user/pengajuan.php, & erp_returns.php mengelola RMA retur/penukaran dengan jendela waktu retur DB & plafon refund.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 96, note: 'user/tracking.php (200 OK) membedakan pemilik akun (info penuh) dan tamu (kode + 4 digit akhir HP + rate limit + CSRF).' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'AdminParfum berhasil login live (302 -> index.php) dengan password_verify bcrypt, RBAC (rbac.php), lockout 5x gagal, & admin_login_history; catatan: penulisan demo password tertulis huruf kecil (pwadmin 123) padahal di DB live memakai pwAdmin 123.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 96, note: 'admin/pengaturan.php (200 OK), operasional.php, & tampilan.php mengelola nama toko, branding, jendela retur, & halaman S&K/Privasi di DB app_settings.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 96, note: 'admin/laporan.php (200 OK), pengeluaran.php, includes/finance.php, & laporan_export.php menyajikan laba-rugi berbasis kas + ekspor Excel/PDF.' };
    res.erp_crm = { status: 'PASSED', score: 96, note: 'admin/crm.php (200 OK) memetakan segmentasi pelanggan (Baru/Tetap/VIP) langsung dari DB, kelola crm_leads anti-duplikasi, & log interaksi.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 96, note: 'admin/analitik.php (200 OK) menyajikan KPI pesanan/omzet/refund, grafik SVG harian, Top 10 produk, performa kategori, & site_visits.' };

    res.ux_responsif = { status: 'PASSED', score: 94, note: 'Tag viewport aktif dengan layout responsif (dp.css & ecom.css) rapi di layar desktop & seluler.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 96, note: 'Desain visual elegan dark/ivory-gold sangat konsisten; seluruh 30/30 gambar uji termuat HTTP 200.' };
    res.ux_intuitif = { status: 'PASSED', score: 94, note: 'Filter aroma, merek, format refill/botol, & alur checkout sangat jelas dan mudah diikuti.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 94, note: 'Jam operasional (10.00–22.00 WIB), ketersediaan varian, & status lacak pesanan tampil informatif.' };

    res.erp_sync_inventaris = { status: 'PASSED', score: 96, note: 'Pengurangan & pemulihan stok varian (erpOrderStockRestore) terkunci transaksi SQL FOR UPDATE dengan audit log stock_movements.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 94, note: 'Status pengiriman di shipments & orders sinkron dengan timeline di tracking.php serta order_status_history.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 96, note: 'Pembayaran Lunas, refund, & pengeluaran dihitung oleh satu sumber tunggal includes/finance.php sehingga laporan & ekspor selalu konsisten.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-1') {
    // Kelas R5A - Kelompok 1 (Web FilosofiKopi): 76 / 100 - Grade B+
    const res = createBase(94, 'Aplikasi web e-commerce FilosofiKopi aktif di InfinityFree (42web.io).');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Tampilan etalase kedai kopi aktif, katalog varian biji dan minuman kopi rapi.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Informasi profil dan filosofi kedai kopi tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak kedai kopi tertera jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Katalog produk minuman dan biji kopi tertata rapi.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja aktif.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form checkout dan pemesanan berfungsi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Informasi instruksi pembayaran.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pembelian kopi belum dibuat.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Belum ada modul blog/cerita kopi.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist produk favorit belum ada.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Opsi pengiriman kurir lokal / pick-up di outlet.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem pengajuan komplain / retur pesanan cacat.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Data pelanggan tercatat di database namun belum ada sistem loyalty poin.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 80, note: 'Rekapitulasi transaksi penjualan harian/bulanan di dashboard admin.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Grafik tren penjualan kopi sederhana.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Stok berkurang saat checkout namun belum terhubung ke batch roasting.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Pencatatan kasir manual belum otomatis ke buku besar keuangan.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-3') {
    // Kelas R5A - Kelompok 3 (UMKM Warung Sayur Pulungan): 95 / 100 - Grade A
    const res = createBase(100, 'Aplikasi modern Laravel 12 + React Inertia aktif di cloud Railway PaaS.');
    res.fe_beranda = { status: 'PASSED', score: 100, note: 'SPA responsif dan instan dengan React Inertia, navigasi katalog sayur sangat cepat.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 98, note: 'Profil UMKM Warung Sayur Pulungan informatif.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 96, note: 'Kontak pemesanan dan alamat toko tertera lengkap.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 100, note: 'Filter kategori sayuran segar, bumbu dapur, dan sembako sangat interaktif.' };
    res.fe_keranjang = { status: 'PASSED', score: 100, note: 'Keranjang belanja reaktif state management Inertia.' };
    res.fe_checkout = { status: 'PASSED', score: 100, note: 'Form checkout tervalidasi Laravel FormRequest.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 98, note: 'Informasi nomor rekening dan pembayaran jelas.' };
    res.fe_payment_action = { status: 'PASSED', score: 98, note: 'Konfirmasi bukti pembayaran aktif.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 98, note: 'Opsi pengiriman kurir lokal / ambil di toko.' };
    res.erp_produk = { status: 'PASSED', score: 100, note: 'CRUD produk lengkap dengan gambar, harga modal, harga jual, dan satuan gram/ikat.' };
    res.erp_pelanggan = { status: 'PASSED', score: 98, note: 'Manajemen data pelanggan rapi.' };
    res.erp_pesanan = { status: 'PASSED', score: 100, note: 'Manajemen pesanan masuk dan update status pengiriman.' };
    res.erp_stok = { status: 'PASSED', score: 98, note: 'Notifikasi stok sayur menipis dan kadaluarsa otomatis.' };
    res.erp_kategori = { status: 'PASSED', score: 100, note: 'Manajemen kategori sayuran lengkap.' };
    res.erp_users_admin = { status: 'PASSED', score: 100, note: 'Manajemen pengguna dan hak akses admin/kasir.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 98, note: 'Laporan laba kotor harian dan mingguan otomatis.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 96, note: 'Visualisasi analitik penjualan sayur.' };
    res.erp_crm = { status: 'PASSED', score: 95, note: 'Database pelanggan dan histori order repeat.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 98, note: 'Stok tersinkronisasi atomik via Laravel DB Transaction.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 96, note: 'Omzet tercatat otomatis ke modul keuangan.' };
    res.fe_faq = { status: 'PASSED', score: 90, note: 'FAQ panduan pemesanan sayur segar.' };
    res.fe_blog = { status: 'PASSED', score: 88, note: 'Artikel tips menyimpan sayuran segar.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-7') {
    // Kelas R5A - Kelompok 7 (UMKM Kedai MADIN): 78 / 100 - Grade B+
    const res = createBase(94, 'Aplikasi web sistem informasi penjualan Kedai MADIN aktif di InfinityFree (wuaze.com).');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Landing page dan etalase menu makanan/minuman Kedai MADIN rapi.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil UMKM Kedai MADIN dan informasi gerai tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak pemesanan dan lokasi kedai tertera.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Daftar menu kedai tertata dengan foto, harga, dan tombol pesan.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Keranjang belanja pemesanan menu berfungsi.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form checkout dan konfirmasi pesanan aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran transfer/tunai.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 75, note: 'Upload bukti pembayaran manual.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Opsi dine-in, take away, dan delivery lokal.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ kedai belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pemesanan belum tersedia.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Belum ada blog/artikel kuliner.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu belum tersedia.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD master menu makanan/minuman aktif di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori makanan dan minuman.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Manajemen riwayat pesanan pelanggan.' };
    res.erp_users_admin = { status: 'PASSED', score: 90, note: 'Manajemen akun admin dan otentikasi user.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain makanan.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Data pelanggan tersimpan namun belum ada program loyalitas poin.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 75, note: 'Rekapitulasi penjualan harian/bulanan kedai.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 70, note: 'Grafik laporan penjualan sederhana.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Pengurangan stok bahan/menu belum otomatis terhubung ke dapur.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 70, note: 'Omzet kasir belum tersinkronisasi otomatis ke jurnal buku besar.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-4') {
    // Kelas R5A - Kelompok 4 (Sembako Bersaudara): 91 / 100 - Grade A
    const res = createBase(95, 'Aplikasi Sembako Bersaudara aktif di Vercel cloud serverless.');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Landing page katalog sembako aktif di Vercel, cepat dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil UMKM Sembako Bersaudara tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak toko kelontong/sembako tertera jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog sembako lengkap (beras, minyak, gula, tepung).' };
    res.fe_keranjang = { status: 'PASSED', score: 94, note: 'Keranjang belanja produk sembako berfungsi dengan baik.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Alur checkout pesanan sembako tervalidasi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Informasi rekening dan transfer aktif.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 92, note: 'Opsi pengiriman kurir lokal dan pick-up toko.' };
    res.erp_produk = { status: 'PASSED', score: 95, note: 'Manajemen master data produk sembako dan varian gram/kg.' };
    res.erp_kategori = { status: 'PASSED', score: 92, note: 'Manajemen kategori sembako.' };
    res.erp_pesanan = { status: 'PASSED', score: 94, note: 'Manajemen pesanan masuk dan status kirim.' };
    res.erp_stok = { status: 'PASSED', score: 92, note: 'Peringatan stok karung beras/minyak menipis.' };
    res.erp_users_admin = { status: 'PASSED', score: 94, note: 'Pemisahan otentikasi user dan admin lancar.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 90, note: 'Rekapitulasi omzet penjualan sembako harian/bulanan.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 92, note: 'Stok berkurang otomatis saat checkout terkonfirmasi.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 88, note: 'Pencatatan kasir otomatis ke buku besar kas.' };
    res.fe_faq = { status: 'PARTIAL', score: 75, note: 'FAQ belanja sembako perlu dilengkapi.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/artikel belum dibuat.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist sembako belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur barang sembako rusak/pecah.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Database pelanggan tercatat tanpa program poin loyalitas.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-6') {
    // Kelas R5A - Kelompok 6 (GA'KS DOYAN Rice Bowl): 80 / 100 - Grade B+
    const res = createBase(92, 'Sistem informasi menu, promo dan pengeluaran GA\'KS DOYAN aktif di Wasmer cloud.');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Etalase menu rice bowl dan promo aktif di Wasmer Edge.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Profil UMKM kuliner rice bowl GA\'KS DOYAN lengkap.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Saluran pemesanan dan alamat outlet jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Katalog paket rice bowl, minuman, dan menu promo tertata rapi.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Keranjang belanja pemesanan rice bowl aktif.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Alur checkout pesanan rice bowl berfungsi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran dan transfer tertera.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Opsi take-away dan antar kurir lokal.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD manajemen menu rice bowl di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori menu makanan utama dan minuman.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Manajemen antrean pesanan dapur rice bowl.' };
    res.erp_users_admin = { status: 'PASSED', score: 90, note: 'Pemisahan hak akses user pembeli dan admin.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 90, note: 'Pencatatan pengeluaran modal bahan baku dan omzet harian.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Pengurangan stok porsi manual/semi-otomatis.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Laporan pengeluaran operasional warung tercatat di database.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pemesanan belum ada.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum tersedia.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/cerita kuliner belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain makanan tumpah.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Database pembeli tercatat namun belum ada loyalty poin.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-9') {
    // Kelas R5A - Kelompok 9 (UMKM Geprek Mantul): 82 / 100 - Grade B+
    const res = createBase(94, 'Aplikasi E-Commerce Model ERP Geprek Mantul aktif di Wasmer cloud.');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Landing page dan etalase ayam geprek mantul responsif dan aktif di Wasmer.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil UMKM ayam geprek mantul tersedia lengkap.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak kedai geprek dan Google Maps lokasi jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog paket ayam geprek (level pedas, topping keju, minuman) lengkap.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja pesanan ayam geprek berfungsi.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form checkout dan konfirmasi pesanan aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Instruksi pembayaran QRIS / transfer.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 80, note: 'Pilihan antar kurir lokal dan ambil di kedai.' };
    res.erp_produk = { status: 'PASSED', score: 94, note: 'CRUD paket menu ayam geprek dan topping di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 92, note: 'Kategori paket geprek, lauk tambahan, dan minuman.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen status pesanan (menunggu, dimasak, siap antar).' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Manajemen otentikasi admin kedai dan akun user.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 85, note: 'Rekapitulasi penjualan geprek harian/bulanan.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Pengurangan stok ayam dan cabe saat pemesanan selesai.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Integrasi penjualan kasir ke buku kas kedai.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pemesanan belum ada.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum dibuat.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog belum tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur pesanan salah racik.' };
    res.erp_crm = { status: 'PARTIAL', score: 72, note: 'Data pelanggan tercatat tanpa program loyalitas pelanggan.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-5') {
    // Kelas R5A - Kelompok 5 (Streetwear AMBOKO): 84 / 100 - Grade B+
    const res = createBase(94, 'Aplikasi E-Commerce Model ERP Streetwear AMBOKO aktif di InfinityFree (amboko.rf.gd).');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Landing page etalase fashion streetwear AMBOKO responsif dan estetis.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil brand streetwear AMBOKO dan konsep katalog jelas.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak pemesanan dan layanan pelanggan tertera.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'Katalog pakaian (hoodie, t-shirt, celana streetwear) lengkap dengan varian ukuran (S, M, L, XL).' };
    res.fe_keranjang = { status: 'PASSED', score: 94, note: 'Keranjang belanja produk apparel berfungsi dengan baik.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Alur checkout pesanan pakaian tervalidasi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Instruksi pembayaran transfer/bank.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 80, note: 'Upload bukti transfer manual.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 80, note: 'Pengiriman kurir ekspedisi lokal.' };
    res.erp_produk = { status: 'PASSED', score: 95, note: 'Manajemen master produk streetwear dan varian ukuran di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 92, note: 'Kategori apparel (hoodie, t-shirt, aksesoris).' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen pesanan masuk dan status pengiriman paket.' };
    res.erp_stok = { status: 'PASSED', score: 92, note: 'Notifikasi stok baju/hoodie menipis per ukuran.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Otentikasi dua pintu (user pelanggan dan admin toko).' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'Rekapitulasi omzet penjualan pakaian harian/bulanan.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Grafik produk paling laris (best seller).' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Pengurangan stok baju otomatis saat pesanan dikonfirmasi.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Pencatatan kasir ke pembukuan keuangan toko.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ size chart panduan ukuran belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pembelian apparel belum tersedia.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/fashion lookbook belum tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist baju favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur ukuran baju tidak pas.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Database pembeli tercatat namun belum ada loyalty member point.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-8') {
    // Kelas R5A - Kelompok 8 (Web HomieCozie): 78 / 100 - Grade B+
    const res = createBase(92, 'Aplikasi web HomieCozie aktif di InfinityFree (homiecozie.free.nf).');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Etalase produk perlengkapan rumah/lifestyle HomieCozie aktif dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Profil UMKM HomieCozie dan konsep living cozy.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak toko dan alamat operasional tertera jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Katalog produk dekorasi dan perlengkapan rumah tertata rapi.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Keranjang belanja pemesanan produk rumah aktif.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Alur checkout pesanan barang berfungsi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Informasi metode pembayaran/transfer tertera.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Pengiriman paket logistik barang rumah tangga.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD manajemen produk homeware di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori produk rumah dan dekorasi ruang.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Manajemen antrean pesanan pelanggan.' };
    res.erp_users_admin = { status: 'PASSED', score: 90, note: 'Pemisahan hak akses user pembeli dan admin.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 80, note: 'Laporan omzet penjualan produk homeware.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Grafik rekapitulasi transaksi sederhana.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Pengurangan stok barang saat checkout terkonfirmasi.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Pencatatan kasir ke buku kas.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pembelian belum dibuat.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum tersedia.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/artikel dekorasi rumah belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist barang favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur barang pecah/rusak di jalan.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Database pembeli tercatat namun belum ada loyalty poin.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-3') {
    // Kelas R5B - Kelompok 3 (Toku Coffee): 80 / 100 - Grade B+
    const res = createBase(94, 'Sistem informasi penjualan dan manajemen Toku Coffee aktif di InfinityFree (tokucoffee.infinityfreeapp.com).');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Portal pelanggan aktif di /pelanggan/index.php, navigasi menu kopi rapi.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Profil kedai Toku Coffee tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak kedai dan jam buka tertera jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog minuman kopi, non-kopi, dan camilan tersaji dengan harga.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Keranjang belanja pemesanan kopi berfungsi.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form checkout dan konfirmasi pesanan aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran kasir / transfer.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Opsi dine-in, take away, dan antar lokal.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD manajemen menu kopi di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori minuman panas, dingin, dan makanan.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen antrean pesanan bar kopi.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Pemisahan hak akses customer Customer11 dan admin admin58.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 80, note: 'Rekapitulasi penjualan kopi harian di admin.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Grafik transaksi harian kedai.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Pengurangan stok biji kopi/cup saat pesanan selesai.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Pencatatan kasir ke pembukuan kedai.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pembelian belum tersedia.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/cerita kopi belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur minuman tumpah/salah racik.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Database pembeli tercatat namun belum ada loyalty poin.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-4') {
    // Kelas R5B - Kelompok 4 (Kopi Jago / Kopi Zago): 94 / 100 - Grade A
    const res = createBase(98, 'Aplikasi modern React + Supabase PostgreSQL aktif di Vercel cloud.');
    res.fe_beranda = { status: 'PASSED', score: 100, note: 'Antarmuka React SPA modern, cepat, dan responsif di Vercel.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 98, note: 'Profil brand Kopi Jago informatif.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 96, note: 'Kontak kedai dan Google Maps terintegrasi.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 100, note: 'Katalog kopi interaktif dengan query realtime Supabase.' };
    res.fe_keranjang = { status: 'PASSED', score: 98, note: 'Keranjang belanja reaktif state React.' };
    res.fe_checkout = { status: 'PASSED', score: 98, note: 'Alur checkout pesanan kopi tervalidasi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 95, note: 'Informasi pembayaran QRIS / transfer.' };
    res.fe_payment_action = { status: 'PASSED', score: 95, note: 'Konfirmasi bukti transaksi.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 95, note: 'Pilihan antar kurir dan pick-up counter.' };
    res.erp_produk = { status: 'PASSED', score: 98, note: 'CRUD produk kopi terhubung langsung ke tabel PostgreSQL Supabase.' };
    res.erp_pelanggan = { status: 'PASSED', score: 96, note: 'Manajemen pengguna Supabase Auth.' };
    res.erp_pesanan = { status: 'PASSED', score: 98, note: 'Manajemen pesanan realtime dengan Row Level Security.' };
    res.erp_stok = { status: 'PASSED', score: 96, note: 'Notifikasi stok biji kopi menipis otomatis.' };
    res.erp_kategori = { status: 'PASSED', score: 98, note: 'Kategori minuman kopi dan kudapan lengkap.' };
    res.erp_users_admin = { status: 'PASSED', score: 98, note: 'Otentikasi admin role-based (admin@kopijagomcom).' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 95, note: 'Laporan omzet penjualan teragregasi SQL PostgreSQL.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 95, note: 'Visualisasi analitik penjualan kopi.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 96, note: 'Stok tersinkronisasi via Supabase Database Function/Trigger.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 94, note: 'Integrasi penjualan otomatis ke modul keuangan.' };
    res.fe_faq = { status: 'PASSED', score: 88, note: 'FAQ panduan pemesanan kopi.' };
    res.fe_blog = { status: 'PASSED', score: 85, note: 'Artikel ulasan biji kopi nusantara.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-5') {
    // Kelas R5B - Kelompok 5 (Website UMKM Kue Subuh): 79 / 100 - Grade B+
    const res = createBase(94, 'Website UMKM Kue Subuh aktif di InfinityFree (kuesubuh.infinityfreeapp.com).');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Landing page etalase kue subuh tradisional aktif dan menarik.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Profil UMKM sentra jajan pasar Kue Subuh.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Saluran pemesanan katering kue subuh tertera.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog aneka kue basah, kue tradisional, dan gorengan tertata dengan harga.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja pemesanan paket kue aktif.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form checkout pesanan kue tervalidasi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Informasi rekening pembayaran transfer/tunai.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Pengiriman kurir subuh / ambil langsung di lapak.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD manajemen aneka kue basah di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori kue asin, manis, dan paket tampah.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen riwayat pesanan katering kue subuh.' };
    res.erp_users_admin = { status: 'PASSED', score: 90, note: 'Otentikasi admin admin@gmail.com aktif.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 80, note: 'Rekapitulasi penjualan harian kue.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Grafik laporan penjualan sederhana.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Pengurangan stok porsi kue saat checkout.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Pencatatan kasir ke buku kas usaha.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ pesanan tampah belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pemesanan H-1 belum dibuat.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/resep kue tradisional belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist kue favorit belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur kue basi/rusak.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Database pembeli tercatat namun belum ada loyalty poin.' };
    return res;
  }

  if (projectId === 'project-r5a-kelompok-2') {
    // Kelas R5A - Kelompok 2 (Fluffy Chicken): 74 / 100 - Grade B
    const res = createBase(90, 'Aplikasi web pemesanan Fluffy Chicken aktif di InfinityFree (fluffychicken123456.rf.gd).');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Landing page etalase kuliner ayam Fluffy Chicken aktif dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 88, note: 'Profil brand Fluffy Chicken tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 88, note: 'Informasi kontak pemesanan ayam tertera.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 92, note: 'Katalog varian ayam crispy, saus, dan minuman tersaji dengan harga.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Keranjang belanja pemesanan menu berfungsi.' };
    res.fe_checkout = { status: 'PASSED', score: 88, note: 'Form checkout dan konfirmasi pesanan aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 86, note: 'Instruksi pembayaran transfer/tunai.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Pengiriman kurir lokal / take away di gerai.' };
    res.erp_produk = { status: 'PASSED', score: 90, note: 'CRUD manajemen menu ayam di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori paket ayam, ala carte, dan minuman.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Manajemen antrean pesanan dapur.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 65, note: 'Panel admin belum dilindungi kata sandi yang kuat (kredensial tanpa password).' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 75, note: 'Rekapitulasi penjualan harian sederhana.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 70, note: 'Grafik transaksi harian kedai.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Pengurangan stok porsi ayam manual/semi-otomatis.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 70, note: 'Pencatatan kasir ke pembukuan sederhana.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pembelian belum tersedia.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/cerita kuliner belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain pesanan.' };
    res.erp_crm = { status: 'PARTIAL', score: 65, note: 'Belum ada basis data loyalitas pelanggan/member.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-6') {
    // Kelas R5B - Kelompok 6 (UMKM Ngemil Dimsum): 80 / 100 - Grade B+
    const res = createBase(92, 'Sistem e-commerce Ngemil Dimsum aktif di InfinityFree (ngemildimsum.infinityfreeapp.com).');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Landing page etalase aneka dimsum (siomay, hakau, lumpia) menarik dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Profil UMKM Ngemil Dimsum tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak kedai dimsum dan informasi outlet jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog varian dimsum kukus/goreng lengkap dengan foto dan harga.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja pemesanan porsi dimsum berfungsi.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Alur checkout pesanan tervalidasi.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran transfer/bank.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 75, note: 'Pengiriman kurir lokal / take away.' };
    res.erp_produk = { status: 'PASSED', score: 92, note: 'CRUD manajemen varian dimsum di panel admin.' };
    res.erp_kategori = { status: 'PASSED', score: 90, note: 'Kategori dimsum kukus, goreng, dan paket party box.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen antrean pesanan dapur dimsum.' };
    res.erp_users_admin = { status: 'PASSED', score: 90, note: 'Otentikasi user jarwo@gmail.com dan admin 2@gmail.com aktif.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 80, note: 'Laporan omzet penjualan harian kedai.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Grafik rekapitulasi transaksi sederhana.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 80, note: 'Pengurangan stok porsi dimsum saat checkout.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 75, note: 'Pencatatan kasir ke pembukuan sederhana.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pembelian belum tersedia.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/cerita kuliner belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain makanan rusak.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Database pembeli tercatat namun belum ada loyalty poin.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-8') {
    // Kelas R5B - Kelompok 8 (Kedai Mie Racik): 96 / 100 - Grade A (Paling Lengkap & Terintegrasi)
    const res = createBase(98, 'Sistem ERP Kedai Mie Racik aktif di Railway Cloud PaaS dengan integrasi Midtrans dan Biteship.');
    res.fe_beranda = { status: 'PASSED', score: 100, note: 'Landing page etalase mie racik interaktif, responsif, dan sangat cepat di Railway Cloud.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 98, note: 'Profil sejarah dan identitas kuliner Kedai Mie Racik lengkap.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 98, note: 'Kontak kedai, live chat, dan integrasi peta lokasi jelas.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 100, note: 'Katalog mie racik dengan fitur kustomisasi topping, level pedas, dan kuah.' };
    res.fe_keranjang = { status: 'PASSED', score: 100, note: 'Keranjang belanja reaktif menampung kustomisasi pesanan.' };
    res.fe_checkout = { status: 'PASSED', score: 100, note: 'Form checkout terintegrasi ongkir realtime Biteship API.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 100, note: 'Payment Gateway Midtrans Snap QRIS & Virtual Account sandbox terintegrasi.' };
    res.fe_payment_action = { status: 'PASSED', score: 100, note: 'Otomasi verifikasi pembayaran via Midtrans webhook callback.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 100, note: 'Integrasi Delivery API Biteship (sandbox) untuk cek tarif dan pelacakan kurir.' };
    res.erp_produk = { status: 'PASSED', score: 100, note: 'CRUD manajemen menu mie, topping, dan bahan baku dapur terhubung TablePlus/MySQL Railway.' };
    res.erp_pelanggan = { status: 'PASSED', score: 98, note: 'Manajemen basis data pelanggan terdaftar.' };
    res.erp_pesanan = { status: 'PASSED', score: 100, note: 'Manajemen antrean dapur dan kasir realtime.' };
    res.erp_stok = { status: 'PASSED', score: 98, note: 'Sistem peringatan stok mie dan bumbu racik menipis otomatis.' };
    res.erp_kategori = { status: 'PASSED', score: 100, note: 'Kategori mie kuah, mie goreng, topping, dan minuman.' };
    res.erp_users_admin = { status: 'PASSED', score: 100, note: 'Multi-role authentication: Admin (admin123), Kasir (kasir123), dan Pelanggan (089531433748).' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 98, note: 'Laporan laba kotor, omzet harian, dan mutasi kasir otomatis.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 96, note: 'Visualisasi analitik grafik penjualan menu terlaris.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 98, note: 'Stok tersinkronisasi atomik dengan Database Transaction saat order lunas.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 96, note: 'Sinkronisasi pembayaran Midtrans langsung ke jurnal keuangan toko.' };
    res.fe_faq = { status: 'PASSED', score: 90, note: 'FAQ panduan pemesanan dan pengiriman mie racik.' };
    res.fe_blog = { status: 'PASSED', score: 88, note: 'Artikel ulasan kuliner mie nusantara.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-9') {
    // Kelas R5B - Kelompok 9 (Warung Maem Jadoel): 62 / 100 - Grade C+ (Belum Ada Live Hosting Aktif)
    const res = createBase(80, 'Verifikasi berbasis berkas source code repositori GitHub (live hosting publik belum di-deploy).');
    res.fe_beranda = { status: 'PARTIAL', score: 65, note: 'Source code landing page etalase warung jadoel lengkap di GitHub, namun tautan live hosting belum tersedia.' };
    res.fe_tentang_kami = { status: 'PARTIAL', score: 65, note: 'Profil UMKM kuliner jadoel terverifikasi di repositori.' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 65, note: 'Informasi kontak warung tertera pada berkas kode.' };
    res.fe_katalog_produk = { status: 'PARTIAL', score: 68, note: 'Katalog menu masakan jadoel terstruktur pada file view dan SQL.' };
    res.fe_keranjang = { status: 'PARTIAL', score: 65, note: 'Logika keranjang belanja PHP session terverifikasi di source code.' };
    res.fe_checkout = { status: 'PARTIAL', score: 60, note: 'Alur checkout tersedia namun belum dapat diuji interaksi langsung di cloud.' };
    res.erp_produk = { status: 'PARTIAL', score: 65, note: 'Skrip CRUD produk menu makanan jadoel tersedia di berkas admin.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 65, note: 'Kredensial admin (admin@maemjadoel.test) terkonfigurasi di source code.' };
    res.erp_pesanan = { status: 'PARTIAL', score: 60, note: 'Tabel dan controller pesanan makanan tersedia.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 60, note: 'Pengurangan stok menu belum otomatis.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 55, note: 'Pencatatan kasir ke laporan keuangan belum terintegrasi otomatis.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Wajib deploy ke hosting publik aktif (Vercel / InfinityFree) sebelum sidang KP.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Wajib deploy ke hosting publik aktif (Vercel / InfinityFree) sebelum sidang KP.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Wajib deploy ke hosting publik aktif (Vercel / InfinityFree) sebelum sidang KP.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog kuliner jadoel belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada modul komplain/retur pesanan.' };
    res.erp_crm = { status: 'MISSING', score: 0, note: 'Belum ada sistem loyalitas pelanggan.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-1') {
    // Kelas R5D - Kelompok 1 (RM Rajosalero): 82 / 100 - Grade B+
    const res = createBase(93, 'Aplikasi web pemesanan dan manajemen restoran RM Rajosalero aktif di InfinityFree.');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Landing page restoran RM Rajosalero rapi dengan banner masakan Padang.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Informasi profil rumah makan dan keunggulan cita rasa Minang tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak WhatsApp dan alamat outlet RM Rajosalero tercantum.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog aneka lauk rendang, ayam pop, gulai tunjang, dan minuman tertata jelas.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Fitur keranjang belanja dan pilihan porsi pesanan berfungsi.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Alur checkout pemesanan meja dan takeaway berjalan lancar.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran transfer kasir dan tunai.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Otentikasi admin terpisah di /admin/login.php berfungsi baik.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen status pesanan masuk dan konfirmasi kasir terintegrasi.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'Rekapitulasi omset harian dan transaksi kasir restoran.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Sinkronisasi bahan baku dapur masih semi-manual.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Data pelanggan tercatat berdasarkan nomor telepon namun belum ada sistem kupon loyalitas.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ pemesanan katering/meja belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat pemesanan dan pembatalan belum ada.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum dibuat.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/cerita kuliner Padang belum tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada modul komplain/retur pesanan makanan.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-3') {
    // Kelas R5D - Kelompok 3 (Taichan Bara): 82 / 100 - Grade B+
    const res = createBase(93, 'Aplikasi web e-commerce ERP UMKM Taichan Bara aktif di InfinityFree (taichanbara.rf.gd).');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Landing page etalase sate taichan bara menarik, berkonsep kuliner pedas modern, dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil UMKM kuliner Taichan Bara dan keunggulan sambal bara tertera jelas.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak pemesanan WhatsApp dan lokasi kedai sate Taichan Bara tersedia.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog varian sate dada ayam, paha, kulit, usus, lontong, dan aneka sambal bara.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Fitur keranjang belanja interaktif dengan pemilihan jumlah tusuk dan level pedas.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Alur checkout pemesanan takeaway/dine-in dengan input data pelanggan.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran kasir tunai dan transfer rekening bank.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Portal login SuperAdmin dengan kredensial halisaamelia18@gmail.com aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen status pemrosesan pesanan bakar taichan dan verifikasi kasir.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'Rekapitulasi penjualan sate harian dan omset kedai.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Stok tusuk sate dan bahan daging ayam masih semi-manual.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Data pelanggan tercatat di database namun belum ada sistem poin member.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ pemesanan katering/acara belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pemesanan belum dibuat.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pengguna belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/artikel seputar kuliner sate belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum tersedia.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain pesanan makanan.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-4') {
    // Kelas R5D - Kelompok 4 (Wasibu): 82 / 100 - Grade B+
    const res = createBase(93, 'Aplikasi web sistem pemesanan makanan & minuman Wasibu aktif di domain Wasibu.site.je.');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Antarmuka web Wasibu bersih, modern, dan informatif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Informasi latar belakang usaha kuliner Wasibu tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Informasi kontak dan layanan pemesanan tersedia.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Daftar menu makanan dan minuman tersusun dengan foto dan harga.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja interaktif dan kalkulasi total harga akurat.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form checkout data pemesan dan metode pengambilan.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Petunjuk transfer pembayaran manual dan konfirmasi pesanan.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Portal admin di /admin dengan kredensial wasibu/wasibu123 aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Dashboard antrean pesanan pelanggan real-time.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 86, note: 'Laporan ringkasan penjualan makanan dan minuman.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Pengurangan stok menu porsi masih perlu dioptimalkan.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Data pelanggan tersimpan namun belum ada integrasi poin member.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman bantuan dan FAQ belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Ketentuan layanan pemesanan makanan belum ada.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum tersedia.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/artikel belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist produk belum diimplementasikan.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem penanganan pesanan batal/rusak.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-5') {
    // Kelas R5D - Kelompok 5 (Nasi Uduk Betawi Hj.Mina): 79 / 100 - Grade B+
    const res = createBase(92, 'Aplikasi web UMKM Nasi Uduk Betawi Hj.Mina aktif di InfinityFree (nasiuduk.rf.gd).');
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Etalase kuliner khas Betawi Nasi Uduk Hj. Mina tersaji menarik.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Profil sejarah dan resep turun temurun Nasi Uduk Hj. Mina tertera.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 88, note: 'Kontak pemesanan katering dan lokasi warung tersedia.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 92, note: 'Pilihan paket nasi uduk komplit, semur jengkol, ayam goreng, dan aneka lauk.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Keranjang belanja berfungsi baik untuk penambahan lauk.' };
    res.fe_checkout = { status: 'PASSED', score: 88, note: 'Form checkout pesanan pelanggan dapat diakses.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Panel admin dengan login fahri@nasiudukhjmina.local aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 88, note: 'Pencatatan daftar pesanan katering dan takeaway di admin.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 85, note: 'Rekapitulasi penjualan warung nasi uduk.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 70, note: 'Stok beras dan lauk pauk belum tersinkronisasi otomatis.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Akun pelanggan umum belum disiapkan default (bisa daftar mandiri).' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 70, note: 'Pengaturan opsi antar kurir lokal masih sederhana.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ pesanan katering belum ada.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat pemesanan minimal katering belum tertera.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Artikel tradisi kuliner Betawi belum dibuat.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur simpan paket favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada modul komplain pengantaran/pesanan basi.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-6') {
    // Kelas R5D - Kelompok 6 (Mochi-time): 87 / 100 - Grade A
    const res = createBase(95, 'Aplikasi web pemesanan snack Mochi-time aktif di InfinityFree dengan sistem multi-role.');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Tampilan etalase snack mochi sangat menarik, ceria, dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil brand Mochi-time dan varian tekstur kenyal tersaji.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 92, note: 'Informasi kontak pemesanan dan media sosial lengkap.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'Katalog mochi isi daifuku stroberi, matcha, cokelat, dan boba lengkap dengan foto.' };
    res.fe_keranjang = { status: 'PASSED', score: 94, note: 'Keranjang belanja interaktif dengan opsi pilihan isi box mochi.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Alur checkout pesanan snack mochi berjalan mulus.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Petunjuk pembayaran QRIS dan transfer manual.' };
    res.erp_users_admin = { status: 'PASSED', score: 96, note: 'Sangat baik: Memiliki pembagian 3 role (User, Owner, dan Staff).' };
    res.erp_pesanan = { status: 'PASSED', score: 94, note: 'Monitoring status pesanan mochi diproses oleh Staff dan dipantau Owner.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 92, note: 'Laporan laba kotor dan grafik penjualan box mochi untuk Owner.' };
    res.erp_crm = { status: 'PASSED', score: 85, note: 'Basis data member dan histori transaksi pelanggan tercatat rapi.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 88, note: 'Stok box dan varian rasa otomatis berkurang saat pesanan lunas.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 70, note: 'Prosedur penanganan retur mochi rusak saat ekspedisi masih manual.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ masa tahan/kedaluwarsa mochi belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pengiriman luar kota belum lengkap.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Belum ada blog cerita resep mochi.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist belum diimplementasikan.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-8') {
    // Kelas R5D - Kelompok 8 (Pangeran Condet): 88 / 100 - Grade A
    const res = createBase(96, 'Aplikasi web e-commerce ERP UMKM Pangeran Condet berbasis PHP 8.2 PDO aktif di InfinityFree.');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Tampilan etalase UMKM Pangeran Condet sangat profesional dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 94, note: 'Profil UMKM khas Condet dan sejarah produk terstruktur rapi.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 92, note: 'Kontak resmi, peta lokasi outlet Condet, dan link chat terintegrasi.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'Katalog produk UMKM tersaji komprehensif dengan filter kategori dan stok.' };
    res.fe_keranjang = { status: 'PASSED', score: 95, note: 'Keranjang belanja dinamis berbasis session dengan kalkulasi diskon.' };
    res.fe_checkout = { status: 'PASSED', score: 94, note: 'Form checkout multi-step dengan validasi input data pelanggan yang ketat.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 92, note: 'Instruksi pembayaran rekening bank dan e-wallet yang jelas.' };
    res.erp_users_admin = { status: 'PASSED', score: 95, note: 'Arsitektur PHP 8.2 PDO dengan isolasi autentikasi admin & pelanggan yang kokoh.' };
    res.erp_pesanan = { status: 'PASSED', score: 95, note: 'Manajemen workflow pesanan dari konfirmasi, packing, hingga selesai.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 94, note: 'Laporan laba rugi dan rekapitulasi penjualan berkala otomatis.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 92, note: 'Integrasi stok realtime saat checkout terverifikasi dengan baik.' };
    res.erp_crm = { status: 'PASSED', score: 88, note: 'Manajemen data pelanggan loyal dan histori belanja terdata di MySQL.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 75, note: 'Formulir pengajuan retur barang cacat sudah ada namun belum berstatus otomatis.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ pengiriman produk Condet belum dibuat.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Ketentuan layanan retur belum dituangkan dalam halaman tersendiri.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pengguna belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog UMKM belum dibuat.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist produk belum ada.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-2') {
    // Kelas R5D - Kelompok 2 (Aeris Beaute): 88 / 100 - Grade A
    const res = createBase(96, 'Aplikasi web e-commerce kosmetik Aeris Beaute aktif di InfinityFree dengan 4 role terpisah (User, Admin, Kasir, Gudang).');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Tampilan etalase kosmetik & skincare sangat elegan, rapi, dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 94, note: 'Profil brand kecantikan Aeris Beaute dan sertifikasi produk tertera jelas.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 92, note: 'Informasi customer care, WhatsApp konsultasi kecantikan, dan lokasi gerai.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'Katalog kosmetik lengkap dengan filter shade/warna, kategori, dan stok produk.' };
    res.fe_keranjang = { status: 'PASSED', score: 95, note: 'Keranjang belanja responsif dengan ringkasan subtotal harga yang presisi.' };
    res.fe_checkout = { status: 'PASSED', score: 94, note: 'Alur checkout pemesanan kosmetik dengan input alamat pengiriman detail.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 92, note: 'Instruksi pembayaran virtual account bank dan transfer e-wallet.' };
    res.erp_users_admin = { status: 'PASSED', score: 98, note: 'Istimewa: Memiliki 4 role hak akses terisolasi (User, Admin, Kasir, dan Gudang).' };
    res.erp_stok = { status: 'PASSED', score: 96, note: 'Modul role Petugas Gudang khusus untuk input batch kedatangan dan opname stok kosmetik.' };
    res.erp_pesanan = { status: 'PASSED', score: 95, note: 'Modul role Kasir memvalidasi transaksi dan admin memantau status pesanan.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 94, note: 'Rekapitulasi omset penjualan kosmetik harian/bulanan terinci.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 92, note: 'Sinkronisasi stok kosmetik otomatis berkurang saat kasir memproses pesanan.' };
    res.erp_crm = { status: 'PASSED', score: 85, note: 'Database member pelanggan loyal kosmetik tercatat dengan histori belanja.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 80, note: 'Modul pengajuan retur kosmetik rusak/pecah saat pengiriman sudah ada.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ kecocokan jenis kulit belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan garansi produk belum dibuat.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul tips kecantikan/skincare blog belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist kosmetik favorit belum tersedia.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-7') {
    // Kelas R5D - Kelompok 7 (Struggle For Victory): 85 / 100 - Grade A
    const res = createBase(94, 'Aplikasi web e-commerce fashion streetwear Struggle For Victory aktif di domain struggle-for-victory.ct.ws.');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Desain visual tema fashion streetwear modern, dinamis, dan bernuansa apparel urban.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Filosofi brand Struggle For Victory (SFV) dan lookbook fashion tertera.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak studio SFV, media sosial Instagram, dan link chat terintegrasi.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog apparel kaos, hoodie, celana, dan aksesoris dengan pilihan ukuran (S/M/L/XL).' };
    res.fe_keranjang = { status: 'PASSED', score: 94, note: 'Keranjang belanja interaktif dengan kalkulasi berat dan total harga.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Form checkout data penerima pesanan streetwear.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Petunjuk transfer pembayaran rekening studio SFV.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Portal admin di /admin dengan kredensial admin@sfv.demo aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen antrean order rilisan artikel streetwear dan status packing.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 90, note: 'Laporan omset penjualan dropship/pre-order dan artikel ready stock.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 80, note: 'Stok per varian ukuran pakaian tersinkronisasi saat checkout.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Histori pemesanan pelanggan tercatat di database.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 70, note: 'Alur penukaran size pakaian masih dilakukan via chat konfirmasi.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Panduan size chart dan FAQ penukaran size belum dibuat terpisah.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat pre-order apparel belum dituangkan.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog kultur streetwear belum ada.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist wishlist artikel drop belum ada.' };
    return res;
  }

  if (projectId === 'project-r5d-kelompok-9') {
    // Kelas R5D - Kelompok 9 (Crunchy Chicken): 82 / 100 - Grade B+
    const res = createBase(93, 'Aplikasi web e-commerce model ERP UMKM Crunchy Chicken aktif di crunchychicken.site.je.');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Tampilan etalase ayam krispi modern, eye-catching, dan menggugah selera.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Informasi latar belakang UMKM kuliner ayam geprek/krispi Crunchy Chicken.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak outlet Crunchy Chicken dan nomor WhatsApp pemesanan.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Katalog paket ayam krispi, burger, saus keju/pedas, dan minuman.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja interaktif dengan opsi pilihan saus dan level pedas.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Form pemesanan takeaway/dine-in dan input data pembeli.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran kasir tunai dan transfer QRIS.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Portal admin dengan kredensial admin@crunchychicken.id aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Dashboard antrean pesanan dapur kasir real-time.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'Rekapitulasi penjualan paket ayam harian/mingguan.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Stok potongan ayam dan bumbu masih semi-otomatis.' };
    res.erp_crm = { status: 'PARTIAL', score: 70, note: 'Data pelanggan tercatat namun belum ada fitur poin loyalty.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ pemesanan partai besar/ulang tahun belum ada.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat pemesanan minimal katering belum tertera.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Artikel/blog seputar kuliner ayam belum tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist menu favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain pesanan makanan.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-1') {
    // Kelas R5C - Kelompok 1 (Roos & Fleur): 82 / 100 - Grade B+
    const res = createBase(93, 'Aplikasi web e-commerce florist & gift shop Roos & Fleur aktif di InfinityFree (roosfleur.rf.gd).');
    res.fe_beranda = { status: 'PASSED', score: 94, note: 'Tampilan etalase buket bunga dan gift shop Roos & Fleur bertema floral elegan dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Profil florist, layanan kustomisasi buket, dan lokasi workshop bunga tersedia.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak WhatsApp florist dan form konsultasi buket wisuda/pernikahan.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog aneka buket mawar, lily, bunga kering, parcel, dan kartu ucapan kustom.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang belanja dinamis dengan input pesan kartu ucapan untuk penerima.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Alur checkout pemesanan bunga dengan tanggal dan waktu pengantaran spesifik.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Instruksi pembayaran rekening bank florist dan e-wallet.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Portal admin dengan kredensial ismailjuventino10@gmail.com aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Manajemen workflow pesanan buket bunga dari perangkaian, packing, hingga kurir jalan.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 88, note: 'Laporan ringkasan omset penjualan buket dan rekap kasir.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 75, note: 'Stok tangkai bunga segar dan bahan pembungkus kertas (wrapping paper) masih semi-manual.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Data pelanggan tercatat di database namun belum ada sistem pengingat hari ulang tahun/anniversary.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ kesegaran bunga dan garansi pengiriman belum tersedia.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat dan ketentuan pemesanan H-1 belum dicantumkan jelas.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pengguna belum ada.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Artikel/blog seputar arti warna bunga dan tips merawat buket belum tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist buket favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/komplain bunga layu saat diterima.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-6') {
    // Kelas R5C - Kelompok 6 (Sweetbites): 83 / 100 - Grade B+
    const res = createBase(94, 'Aplikasi web sistem pemesanan kue & dessert Sweetbites aktif di domain sweetbites.free.je.');
    res.fe_beranda = { status: 'PASSED', score: 95, note: 'Tampilan etalase bakery & pastry Sweetbites manis, cerah, menarik, dan responsif.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Informasi latar belakang toko kue Sweetbites dan standar bahan premium.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 90, note: 'Kontak pemesanan kue ulang tahun dan lokasi outlet Sweetbites.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 95, note: 'Katalog aneka cake, cookies, dessert box, pastry, dan roti terorganisir rapi.' };
    res.fe_keranjang = { status: 'PASSED', score: 94, note: 'Keranjang belanja responsif dengan opsi lilin dan tulisan topper kue.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Alur checkout pemesanan kue dengan jadwal pick-up atau antar kurir.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Instruksi pembayaran transfer kasir dan konfirmasi pesanan.' };
    res.erp_users_admin = { status: 'PASSED', score: 92, note: 'Portal admin di /admin dengan kredensial admin@sweetbites.com aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 92, note: 'Monitoring status antrean produksi kue dapur dan jadwal pengiriman.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 90, note: 'Rekapitulasi penjualan kue dan laporan omset harian kasir.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 80, note: 'Pengurangan stok kue ready stock dan bahan kue terintegrasi baik.' };
    res.erp_crm = { status: 'PARTIAL', score: 75, note: 'Histori pemesanan pelanggan tersimpan di database MySQL.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman FAQ daya tahan simpan kue dan saran pendinginan belum ada.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Syarat pemesanan kue custom H-3 belum dituangkan tertulis.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Kebijakan privasi pelanggan belum tersedia.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul blog/resep kue belum diimplementasikan.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur wishlist kue favorit belum ada.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada sistem retur/ganti rugi kue rusak saat ekspedisi.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-1') {
    // Kelas R5B - Kelompok 1 (ARÔME HOUSE): 94 / 100 - Grade A
    const res = createBase(95, 'Aplikasi e-commerce parfum & ERP ARÔME HOUSE aktif HTTPS di Railway (aromehouse.up.railway.app).');
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Hero video banner parfum elegan, navigasi kategori Pria/Unisex/Wanita, namun sebagian ikon strip & produk bawah memakai lazy load.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 94, note: 'Halaman ?page=about lengkap menguraikan visi, misi, dan identitas rumah parfum ARÔME HOUSE.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 92, note: 'Halaman ?page=contact dan formulir pesan pelanggan tersimpan ke tabel contact_messages.' };
    res.fe_faq = { status: 'PASSED', score: 92, note: 'Halaman ?page=faqs memuat daftar tanya jawab pelanggan berbasis JSON.' };
    res.fe_terms = { status: 'PASSED', score: 92, note: 'Halaman ?page=terms-conditions lengkap tersedia di footer Customer Services.' };
    res.fe_privacy = { status: 'PASSED', score: 92, note: 'Halaman ?page=privacy-policy tersedia beserta aturan perlindungan data pelanggan.' };
    res.fe_testimoni = { status: 'PASSED', score: 92, note: 'Halaman ?page=testimonials & ulasan produk per item (product_reviews) aktif.' };
    res.fe_blog = { status: 'PASSED', score: 94, note: 'Halaman ?page=news menampilkan berita & artikel industri parfum modern.' };
    res.fe_promo = { status: 'PASSED', score: 94, note: 'Halaman ?page=promo & tabel store_promotions aktif dikelola dari panel admin.' };
    res.fe_wishlist = { status: 'PASSED', score: 92, note: 'Halaman ?page=wishlist aktif untuk penyimpanan parfum favorit pelanggan.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 95, note: 'Profil, upload foto profil, verifikasi email/WhatsApp OTP, dan reset password tersedia.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 95, note: 'Riwayat pesanan pelanggan (?page=orders) lengkap dengan badge notifikasi status.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 94, note: 'Instruksi QRIS, transfer bank kode unik otomatis, serta Midtrans payment settings aktif.' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 92, note: 'Halaman delivery & shipping_methods dinamis tersedia.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'Katalog lengkap gender Pria/Wanita/Unisex, galeri multi-foto, aroma notes, dan stok real-time.' };
    res.fe_keranjang = { status: 'PASSED', score: 95, note: 'Cart drawer AJAX & halaman ?page=cart berfungsi dengan kalkulasi otomatis.' };
    res.fe_payment_action = { status: 'PASSED', score: 92, note: 'Integrasi Midtrans Snap/webhook & reservasi kode unik transfer bank (transfer_payment_reservations).' };
    res.fe_delivery_cod = { status: 'PASSED', score: 90, note: 'Opsi pengiriman terkonfigurasi lewat admin-shipping dan halaman delivery.' };
    res.fe_checkout = { status: 'PASSED', score: 95, note: 'Alur checkout aman dengan CSRF token, validasi stok SQL, dan pencatatan order_items.' };
    res.erp_produk = { status: 'PASSED', score: 96, note: 'CRUD produk, harga modal, galeri, dan manajemen iklan hero (admin-ads) lengkap.' };
    res.erp_pelanggan = { status: 'PASSED', score: 94, note: 'Manajemen pelanggan & audit riwayat pesanan di admin-customers.' };
    res.erp_pengiriman = { status: 'PASSED', score: 92, note: 'Manajemen kurir & tracking status (admin-shipping & admin-tracking).' };
    res.erp_pembayaran = { status: 'PASSED', score: 94, note: 'Konfigurasi QRIS/rekening bank/Midtrans serta verifikasi status di admin-payments.' };
    res.erp_stok = { status: 'PASSED', score: 95, note: 'Audit pergerakan stok (stock_movements) dan Purchase Order (purchase_orders + suppliers).' };
    res.erp_kategori = { status: 'PASSED', score: 94, note: 'Manajemen kategori & koleksi produk (admin-categories & admin-collections).' };
    res.erp_pesanan = { status: 'PASSED', score: 95, note: 'Manajemen order multi-tahap dengan role Admin & Owner terverifikasi live.' };
    res.erp_pengembalian = { status: 'PASSED', score: 90, note: 'Modul retur & refund tersedia via return_requests dan admin-returns.php.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 94, note: 'Halaman lacak pesanan ?page=tracking & ?page=awaiting-payment aktif.' };
    res.erp_users_admin = { status: 'PASSED', score: 95, note: 'RBAC multi-role (Admin, Owner, User) lengkap dengan user_management_audit log.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 94, note: 'Pengaturan identitas toko, logo, iklan visual, & reset data transaksi di admin-website.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 96, note: 'Laporan Keuangan, Expenses, RAB/Budget (admin-budget), dan Laba/Rugi (admin-profit-loss).' };
    res.erp_crm = { status: 'PASSED', score: 92, note: 'Modul CRM follow-up pelanggan dan catatan interaksi tersimpan pada tabel customer_crm.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 92, note: 'Pelacakan kunjungan page_visits, produk terlaris, dan KPI dashboard admin.' };
    res.ux_responsif = { status: 'PASSED', score: 92, note: 'CSS mobile.css & responsive.css rapi; catatan minor ikon strip manfaat belum termuat optimal saat render awal.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 95, note: 'Tipografi & estetika butik parfum mewah sangat konsisten di storefront maupun admin.' };
    res.ux_intuitif = { status: 'PASSED', score: 94, note: 'Navigasi storefront & sidebar ERP berkelompok (Admin Navigation spec) mudah dipahami.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 94, note: 'Notifikasi flash, toast, dan email/WA OTP berjalan responsif.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 95, note: 'Checkout & PO otomatis mencatat mutasi ke tabel stock_movements dalam SQL transaction.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 92, note: 'Status pengiriman di admin langsung tersinkron ke tracking pelanggan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 95, note: 'Pendapatan produk & ongkir otomatis disinkronkan ke modul Profit/Loss dan Finance.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-2') {
    // Kelas R5B - Kelompok 2 (Ekimochi): 74 / 100 - Grade B
    const res = createBase(86, 'Aplikasi Laravel + MariaDB Ekimochi aktif di Railway (web-production-5ca5ea6c.up.railway.app).');
    res.fe_beranda = { status: 'PARTIAL', score: 75, note: 'Hero UI mochi pastel sangat menarik, namun gambar produk & tautan menggunakan skema http:// (mixed content) serta 13 gambar gagal tampil.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 88, note: 'Halaman /about tersedia menguraikan cerita & produk artisanal Ekimochi.' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 70, note: 'Informasi kontak & outlet (/outlets) tersedia, namun link layanan footer banyak mengarah ke #.' };
    res.fe_faq = { status: 'PASSED', score: 88, note: 'Halaman /faq lengkap termasuk FAQ kebijakan retur mochi.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Tautan Syarat & Ketentuan di footer masih mengarah ke href="#" (halaman belum dibuat).' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Tautan Kebijakan Privasi di footer masih mengarah ke href="#" (halaman belum dibuat).' };
    res.fe_testimoni = { status: 'MISSING', score: 0, note: 'Belum ada halaman Testimoni terpisah selain angka rating statis di beranda.' };
    res.fe_blog = { status: 'PASSED', score: 85, note: 'Halaman /blog tersedia menyajikan promo & cerita produk mochi.' };
    res.fe_promo = { status: 'PASSED', score: 86, note: 'Manajemen Promo admin & PromoPublishedNotification aktif pada tabel promos.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Fitur & halaman Wishlist pelanggan belum diimplementasikan di routes/web.php.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 88, note: 'Profil, edit akun, lupa password, dan Google OAuth login tersedia.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 86, note: 'Dashboard pelanggan (/dashboard) menampilkan ringkasan riwayat pesanan.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 85, note: 'Konfigurasi Midtrans Payment & instruksi pembayaran tersedia.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 76, note: 'Mendukung order delivery & dine-in meja via QR outlet, namun ongkir dinamis per kurir masih sederhana.' };
    res.fe_katalog_produk = { status: 'PARTIAL', score: 80, note: 'Katalog varian & Paket Box (/packages) ada, namun URL gambar http:// pada HTTPS membuat banyak thumbnail tidak tampil.' };
    res.fe_keranjang = { status: 'PASSED', score: 86, note: 'CartController mendukung tambah, update qty, & validasi stok real-time.' };
    res.fe_payment_action = { status: 'PASSED', score: 86, note: 'Integrasi Midtrans Snap & callback PaymentController lengkap.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 78, note: 'Pilihan order tipe delivery dan dine-in outlet tersedia saat checkout.' };
    res.fe_checkout = { status: 'PARTIAL', score: 78, note: 'CheckoutController memakai DB::beginTransaction & decrement stok, namun form action http:// memicu peringatan keamanan HTTPS di browser.' };
    res.erp_produk = { status: 'PASSED', score: 88, note: 'CRUD produk Laravel & manajemen Paket Box di panel admin.' };
    res.erp_pelanggan = { status: 'PASSED', score: 85, note: 'Manajemen pengguna & data pelanggan tersedia di admin.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 72, note: 'Status pesanan & pengaturan order tersedia, belum ada modul ekspedisi/resi khusus.' };
    res.erp_pembayaran = { status: 'PASSED', score: 85, note: 'Pencatatan tabel payments dan status transaksi Midtrans terhubung.' };
    res.erp_stok = { status: 'PASSED', score: 85, note: 'Monitoring produk stok menipis (<10) dan stok habis di DashboardController.' };
    res.erp_kategori = { status: 'PASSED', score: 88, note: 'CRUD Kategori Mochi (Classic, Original Series, Premium) aktif.' };
    res.erp_pesanan = { status: 'PASSED', score: 88, note: 'SalesController & OrderSettingsController mengelola status order admin.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Aturan retur baru tercantum di teks FAQ, belum ada modul transaksi RMA di Admin.' };
    res.erp_lacak_pesanan = { status: 'PARTIAL', score: 70, note: 'Status order dipantau lewat akun login, belum ada form lacak publik.' };
    res.erp_users_admin = { status: 'PASSED', score: 88, note: 'Auth Admin & User serta middleware RBAC aktif di /admin/dashboard.' };
    res.erp_pengaturan_website = { status: 'PARTIAL', score: 75, note: 'Pengaturan outlet, order settings, & user settings terpisah, CMS global terbatas.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 75, note: 'Ringkasan omzet penjualan tampil di Sales & Analytics, belum ada modul pengeluaran/laba bersih.' };
    res.erp_crm = { status: 'PASSED', score: 85, note: 'Terdapat CrmController (/admin/crm) pada backoffice Laravel.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 88, note: 'AnalyticsController menampilkan grafik pendapatan & performa penjualan.' };
    res.ux_responsif = { status: 'PASSED', score: 86, note: 'Tampilan responsif Tailwind CSS rapi pada viewport desktop dan mobile.' };
    res.ux_ui_bersih = { status: 'PARTIAL', score: 78, note: 'Tipografi pastel elegan, namun terganggu gambar produk yang pecah karena mixed content HTTP.' };
    res.ux_intuitif = { status: 'PARTIAL', score: 78, note: 'Terdapat beberapa link footer buntu (#) dan peringatan HTTPS saat submit login.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 85, note: 'Tersedia notifikasi alert, promo notification, & status login.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 86, note: 'Stok produk otomatis berkurang di dalam DB::beginTransaction saat checkout.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 75, note: 'Sinkronisasi status pesanan antar outlet dan kasir berjalan dasar.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 76, note: 'Pembayaran Midtrans memperbarui status order dan rekap omzet di Analytics.' };
    return res;
  }

  if (projectId === 'project-r5b-kelompok-7') {
    // Kelas R5B - Kelompok 7 (BGBH / Bebek Goreng Bumbu Hitam): 59 / 100 - Grade C (Update verifikasi login Pelanggan rifqialamsyah3010@gmail.com / Alamsyah910)
    const res = createBase(60, 'Audit Ulang BGBH (bgbhshop.infinityfreeapp.com): Portal Pelanggan aktif penuh, namun tanpa repo GitHub & email Admin terpisah belum disertakan.');
    res.fe_beranda = { status: 'PASSED', score: 88, note: 'Beranda kuliner Madura live rapi dengan 26/26 gambar termuat penuh (0 broken), Tentang Kami, 15 menu + harga, & Google Maps.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 85, note: 'Bagian Tentang Kami (#tentang) mengulas profil bisnis & cita rasa bumbu hitam Madura.' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 75, note: 'Alamat Cilodong Depok, jam buka Senin-Minggu 07:00-23:59, Instagram @bebekrumahan09, & Google Maps tersedia tanpa form pesan.' };
    res.fe_faq = { status: 'MISSING', score: 0, note: 'Halaman faq.php mengembalikan error 404 Not Found.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Halaman Syarat & Ketentuan (terms.php) belum tersedia.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Halaman Kebijakan Privasi (privacy.php) belum tersedia.' };
    res.fe_testimoni = { status: 'PASSED', score: 82, note: 'Section testimoni di beranda serta modul Ulasan Saya (dashboard.php?tab=ulasan) mendukung rating bintang, tag, edit/hapus, & foto/video.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Halaman blog.php mengembalikan error 404 Not Found.' };
    res.fe_promo = { status: 'MISSING', score: 0, note: 'Halaman promo.php mengembalikan error 404 Not Found (hanya terdapat kategori menu Paket Hemat).' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Halaman wishlist.php mengembalikan error 404 Not Found.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 92, note: 'Terverifikasi login Pelanggan (maulana): tab Profil Saya mendukung upload foto profil, edit data alamat/HP, & formulir Ganti Password.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 94, note: 'Tab Pesanan Saya lengkap dengan 6 filter status, detail item + add-on, tombol Batalkan, Pesan Lagi, & Beri Ulasan.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 90, note: 'Checkout menyediakan metode Bayar di Tempat (COD) serta Transfer (BCA, BRI, Mandiri, BNI, QRIS, OVO, DANA, GoPay, ShopeePay).' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 88, note: 'Alamat pengiriman default di profil plus opsi Dikirim (ongkir tetap Rp 10.000) atau Ambil Sendiri (tanpa ongkir).' };
    res.fe_katalog_produk = { status: 'PASSED', score: 94, note: 'Katalog dashboard.php lengkap dengan pencarian, filter kategori (Makanan/Minuman/Paket Hemat), stok live, & detail.php dengan 9 opsi add-on.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Halaman cart.php berfungsi penuh: ubah qty (-/+), hapus item, kosongkan keranjang, & sinkronisasi badge header.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 75, note: 'Pemilihan channel bank/e-wallet/QRIS & status MENUNGGU KONFIRMASI ADMIN berjalan, belum memakai gateway pembayaran otomatis.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 88, note: 'Dukungan COD, Pickup, & kurir (GoSend, GrabExpress, SPX Express) aktif dengan keterangan jujur simulasi ongkir tetap.' };
    res.fe_checkout = { status: 'PASSED', score: 92, note: 'Halaman checkout.php terverifikasi live: form penerima, metode kirim/kurir, pilihan bayar lengkap, catatan, ringkasan, & Buat Pesanan.' };
    res.erp_produk = { status: 'PARTIAL', score: 60, note: 'Data 15 menu + 9 add-on bersumber dari database live, namun /admin/dashboard.php tidak dapat diaudit tanpa email Admin & GitHub.' };
    res.erp_pelanggan = { status: 'PARTIAL', score: 55, note: 'Registrasi, login, dan profil pelanggan aktif, namun tabel pelanggan di panel admin belum dapat diverifikasi.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 60, note: 'Status pengiriman & mitra kurir tampak di order pelanggan, namun pengaturan admin belum dapat diaudit.' };
    res.erp_pembayaran = { status: 'PARTIAL', score: 60, note: 'Alur verifikasi transfer/COD tampak pada riwayat pesanan, namun halaman manajemen pembayaran admin belum dapat diaudit.' };
    res.erp_stok = { status: 'PARTIAL', score: 65, note: 'Stok per produk & per add-on sinkron live di katalog & detail (Stok tersedia 3-10), namun panel mutasi/low-stock admin belum dapat diaudit.' };
    res.erp_kategori = { status: 'PARTIAL', score: 65, note: 'Filter kategori Makanan, Minuman, & Paket Hemat berfungsi dinamis, namun CRUD kategori admin belum dapat diverifikasi.' };
    res.erp_pesanan = { status: 'PARTIAL', score: 60, note: 'Siklus 6 status pesanan & notifikasi aktif di sisi pelanggan, namun manajemen pesanan admin (/admin/dashboard.php) belum dapat dibuka.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ditemukan modul pengembalian/retur (RMA) di portal pelanggan.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 86, note: 'Pelacakan pengiriman terintegrasi per pesanan di tab Pesanan Saya dengan linimasa 4 tahap kurir GrabExpress (mode simulasi).' };
    res.erp_users_admin = { status: 'PARTIAL', score: 65, note: 'RBAC /admin/dashboard.php aktif memblokir anonim & role Pelanggan, namun pengelolaan user admin belum dapat diaudit tanpa kredensial Admin.' };
    res.erp_pengaturan_website = { status: 'PARTIAL', score: 45, note: 'Belum dapat diaudit karena kredensial Admin & repo GitHub belum disertakan.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 45, note: 'Belum dapat diaudit karena kredensial Admin & repo GitHub belum disertakan.' };
    res.erp_crm = { status: 'MISSING', score: 0, note: 'Belum ditemukan bukti modul CRM maupun repositori GitHub untuk diaudit.' };
    res.erp_analitik_statistik = { status: 'MISSING', score: 0, note: 'Belum dapat diverifikasi tanpa akses dashboard Admin maupun source code.' };
    res.ux_responsif = { status: 'PASSED', score: 86, note: 'Tata letak landing page, katalog, keranjang, dan checkout responsif dan rapi.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 88, note: 'Estetika kuliner maroon-emas serasi dengan dashboard bersih dan 26/26 gambar tampil sempurna.' };
    res.ux_intuitif = { status: 'PASSED', score: 86, note: 'Alur belanja dari katalog -> detail add-on -> cart.php -> checkout.php -> riwayat pesanan sangat logis.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 86, note: 'Badge keranjang, notifikasi pesanan, disclaimer simulasi tracking, & indikator stok sangat informatif.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 68, note: 'Stok produk & add-on terlihat tersinkron di storefront pelanggan, namun verifikasi mutasi admin/SQL membutuhkan akses Admin & GitHub.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 68, note: 'Status kurir & metode kirim tampil di histori pesanan pelanggan, namun pembaruan sisi admin belum dapat diuji.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 45, note: 'Total bayar & verifikasi admin terlihat pada pesanan pelanggan, namun sinkronisasi ke pembukuan keuangan admin belum dapat diaudit.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-2') {
    // Kelas R5C - Kelompok 2 (UMKM Agen AYA): 95 / 100 - Grade A
    const res = createBase(95, 'Aplikasi Web E-Commerce & ERP Agen AYA terverifikasi live penuh (agenaya.rf.gd) & repo GitHub lengkap.');
    res.fe_beranda = { status: 'PASSED', score: 96, note: 'Storefront Gas LPG & Air Mineral bersih, 22 gambar termuat 100% (0 broken), promo & produk terlaris live.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 92, note: 'Halaman customer/tentang.php menjelaskan profil usaha distribusi Agen AYA.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 94, note: 'Halaman customer/kontak.php terhubung ke API contact.php dan inbox pesan-kontak.php admin.' };
    res.fe_faq = { status: 'PASSED', score: 92, note: 'Halaman customer/faq.php tersedia untuk bantuan pemesanan galon dan tabung gas.' };
    res.fe_terms = { status: 'PASSED', score: 92, note: 'Halaman customer/syarat-ketentuan.php lengkap tersedia.' };
    res.fe_privacy = { status: 'PASSED', score: 92, note: 'Halaman customer/kebijakan-privasi.php lengkap tersedia.' };
    res.fe_testimoni = { status: 'PASSED', score: 92, note: 'Fitur customer_reviews & product_reviews aktif ditampilkan dan dimoderasi admin.' };
    res.fe_blog = { status: 'PASSED', score: 92, note: 'Halaman customer/blog.php & modul admin/blog.php terhubung ke tabel blog_posts.' };
    res.fe_promo = { status: 'PASSED', score: 95, note: 'Halaman promo.php & klaim kupon diskon (claimed_coupons + admin/kupon.php) aktif.' };
    res.fe_wishlist = { status: 'PASSED', score: 92, note: 'Tab wishlist aktif pada profil.php terhubung ke tabel wishlists.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 94, note: 'Profil, edit akun, multi-alamat (customer_addresses), dan lupa password tersedia.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 95, note: 'Halaman riwayat-pesanan.php, pesanan-saya.php, & cetak struk.php aktif.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 95, note: 'Pembayaran QRIS (qris_aya.jpeg), COD, transfer bank, & Midtrans Snap tersedia.' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 94, note: 'Pengaturan area antar toko & shipping_options dinamis via API.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 96, note: 'Katalog Gas LPG 3kg/12kg & Air Mineral Galon/Gelas aktif beserta jumlah terjual.' };
    res.fe_keranjang = { status: 'PASSED', score: 95, note: 'Keranjang customer/keranjang.php sinkron lewat api/cart.php.' };
    res.fe_payment_action = { status: 'PASSED', score: 94, note: 'Terintegrasi Midtrans API (midtrans-create & midtrans-notification webhook) serta bukti bayar manual.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 94, note: 'Dukungan COD & kurir toko pengantaran galon/LPG.' };
    res.fe_checkout = { status: 'PASSED', score: 96, note: 'Checkout memakai CSRF guard, validasi alamat & ongkir, dan PDO transaction atomik.' };
    res.erp_produk = { status: 'PASSED', score: 95, note: 'CRUD admin/produk.php aktif (10 produk aktif terverifikasi di dashboard live).' };
    res.erp_pelanggan = { status: 'PASSED', score: 94, note: 'Manajemen pelanggan & riwayat transaksi per pelanggan aktif.' };
    res.erp_pengiriman = { status: 'PASSED', score: 95, note: 'Modul admin/pengiriman.php & tabel shipping_tracking_history lengkap.' };
    res.erp_pembayaran = { status: 'PASSED', score: 95, note: 'Verifikasi pembayaran & manajemen payment_methods aktif di admin/pembayaran.php.' };
    res.erp_stok = { status: 'PASSED', score: 95, note: 'Manajemen stok + histori mutasi stock_movements di admin/stok.php.' };
    res.erp_kategori = { status: 'PASSED', score: 94, note: 'CRUD kategori produk aktif di admin/kategori.php.' };
    res.erp_pesanan = { status: 'PASSED', score: 96, note: 'Panel admin aktif dengan 55 pesanan nyata & total penjualan Rp 3.661.000.' };
    res.erp_pengembalian = { status: 'PASSED', score: 94, note: 'Alur pengajuan RMA retur & penukaran dari sisi pelanggan maupun admin lengkap.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 95, note: 'Halaman customer/lacak-pesanan.php & status-pesanan.php menampilkan timeline real-time.' };
    res.erp_users_admin = { status: 'PASSED', score: 95, note: 'Login terpisah Admin (/admin/) & Customer (/customer/) dengan prepared statements + CSRF.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 94, note: 'Modul admin/pengaturan-website.php menyimpan konfigurasi ke site_settings.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 95, note: 'Laporan Keuangan, Pembelian Supplier (supplier_expenses), & Pengeluaran Operasional lengkap.' };
    res.erp_crm = { status: 'PASSED', score: 92, note: 'Modul admin/crm.php mencatat interaksi pelanggan dan moderasi ulasan.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 94, note: 'Modul admin/analitik.php melacak kunjungan (visitor_logs) dan produk terlaris.' };
    res.ux_responsif = { status: 'PASSED', score: 94, note: 'Navigasi desktop & bottom-bar mobile responsif sangat nyaman.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 96, note: 'Visual putih-hijau segar, bersih, dengan 0 broken image pada seluruh beranda.' };
    res.ux_intuitif = { status: 'PASSED', score: 95, note: 'Kategori, pencarian instan, keranjang, dan tracking pesanan sangat intuitif.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 94, note: 'Badge counter keranjang, wishlist, notifikasi, serta pesan status login jelas.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 95, note: 'Pengurangan stok dilakukan dalam PDO beginTransaction() dan dicatat ke stock_movements.' };
    res.erp_sync_logistik = { status: 'PASSED', score: 94, note: 'Status pengiriman di admin langsung memperbarui riwayat & timeline lacak pesanan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 94, note: 'Penjualan Rp 3,66 jt dan pengeluaran operasional tercatat konsisten di laporan admin.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-3') {
    // Kelas R5C - Kelompok 3 (UMKM ChocoLush): 66 / 100 - Grade B
    const res = createBase(82, 'Audit Live & Repo ChocoLush (tokochocolush.rf.gd): Dashboard Admin aktif, namun storefront memaksa login & password memakai MD5.');
    res.fe_beranda = { status: 'PARTIAL', score: 55, note: 'Tautan user/user.php langsung mengalihkan pengunjung publik ke login.php tanpa preview toko; login pelanggan tidak disertakan.' };
    res.fe_tentang_kami = { status: 'PARTIAL', score: 75, note: 'File user/tentang_kami.php ada di kode sumber, namun terkunci di balik sesi login.' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 75, note: 'Halaman user/cs.php tersedia sebagai Customer Service terautentikasi.' };
    res.fe_faq = { status: 'PARTIAL', score: 75, note: 'File user/faq.php tersedia setelah user login.' };
    res.fe_terms = { status: 'PARTIAL', score: 75, note: 'File user/syarat_ketentuan.php tersedia di sisi user terautentikasi.' };
    res.fe_privacy = { status: 'PARTIAL', score: 75, note: 'File user/kebijakan_privasi.php tersedia di sisi user terautentikasi.' };
    res.fe_testimoni = { status: 'PARTIAL', score: 75, note: 'Terdapat tabel reviews dan user/review_produk.php, belum tampil publik.' };
    res.fe_blog = { status: 'PASSED', score: 85, note: 'Halaman blog.php (admin) & user/blog.php terhubung ke tabel blog_berita.' };
    res.fe_promo = { status: 'PASSED', score: 85, note: 'Modul promo.php (admin) & user/promo.php terhubung ke tabel promos.' };
    res.fe_wishlist = { status: 'PARTIAL', score: 75, note: 'File wishlist.php dan tambah_wishlist.php ada di /user/ dengan prepared statement.' };
    res.fe_pengaturan_akun = { status: 'PARTIAL', score: 70, note: 'edit_profil.php & ubah_password.php ada, namun autentikasi masih memakai hash MD5 rentan.' };
    res.fe_riwayat_pesanan = { status: 'PARTIAL', score: 78, note: 'Halaman user/pesanan.php & detail pesanan tersedia.' };
    res.fe_pembayaran_info = { status: 'PARTIAL', score: 75, note: 'Tersedia gambar qr.png dan konfirmasi transfer.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 75, note: 'Terdapat user/alamat.php & metode_pengiriman.php sederhana.' };
    res.fe_katalog_produk = { status: 'PARTIAL', score: 80, note: 'Katalog produk dessert kunafa/brownis lengkap di DB, sayangnya tersembunyi di balik login.' };
    res.fe_keranjang = { status: 'PARTIAL', score: 78, note: 'File user/keranjang.php tersedia di folder pelanggan.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 75, note: 'Alur upload/verifikasi transaksi transfer dilakukan di modul transaksi admin.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 72, note: 'Pilihan pengiriman dan kebijakan pengiriman tercantum di user/.' };
    res.fe_checkout = { status: 'PARTIAL', score: 72, note: 'Checkout memakai mysqli_query standar tanpa database transaction locking / CSRF token.' };
    res.erp_produk = { status: 'PASSED', score: 86, note: 'CRUD produk (produk.php, tambah_produk, edit_produk, hapus_produk) aktif live di Admin.' };
    res.erp_pelanggan = { status: 'PARTIAL', score: 50, note: 'Jumlah pelanggan (8) tampil di dashboard, belum ada halaman manajemen data pelanggan terpisah.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 65, note: 'Status pengiriman dicatat langsung di pesanan, belum ada tabel/modul pengiriman kurir terpisah.' };
    res.erp_pembayaran = { status: 'PASSED', score: 82, note: 'Modul transaksi.php tersedia mengelola pembayaran masuk di panel Admin.' };
    res.erp_stok = { status: 'PARTIAL', score: 78, note: 'Dashboard menampilkan peringatan "Perlu Restock" (mis. choco brownis stok 8), namun tanpa kartu mutasi stok.' };
    res.erp_kategori = { status: 'MISSING', score: 0, note: 'Tidak ada tabel maupun menu Manajemen Kategori terpisah di panel Admin.' };
    res.erp_pesanan = { status: 'PASSED', score: 86, note: 'Modul pesanan.php & detail_pesanan.php aktif live (30 pesanan tercatat).' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum ada modul pengembalian / retur barang di Admin maupun User.' };
    res.erp_lacak_pesanan = { status: 'PARTIAL', score: 72, note: 'Terdapat user/lacak_pesanan.php di dalam area member, belum ada pelacakan publik.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 45, note: 'Keamanan lemah: login/register memakai MD5 dan query SQL raw mysqli_query (rentan SQL Injection).' };
    res.erp_pengaturan_website = { status: 'MISSING', score: 0, note: 'Tidak ada menu pengaturan website/logo/kontak di dashboard Admin.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 82, note: 'Terdapat menu Laporan (laporan.php) dan statistik penjualan 7 hari di dashboard Admin.' };
    res.erp_crm = { status: 'PARTIAL', score: 60, note: 'Terdapat halaman Customer Service (cs.php), namun tanpa manajemen leads & histori interaksi CRM.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 75, note: 'Dashboard Admin memiliki grafik 7 hari & menu terlaris, namun tanpa pelacakan pengunjung web.' };
    res.ux_responsif = { status: 'PASSED', score: 82, note: 'Layout login pastel pink & dashboard admin tampil rapi.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 84, note: 'Tema cokelat-pastel konsisten, ikon emoji navigasi admin mudah dibaca.' };
    res.ux_intuitif = { status: 'PARTIAL', score: 65, note: 'Pengunjung pertama langsung terhalang tembok login tanpa bisa melihat produk terlebih dahulu.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 80, note: 'Kartu ringkasan statistik & status stok pada dashboard admin cukup informatif.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 70, note: 'Stok berkurang saat order tanpa row-locking SQL transaction.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 68, note: 'Perubahan status order dilakukan manual di halaman pesanan admin.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 80, note: 'Order masuk terhitung di grafik pendapatan 7 hari & halaman laporan.php.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-4') {
    // Kelas R5C - Kelompok 4 (PizzaGaza Toko Pizza): 76 / 100 - Grade B+
    const res = createBase(80, 'Audit Live & Repo PizzaGaza (pizzaagazaa.xo.je): Portal User & Admin aktif dengan CMS lengkap; catatan chat.php 403 di hosting & celah keamanan PHP Native.');
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Beranda live bersih (6/6 gambar OK, 0 broken) dengan hero pizza, menu favorit stok live, navigasi & footer lengkap.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 90, note: 'Halaman tentangkami.php lengkap memaparkan profil brand, cerita, & komitmen layanan.' };
    res.fe_kontak_kami = { status: 'PARTIAL', score: 60, note: 'Tautan email (mailto:pizzagaza@gmail.com) ada di footer, namun rute chat.php Bantuan/CS mengembalikan 403 Forbidden di InfinityFree.' };
    res.fe_faq = { status: 'PASSED', score: 85, note: 'Bagian FAQ interaktif (<details>/<summary>) tersedia di blog.php#faq.' };
    res.fe_terms = { status: 'PASSED', score: 90, note: 'Halaman syaratketentuan.php lengkap tersedia di header dan footer.' };
    res.fe_privacy = { status: 'PASSED', score: 90, note: 'Halaman kebijakanprivasi.php lengkap beserta rincian perlindungan data pengguna.' };
    res.fe_testimoni = { status: 'PASSED', score: 88, note: 'Rating bintang (1-5) & ulasan tersimpan di tabel ulasan (detail.php) serta dimoderasi via admin/edit_ulasan.php.' };
    res.fe_blog = { status: 'PASSED', score: 90, note: 'Halaman blog.php dinamis dikelola lewat CMS admin/kelola_artikel.php (upload gambar sampul & filter kategori).' };
    res.fe_promo = { status: 'PASSED', score: 88, note: 'Halaman promo.php aktif menampilkan kode voucher (PIZZAGAZA20, HEMAT15K, dll.) siap pakai di checkout.' };
    res.fe_wishlist = { status: 'PASSED', score: 88, note: 'Halaman wishlist.php berfungsi untuk menyimpan pizza favorit dan menghapusnya.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 85, note: 'Halaman profile.php & edit_profile.php aktif untuk kelola nama, HP, dan alamat pengiriman; belum tersedia form ganti password.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 92, note: 'Halaman pesanan.php aktif dengan daftar riwayat transaksi & kartu pelacakan order aktif (#62).' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 88, note: 'Pilihan COD serta Transfer Bank Mandiri, BCA, BRI, dan BNI tersedia pada halaman checkout.' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 85, note: 'Pilihan kurir instan GoSend (+Rp 15.000) & GrabExpress (+Rp 12.000) terhitung dinamis ke total belanja.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 90, note: 'Katalog menu.php (14 gambar OK) mendukung pencarian, stok live, & varian ukuran (Small/Medium/Large) di detail.php.' };
    res.fe_keranjang = { status: 'PASSED', score: 90, note: 'Alur keranjang (cart.php, add_cart.php, update_cart.php, remove_cart.php) berfungsi lengkap.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 70, note: 'Konfirmasi metode COD/Transfer berjalan, namun belum ada upload bukti bayar maupun payment gateway.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 88, note: 'Mendukung COD (Bayar di Tempat) serta kurir instan GoSend dan GrabExpress.' };
    res.fe_checkout = { status: 'PARTIAL', score: 72, note: 'Form checkout lengkap (ongkir, promo, catatan), namun checkout.php masih mempercayai input POST total_final dari klien tanpa validasi promo server-side.' };
    res.erp_produk = { status: 'PASSED', score: 86, note: 'CRUD menu di admin/menu.php, tambah_menu.php, edit_menu.php, & hapus_menu.php aktif dengan upload gambar pizza.' };
    res.erp_pelanggan = { status: 'PARTIAL', score: 62, note: 'Dashboard menampilkan total pelanggan (2) dan data pemesan di admin/pesanan.php, tanpa halaman CRUD Pelanggan terpisah.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 58, note: 'Opsi ongkir kurir tersimpan pada checkout.php & kebijakanpengiriman.php, belum ada CRUD tarif kurir di admin.' };
    res.erp_pembayaran = { status: 'PARTIAL', score: 62, note: 'Status pembayaran & status order dikelola admin, belum ada modul verifikasi bukti transfer khusus.' };
    res.erp_stok = { status: 'PARTIAL', score: 72, note: 'Stok per produk dapat diubah di edit_menu dan otomatis berkurang saat checkout, belum ada tabel mutasi stok & peringatan stok habis.' };
    res.erp_kategori = { status: 'PARTIAL', score: 55, note: 'Kategori tersedia pada modul Blog (Tips & Kuliner, Cerita Menu, Berita Toko), belum ada CRUD kategori produk pizza.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Halaman admin/pesanan.php terverifikasi live (16 pesanan, update status Pending/Diproses/Dikirim/Selesai/Batal memakai prepared statement).' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 40, note: 'Tersedia halaman kebijakanpembatalan.php & status Batal di admin, belum ada modul pengajuan retur/refund (RMA).' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 88, note: 'Halaman pesanan.php menyajikan pelacakan visual 4 tahap (Diterima -> Dipanggang -> Diantar -> Selesai).' };
    res.erp_users_admin = { status: 'PARTIAL', score: 68, note: 'RBAC memisahkan role admin & pelanggan, namun login.php masih menyertakan fallback MD5 lama & belum ada manajemen user di admin.' };
    res.erp_pengaturan_website = { status: 'PARTIAL', score: 45, note: 'CMS Blog & Ulasan aktif di admin, belum ada panel pengaturan logo/favicon/identitas toko terpusat.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 86, note: 'Halaman admin/laporan_penjualan.php lengkap dengan filter tanggal/status, total pendapatan, ekspor Excel (.xls), & cetak PDF.' };
    res.erp_crm = { status: 'MISSING', score: 0, note: 'Rute admin/chat.php mengembalikan 403 Forbidden di InfinityFree dan belum ada manajemen leads/segmentasi CRM.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 78, note: 'Dashboard Admin memiliki kartu KPI (Rp 553.000, 16 pesanan), grafik Chart.js 7 hari, menu populer, & statistik rating; tanpa analitik kunjungan web.' };
    res.ux_responsif = { status: 'PASSED', score: 88, note: 'Tata letak storefront dan admin panel dengan sidebar gelap responsif dan modern.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 90, note: 'Estetika merah-putih kuliner konsisten, 0 gambar rusak di beranda, & kartu menu rapi.' };
    res.ux_intuitif = { status: 'PASSED', score: 86, note: 'Navigasi katalog, varian ukuran pizza, promo voucher, dan pelacakan 4 tahap sangat jelas.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 86, note: 'Kalkulasi subtotal/ongkir/diskon real-time di checkout serta progres status di pesanan.php sangat informatif.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 82, note: 'Checkout mengurangi stok di tabel menu (stok >= $jumlah), walau belum memakai SQL transaction.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 78, note: 'Update status dari admin/pesanan.php langsung memperbarui tracker 4 tahap di pesanan.php pelanggan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 85, note: 'Setiap order otomatis teragregasi ke KPI pendapatan dashboard, grafik Chart.js 7 hari, dan ekspor laporan_penjualan.php.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-5') {
    // Kelas R5C - Kelompok 5 (NERF Toko Bangunan): 62 / 100 - Grade C
    const res = createBase(78, 'Audit Live & Repo NERF (nerf.xo.je): Repo PHP/SQL lengkap, namun koneksi DB beranda live error ke localhost XAMPP & password Admin gagal.');
    res.fe_beranda = { status: 'PARTIAL', score: 45, note: 'Root URL langsung redirect ke masuk.php; setelah user login ke beranda.php muncul tag rusak (\';">) serta error "Database belum terhubung" (db_opsional masih localhost).' };
    res.fe_tentang_kami = { status: 'PARTIAL', score: 70, note: 'Terdapat info singkat perusahaan di beranda/CS, belum berdiri sebagai halaman profil khusus.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 82, note: 'Halaman customer-service.php tersedia dengan form keluhan/pesan.' };
    res.fe_faq = { status: 'PASSED', score: 82, note: 'Tautan menu FAQ tersedia di navigasi beranda dan tabel faq di SQL.' };
    res.fe_terms = { status: 'PASSED', score: 82, note: 'Terdapat halaman syarat-ketentuan dengan stylesheet syarat-ketentuan.css.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Tidak ada halaman Kebijakan Privasi terpisah pada navigasi maupun root repo.' };
    res.fe_testimoni = { status: 'PASSED', score: 82, note: 'Halaman Testimoni & Tulis Testimoni tersedia terhubung ke tabel testimoni.' };
    res.fe_blog = { status: 'PASSED', score: 82, note: 'Halaman artikel.php lengkap beserta tabel artikel dan migrasi SEO.' };
    res.fe_promo = { status: 'MISSING', score: 0, note: 'Tidak ditemukan halaman Promo/Voucher khusus di menu pelanggan maupun tabel SQL.' };
    res.fe_wishlist = { status: 'PARTIAL', score: 75, note: 'Tabel wishlist tersedia di schema SQL, namun belum terverifikasi tampil di live karena error DB beranda.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 82, note: 'Terdapat pengaturan-logic.php, lupa-sandi-logic.php, & preferensi_notifikasi.' };
    res.fe_riwayat_pesanan = { status: 'PARTIAL', score: 68, note: 'Menu Pesanan Saya & tabel riwayat_status_pesanan ada di repo, terkendala DB beranda di hosting.' };
    res.fe_pembayaran_info = { status: 'PARTIAL', score: 65, note: 'Tabel pembayaran & alur info pembayaran ada di checkout, belum terverifikasi end-to-end.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 68, note: 'Multi-alamat (alamat_pelanggan) & tabel ongkir tersedia di kode sumber.' };
    res.fe_katalog_produk = { status: 'PARTIAL', score: 45, note: 'Query katalog ada di repo, namun di hosting live nerf.xo.je menampilkan "Data produk tidak dapat dimuat" karena db_opsional() gagal.' };
    res.fe_keranjang = { status: 'PARTIAL', score: 65, note: 'Logika keranjang.php rapi dengan prepared statement, terhambat db error di live beranda.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 65, note: 'Form konfirmasi pembayaran tersedia di alur checkout kode sumber.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 65, note: 'Skema pengiriman material bangunan & opsi ongkir tersedia di kode.' };
    res.fe_checkout = { status: 'PARTIAL', score: 68, note: 'config/fungsi/checkout.php menerapkan begin_transaction(), tetapi tidak dapat dipicu dari katalog live yang gagal muat.' };
    res.erp_produk = { status: 'PARTIAL', score: 65, note: 'Kode admin/produk.php + opsi varian ada, gagal diaudit live karena login Admin/Admin123 ditolak ("Password salah").' };
    res.erp_pelanggan = { status: 'PARTIAL', score: 65, note: 'Halaman admin/pelanggan.php tersedia di repo namun panel admin live tidak bisa dimasuki.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 65, note: 'Terdapat tabel pengiriman & tracking di SQL, admin live gagal diakses.' };
    res.erp_pembayaran = { status: 'PARTIAL', score: 65, note: 'Modul pembayaran di admin/pesanan.php tersedia di kode namun terkunci.' };
    res.erp_stok = { status: 'PARTIAL', score: 68, note: 'Dashboard admin/index.php mendukung stok_minimum & admin/stok.php di kode.' };
    res.erp_kategori = { status: 'PARTIAL', score: 60, note: 'Kode admin/kategori.php tersedia, pada live beranda gagal tampil akibat db_opsional.' };
    res.erp_pesanan = { status: 'PARTIAL', score: 65, note: 'Kode admin/pesanan.php ada, tidak dapat diuji live karena password Admin salah.' };
    res.erp_pengembalian = { status: 'PARTIAL', score: 62, note: 'Tabel retur ada di SQL, namun verifikasi UI admin terhambat gagal login.' };
    res.erp_lacak_pesanan = { status: 'PARTIAL', score: 65, note: 'Migrasi tracking_pengiriman & riwayat_status_pesanan tersedia di kode.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 60, note: 'Kode memakai password_hash/prepared statement, tetapi akun demo Admin/Admin123 gagal masuk di live hosting.' };
    res.erp_pengaturan_website = { status: 'PARTIAL', score: 62, note: 'Tabel pengaturan tersedia di SQL namun admin panel belum dapat dimasuki.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 65, note: 'Kode admin/keuangan.php & tabel pengeluaran tersedia di repositori.' };
    res.erp_crm = { status: 'PARTIAL', score: 65, note: 'Kode admin/crm.php dengan tabel leads & interaksi lengkap di repositori.' };
    res.erp_analitik_statistik = { status: 'PARTIAL', score: 65, note: 'Kode admin/analitik.php & tabel kunjungan ada di repositori.' };
    res.ux_responsif = { status: 'PASSED', score: 80, note: 'Halaman login & tata letak CSS biru navy terlihat profesional dan responsif.' };
    res.ux_ui_bersih = { status: 'PARTIAL', score: 50, note: 'Pada beranda live terdapat artefak karakter \';"> serta pesan warning database XAMPP.' };
    res.ux_intuitif = { status: 'PARTIAL', score: 55, note: 'Pengunjung tidak bisa melihat katalog sebelum login dan kategori di beranda kosong.' };
    res.ux_informasi_jelas = { status: 'PARTIAL', score: 55, note: 'Menampilkan pesan error koneksi database localhost ke pengguna akhir.' };
    res.erp_sync_inventaris = { status: 'PARTIAL', score: 65, note: 'Di kode checkout.php sudah memakai begin_transaction pengurangan stok, tetapi perlu sinkronisasi konfigurasi DB hosting.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 62, note: 'Terimplementasi pada migrasi 2026_tracking_pengiriman.sql di repo.' };
    res.erp_sync_keuangan = { status: 'PARTIAL', score: 62, note: 'Terimplementasi pada admin/keuangan.php & tabel pengeluaran di repo.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-7') {
    // Kelas R5C - Kelompok 7 (UMKM ATK & Alat Jahit Ranita Jaya): 83 / 100 - Grade B+
    const res = createBase(86, 'Audit Live & Repo Ranita Jaya (anita-aya-ahit-ab701b.subhub.tr): Enterprise PHP Native ERP + Xendit QRIS Webhook + Multi-Rack & PO Supplier.');
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Beranda storefront Ranita Jaya rapi (4/4 gambar OK) dengan carousel banner toko, CTA katalog, dan shortcut login.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 88, note: 'Halaman pelanggan/pages/tentang.php menjelaskan profil usaha UMKM ATK & alat jahit.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 86, note: 'Tersedia pelanggan/pages/lokasi.php (alamat Kramat Jati, jam buka, WhatsApp, & Google Maps) serta Pusat Bantuan live chat.' };
    res.fe_faq = { status: 'PARTIAL', score: 75, note: 'Bantuan interaktif berbasis asisten toko & 4 kategori topik tersedia di pusat_bantuan.php, belum berbentuk halaman FAQ statis.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Belum ditemukan halaman Syarat dan Ketentuan.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Belum ditemukan halaman Kebijakan Privasi.' };
    res.fe_testimoni = { status: 'PASSED', score: 88, note: 'Fitur rating & ulasan di detail_produk.php memvalidasi hanya pembeli produk yang dapat memberi ulasan.' };
    res.fe_blog = { status: 'MISSING', score: 0, note: 'Modul Blog/Artikel berita tidak tersedia.' };
    res.fe_promo = { status: 'PARTIAL', score: 78, note: 'Sistem Voucher & Promo dikelola Admin (/admin/voucher/) dan dapat diklaim saat checkout, belum ada halaman daftar Promo publik.' };
    res.fe_wishlist = { status: 'PASSED', score: 90, note: 'Halaman pelanggan/user/favorit.php aktif (4 produk favorit tersimpan, Tambah Keranjang, Hapus Favorit).' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 94, note: 'Profil + upload foto (CSRF token), ubah_password.php, lupa_password.php, dan reset_password.php dengan SQL transaction.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 94, note: 'Halaman pesanan.php & detail_pesanan.php menampilkan histori order lengkap (mis. PS-20261201200057-33).' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 92, note: 'Pembayaran QRIS terintegrasi Xendit API (config/xendit_gateway.php) serta halaman status & simulasi sandbox.' };
    res.fe_pengaturan_pengiriman = { status: 'PARTIAL', score: 74, note: 'Mengadopsi model Pickup di Toko & lokasi rak toko, belum menyediakan kalkulator ongkir multi-kurir.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 88, note: 'Katalog ATK & Alat Jahit mendukung pencarian, pilihan varian stok per SKU; catatan minor 10 gambar katalog awal lambat muat di subhub.tr.' };
    res.fe_keranjang = { status: 'PASSED', score: 92, note: 'Keranjang mendukung produk tunggal & varian produk (keranjang & keranjang_varian) plus update jumlah.' };
    res.fe_payment_action = { status: 'PASSED', score: 95, note: 'Integrasi nyata Xendit QRIS + webhook xendit-webhook.php dengan hash_equals X-CALLBACK-TOKEN & FOR UPDATE.' };
    res.fe_delivery_cod = { status: 'PARTIAL', score: 74, note: 'Berfokus pada skema Pickup di Toko tanpa opsi COD/kurir antarkota.' };
    res.fe_checkout = { status: 'PASSED', score: 94, note: 'Checkout 3 langkah terverifikasi: mendukung mode Beli Sekarang & Keranjang serta validasi voucher.' };
    res.erp_produk = { status: 'PASSED', score: 96, note: 'CRUD admin/produk/ sangat lengkap: multi-varian, multi-gambar varian, satuan, berat, dan gambar.' };
    res.erp_pelanggan = { status: 'PASSED', score: 90, note: 'Modul manajemen data pelanggan aktif di admin/pelanggan/index.php.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 72, note: 'Pengelolaan pengambilan pesanan (Pickup) & lokasi rak gudang aktif di admin/lokasi/, tanpa modul kurir pihak ketiga.' };
    res.erp_pembayaran = { status: 'PASSED', score: 94, note: 'Tabel pembayaran_xendit & webhook otomatis mencatat status SUCCEEDED/FAILED/EXPIRED/CANCELED dan waktu bayar.' };
    res.erp_stok = { status: 'PASSED', score: 96, note: 'Manajemen stok per rak (lokasi_rak), batas stok_minimum (alert), transaksi adjustment, Purchase Order, & supplier lengkap.' };
    res.erp_kategori = { status: 'PASSED', score: 92, note: 'Modul CRUD kategori ATK & Alat Jahit aktif di admin/kategori/.' };
    res.erp_pesanan = { status: 'PASSED', score: 94, note: 'Panel admin/pesanan/ menampilkan daftar pesanan live (PS-20261201200057-33) dengan update status terlog.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Xendit webhook mengembalikan stok saat gagal/expired, namun belum ada modul pengajuan retur barang (RMA).' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 90, note: 'Pelanggan memantau status pesanan & pengambilan real-time di pesanan.php dan detail_pesanan.php.' };
    res.erp_users_admin = { status: 'PASSED', score: 96, note: 'RBAC hak_akses.php multi-role (Owner/Admin), password_hash, manajemen admin, & jejak audit admin_log_aktivitas lengkap.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 92, note: 'Halaman admin/pengaturan.php + admin/banner/ mengelola profil toko & banner carousel dari DB pengaturan_toko.' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 95, note: 'Laporan Penjualan, Pembelian, Stok, Produk Terlaris lengkap serta ekspor PDF profesional via DomPDF (export_pdf.php).' };
    res.erp_crm = { status: 'PASSED', score: 88, note: 'Sistem antrean & chat Customer Service live (admin/cs/, cs_chat, cs_message, & chat_pesanan).' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 92, note: 'Dashboard menampilkan KPI (12 produk, 691 stok, omzet Rp 125.000), grafik omzet 6 rentang waktu, & laporan produk terlaris.' };
    res.ux_responsif = { status: 'PASSED', score: 88, note: 'Tampilan storefront minimalis bersih dan admin panel ERP terstruktur dengan meta viewport responsif.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 86, note: 'Tata letak konsisten; catatan minor sempat terjadi blip 502 sesaat di subhub.tr & 10 gambar katalog awal lambat muat.' };
    res.ux_intuitif = { status: 'PASSED', score: 90, note: 'Alur pemilihan varian sebelum keranjang, step checkout 3 langkah, & sidebar ERP sangat jelas.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 90, note: 'Notifikasi validasi ulasan pembeli, stok tersinkron, & status pembayaran QRIS informatif.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 96, note: 'Stok varian/induk dikelola transaksional (mysqli_begin_transaction) pada PO Pembelian, Checkout, Update Stok, & rollback Webhook Xendit.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 80, note: 'Status Pickup di Toko dan penempatan Lokasi/Rak gudang tersinkron rapi dari admin ke halaman pesanan pelanggan.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 95, note: 'Penjualan (pesanan & Xendit) dan Pembelian (admin/pembelian) otomatis teragregasi ke laporan omzet & PDF.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-8') {
    // Kelas R5C - Kelompok 8 (UD Sri Tani Rejeki): 77 / 100 - Grade B+
    const res = createBase(86, 'Audit Live UD Sri Tani Rejeki (2015sritanirejeki.rf.gd): Live berjalan rapi & 0 broken image, namun repo GitHub masih berupa arsip .zip versi lama.');
    res.fe_beranda = { status: 'PASSED', score: 92, note: 'Beranda pertanian hijau bersih, sidebar rapi, kategori Benih/Pupuk/Polybag aktif dengan 10/10 gambar normal.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 88, note: 'Profil Perusahaan "Mitra Petani untuk Hasil Panen yang Lebih Baik" terintegrasi di beranda.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 85, note: 'Navigasi Kontak Kami (#kontak) beserta profil toko pertanian tersedia.' };
    res.fe_faq = { status: 'PASSED', score: 86, note: 'Halaman faq.php aktif tersedia pada menu utama dan sidebar admin.' };
    res.fe_terms = { status: 'MISSING', score: 0, note: 'Tidak ditemukan tautan halaman Syarat dan Ketentuan.' };
    res.fe_privacy = { status: 'MISSING', score: 0, note: 'Tidak ditemukan tautan halaman Kebijakan Privasi.' };
    res.fe_testimoni = { status: 'PASSED', score: 86, note: 'Bagian Ulasan Pelanggan & manajemen Ulasan & Rating aktif di sistem.' };
    res.fe_blog = { status: 'PASSED', score: 86, note: 'Menu Blog & Berita (blog.php) aktif baik di storefront maupun panel admin.' };
    res.fe_promo = { status: 'PASSED', score: 88, note: 'Halaman promo.php dan modul admin Promo & Diskon tersedia.' };
    res.fe_wishlist = { status: 'MISSING', score: 0, note: 'Belum ditemukan halaman/tombol Wishlist pada navigasi pelanggan.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 88, note: 'Halaman profile.php pelanggan & admin/profile.php tersedia.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 90, note: 'Menu Pesanan Saya (orders.php & order_detail.php) berfungsi dengan data pesanan nyata.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 85, note: 'Informasi bayar di toko saat ambil atau transfer bank tertera jelas.' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 86, note: 'Mendukung opsi Pick Up toko atau Antar ke Alamat (mis. JNE) pada form checkout.' };
    res.fe_katalog_produk = { status: 'PASSED', score: 90, note: 'Katalog benih, herbisida, insektisida, polybag, & pupuk lengkap dengan harga dan stok.' };
    res.fe_keranjang = { status: 'PASSED', score: 88, note: 'Halaman cart.php & tombol keranjang header aktif.' };
    res.fe_payment_action = { status: 'PARTIAL', score: 78, note: 'Konfirmasi pembayaran masih manual menunggu pengecekan admin.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 85, note: 'Opsi ambil di toko (Pick Up / bayar di tempat) tersedia.' };
    res.fe_checkout = { status: 'PASSED', score: 90, note: 'Checkout memakai PDO beginTransaction() dan SELECT stock ... FOR UPDATE pada produk.' };
    res.erp_produk = { status: 'PASSED', score: 90, note: 'Modul Kelola Produk (12 produk terdaftar) aktif di Dashboard Admin.' };
    res.erp_pelanggan = { status: 'PASSED', score: 86, note: 'Menu Data Pelanggan aktif di sidebar Admin.' };
    res.erp_pengiriman = { status: 'PARTIAL', score: 78, note: 'Metode pengiriman JNE/Ambil tercatat di pesanan admin, belum ada modul ekspedisi terpisah.' };
    res.erp_pembayaran = { status: 'PARTIAL', score: 78, note: 'Status pembayaran dikelola langsung dalam Kelola Pesanan.' };
    res.erp_stok = { status: 'PASSED', score: 90, note: 'Tersedia Manajemen Stok & menu Supplier Barang Masuk di panel Admin.' };
    res.erp_kategori = { status: 'PASSED', score: 88, note: 'Menu Kategori Produk aktif di Admin.' };
    res.erp_pesanan = { status: 'PASSED', score: 90, note: 'Kelola Pesanan menampilkan pesanan nyata (mis. INV-20261203081959-76) & omzet Rp 430.000.' };
    res.erp_pengembalian = { status: 'MISSING', score: 0, note: 'Belum tersedia modul Pengembalian & Penukaran (RMA) pada sidebar Admin.' };
    res.erp_lacak_pesanan = { status: 'PARTIAL', score: 75, note: 'Status pengiriman dipantau di halaman Pesanan Saya setelah login.' };
    res.erp_users_admin = { status: 'PARTIAL', score: 65, note: 'Akun adel@gmail.com & admin@sritani.com aktif, namun SQL di repo masih mengandung MD5 dan file hanya diunggah sebagai .zip.' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 85, note: 'Menu Landing Page & Profil tersedia untuk ubah konten website di Admin.' };
    res.erp_laporan_keuangan = { status: 'PARTIAL', score: 80, note: 'Menu Laporan Penjualan tersedia di Admin, belum mencakup rincian beban pengeluaran.' };
    res.erp_crm = { status: 'MISSING', score: 0, note: 'Belum ditemukan modul CRM (Leads & Riwayat Interaksi) di panel Admin.' };
    res.erp_analitik_statistik = { status: 'MISSING', score: 0, note: 'Belum ditemukan modul Analitik Pengunjung & grafik statistik di Admin.' };
    res.ux_responsif = { status: 'PASSED', score: 90, note: 'Sidebar navigasi & grid produk responsif nyaman digunakan.' };
    res.ux_ui_bersih = { status: 'PASSED', score: 92, note: 'UI hijau-putih pertanian sangat bersih, kontras baik, & 0 broken images.' };
    res.ux_intuitif = { status: 'PASSED', score: 90, note: 'Pencarian produk, filter kategori, dan alur belanja sangat mudah dipahami.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 88, note: 'Terdapat badge notifikasi dan status stok transparan di tiap produk.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 90, note: 'Stok berkurang secara atomik via FOR UPDATE dan terhubung modul Supplier Barang Masuk.' };
    res.erp_sync_logistik = { status: 'PARTIAL', score: 78, note: 'Update status kurir pada Kelola Pesanan langsung tampil di riwayat user.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 85, note: 'Total pendapatan pesanan selesai (Rp 430.000) otomatis terakumulasi di dashboard admin.' };
    return res;
  }

  if (projectId === 'project-r5c-kelompok-9') {
    // Kelas R5C - Kelompok 9 (Apotek Premysis Medika): 94 / 100 - Grade A
    const res = createBase(96, 'Audit Live & Repo Apotek Premysis Medika (yon.page.gd): Arsitektur Laravel 12 + React Inertia enterprise dengan 81 automated tests, namun gambar /storage gagal muat di InfinityFree.');
    res.fe_beranda = { status: 'PARTIAL', score: 82, note: 'Storefront React+Tailwind elegan dengan status Apoteker 24/7, namun 10/10 aset gambar (/logo_klinik2.png & /storage/products) broken di InfinityFree.' };
    res.fe_tentang_kami = { status: 'PASSED', score: 96, note: 'Rute /tentang-kami lengkap memaparkan profil & izin apotek.' };
    res.fe_kontak_kami = { status: 'PASSED', score: 96, note: 'Rute /kontak lengkap dengan throttle anti-spam terhubung ke admin pesan kontak.' };
    res.fe_faq = { status: 'PASSED', score: 96, note: 'Rute /faq dinamis dikelola lewat CMS AdminContentController.' };
    res.fe_terms = { status: 'PASSED', score: 96, note: 'Rute /syarat-ketentuan lengkap tersedia.' };
    res.fe_privacy = { status: 'PASSED', score: 96, note: 'Rute /kebijakan-privasi lengkap tersedia.' };
    res.fe_testimoni = { status: 'PASSED', score: 96, note: 'Rute /testimoni aktif dengan moderasi toggle oleh admin.' };
    res.fe_blog = { status: 'PASSED', score: 96, note: 'Rute /blog & detail artikel kesehatan dikelola dinamis oleh CMS Admin.' };
    res.fe_promo = { status: 'PASSED', score: 96, note: 'Rute /promo & kode diskon voucher aktif.' };
    res.fe_wishlist = { status: 'PASSED', score: 96, note: 'Rute /wishlist interaktif berbasis database model Wishlist.' };
    res.fe_pengaturan_akun = { status: 'PASSED', score: 98, note: 'Laravel Fortify, 2FA, Passkeys WebAuthn, Google OAuth, serta daftar resep (/akun/resep) aktif.' };
    res.fe_riwayat_pesanan = { status: 'PASSED', score: 96, note: 'Portal /akun/pesanan lengkap dengan timeline pengiriman, pembatalan, & konfirmasi terima.' };
    res.fe_pembayaran_info = { status: 'PASSED', score: 96, note: 'Mendukung Midtrans Snap, Transfer Manual, & Bayar di Tempat (COD).' };
    res.fe_pengaturan_pengiriman = { status: 'PASSED', score: 96, note: 'Buku multi-alamat (/alamat) & hitung tarif ongkir real-time via Biteship API.' };
    res.fe_katalog_produk = { status: 'PARTIAL', score: 85, note: 'Katalog obat bebas/resep + dosis & BPOM lengkap, namun thumbnail /storage/products perlu symlink storage di hosting.' };
    res.fe_keranjang = { status: 'PASSED', score: 96, note: 'Keranjang /keranjang validasi stok real-time & penanda obat wajib resep.' };
    res.fe_payment_action = { status: 'PASSED', score: 96, note: 'Midtrans Snap + Webhook MidtransWebhookController & verifikasi bukti bayar.' };
    res.fe_delivery_cod = { status: 'PASSED', score: 96, note: 'Opsi kurir instan Biteship & COD dengan konfirmasi penerimaan uang admin.' };
    res.fe_checkout = { status: 'PASSED', score: 98, note: 'CheckoutService transaksional dengan unggah resep dokter untuk obat keras.' };
    res.erp_produk = { status: 'PASSED', score: 96, note: 'CRUD master obat lengkap dengan klasifikasi DrugClass & harga beli/jual.' };
    res.erp_pelanggan = { status: 'PASSED', score: 96, note: 'Daftar pelanggan & profil detail riwayat transaksi di AdminCustomerController.' };
    res.erp_pengiriman = { status: 'PASSED', score: 98, note: 'Terintegrasi Biteship API, webhook resi otomatis, & log ShipmentTrackingEvent.' };
    res.erp_pembayaran = { status: 'PASSED', score: 96, note: 'Rekonsiliasi Midtrans, konfirmasi manual transfer, & pencatatan COD.' };
    res.erp_stok = { status: 'PASSED', score: 98, note: 'Inventori FEFO per Batch (ProductBatch) & tanggal kedaluwarsa, Purchase Order Supplier, serta StockMovement audit trail.' };
    res.erp_kategori = { status: 'PASSED', score: 95, note: 'CRUD kategori obat farmasi terstruktur rapi.' };
    res.erp_pesanan = { status: 'PASSED', score: 98, note: 'Manajemen 135 pesanan & workflow Verifikasi Resep oleh role Apoteker teruji live.' };
    res.erp_pengembalian = { status: 'PASSED', score: 96, note: 'Alur RMA pelanggan -> approve/reject admin -> pemulihan stok & jurnal refund otomatis.' };
    res.erp_lacak_pesanan = { status: 'PASSED', score: 96, note: 'Rute /lacak-pesanan publik beserta timeline webhook kurir.' };
    res.erp_users_admin = { status: 'PASSED', score: 98, note: 'RBAC ketat teruji live: Admin (/admin KPI), Apoteker (/admin/pesanan -> 403 di /admin), User (storefront).' };
    res.erp_pengaturan_website = { status: 'PASSED', score: 96, note: 'Pengaturan identitas apotek plus CMS penuh (FAQ, Blog, Promo, Testimoni, Pesan).' };
    res.erp_laporan_keuangan = { status: 'PASSED', score: 98, note: 'Jurnal pemasukan/pengeluaran, laba kotor & bersih, plus ekspor CSV lengkap.' };
    res.erp_crm = { status: 'PASSED', score: 96, note: 'Manajemen CRM Leads, pipeline status, & log interaksi WhatsApp/Telepon/Email.' };
    res.erp_analitik_statistik = { status: 'PASSED', score: 96, note: 'Grafik tren 14 hari Recharts, 5 obat terlaris, & pelacakan PageVisit pengunjung.' };
    res.ux_responsif = { status: 'PASSED', score: 95, note: 'TailwindCSS 4 + React 19 + Inertia.js responsif dan mulus tanpa full reload.' };
    res.ux_ui_bersih = { status: 'PARTIAL', score: 85, note: 'Desain antarmuka farmasi modern sangat rapi, hanya berkurang oleh symlink gambar /storage di hosting.' };
    res.ux_intuitif = { status: 'PASSED', score: 96, note: 'Pemisahan jelas antara obat bebas vs obat wajib resep dokter sangat membantu pasien.' };
    res.ux_informasi_jelas = { status: 'PASSED', score: 96, note: 'Status standby apoteker, toast feedback, dan tracking timeline sangat transparan.' };
    res.erp_sync_inventaris = { status: 'PASSED', score: 98, note: 'Seluruh mutasi stok checkout/PO/retur berjalan dalam DB::transaction + lockForUpdate().' };
    res.erp_sync_logistik = { status: 'PASSED', score: 98, note: 'Webhook Biteship otomatis memperbarui status pengiriman ke tabel shipments & tracking events.' };
    res.erp_sync_keuangan = { status: 'PASSED', score: 98, note: 'FinanceService otomatis membukukan transaksi Midtrans/COD/PO/Retur ke jurnal keuangan.' };
    return res;
  }

  return generateRubricScores({ domain: domain || 'E-Commerce ERP' });
}

// Helper: Generator Analisis Deteksi Pemanfaatan AI & Bimbingan Pedagogis Dosen Faik Bajsair
export function generateDefaultAiAudit(project = {}) {
  const name = project.projectName || 'Aplikasi E-Commerce ERP';
  const group = project.groupNumber || project.studentName || 'Kelompok Mahasiswa';
  const framework = project.framework || 'PHP Native & MySQL';

  return {
    overallPercentage: project.aiPercentage || 78,
    classification: 'Dominan Dibantu AI (High AI-Assisted, 75% - 85%)',
    summaryAnalysis: `Aplikasi ${name} yang dikembangkan oleh ${group} menunjukkan indikasi kuat pemanfaatan asisten generative AI (seperti ChatGPT, Claude, Cursor, v0, atau GitHub Copilot) pada penulisan struktur boilerplate kode, tata letak antarmuka responsif, dan logika dasar CRUD. Pemanfaatan AI ini sangat membantu mempercepat delivery proyek, namun menyisakan pekerjaan rumah penting bagi mahasiswa untuk menguasai pemahaman fundamental alur kerja kode secara mandiri.`,
    featureBreakdown: [
      {
        feature: 'Desain Antarmuka, Layout CSS & Komponen Visual',
        aiPercentage: 85,
        indicator: 'Penggunaan variabel palet warna CSS modern (:root), reset styling, layout card flexbox/grid, serta pola penamaan class yang sangat rapi dan konsisten melebihi kebiasaan penulisan manual mahasiswa semester 5.',
        whatAiDid: 'Menyusun seluruh struktur tampilan halaman, estetika tematik visual, hero banner, dan adaptasi responsive multi-device.'
      },
      {
        feature: 'Modul Autentikasi, Login Guard & Manajemen Sesi',
        aiPercentage: 80,
        indicator: 'Alur penanganan $_SESSION dan percabangan role user/admin mengikuti struktur template generik AI tanpa proteksi token CSRF atau mekanisme rate-limiting brute-force.',
        whatAiDid: 'Membuat form login, hashing password dasar, pemisahan hak akses admin vs user, dan script redirect halaman.'
      },
      {
        feature: 'Katalog Produk & State Keranjang Belanja (Cart)',
        aiPercentage: 75,
        indicator: 'Logika manipulasi DOM keranjang, kalkulasi subtotal, dan struktur fungsi JavaScript baku dengan penamaan fungsi camelCase deskriptif khas AI generator.',
        whatAiDid: 'Membangun fungsionalitas penambahan item ke cart, update kuantitas, kalkulasi total harga, dan trigger checkout.'
      },
      {
        feature: 'Backoffice ERP, Manajemen Inventori & CRUD Pesanan',
        aiPercentage: 70,
        indicator: 'Query SQL CRUD terstruktur rapi namun belum menggunakan database transaction lock (ACID) untuk mencegah race condition pengurangan stok bersamaan.',
        whatAiDid: 'Menyediakan tabel dashboard admin, pembaruan status pesanan, dan form penambahan produk baru.'
      },
      {
        feature: 'Skema Database Relasional & Migrasi DDL',
        aiPercentage: 75,
        indicator: 'Normalisasi tabel MySQL standar konvensi AI (users, products, orders, order_items) dengan foreign key dan dummy seed data generik.',
        whatAiDid: 'Menyusun skema database awal, relasi antar entitas, dan struktur kolom master data.'
      }
    ],
    dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Biarlah AI sudah mewakili kalian dalam mempercepat pengerjaan fiturnya saat ini, namun tugas utama kalian sebagai calon Sarjana Sistem Informasi adalah mampu belajar dan menguasai bagaimana cara AI tersebut menyusun dan menyelesaikan setiap fitur tersebut.',
    homeworkScope: [
      {
        topic: 'Mekanisme Autentikasi, Session, & Proteksi Role-Based Access Control (RBAC)',
        description: 'Pelajari secara mendalam bagaimana session disimpan di server, kenapa password harus di-hash (misal: password_hash & password_verify), serta bagaimana mencegah bypass URL admin.',
        guidingQuestions: 'Jika seseorang mengetik langsung URL /admin/dashboard tanpa login, baris kode mana yang menolaknya? Bagaimana session ID diamankan dari pembajakan (session hijacking)?'
      },
      {
        topic: 'Alur Data Checkout ke Database (Relasi One-to-Many & Transaksi ACID)',
        description: 'Pahami bagaimana satu transaksi checkout memecah data ke tabel pesanan (header) dan tabel detail_pesanan (items) secara atomik.',
        guidingQuestions: 'Apa yang terjadi jika koneksi terputus saat pesanan utama tersimpan tetapi rincian item pesanan gagal tersimpan? Mengapa kita membutuhkan Database Transaction (COMMIT / ROLLBACK)?'
      },
      {
        topic: 'Logika Sinkronisasi Inventaris Otomatis (Slide 6 ERP)',
        description: 'Pahami logika decrement stok saat pelanggan berhasil melakukan checkout atau pembayaran disetujui admin.',
        guidingQuestions: 'Di file mana pengurangan kolom `stock` terjadi? Bagaimana cara mencegah stok bernilai negatif jika 2 pengguna membeli stok terakhir pada detik yang sama?'
      },
      {
        topic: 'Kemampuan Tracing, Debugging & Code Literacy Mandiri',
        description: 'Mahasiswa wajib mampu membaca setiap fungsi dan baris kode tanpa ketergantungan pada prompt AI, sehingga siap saat ditanya detail implementasi saat sidang KP.',
        guidingQuestions: 'Dapatkah kamu menjelaskan alur data dari form HTML hingga dieksekusi di database di papan tulis tanpa membuka ChatGPT/Cursor?'
      }
    ]
  };
}

// Helper: Generator Penilaian Deskriptif Resmi Dosen Penguji Faik Bajsair, S.Kom., M.Kom.
export function generateDefaultDescriptiveEvaluation(project = {}) {
  const name = project.projectName || 'Aplikasi E-Commerce Model ERP';
  const group = project.groupNumber || project.studentName || 'Kelompok Kerja Praktik';
  const hosting = project.hostingPlatform || 'Cloud Hosting';

  return {
    evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
    prodi: 'Program Studi Sistem Informasi',
    academicRole: 'Dosen Penguji / Academic Quality Analyst',
    executiveSummary: `Proyek "${name}" yang diajukan oleh ${group} dinilai telah berhasil merealisasikan prototipe fungsional aplikasi berbasis web yang memadukan storefront E-Commerce dan backoffice ERP sederhana. Implementasi antarmuka telah memenuhi kriteria usability dan alur bisnis UMKM yang ditargetkan, serta berhasil dipublikasikan pada infrastruktur live ${hosting}.`,
    businessModelEvaluation: `Aplikasi berhasil mengidentifikasi kebutuhan spesifik model bisnis UMKM mitra, mencakup katalog produk, pemesanan pelanggan, hingga pencatatan transaksi penjualan. Konsep ERP terwujud dalam pemisahan modul operasional front-end dan panel admin operasional.`,
    technicalArchitectureEvaluation: `Arsitektur sistem dibangun dengan fondasi yang cukup rapi. Tata letak visual responsif dan mudah digunakan. Dari perspektif rekayasa perangkat lunak, aplikasi masih memerlukan penyempurnaan pada aspek sanitasi input, validasi parameter SQL, penanganan transaksi ACID pada pemesanan multi-item, serta penguatan protokol transmisi HTTPS.`,
    strengths: [
      'Antarmuka pengguna (UI/UX) dirancang tematik, bersih, dan representatif terhadap identitas produk UMKM mitra',
      'Alur pemesanan produk dari pemilihan menu hingga pengisian data transaksi berjalan dengan lancar',
      'Telah berhasil di-deploy pada lingkungan cloud hosting publik dan dapat diuji secara langsung',
      'Terdapat pembagian hak akses operasional yang jelas antara pelanggan dan pengelola admin toko'
    ],
    weaknesses: [
      'Pemanfaatan generatif AI cukup dominan sehingga pemahaman mahasiswa terhadap setiap baris kode perlu diperdalam sebelum sidang',
      'Belum dilengkapi database transaction locking untuk mencegah race condition pada saat pengurangan stok produk secara bersamaan',
      'Perlu penambahan proteksi keamanan web standar (seperti CSRF protection, sanitasi query input, dan sertifikat HTTPS aman)'
    ],
    finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS DENGAN PR PENDALAMAN LOGIKA KODE)',
    recommendations: 'Kelompok mahasiswa dinyatakan memenuhi kriteria capaian Kerja Praktik (KP). Namun, seluruh anggota kelompok diwajibkan menyelesaikan PR (Tugas Belajar Mandiri) untuk membedah dan memahami seluruh alur logika, sintaks, dan arsitektur kode yang telah diwakili oleh AI, guna kesiapan menghadapi sidang pertanggungjawaban akademik.'
  };
}

const RAW_PRESET_PROJECTS = [
  // 0a. Kelas R5A - Kelompok 1 (Web FilosofiKopi)
  {
    id: 'project-r5a-kelompok-1',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 1',
    studentName: 'Kelas R5A - Kelompok 1 (Web FilosofiKopi: Ryandhi, Kristina, Meutia, Satrio, Hasril)',
    studentNim: '202433500001 / 004 / 006 / 059 / 005',
    teamMembers: [
      { nim: '202433500001', name: 'Ryandhi Kumala Irsa' },
      { nim: '202433500004', name: 'Kristina Sinaga' },
      { nim: '202433500006', name: 'Meutia Dwi Septiani' },
      { nim: '202433500059', name: 'Satrio Widyan Hadi Wibowo' },
      { nim: '202433500005', name: 'Hasril Labasri' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024-2026 / Semester 5',
    projectName: 'Web FilosofiKopi - Sistem Informasi Penjualan Kopi Berbasis Web',
    targetUrl: 'https://filosofikopii.42web.io/',
    adminUrl: 'https://filosofikopii.42web.io/admin',
    orderUrl: 'https://filosofikopii.42web.io/',
    portals: [
      { title: 'Storefront FilosofiKopi', url: 'https://filosofikopii.42web.io/', badge: 'InfinityFree (42web.io)' },
      { title: 'Login Pengguna / User', url: 'https://filosofikopii.42web.io/login', badge: 'User Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin@gmail.com', password: 'admin123' },
      user: { username: 'ryandhikumallairsa@gmail.com', password: 'ryankumall' }
    },
    githubRepoUrl: 'https://github.com/hasrillabaaasri-lab/Projeck-Web-E-Commerce-Filosofi/tree/main/kopi',
    hostingPlatform: 'InfinityFree (42web.io)',
    framework: 'PHP Native, HTML, CSS, JavaScript & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-1', 'FilosofiKopi Kedai'),
    lecturerNotes: 'Aplikasi Web FilosofiKopi dari Kelas R5A Kelompok 1 memiliki katalog produk kopi dan etalase kedai yang rapi. Fitur login pengguna dan panel admin sudah berfungsi di InfinityFree (42web.io). Mahasiswa perlu meningkatkan aspek validasi stok real-time dan modul pelaporan keuangan.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 78%)',
      summaryAnalysis: 'Aplikasi Web FilosofiKopi menunjukkan pemanfaatan generative AI yang cukup dominan pada styling katalog minuman kopi, struktur HTML form otentikasi login/registrasi, dan query dasar database MySQL. Alur bisnis pemesanan kopi berjalan standar namun logika transaksi dan validasi sesi perlu dikuasai secara mendalam oleh mahasiswa.',
      featureBreakdown: [
        {
          feature: 'Katalog Produk & Etalase Kopi',
          aiPercentage: 75,
          reason: 'Grid produk responsif dengan card menu kopi, foto produk, dan harga modal/jual memiliki struktur boilerplate umum Tailwind/Bootstrap hasil prompt AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Pengguna & Admin (Login/Register)',
          aiPercentage: 72,
          reason: 'Pola skrip otentikasi PHP session menggunakan struktur standar yang umum digenerate oleh AI, namun perlu dipastikan implementasi password hashing (bcrypt) dan sanitasi input.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Form Pemesanan',
          aiPercentage: 76,
          reason: 'Mekanisme session cart penampung pesanan kopi menggunakan pola generik PHP native.',
          status: 'AI Assisted'
        },
        {
          feature: 'Struktur Database MySQL Kedai Kopi',
          aiPercentage: 70,
          reason: 'Skema tabel users, produk_kopi, dan transaksi mengikuti rancangan dasar yang lazim dibuat melalui prompt AI.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Kamu boleh dan sangat wajar memanfaatkan AI di era modern ini untuk mempercepat pembuatan tampilan etalase FilosofiKopi dan logika CRUD dasar. Namun yang paling penting adalah kamu memahami alur data dari form pembelian sampai tersimpan di database MySQL, logika session login, serta tujuan bisnis setiap fiturnya. Jangan hanya terima hasil generate AI tanpa tahu cara membaca dan membangun kodenya dari nol.',
      studentHomework: [
        'Pelajari alur siklus PHP session ($_SESSION) dalam memisahkan hak akses pembeli biasa dan administrator.',
        'Pahami cara kerja query Prepared Statements (PDO / MySQLi) untuk melindungi database dari celah SQL Injection.',
        'Pelajari logika pengurangan stok kopi secara otomatis saat checkout berhasil dilakukan agar tidak terjadi overselling.',
        'Kuasai cara membaca struktur kode di repositori GitHub cabang /kopi agar siap menjawab pertanyaan teknis saat sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Web FilosofiKopi karya Kelas R5A Kelompok 1 berhasil menyajikan etalase toko kopi online yang menarik dan fungsional di hosting InfinityFree. Pengguna dapat mendaftar akun baru, login dengan kredensial teruji, dan memilih menu kopi yang diinginkan. Panel admin juga tersedia untuk pengelolaan data.',
      strengths: [
        'Desain antarmuka etalase kedai kopi bersih dan responsif diakses dari perangkat mobile maupun desktop',
        'Tersedia autentikasi dua pintu (pelanggan dan admin) yang sudah aktif dan dapat diverifikasi langsung',
        'Repositori GitHub publik terstruktur dan memuat source code aplikasi pada direktori proyek'
      ],
      weaknesses: [
        'Integrasi pembayaran masih bersifat konfirmasi manual dan belum dilengkapi notifikasi otomatis',
        'Perlu penambahan proteksi CSRF token pada setiap form POST di halaman login dan checkout',
        'Modul analitik dan rekapitulasi penjualan di sisi admin masih perlu diperluas'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS DENGAN TUGAS PENDALAMAN LOGIKA)',
      recommendations: 'Kelompok 1 Kelas R5A dinyatakan lulus evaluasi KP (Nilai 76, Grade B+). Setiap anggota kelompok diwajibkan mempelajari arsitektur session dan sanitasi database agar percaya diri saat mempresentasikan proyek di hadapan dewan penguji sidang.'
    }
  },

  // 0a2. Kelas R5A - Kelompok 2 (Fluffy Chicken)
  {
    id: 'project-r5a-kelompok-2',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 2',
    studentName: 'Kelas R5A - Kelompok 2 (Fluffy Chicken: Anis, Dzikra, Dyka, Fauzan, Fajar)',
    studentNim: '202433500007 / 008 / 009 / 010 / 061',
    teamMembers: [
      { nim: '202433500007', name: 'Anis Rizky Yusriyah' },
      { nim: '202433500008', name: 'Muhammad Dzikra Aditya' },
      { nim: '202433500009', name: 'Dyka Erdila Puteri' },
      { nim: '202433500010', name: 'Muhammad Fauzan Alghifari' },
      { nim: '202433500061', name: 'Fajar Anugrah Ramadhan' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024-2026 / Semester 5',
    projectName: 'Fluffy Chicken – Sistem Informasi Penjualan dan Pemesanan Kuliner Ayam Berbasis Web',
    targetUrl: 'http://fluffychicken123456.rf.gd/',
    adminUrl: 'http://fluffychicken123456.rf.gd/admin',
    orderUrl: 'http://fluffychicken123456.rf.gd/',
    portals: [
      { title: 'Storefront Fluffy Chicken', url: 'http://fluffychicken123456.rf.gd/', badge: 'InfinityFree (rf.gd)' },
      { title: 'Pemesanan Pelanggan (noname)', url: 'http://fluffychicken123456.rf.gd/', badge: 'Guest Order' },
      { title: 'Backoffice Admin (no password)', url: 'http://fluffychicken123456.rf.gd/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: '( no password )', password: '-' },
      user: { username: '( noname )', password: '-' }
    },
    githubRepoUrl: 'https://github.com/fznalg28/fluffy-chick.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP, MySQL / MariaDB',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-2', 'Fluffy Chicken Kuliner'),
    lecturerNotes: 'Aplikasi Fluffy Chicken dari Kelas R5A Kelompok 2 memiliki etalase penjualan ayam yang menarik. Namun terdapat catatan keamanan penting dari dosen: panel admin saat ini dapat diakses tanpa autentikasi kata sandi (no password) dan pemesanan pelanggan bersifat tamu (noname). Mahasiswa diwajibkan mengimplementasikan session otentikasi ketat sebelum pelaksanaan sidang KP.',
    vulnerabilities: [
      {
        id: 'vuln-fluffy-auth',
        severity: 'HIGH',
        title: 'Panel Admin Tanpa Proteksi Password (Broken Authentication)',
        description: 'Panel admin kedai dapat diakses tanpa validasi kata sandi yang memadai, memungkinkan siapa saja mengubah master produk dan harga.',
        remediation: 'Implementasikan session login dengan password hashing (bcrypt) dan batasi hak akses file admin.'
      }
    ],
    aiAudit: {
      overallPercentage: 76,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 72% - 80%)',
      summaryAnalysis: 'Aplikasi Fluffy Chicken menunjukkan pemanfaatan asisten generative AI yang cukup dominan pada perancangan antarmuka etalase kuliner ayam, styling card menu CSS, dan struktur form pemesanan tamu. Kurangnya otentikasi password pada panel admin mengindikasikan bahwa mahasiswa baru mengadopsi template dasar AI tanpa menyempurnakan modul keamanannya.',
      featureBreakdown: [
        {
          feature: 'Katalog Menu Ayam Crispy & Etalase Kuliner',
          aiPercentage: 78,
          reason: 'Tata letak grid menu makanan dengan foto ayam goreng, deskripsi, dan tombol pesan mengikuti pola umum template CSS hasil generate AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Alur Pemesanan Tamu (Noname)',
          aiPercentage: 74,
          reason: 'Pola penyimpanan item belanja ke session PHP tanpa mewajibkan registrasi akun pengguna.',
          status: 'AI Assisted'
        },
        {
          feature: 'Akses Panel Pengelolaan Admin (No Password)',
          aiPercentage: 80,
          reason: 'Struktur halaman dashboard admin sederhana yang belum dilengkapi middleware/skrip pemeriksaan session login.',
          status: 'Incomplete / AI Boilerplate'
        },
        {
          feature: 'Skema Database MySQL Fluffy Chicken',
          aiPercentage: 72,
          reason: 'Tabel menu, kategori, dan pesanan mengikuti arsitektur dasar CRUD kuliner.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Kalian boleh menggunakan AI untuk mempercepat pembuatan desain dan tampilan etalase Fluffy Chicken. Tapi ingat nasihat Pak Faik: kalian harus paham alur kerja kodingannya! Jangan sampai modul admin dibiarkan tanpa password (no password) dan pelanggan tanpa identitas akun. Dosen penguji di sidang pasti akan menguji aspek keamanan dan validasi sesi. Segera perbaiki modul otentikasinya.',
      studentHomework: [
        'Wajib membuat form login admin lengkap dengan username, password, dan session PHP ($_SESSION[\'admin\']) agar panel admin terlindungi.',
        'Implementasikan sistem login/registrasi pengguna pelanggan agar riwayat pemesanan ayam dapat dilacak per pengguna.',
        'Pelajari cara kerja Prepared Statements (PDO / MySQLi) untuk melindungi query database dari ancaman SQL Injection.',
        'Kuasai cara membaca dan menjelaskan arsitektur kode di repositori GitHub fluffy-chick agar siap menghadapi sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Fluffy Chicken karya Kelompok 2 Kelas R5A telah berhasil diimplementasikan dan di-deploy ke hosting InfinityFree (fluffychicken123456.rf.gd). Sistem menyajikan etalase kuliner ayam yang responsif dan pemesanan yang berfungsi. Namun aspek otentikasi admin dan user masih memerlukan perbaikan mendesak karena belum dilindungi kata sandi.',
      strengths: [
        'Desain antarmuka etalase kuliner ayam menarik, segar, dan responsif',
        'Alur pemesanan makanan dari memilih menu hingga keranjang berjalan lancar',
        'Repositori GitHub publik aktif memuat source code aplikasi',
        'Telah berhasil dipublikasikan di internet dan dapat diakses publik'
      ],
      weaknesses: [
        'Panel admin saat ini tidak memiliki proteksi kata sandi yang memadai (no password), berisiko keamanan tinggi',
        'Pemesanan pelanggan belum mewajibkan registrasi akun (noname) sehingga riwayat transaksi sulit dilacak',
        'Halaman informasi FAQ, syarat ketentuan, dan kebijakan privasi belum dibuat'
      ],
      finalVerdict: 'DITERIMA BERSYARAT (WAJIB PERBAIKI AUTENTIKASI ADMIN & USER SEBELUM SIDANG)',
      recommendations: 'Kelompok 2 Kelas R5A dinyatakan lulus sementara (Nilai 74, Grade B). Mahasiswa diwajibkan menyelesaikan PR penambahan proteksi kata sandi admin dan sistem autentikasi pengguna sebelum tanggal pelaksanaan sidang pertanggungjawaban akademik.'
    }
  },

  // 0b. Kelas R5A - Kelompok 3 (UMKM Warung Sayur Pulungan)
  {
    id: 'project-r5a-kelompok-3',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 3',
    studentName: 'Kelas R5A - Kelompok 3 (Warung Sayur Pulungan: Ammar, Abizar, Triya, Rahadian)',
    studentNim: '202433500012 / 013 / 014 / 015',
    teamMembers: [
      { nim: '202433500012', name: 'Muhammad Ammar Ghani Suhairi' },
      { nim: '202433500013', name: 'Muhammad Abizar Giffari Isnaini' },
      { nim: '202433500014', name: 'Triya Agustina' },
      { nim: '202433500015', name: 'Rahadian Yusuf' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Warung Sayur Pulungan',
    targetUrl: 'https://projectreb-production.up.railway.app/',
    adminUrl: 'https://projectreb-production.up.railway.app/login',
    orderUrl: 'https://projectreb-production.up.railway.app/',
    portals: [
      { title: 'E-Commerce Warung Sayur', url: 'https://projectreb-production.up.railway.app/', badge: 'Railway Cloud PaaS' },
      { title: 'Login Terpadu (Admin & User)', url: 'https://projectreb-production.up.railway.app/login', badge: 'Inertia React SPA' }
    ],
    demoCredentials: {
      admin: { username: 'admin@example.test', password: 'password' },
      user: { username: 'endar@example.test', password: 'password' }
    },
    githubRepoUrl: 'https://github.com/abizargiffari/project_reb',
    hostingPlatform: 'Railway Cloud PaaS',
    framework: 'Laravel v12 (PHP) + React via Inertia.js & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-3', 'Warung Sayur Pulungan ERP'),
    lecturerNotes: 'Aplikasi kelas enterprise yang sangat impresif dari Kelas R5A Kelompok 3. Memanfaatkan tech stack modern Laravel v12 dipadukan dengan React via Inertia.js dan di-deploy secara profesional di cloud Railway PaaS. Arsitektur MVC, reactivity frontend, dan modul manajemen ERP sayuran sangat komprehensif.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 62,
      classification: 'Pemanfaatan AI Modern & Rekayasa Perangkat Lunak Mandiri Sangat Baik (62%)',
      summaryAnalysis: 'Aplikasi Warung Sayur Pulungan menunjukkan penguasaan teknologi tingkat tinggi dari mahasiswa. Penggunaan generative AI terindikasi pada scaffolding komponen React via Inertia dan boilerplate model/controller Laravel v12. Namun rekayasa bisnis internal ERP (manajemen pasokan sayur segar, relasi database, middleware otentikasi) terbukti dikonfigurasi dan diintegrasikan secara mandiri dengan rapi.',
      featureBreakdown: [
        {
          feature: 'Fullstack Single Page Application (Laravel 12 + React Inertia)',
          aiPercentage: 60,
          reason: 'Penggunaan Inertia.js menghubungkan Laravel Controller langsung ke komponen React tanpa membuat REST API manual—struktur setup modern yang sangat bersih.',
          status: 'AI Assisted + Manual Engineering'
        },
        {
          feature: 'Katalog Sayur & Filter Kategori Interaktif',
          aiPercentage: 65,
          reason: 'Komponen filter pencarian reaktif React yang mulus tanpa reload halaman, dengan rendering state yang presisi.',
          status: 'AI Assisted'
        },
        {
          feature: 'Modul ERP Manajemen Stok & Kadaluarsa Sayuran',
          aiPercentage: 58,
          reason: 'Logika bisnis komoditas sayur basah/kering dengan perlakuan stok dinamis menunjukkan pemahaman mendalam tentang kebutuhan riil UMKM.',
          status: 'Custom Logic'
        },
        {
          feature: 'Deployment Cloud Railway PaaS dengan CI/CD',
          aiPercentage: 62,
          reason: 'Konfigurasi environment Nixpacks/Dockerfile dan database pool di Railway berjalan sempurna tanpa hambatan runtime.',
          status: 'Advanced DevOps'
        }
      ],
      aiAdvice: 'Luar biasa! Penggunaan AI yang kalian lakukan sudah pada level profesional: menjadikan AI sebagai asisten akselerasi pembuatan boilerplate Laravel dan komponen React, sementara kalian memegang kendali penuh atas arsitektur, relasi database, dan alur proses bisnis UMKM sayur. Pertahankan standar rekayasa software seperti ini.',
      studentHomework: [
        'Pelajari mendalam lifecycle komunikasi Inertia.js (router.visit, useForm, preserveScroll) antara Laravel dan React.',
        'Pahami implementasi Database Transactions di Laravel (DB::transaction) saat terjadi checkout multi-item sayur untuk menjaga integritas data.',
        'Eksplorasi optimasi caching data katalog dengan Redis di Railway untuk menjaga performa saat traffic pembeli tinggi.',
        'Persiapkan demonstrasi alur live checkout dan demonstrasi kode controller saat sesi tanya jawab sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Warung Sayur Pulungan oleh Kelas R5A Kelompok 3 merupakan salah satu proyek KP terbaik. Menggunakan Laravel 12 terbaru dengan frontend React via Inertia.js serta di-hosting di Railway PaaS, sistem ini sangat responsif, memiliki keamanan tinggi bawaan Laravel (CSRF, Eloquent ORM, Password Hashing Argon2/Bcrypt), dan siap dipakai operasional nyata.',
      strengths: [
        'Tech stack modern kelas industri: Laravel 12 Backend + React via Inertia.js SPA Frontend',
        'Hosting cloud Railway PaaS yang tangguh dengan SSL HTTPS otomatis dan performa tinggi',
        'Fitur ERP komprehensif: manajemen produk sayur segar, stok dinamis, dan laporan penjualan',
        'Repositori GitHub publik sangat aktif, rapi, dan mencerminkan kolaborasi tim yang solid'
      ],
      weaknesses: [
        'Halaman informasi FAQ dan artikel tips sayuran segar masih dapat diperkaya kontennya',
        'Dapat ditambahkan fitur integrasi payment gateway otomatis (seperti Midtrans atau Tripay) untuk melengkapi transfer manual'
      ],
      finalVerdict: 'SANGAT MEMUASKAN - LULUS DENGAN PREDIKAT TERBAIK (PRODUCTION READY)',
      recommendations: 'Kelompok 3 Kelas R5A dinyatakan lulus dengan predikat A (Nilai 95). Proyek ini sangat layak dijadikan model percontohan implementasi Kerja Praktik modern di Program Studi Sistem Informasi.'
    }
  },

  // 0c. Kelas R5A - Kelompok 7 (UMKM Kedai MADIN)
  {
    id: 'project-r5a-kelompok-7',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 7',
    studentName: 'Kelas R5A - Kelompok 7 (Kedai MADIN: Andini, Suci, Annis, Gholi)',
    studentNim: '202433500040 / 039 / 041 / 042',
    teamMembers: [
      { nim: '202433500040', name: 'Andini Nintias Savitri' },
      { nim: '202433500039', name: 'Suci Oktapia' },
      { nim: '202433500041', name: 'Annis Dwi Safitri' },
      { nim: '202433500042', name: 'Gholi Syabib Nibros' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan dan Implementasi Sistem Informasi Penjualan Berbasis Website pada UMKM Kedai MADIN',
    targetUrl: 'https://umkmkedaimadin.wuaze.com/',
    adminUrl: 'https://umkmkedaimadin.wuaze.com/admin',
    orderUrl: 'https://umkmkedaimadin.wuaze.com/',
    portals: [
      { title: 'Storefront Kedai MADIN', url: 'https://umkmkedaimadin.wuaze.com/', badge: 'InfinityFree (wuaze.com)' },
      { title: 'Login Pembeli & Admin', url: 'https://umkmkedaimadin.wuaze.com/login', badge: 'User/Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'Bagol@admin.com', password: 'bagol123' },
      user: { username: 'anis@madin.com', password: 'anis12345' }
    },
    githubRepoUrl: 'https://github.com/gholisyabib/Proyek-UMKM',
    hostingPlatform: 'InfinityFree (wuaze.com)',
    framework: 'PHP Native dan MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-7', 'Kedai MADIN Penjualan'),
    lecturerNotes: 'Aplikasi penjualan makanan dan minuman pada UMKM Kedai MADIN karya Kelompok 7 Kelas R5A berjalan lancar di InfinityFree (wuaze.com). Modul etalase kuliner, pemesanan, dan pengelolaan menu di backoffice sudah terhubung ke basis data MySQL.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 73,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 76%)',
      summaryAnalysis: 'Aplikasi Kedai MADIN menunjukkan penggunaan generative AI yang cukup kental pada penataan tata letak etalase menu kuliner, form registrasi/login, dan pola session cart pemesanan. Mahasiswa telah berhasil menyusun struktur database MySQL yang sesuai dengan kebutuhan penjualan kedai makanan, namun perlu memperdalam pemahaman logika session dan proteksi query.',
      featureBreakdown: [
        {
          feature: 'Landing Page & Etalase Menu Kedai',
          aiPercentage: 74,
          reason: 'Komponen card makanan/minuman dengan foto, harga, dan tombol "Tambah ke Keranjang" memakai boilerplate HTML/CSS responsif yang umum dihasilkan AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Akun Pembeli & Admin',
          aiPercentage: 72,
          reason: 'Pola otentikasi login berbasis PHP session standar. Diperlukan pemahaman terkait password hashing dan pemisahan hak akses admin kedai.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Alur Pemesanan Menu',
          aiPercentage: 75,
          reason: 'Array session PHP untuk menampung item pesanan makanan/minuman sebelum checkout.',
          status: 'AI Assisted'
        },
        {
          feature: 'Manajemen Data Menu & Riwayat Pesanan di MySQL',
          aiPercentage: 70,
          reason: 'Skema tabel kategori, menu, pesanan, dan users mengikuti arsitektur relasional standar.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Memanfaatkan AI untuk menyusun antarmuka etalase Kedai MADIN dan keranjang belanja sangat membantu mempercepat pengerjaan KP. Yang terpenting: kalian berempat harus benar-benar menguasai alur data dari menu dipilih, masuk ke session keranjang, hingga tersimpan di tabel pesanan MySQL, serta bagaimana membedakan sesi login anis@madin.com dan Bagol@admin.com. Jangan sampai hanya bergantung pada kode hasil generate AI tanpa memahami logikanya.',
      studentHomework: [
        'Pelajari alur data PHP session ($_SESSION[\'cart\']) saat menambah porsi, mengurangi, atau menghapus menu makanan.',
        'Pahami cara kerja otentikasi berbasis session untuk mengunci halaman admin kedai agar tidak bisa diakses langsung via URL tanpa login.',
        'Pelajari implementasi validasi input dan Prepared Statements MySQLi/PDO untuk menjaga keamanan data pesanan.',
        'Pastikan seluruh anggota kelompok memahami struktur file di repositori GitHub Proyek-UMKM agar lancar saat demonstrasi sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Perancangan dan Implementasi Sistem Informasi Penjualan Berbasis Website pada UMKM Kedai MADIN yang dikembangkan oleh Kelompok 7 Kelas R5A telah berhasil diimplementasikan dan di-deploy ke cloud hosting publik InfinityFree (wuaze.com). Sistem memiliki etalase menu yang menarik, alur pemesanan jelas, serta panel admin untuk mengelola katalog menu kedai.',
      strengths: [
        'Etalase menu kedai makanan/minuman responsif dan mudah digunakan oleh pelanggan',
        'Kredensial login pengguna (anis@madin.com) dan admin (Bagol@admin.com) terverifikasi aktif',
        'Tautan repositori GitHub publik aktif dan memuat source code aplikasi dengan rapi'
      ],
      weaknesses: [
        'Halaman informasi FAQ, kebijakan privasi, dan syarat ketentuan pemesanan kedai belum tersedia',
        'Mekanisme pembayaran masih berupa konfirmasi manual tanpa gateway otomatis',
        'Perlu penambahan sanitasi input query dan proteksi token CSRF pada form pemesanan'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS DENGAN TUGAS PENDALAMAN LOGIKA)',
      recommendations: 'Kelompok 7 Kelas R5A dinyatakan lulus evaluasi KP (Nilai 78, Grade B+). Seluruh anggota tim diwajibkan mempelajari arsitektur session dan query database agar siap menjawab pertanyaan penguji pada sidang pertanggungjawaban akademik.'
    }
  },

  // 0d. Kelas R5A - Kelompok 4 (UMKM Sembako Bersaudara)
  {
    id: 'project-r5a-kelompok-4',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 4',
    studentName: 'Kelas R5A - Kelompok 4 (Sembako Bersaudara: Ahmad Zakaria, Feli, Ferry, Faizal)',
    studentNim: '202433500017 / 022 / 024 / 021',
    teamMembers: [
      { nim: '202433500017', name: 'Ahmad Zakaria' },
      { nim: '202433500022', name: 'Feli Febri Anggraini' },
      { nim: '202433500024', name: 'Ferry Fajri Adhinugraha' },
      { nim: '202433500021', name: 'Faizal H' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Sembako Bersaudara',
    targetUrl: 'https://sembako-bersaudara-vercel.vercel.app/',
    adminUrl: 'https://sembako-bersaudara-vercel.vercel.app/admin',
    orderUrl: 'https://sembako-bersaudara-vercel.vercel.app/',
    portals: [
      { title: 'Storefront Sembako', url: 'https://sembako-bersaudara-vercel.vercel.app/', badge: 'Vercel Serverless' },
      { title: 'Login Pelanggan', url: 'https://sembako-bersaudara-vercel.vercel.app/login', badge: 'User Portal' },
      { title: 'Backoffice Admin ERP', url: 'https://sembako-bersaudara-vercel.vercel.app/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin@sembako.com', password: 'admin123' },
      user: { username: 'budi@gmail.com', password: 'customer123' }
    },
    githubRepoUrl: 'https://github.com/ahmdzkr/Sembako-Bersaudara-Vercel',
    hostingPlatform: 'Vercel',
    framework: 'Node.js / Fullstack & MySQL Cloud Database',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-4', 'Sembako Bersaudara ERP'),
    lecturerNotes: 'Aplikasi Sembako Bersaudara dari Kelas R5A Kelompok 4 berhasil di-deploy ke Vercel dengan performa tinggi. Alur pemesanan sembako (beras, minyak, kebutuhan pokok) dan pemisahan hak akses admin-pelanggan berjalan sangat mulus. Fitur stok dan transaksi tervalidasi dengan baik.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 66,
      classification: 'Kombinasi AI & Kustomisasi Mandiri yang Baik (Moderate AI-Assisted, 66%)',
      summaryAnalysis: 'Aplikasi Sembako Bersaudara menunjukkan kolaborasi kode yang solid. Penggunaan generative AI terdeteksi pada penataan layout komponen antarmuka responsif dan konfigurasi deployment serverless Vercel. Namun logika bisnis sembako (varian timbangan, kuantiti grosir/eceran, dan session keranjang) dikembangkan dengan pemahaman logika yang baik.',
      featureBreakdown: [
        {
          feature: 'Katalog Sembako & Filter Kebutuhan Pokok',
          aiPercentage: 68,
          reason: 'Grid produk sembako responsif dengan badge stok dan harga menggunakan struktur komponen modern yang rapi.',
          status: 'AI Assisted'
        },
        {
          feature: 'Alur Keranjang & Checkout Pesanan',
          aiPercentage: 65,
          reason: 'Logika kalkulasi total belanja sembako dan validasi form alamat kirim terstruktur jelas.',
          status: 'AI Assisted'
        },
        {
          feature: 'Manajemen Inventori & Stok Minimum Sembako',
          aiPercentage: 62,
          reason: 'Logika peringatan stok beras/minyak menipis menunjukkan analisis kebutuhan riil toko kelontong mitra.',
          status: 'Custom Logic'
        },
        {
          feature: 'Deployment Modern Serverless Vercel',
          aiPercentage: 65,
          reason: 'Konfigurasi file vercel.json dan routing static/serverless API berjalan optimal dengan SSL HTTPS otomatis.',
          status: 'Advanced DevOps'
        }
      ],
      aiAdvice: 'Penggunaan AI yang kalian terapkan sudah sangat positif untuk mempercepat penyusunan antarmuka dan konfigurasi deployment Vercel. Yang terpenting: Ahmad Zakaria dan kawan-kawan harus benar-benar paham alur data saat pesanan masuk, bagaimana vercel serverless berkomunikasi dengan cloud MySQL, serta cara membaca dan menjelaskan arsitektur kodenya di meja sidang KP.',
      studentHomework: [
        'Pelajari cara Vercel serverless function menangani connection pool ke database MySQL agar tidak terjadi connection timeout.',
        'Pahami alur sanitasi input pada form login budi@gmail.com dan admin@sembako.com dari ancaman SQL Injection.',
        'Pelajari logika pengurangan stok otomatis saat pesanan sembako berhasil di-checkout.',
        'Kuasai struktur repositori GitHub Sembako-Bersaudara-Vercel agar siap menjelaskan detail fungsi kode saat demonstrasi.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Sembako Bersaudara oleh Kelas R5A Kelompok 4 menunjukkan kualitas implementasi perangkat lunak yang sangat baik. Di-deploy pada platform Vercel dengan respon cepat dan desain antarmuka bersih, sistem ini siap mendukung digitalisasi operasional toko sembako mitra.',
      strengths: [
        'Hosting cloud serverless Vercel modern dengan waktu muat instan dan sertifikat SSL HTTPS aktif',
        'Katalog sembako lengkap dan responsif pada perangkat mobile maupun desktop',
        'Autentikasi dua pintu (user dan admin) aktif dengan kredensial teruji',
        'Repositori GitHub publik tertata rapi dengan commit history yang mencerminkan kerja tim'
      ],
      weaknesses: [
        'Halaman informasi FAQ dan blog edukasi sembako belum tersedia',
        'Perlu penambahan payment gateway instan (QRIS) untuk melengkapi opsi transfer manual'
      ],
      finalVerdict: 'SANGAT MEMUASKAN - LULUS DENGAN PREDIKAT TERBAIK (PRODUCTION READY)',
      recommendations: 'Kelompok 4 Kelas R5A dinyatakan lulus dengan predikat A (Nilai 91). Aplikasi ini sangat layak dipresentasikan dalam sidang Kerja Praktik.'
    }
  },

  // 0e. Kelas R5A - Kelompok 6 (GA'KS DOYAN Rice Bowl)
  {
    id: 'project-r5a-kelompok-6',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 6',
    studentName: 'Kelas R5A - Kelompok 6 (GA\'KS DOYAN: Hafizhun, Debora, Dafa, Dzakky)',
    studentNim: '202433500033 / 034 / 035 / 036',
    teamMembers: [
      { nim: '202433500033', name: 'Muhammad Hafizhun Nabil' },
      { nim: '202433500034', name: 'Debora Maria Wismandaru' },
      { nim: '202433500035', name: 'Dafa Favian Firtajullah' },
      { nim: '202433500036', name: 'Dzakky Favian Firtajullah' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi Katalog Menu, Promo dan Pengeluaran Berbasis Web pada GA\'KS DOYAN',
    targetUrl: 'https://gaksdoyan-rice-bowl-kelompok6.wasmer.app/',
    adminUrl: 'https://gaksdoyan-rice-bowl-kelompok6.wasmer.app/admin',
    orderUrl: 'https://gaksdoyan-rice-bowl-kelompok6.wasmer.app/',
    portals: [
      { title: 'Katalog Rice Bowl GA\'KS DOYAN', url: 'https://gaksdoyan-rice-bowl-kelompok6.wasmer.app/', badge: 'Wasmer Cloud' },
      { title: 'Login User Pelanggan', url: 'https://gaksdoyan-rice-bowl-kelompok6.wasmer.app/login', badge: 'User Portal' },
      { title: 'Backoffice Admin Pengeluaran', url: 'https://gaksdoyan-rice-bowl-kelompok6.wasmer.app/admin', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@gaksdoyan.com', password: 'admin123' },
      user: { username: 'budi@gmail.com', password: 'budi123' }
    },
    githubRepoUrl: 'https://github.com/hafizhunnabil1105/gaks-doyan',
    hostingPlatform: 'Wasmer Edge Cloud',
    framework: 'PHP Native (tanpa framework) & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-6', 'GA\'KS DOYAN Rice Bowl'),
    lecturerNotes: 'Aplikasi GA\'KS DOYAN dari Kelas R5A Kelompok 6 memiliki fokus unik yang sangat relevan untuk UMKM kuliner: pencatatan katalog menu, penawaran promo, serta pelaporan pengeluaran operasional. Di-deploy secara inovatif pada cloud Wasmer Edge.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 72,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 75%)',
      summaryAnalysis: 'Aplikasi GA\'KS DOYAN memanfaatkan asisten generative AI terutama dalam perancangan antarmuka visual menu rice bowl dan skrip dasar pelaporan pengeluaran modal. Mahasiswa menunjukkan kreativitas dalam pemilihan platform hosting Wasmer dan perancangan modul promo yang sesuai kebutuhan gerai rice bowl.',
      featureBreakdown: [
        {
          feature: 'Katalog Menu Rice Bowl & Banner Promo',
          aiPercentage: 75,
          reason: 'Komponen card makanan dengan badge harga promo dan foto rice bowl menggunakan pola template CSS modern hasil prompt AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Modul Pencatatan Pengeluaran Operasional',
          aiPercentage: 68,
          reason: 'Form input pengeluaran bahan baku dapur dan rekapitulasi biaya bulanan menunjukkan rancangan kebutuhan UMKM mandiri.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Session User & Admin',
          aiPercentage: 72,
          reason: 'Pola autentikasi PHP session standar memisahkan portal kasir dan pelanggan.',
          status: 'AI Assisted'
        },
        {
          feature: 'Deployment Wasmer Edge Container',
          aiPercentage: 70,
          reason: 'Konfigurasi wasmer.toml untuk menjalankan PHP runtime di cloud edge container Wasmer.',
          status: 'AI Assisted + DevOps'
        }
      ],
      aiAdvice: 'Inisiatif menggunakan Wasmer Edge Cloud sangat menarik! Namun kalian berempat harus memastikan bahwa kalian menguasai logika di balik kode PHP native-nya: alur pencatatan pengeluaran ke database MySQL, validasi form login, dan cara kerja session-nya. Pahami betul kode yang sudah digenerate agar kalian bisa menjawab dengan percaya diri saat diuji.',
      studentHomework: [
        'Pelajari alur query SQL saat admin menambahkan catatan pengeluaran belanja bahan dapur rice bowl.',
        'Pahami cara mengamankan session login admin@gaksdoyan.com agar tidak bisa di-bypass tanpa password.',
        'Pelajari cara membaca konfigurasi Wasmer container (wasmer.toml) dan alur deploy-nya dari GitHub.',
        'Pastikan seluruh anggota kelompok mampu menjelaskan relasi tabel menu, promo, dan pengeluaran di database MySQL.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Perancangan Sistem Informasi Katalog Menu, Promo dan Pengeluaran Berbasis Web pada GA\'KS DOYAN karya Kelompok 6 Kelas R5A berhasil merealisasikan aplikasi web kuliner fungsional di cloud Wasmer Edge. Modul pencatatan pengeluaran memberikan nilai tambah nyata bagi manajemen keuangan gerai rice bowl.',
      strengths: [
        'Inovasi platform hosting cloud Wasmer Edge yang cepat dan modern',
        'Terdapat fitur pencatatan pengeluaran operasional yang sangat dibutuhkan UMKM kuliner',
        'Kredensial login pengguna dan admin teruji aktif',
        'Repositori GitHub publik aktif memuat source code aplikasi'
      ],
      weaknesses: [
        'Halaman informasi FAQ, syarat ketentuan, dan kebijakan privasi belum dibuat',
        'Mekanisme pemesanan masih memerlukan penyempurnaan alur payment gateway instan'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 6 Kelas R5A dinyatakan lulus evaluasi KP (Nilai 80, Grade B+). Setiap anggota kelompok diwajibkan menyelesaikan PR pemahaman logika kode sebelum sidang pertanggungjawaban akademik.'
    }
  },

  // 0f. Kelas R5A - Kelompok 9 (UMKM Geprek Mantul)
  {
    id: 'project-r5a-kelompok-9',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 9',
    studentName: 'Kelas R5A - Kelompok 9 (Geprek Mantul: Syifa, Zahra, Rizky, Putri)',
    studentNim: '202433500053 / 054 / 055 / 056',
    teamMembers: [
      { nim: '202433500053', name: 'Syifa Ramadhani' },
      { nim: '202433500054', name: 'Zahra Raniah Fajari' },
      { nim: '202433500055', name: 'Rizky Dwi Alvanto' },
      { nim: '202433500056', name: 'Putri Indiani' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Sistem Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Geprek Mantul',
    targetUrl: 'https://ecommerce-geprek-mantul-kelompok9.wasmer.app/',
    adminUrl: 'https://ecommerce-geprek-mantul-kelompok9.wasmer.app/admin',
    orderUrl: 'https://ecommerce-geprek-mantul-kelompok9.wasmer.app/',
    portals: [
      { title: 'E-Commerce Geprek Mantul', url: 'https://ecommerce-geprek-mantul-kelompok9.wasmer.app/', badge: 'Wasmer Cloud' },
      { title: 'Login Pembeli', url: 'https://ecommerce-geprek-mantul-kelompok9.wasmer.app/login', badge: 'User Portal' },
      { title: 'Backoffice Admin Kedai', url: 'https://ecommerce-geprek-mantul-kelompok9.wasmer.app/admin', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@geprekmantul.com', password: 'admin123' },
      user: { username: 'Rizky@gmail.com', password: 'Rizky27' }
    },
    githubRepoUrl: 'https://github.com/zahraaraniah/Ecommerce-Geprek-Mantul-Kelompok9.git',
    hostingPlatform: 'Wasmer Cloud',
    framework: 'Native PHP (tanpa framework) & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-9', 'Geprek Mantul ERP'),
    lecturerNotes: 'Aplikasi Geprek Mantul dari Kelas R5A Kelompok 9 memiliki variasi menu ayam geprek (level pedas, topping keju, minuman pendukung) yang lengkap dengan alur pemesanan jelas. Di-hosting di platform modern Wasmer Cloud dengan panel admin yang berfungsi baik.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 70,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 68% - 74%)',
      summaryAnalysis: 'Aplikasi Geprek Mantul menunjukkan pemanfaatan AI yang baik pada perancangan layout etalase kuliner ayam geprek, form pilihan level pedas, dan struktur tabel MySQL. Alur proses transaksi pesanan makanan dari pelanggan hingga admin kasir berjalan lancar.',
      featureBreakdown: [
        {
          feature: 'Etalase Menu Paket Geprek & Pilihan Level Pedas',
          aiPercentage: 72,
          reason: 'Komponen pemilihan level kepedasan cabai dan varian topping menggunakan pola form UI interaktif hasil panduan prompt AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Pesanan & Alur Checkout Makanan',
          aiPercentage: 70,
          reason: 'Mekanisme session cart PHP native untuk menampung pesanan ayam geprek dan minuman.',
          status: 'AI Assisted'
        },
        {
          feature: 'Manajemen Status Order Dapur & Kasir Admin',
          aiPercentage: 66,
          reason: 'Panel admin untuk memperbarui status pesanan (menunggu, dimasak, siap saji) mencerminkan kebutuhan operasional kedai nyata.',
          status: 'Custom Logic'
        },
        {
          feature: 'Deployment Wasmer Edge Serverless',
          aiPercentage: 68,
          reason: 'Penerapan container PHP di Wasmer Cloud menjamin aplikasi mudah diakses tanpa kendala downtime.',
          status: 'AI Assisted + DevOps'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk membangun etalase Geprek Mantul dan panel admin sudah cukup baik. Yang terpenting: Syifa, Zahra, Rizky, dan Putri harus memahami bagaimana logika pilihan level pedas dan topping tersimpan di rincian transaksi, bagaimana session cart bekerja, serta bagaimana data pesanan terhubung ke database MySQL. Jadikan hasil AI ini sebagai bahan belajar mandiri agar siap menghadapi pertanyaan saat sidang KP.',
      studentHomework: [
        'Pelajari alur penyimpanan data transaksi multi-item (pesanan ayam + pilihan level pedas + topping) ke tabel detail_pesanan MySQL.',
        'Pahami cara kerja session login Rizky@gmail.com dan pemisahannya dengan role admin@geprekmantul.com.',
        'Pelajari cara mencegah SQL Injection menggunakan PDO Prepared Statements pada form pencarian dan pemesanan menu.',
        'Kuasai cara membaca alur kode di repositori GitHub Ecommerce-Geprek-Mantul-Kelompok9 agar lancar saat demo sidang.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Sistem Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Geprek Mantul yang dikembangkan oleh Kelompok 9 Kelas R5A telah berhasil diimplementasikan dan di-deploy ke Wasmer Cloud. Sistem memiliki katalog menu yang menarik, pilihan level pedas interaktif, serta panel admin untuk mengontrol operasional pemesanan kedai.',
      strengths: [
        'Katalog paket menu ayam geprek interaktif dengan fitur kustomisasi level pedas dan topping',
        'Hosting cloud Wasmer yang responsif dan dapat diakses publik dengan lancar',
        'Autentikasi dua pintu (user dan admin) aktif dengan kredensial teruji',
        'Repositori GitHub publik aktif memuat source code aplikasi dengan rapi'
      ],
      weaknesses: [
        'Halaman informasi FAQ, kebijakan privasi, dan syarat ketentuan pemesanan belum tersedia',
        'Integrasi pembayaran masih bersifat konfirmasi transfer manual tanpa gateway otomatis'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 9 Kelas R5A dinyatakan lulus evaluasi KP (Nilai 82, Grade B+). Seluruh anggota kelompok diwajibkan menyelesaikan tugas pendalaman alur kode sebelum pelaksanaan sidang KP.'
    }
  },

  // 0g. Kelas R5A - Kelompok 5 (UMKM Streetwear AMBOKO)
  {
    id: 'project-r5a-kelompok-5',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 5',
    studentName: 'Kelas R5A - Kelompok 5 (Streetwear AMBOKO: Sekar, Syilvani, Mushthafa, Diva)',
    studentNim: '202433500026 / 027 / 028 / 032',
    teamMembers: [
      { nim: '202433500026', name: 'Sekar Ayu Namira' },
      { nim: '202433500027', name: 'Syilvani Amanda' },
      { nim: '202433500028', name: 'Mushthafa' },
      { nim: '202433500032', name: 'Diva Nur Aulia' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Streatwear AMBOKO',
    targetUrl: 'http://amboko.rf.gd/',
    adminUrl: 'http://amboko.rf.gd/admin',
    orderUrl: 'http://amboko.rf.gd/',
    portals: [
      { title: 'Storefront AMBOKO', url: 'http://amboko.rf.gd/', badge: 'InfinityFree (rf.gd)' },
      { title: 'Login Pembeli', url: 'http://amboko.rf.gd/login', badge: 'User Portal' },
      { title: 'Backoffice Admin Toko', url: 'http://amboko.rf.gd/admin', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@amboko.com', password: 'admin123' },
      user: { username: 'Syilvani@gmail.com', password: 'customer123' }
    },
    githubRepoUrl: 'https://github.com/Syilvyamanda/amboko-website',
    hostingPlatform: 'InfinityFree (rf.gd)',
    framework: 'PHP, MySQL / MariaDB, CSS',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-5', 'Streetwear AMBOKO ERP'),
    lecturerNotes: 'Aplikasi AMBOKO dari Kelas R5A Kelompok 5 berhasil menyajikan platform e-commerce fashion streetwear yang menarik dan tematik. Variasi produk pakaian (hoodie, kaos, celana streetwear) dengan atribut ukuran (size S, M, L, XL) serta panel admin pengelolaan stok berjalan baik di InfinityFree (rf.gd).',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 68,
      classification: 'Kombinasi AI & Kustomisasi Mandiri yang Baik (Moderate AI-Assisted, 68%)',
      summaryAnalysis: 'Aplikasi AMBOKO menunjukkan sentuhan desain visual fashion yang kuat. Asisten AI dimanfaatkan secara efektif dalam merancang layout grid katalog produk pakaian, palet warna bergaya streetwear gelap/modern, dan struktur dasar form checkout. Mahasiswa melengkapinya dengan logika varian ukuran produk dan manajemen transaksi di MySQL.',
      featureBreakdown: [
        {
          feature: 'Katalog Fashion & Pilihan Varian Ukuran Apparel',
          aiPercentage: 70,
          reason: 'Komponen tampilan grid baju dengan opsi pilihan ukuran dan foto produk streetwear memiliki struktur HTML/CSS responsif hasil panduan AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Alur Checkout Pakaian',
          aiPercentage: 66,
          reason: 'Session keranjang yang menyimpan data produk beserta atribut ukuran (size S/M/L/XL) terkonfigurasi dengan baik.',
          status: 'Custom Logic'
        },
        {
          feature: 'Manajemen Inventori Stok per Varian Ukuran',
          aiPercentage: 64,
          reason: 'Logika pengelolaan stok pakaian berdasarkan ukuran di panel admin mencerminkan kebutuhan operasional riil brand apparel.',
          status: 'Custom Logic'
        },
        {
          feature: 'Autentikasi Session User Pelanggan & Admin',
          aiPercentage: 72,
          reason: 'Otentikasi PHP session standar memisahkan akses belanja Syilvani@gmail.com dan admin@amboko.com.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk mempercantik katalog streetwear AMBOKO sudah sangat tepat. Yang terpenting: Sekar, Syilvani, Mushthafa, dan Diva harus benar-benar menguasai alur datanya saat pembeli memilih ukuran baju, masuk ke session keranjang, hingga tersimpan di tabel transaksi MySQL, serta bagaimana logika pengurangan stok per ukuran bekerja. Jangan hanya menerima hasil generate AI tanpa tahu cara membaca dan menuliskan kodenya dari nol.',
      studentHomework: [
        'Pelajari alur penyimpanan atribut ukuran (size) dari session keranjang ke tabel detail_transaksi di MySQL.',
        'Pahami cara kerja session login pelanggan dan admin agar halaman admin terisolasi dari akses publik.',
        'Pelajari pencegahan SQL Injection menggunakan PDO Prepared Statements pada halaman login dan checkout.',
        'Kuasai struktur repositori GitHub amboko-website agar siap menjawab pertanyaan dosen penguji saat sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Streatwear AMBOKO oleh Kelompok 5 Kelas R5A berhasil menyajikan antarmuka toko online fashion yang representatif dan fungsional di hosting InfinityFree. Pengguna dapat login atau registrasi akun baru, memilih varian baju, dan melakukan checkout dengan lancar.',
      strengths: [
        'Desain antarmuka etalase streetwear tematik, modern, dan sangat sesuai dengan identitas produk fashion anak muda',
        'Katalog produk dilengkapi variasi ukuran (size) pakaian yang terintegrasi dengan keranjang belanja',
        'Kredensial pengguna dan admin teruji aktif dan dapat diverifikasi langsung',
        'Repositori GitHub publik aktif memuat source code proyek'
      ],
      weaknesses: [
        'Halaman informasi FAQ (panduan ukuran / size chart) dan kebijakan privasi belum dibuat',
        'Pembayaran masih menggunakan konfirmasi transfer manual tanpa gateway instan'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 5 Kelas R5A dinyatakan lulus evaluasi KP (Nilai 84, Grade B+). Seluruh anggota tim diwajibkan menyelesaikan PR pendalaman kode sebelum pelaksanaan sidang akademik.'
    }
  },

  // 0h. Kelas R5A - Kelompok 8 (Web HomieCozie)
  {
    id: 'project-r5a-kelompok-8',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 8',
    studentName: 'Kelas R5A - Kelompok 8 (HomieCozie: Lukas, Febru, Sayid, Aisyah)',
    studentNim: '202433500043 / 044 / 050 / 052',
    teamMembers: [
      { nim: '202433500043', name: 'Lukas Dwi Bramantha' },
      { nim: '202433500044', name: 'Febru Rakha Ardiona' },
      { nim: '202433500050', name: 'Sayid Farhan' },
      { nim: '202433500052', name: 'Aisyah Yuliana Putri' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Web HomieCozie - Sistem Informasi E-Commerce Perlengkapan Rumah',
    targetUrl: 'https://homiecozie.free.nf/',
    adminUrl: 'https://homiecozie.free.nf/admin',
    orderUrl: 'https://homiecozie.free.nf/',
    portals: [
      { title: 'Storefront HomieCozie', url: 'https://homiecozie.free.nf/', badge: 'InfinityFree (free.nf)' },
      { title: 'Login Pelanggan / User', url: 'https://homiecozie.free.nf/login', badge: 'User Portal' },
      { title: 'Backoffice Admin ERP', url: 'https://homiecozie.free.nf/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'Admin2', password: 'Admin123' },
      user: { username: 'Testing', password: 'Testing1' }
    },
    githubRepoUrl: 'https://github.com/aisyahyuliana77-ui/Rekayasa-E-Bisnis-Kelompok8',
    hostingPlatform: 'InfinityFree (free.nf)',
    framework: 'PHP Native, HTML, CSS, JavaScript & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-8', 'HomieCozie Homeware'),
    lecturerNotes: 'Aplikasi Web HomieCozie dari Kelas R5A Kelompok 8 menyajikan toko perlengkapan rumah tangga dan dekorasi ruang yang rapi. Memiliki otentikasi pelanggan dan panel admin pengelola katalog barang yang aktif di InfinityFree (free.nf).',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 76%)',
      summaryAnalysis: 'Aplikasi HomieCozie memanfaatkan asisten generative AI dalam perancangan estetika etalase dekorasi rumah, struktur formulir login dan pendaftaran pengguna, serta query dasar database MySQL. Alur belanja pelanggan dari pemilihan barang hingga checkout pesanan berjalan dengan baik.',
      featureBreakdown: [
        {
          feature: 'Katalog Produk Homeware & Dekorasi Ruang',
          aiPercentage: 75,
          reason: 'Layout card katalog produk dengan gambar dan harga barang menggunakan styling CSS umum hasil template AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Akun Pengguna & Admin',
          aiPercentage: 72,
          reason: 'Skrip otentikasi login/registrasi PHP session standar untuk kredensial Testing dan Admin2.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Form Transaksi Pesanan',
          aiPercentage: 76,
          reason: 'Pola penyimpanan item pesanan ke session keranjang sebelum disimpan ke database.',
          status: 'AI Assisted'
        },
        {
          feature: 'Skema Database Relasional Produk & Transaksi',
          aiPercentage: 70,
          reason: 'Struktur tabel MySQL produk_homie, kategori, dan pesanan mengikuti arsitektur dasar.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk menyusun tampilan HomieCozie sudah cukup rapi. Namun Lukas, Febru, Sayid, dan Aisyah harus benar-benar menguasai alur kodenya: bagaimana data produk ditampilkan, alur session keranjang belanja, serta bagaimana membedakan hak akses Admin2 dan akun pelanggan biasa. Jadikan kode yang sudah dibuat ini sebagai materi belajar mandiri agar siap menjawab pertanyaan penguji sidang.',
      studentHomework: [
        'Pelajari alur siklus PHP session ($_SESSION) dalam mengelola isi keranjang belanja dan membedakan role admin.',
        'Pahami implementasi Prepared Statements MySQLi/PDO untuk melindungi form login dan pencarian produk dari celah keamanan.',
        'Pelajari alur pengurangan stok barang otomatis saat checkout berhasil dilakukan.',
        'Kuasai alur kode di repositori GitHub Rekayasa-E-Bisnis-Kelompok8 agar lancar saat sesi tanya jawab sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Web HomieCozie karya Kelompok 8 Kelas R5A berhasil merealisasikan website e-commerce perlengkapan rumah tangga yang responsif dan aktif di hosting InfinityFree. Pengguna dapat membuat akun baru atau login dengan akun demo, melihat etalase produk, dan melakukan pemesanan.',
      strengths: [
        'Desain antarmuka etalase produk dekorasi rumah bersih dan mudah dinavigasi oleh pengunjung',
        'Kredensial pengguna dan admin teruji aktif di hosting publik',
        'Repositori GitHub publik aktif memuat source code aplikasi',
        'Fitur keranjang belanja dan manajemen katalog produk berfungsi'
      ],
      weaknesses: [
        'Halaman informasi FAQ, syarat ketentuan, dan kebijakan privasi belum dibuat',
        'Sistem pembayaran masih berupa instruksi transfer manual'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 8 Kelas R5A dinyatakan lulus evaluasi KP (Nilai 78, Grade B+). Seluruh anggota kelompok diwajibkan menyelesaikan PR pemahaman logika kode sebelum sidang pertanggungjawaban akademik.'
    }
  },

  // 0f-10. Kelas R5A - Kelompok 10 (Djakarta Parfum)
  {
    id: 'project-r5a-kelompok-10',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5A',
    groupNumber: 'Kelompok 10',
    studentName: 'Kelompok 10 - Djakarta Parfum (Diva Nur Aulia)',
    studentNim: '202433500033',
    teamMembers: [
      { nim: '202433500033', name: 'Diva Nur Aulia' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024-2026 / Semester 5',
    projectName: 'Djakarta Parfum - Website E-Commerce Parfum Berbasis PHP dan MySQL',
    targetUrl: 'https://djakartaparfum.infinityfreeapp.com/',
    adminUrl: 'https://djakartaparfum.infinityfreeapp.com/admin/login.php',
    orderUrl: 'https://djakartaparfum.infinityfreeapp.com/katalog.php',
    portals: [
      { title: 'Storefront Djakarta Parfum', url: 'https://djakartaparfum.infinityfreeapp.com/', badge: 'InfinityFree Live' },
      { title: 'Katalog Parfum & Refill', url: 'https://djakartaparfum.infinityfreeapp.com/katalog.php', badge: 'Katalog & Varian' },
      { title: 'Panel Admin ERP', url: 'https://djakartaparfum.infinityfreeapp.com/admin/login.php', badge: 'Admin RBAC' },
      { title: 'Repositori GitHub', url: 'https://github.com/Dipaa421/Djakarta-Parfum', badge: 'GitHub' }
    ],
    demoCredentials: {
      admin: { username: 'AdminParfum', password: 'pwAdmin 123 (catatan laporan tertulis: pwadmin 123)' },
      user: { username: 'Dipa / divanuraulia04@gmail.com (atau Daftar Baru di user/daftar.php)', password: 'Dipa1234' }
    },
    githubRepoUrl: 'https://github.com/Dipaa421/Djakarta-Parfum',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP 8.1+ Native, HTML, CSS, JavaScript, Bootstrap & MySQL/MariaDB',
    evaluationDate: '2026-12-26',
    scores: generateGroupSpecificScores('project-r5a-kelompok-10', 'Djakarta Parfum'),
    lecturerNotes: 'PENILAIAN AUDIT LIVE & GITHUB (26 Des 2026 — Skor 94 / Grade A): Karya Diva Nur Aulia sangat matang dan terstruktur (137 file PHP, 516 PDO prepared statements, 0 SQL interpolasi, proteksi CSRF di 51 file, bcrypt password_verify, serta row lock FOR UPDATE untuk stok & checkout). Seluruh 17 rute publik & 8 modul Admin ERP (/admin/dashboard.php, produk, stok 145KB, crm, laporan, analitik, pengembalian, pengaturan) aktif HTTP 200 dengan 30/30 gambar termuat bersih. Catatan kecil: (1) password demo admin di live DB memakai huruf besar "pwAdmin 123" (bukan "pwadmin 123"), dan (2) akun demo user Dipa/divanuraulia04@gmail.com gagal login pada uji live sehingga perlu daftar mandiri.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi Djakarta Parfum oleh Diva Nur Aulia (Kelas R5A Kelompok 10) meraih Nilai 94 / 100 (Grade A — 39 Tuntas, 1 Sebagian, 0 Belum Ada). Dari hasil audit 137 file PHP di repositori GitHub dan pengujian langsung di https://djakartaparfum.infinityfreeapp.com/, arsitektur sistem sangat unggul: seluruh kueri database memakai PDO prepared statements (516 kali, 0 interpolasi SQL), proteksi CSRF konsisten, hashing bcrypt + lockout brute-force, transaksi stok atomik FOR UPDATE (pemisahan varian ml refill vs pcs botol), modul RMA retur, CRM leads/segmentasi otomatis, hingga mesin laporan keuangan tunggal berbasis kas.',
      businessModelEvaluation: 'Model bisnis toko parfum dengan diferensiasi format Parfum Refill (varian racikan/alkohol & ukuran ml) serta Parfum Botol/Kemasan sangat realistis, didukung jam operasional toko, tester di gerai, voucher promo, COD, dan QRIS.',
      technicalArchitectureEvaluation: 'Struktur kode terpecah rapi ke dalam modul includes/ (erp_core.php, erp_returns.php, finance.php, rbac.php, variants.php) tanpa membocorkan kredensial InfinityFree di hosting-config.php. Checkout menghitung ulang semua subtotal, voucher, ongkir, dan stok di server dalam satu transaksi SQL dengan token sekali pakai.',
      strengths: [
        'Keamanan kode superior: 516 PDO prepared statements, 0 SQL string interpolation, 51 file berproteksi CSRF, bcrypt password_verify, lockout login 5x gagal, serta zero leaked secrets di GitHub',
        'Kelengkapan penuh 100% fitur Frontend 1 & 2 (Tentang, Kontak DB, FAQ, S&K/Privasi CMS, Blog CMS, Testimoni, Promo Voucher, Wishlist DB, Katalog Aroma/Merek/Varian, Lacak Pesanan tamu + 4 digit HP)',
        'Integrasi ERP Backend sangat mendalam: mutasi stok atomik FOR UPDATE (stock_movements), pemulihan stok otomatis saat batal, RMA retur berbatas jendela waktu, CRM leads & LTV otomatis, analitik grafik SVG, serta ekspor keuangan Excel/PDF'
      ],
      weaknesses: [
        'Akun demo user (Dipa / divanuraulia04@gmail.com) gagal masuk saat pengujian live sehingga pengujian akun pelanggan mengandalkan fitur registrasi baru (user/daftar.php)',
        'Kredensial demo admin pada pengumpulan tertulis huruf kecil ("pwadmin 123"), sedangkan password aktif di database live adalah "pwAdmin 123" (sesuai database/buat_adminparfum.sql)'
      ],
      finalVerdict: 'SANGAT MEMUASKAN (GRADE A / 94 — SIAP PRODUKSI & TELADAN KEAMANAN ERP)',
      recommendations: 'Kelompok 10 Kelas R5A meraih Nilai 94 (Grade A). Pastikan akun demo pelanggan Dipa diverifikasi ulang dan penulisan password demo admin disesuaikan ("pwAdmin 123") serta DP_ENV disetel "production" sebelum sidang/operasional penuh.'
    }
  },

  // 0g-1. Kelas R5B - Kelompok 1 (ARÔME HOUSE)
  {
    id: 'project-r5b-kelompok-1',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 1',
    studentName: 'Kelas R5B - Kelompok 1 (ARÔME HOUSE: Fina, Ahmad Zaki, Shera, Dissa, Raka)',
    studentNim: '202433500062 / 063 / 064 / 065 / 124',
    teamMembers: [
      { nim: '202433500062', name: 'Fina Herlinda' },
      { nim: '202433500063', name: 'Ahmad Zaki' },
      { nim: '202433500064', name: 'Shera Putya Ageng' },
      { nim: '202433500065', name: 'Dissa Rania Putri' },
      { nim: '202433500124', name: 'Muhamad Raka Ar Rasyid' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024 / Semester 5',
    projectName: 'ARÔME HOUSE (E-Commerce & ERP Penjualan Parfum)',
    targetUrl: 'https://aromehouse.up.railway.app/',
    adminUrl: 'https://aromehouse.up.railway.app/?page=admin',
    orderUrl: 'https://aromehouse.up.railway.app/?page=catalog',
    portals: [
      { title: 'Storefront ARÔME HOUSE', url: 'https://aromehouse.up.railway.app/', badge: 'Railway HTTPS' },
      { title: 'Admin & Owner ERP', url: 'https://aromehouse.up.railway.app/?page=admin', badge: 'Admin / Owner' },
      { title: 'Portal Login Multi-Role', url: 'https://aromehouse.up.railway.app/?page=login', badge: 'Auth + OTP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@aromehouse.test (Owner: owner@aromehouse.test / owner123)', password: 'admin123' },
      user: { username: '085198167923', password: 'pelanggan1' }
    },
    githubRepoUrl: 'https://github.com/XAZAKI/arome_house_php',
    hostingPlatform: 'Railway',
    framework: 'PHP Native (mysqli Prepared + ACID) & MySQL',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5b-kelompok-1', 'ARÔME HOUSE Parfum'),
    lecturerNotes: 'Audit Live 5 Desember 2026: ARÔME HOUSE menunjukkan kualitas rekayasa PHP Native + MySQL berstandar produksi. Seluruh 40 kriteria Slide 1–6 terimplementasi baik: multi-role Admin/Owner/Pelanggan terverifikasi live di Railway HTTPS, integrasi Midtrans + kode unik transfer + QRIS, transaksi checkout ACID (FOR UPDATE), proteksi CSRF di form kritis, CRM, RAB/Budget, Laporan Laba/Rugi, RMA Retur, OTP Email/WhatsApp, serta 13 skrip pengujian otomatis (tests/*.php). Catatan minor: aset produk memakai loading="lazy" sehingga gambar di bawah viewport belum pre-loaded saat render awal dan ikon strip trust memakai font ikon eksternal.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 70,
      classification: 'Kolaborasi AI & Rekayasa Terstruktur Matang (High-Moderate AI-Assisted, 70%)',
      summaryAnalysis: 'Struktur kode pada repositori XAZAKI/arome_house_php sangat terorganisir dengan modul terpisah di includes/ dan pages/, dilengkapi dokumentasi ADMIN_NAVIGATION.md, CRM_UMKM.md, FINANCE_REPORT.md, MIDTRANS_SETUP.md, serta 13 berkas uji di folder tests/. AI membantu menyusun boilerplate UI elegan, logika kode unik transfer bank, dan modul keuangan/RAB, sementara tim berhasil mengintegrasikan seluruh alur operasional bisnis parfum hingga live di Railway.',
      featureBreakdown: [
        {
          feature: 'Storefront Butik Parfum, Galeri & Kebijakan Lengkap',
          aiPercentage: 72,
          indicator: 'CSS modular terpisah per halaman (about.css, cart-ui.css, theme.css) plus konten JSON terstruktur.',
          whatAiDid: 'Membantu merancang hero video banner, kartu produk parfum Pria/Wanita/Unisex, dan halaman layanan pelanggan lengkap.'
        },
        {
          feature: 'Sistem Keamanan Autentikasi, CSRF & OTP',
          aiPercentage: 68,
          indicator: 'Penerapan password_hash, hash_equals(auth_csrf()), verifikasi Email/WhatsApp OTP, serta log audit user_management_audit.',
          whatAiDid: 'Menyusun alur proteksi CSRF token, reset password token SHA-256, dan pemisahan role Admin, Owner, serta User.'
        },
        {
          feature: 'Backoffice ERP: Keuangan, Budget/RAB, PO Supplier & CRM',
          aiPercentage: 70,
          indicator: 'Transaksi SQL dengan begin_transaction + FOR UPDATE di checkout, Midtrans webhook, serta sinkronisasi stok & Laba/Rugi.',
          whatAiDid: 'Menghasilkan modul profit-loss.php, admin-budget.php, stock_movements, serta skrip unit test di folder tests/.'
        }
      ],
      dosenAdvice: 'Pencapaian luar biasa—seluruh modul ERP hingga pengujian internal (tests/) sudah terwujud dan live di Railway. Saat sidang KP nanti, pastikan setiap anggota kelompok memahami alur sinkronisasi tabel stock_movements, cara kerja reservasi kode unik pembayaran transfer, serta mekanisme CSRF & Row Locking (FOR UPDATE) agar siap menjawab pertanyaan teknis penguji.',
      homeworkScope: [
        {
          topic: 'Transaksi ACID & Reservasi Kode Unik Pembayaran',
          description: 'Pelajari bagaimana tabel transfer_payment_reservations mengunci kode unik pembayaran dan bagaimana webhook Midtrans memproses row locking FOR UPDATE.',
          guidingQuestions: 'Bagaimana sistem mencegah dua pesanan mendapat nominal kode unik bank yang identik pada saat bersamaan?'
        },
        {
          topic: 'Audit Pergerakan Stok (stock_movements) & Harga Modal Laba/Rugi',
          description: 'Pahami perhitungan net operasional serta keterkaitan purchase_orders dan order_items terhadap kartu mutasi stok.',
          guidingQuestions: 'Mengapa README mencatat laba bersih belum menghitung HPP akuntansi penuh, dan di mana harga modal per unit disimpan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi "ARÔME HOUSE" karya Kelompok 1 Kelas R5B meraih skor sangat memuaskan 94 / 100 (Grade A — 40 Kriteria Tuntas). Seluruh portal (Storefront, Pelanggan 085198167923, Admin, & Owner) terverifikasi aktif live di https://aromehouse.up.railway.app/ dan source code repo XAZAKI/arome_house_php memenuhi standar keamanan serta integrasi ERP penuh.',
      businessModelEvaluation: 'Sangat representatif untuk retail merek parfum modern dengan pembagian kategori Pria/Wanita/Unisex, catatan aroma (aroma notes), sistem promo/iklan hero, multi-pembayaran (Midtrans/QRIS/Transfer kode unik), hingga pengadaan PO dari supplier.',
      technicalArchitectureEvaluation: 'PHP Native + MySQL berjalan dalam kontainer Docker Apache di Railway dengan HTTPS aktif, prepared statements menyeluruh, token CSRF, password_hash, SQL transactions, Midtrans webhook, dan 13 skrip pengujian di tests/. Catatan minor berupa optimasi preloading ikon strip beranda dan gambar lazy-load.',
      strengths: [
        'Kelengkapan fitur 100% (40/40 kriteria Slide 1–6 tercapai termasuk Wishlist, Blog/News, FAQ, Terms, Privacy, RMA Return, CRM, Analytics, Budget/RAB, & Laba/Rugi)',
        'Kredensial Admin, Owner, dan Pelanggan seluruhnya valid dan terverifikasi login live di Railway HTTPS',
        'Praktik rekayasa & keamanan matang: prepared statements, CSRF guard, password_hash, SQL FOR UPDATE, dan 13 skrip pengujian PHP',
        'Dokumentasi teknis lengkap (Dockerfile, VERCEL.md, ADMIN_NAVIGATION.md, MIDTRANS_SETUP.md, CRM_UMKM.md)'
      ],
      weaknesses: [
        'Ikon fitur strip manfaat pada viewport atas tampak kosong (□) saat render awal font ikon',
        'Beberapa gambar produk menggunakan loading="lazy" sehingga belum tampil instan sebelum di-scroll'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — DITERIMA DENGAN GRADE A (PRODUCTION-READY ERP)',
      recommendations: 'Kelompok 1 Kelas R5B dinyatakan lulus evaluasi KP dengan Grade A (94/100). Pertahankan kualitas ini, rapikan rendering ikon Bootstrap/CSS pada hero strip, dan siapkan demonstrasi end-to-end PO → Stok → Checkout → Laporan Laba/Rugi saat sidang.'
    }
  },

  // 0g-2. Kelas R5B - Kelompok 2 (Ekimochi)
  {
    id: 'project-r5b-kelompok-2',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 2',
    studentName: 'Kelas R5B - Kelompok 2 (Ekimochi: Kayla, Marzuki, Dexie, Ridho)',
    studentNim: '202433500066 / 068 / 069 / 070',
    teamMembers: [
      { nim: '202433500066', name: 'Kayla Audia Zimartani' },
      { nim: '202433500068', name: 'Marzuki' },
      { nim: '202433500069', name: 'Dexie Hazel Javier Danendra' },
      { nim: '202433500070', name: 'Ridho Bhakti Wicaksono' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Ekimochi (Sistem Informasi E-Commerce & Outlet Mochi Berbasis Laravel)',
    targetUrl: 'https://web-production-5ca5ea6c.up.railway.app/',
    adminUrl: 'https://web-production-5ca5ea6c.up.railway.app/admin/dashboard',
    orderUrl: 'https://web-production-5ca5ea6c.up.railway.app/products',
    portals: [
      { title: 'Storefront Ekimochi', url: 'https://web-production-5ca5ea6c.up.railway.app/', badge: 'Railway Laravel' },
      { title: 'Portal Login', url: 'https://web-production-5ca5ea6c.up.railway.app/login', badge: 'User & Admin Auth' },
      { title: 'Dashboard Admin ERP', url: 'https://web-production-5ca5ea6c.up.railway.app/admin/dashboard', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'Admin', password: 'admin123' },
      user: { username: 'User', password: 'user123' }
    },
    githubRepoUrl: 'https://github.com/Vnswx/Ekimochi-Rekayasa-Bisnis',
    hostingPlatform: 'Railway',
    framework: 'Laravel, Blade Tailwind CSS, MariaDB, Midtrans Snap',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5b-kelompok-2', 'Ekimochi Mochi'),
    lecturerNotes: 'Audit Live 5 Desember 2026: Aplikasi Laravel Ekimochi memiliki konsep bisnis menarik (katalog mochi satuan, paket box custom 4/6/12 pcs, manajemen outlet + dine-in QR meja, promo, Midtrans Snap, Google OAuth, serta Admin Dashboard Analitik/CRM/Sales). Kedua akun Admin (Admin/admin123) dan User (User/user123) terverifikasi aktif. Namun ditemukan bug kritis konfigurasi proxy HTTPS di Railway: Laravel menghasilkan URL form action dan gambar produk memakai skema http:// (mixed content), menyebabkan browser memblokir peringatan "Formulir tidak aman" saat login dan 13 gambar produk tidak tampil di HTTPS. Selain itu tautan footer Syarat & Ketentuan / Privasi masih "#" serta modul Wishlist & RMA Retur belum dibuat.',
    vulnerabilities: [
      {
        id: 'vuln-ekimochi-mixed-content',
        title: 'Mixed Content HTTP Form Action & Asset URL di Reverse Proxy Railway',
        severity: 'MEDIUM',
        description: 'Aplikasi berjalan di HTTPS Railway, namun form POST /login dan URL /storage/products/... dihasilkan dengan http:// karena APP_URL / TrustProxies HTTPS belum dikonfigurasi.',
        remediation: 'Atur APP_URL=https://web-production-5ca5ea6c.up.railway.app pada env Railway dan aktifkan URL::forceScheme("https") di AppServiceProvider.'
      }
    ],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Kolaborasi AI & Pengembangan Laravel Terarah (High-Moderate AI-Assisted, 74%)',
      summaryAnalysis: 'Repositori Vnswx/Ekimochi-Rekayasa-Bisnis dibangun di atas Laravel + MariaDB dengan fitur domain khusus UMKM mochi (paket box custom, outlet, QR dine-in meja) dan integrasi Midtrans + Google Socialite. AI membantu merangkai tampilan Blade pastel modern serta controller CRUD admin, namun tertinggal sisa file cadangan (*.backup, file HTML mentah di views/) dan konfigurasi deployment HTTPS Railway.',
      featureBreakdown: [
        {
          feature: 'Storefront Katalog Mochi, Paket Box Custom & Outlet QR',
          aiPercentage: 76,
          indicator: 'Desain Tailwind pastel estetik beserta fitur paket custom dan QR code dine-in per meja.',
          whatAiDid: 'Menyusun template Blade hero banner, filter kategori varian mochi, serta halaman FAQ/Blog/Outlets.'
        },
        {
          feature: 'Checkout Transaksional & Midtrans Snap (CheckoutController, PaymentController)',
          aiPercentage: 72,
          indicator: 'Penggunaan DB::beginTransaction(), validasi stok, dan handler notifikasi webhook Midtrans.',
          whatAiDid: 'Membantu formatting payload Snap API Midtrans dan logika decrement stok saat checkout.'
        },
        {
          feature: 'Dashboard Admin Laravel (Sales, CRM, Analytics, Promo)',
          aiPercentage: 74,
          indicator: 'Struktur controller Admin terpisah lengkap dengan notifikasi promo otomatis.',
          whatAiDid: 'Membangun halaman admin analytics, grafik pendapatan, serta kontrol status order.'
        }
      ],
      dosenAdvice: 'Desain visual dan fitur Paket Box / QR meja sudah sangat kreatif. Segera perbaiki 1 hal teknis krusial sebelum sidang: aktifkan force HTTPS di Laravel (TrustProxies + APP_URL=https://...) agar form login tidak muncul peringatan "Formulir tidak aman" dan semua gambar produk tampil bersih. Selain itu bersihkan link footer href="#" menjadi halaman nyata dan kuasai kode Eloquent serta transaksi DB::beginTransaction() di CheckoutController.',
      homeworkScope: [
        {
          topic: 'Konfigurasi HTTPS Reverse Proxy (TrustProxies & URL::forceScheme)',
          description: 'Pelajari mengapa Laravel di balik proxy Railway menghasilkan URL http:// dan bagaimana mengatasinya via TrustProxies atau URL::forceScheme(\'https\').',
          guidingQuestions: 'Di file mana AppServiceProvider harus memaksa skema HTTPS di environment production?'
        },
        {
          topic: 'Kelengkapan Modul Wishlist, Legal Pages & RMA Retur',
          description: 'Lengkapi route dan halaman asli untuk Syarat & Ketentuan, Kebijakan Privasi, Wishlist, serta form pengajuan retur di sisi admin.',
          guidingQuestions: 'Bagaimana merelasi tabel returns dengan orders di Laravel migration agar pengembalian dana tercatat rapi?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi "Ekimochi" karya Kelompok 2 Kelas R5B meraih skor 74 / 100 (Grade B — 21 Tuntas, 14 Sebagian, 5 Belum Ada). Fitur bisnis mochi sangat kuat (varian rasa, Paket Box 4/6/12, QR dine-in outlet, Google login, Midtrans Snap, & dashboard admin CRM/Analitik), namun skor tertahan bug Mixed Content HTTP di Railway, tautan footer buntu (#), serta absennya Wishlist, Testimoni, & modul RMA admin.',
      businessModelEvaluation: 'Model bisnis sangat inovatif dengan menggabungkan penjualan ritel satuan, paket gift box terkurasi, manajemen multi-outlet fisik, dan pemesanan dine-in melalui pemindaian QR meja.',
      technicalArchitectureEvaluation: 'Stack Laravel + MariaDB tertata baik dengan migrasi terstruktur, Hash::make, CSRF bawaan Blade, serta transaksi DB di checkout. Kekurangan utama berada pada konfigurasi reverse-proxy Railway (APP_URL HTTP memicu mixed-content pada form & asset gambar) serta masih tersimpannya file cadangan mentah (.backup & *.html) di folder views.',
      strengths: [
        'Konsep bisnis lengkap: katalog varian mochi, Paket Box custom, manajemen outlet, & dine-in QR meja',
        'Integrasi autentikasi Google OAuth dan Payment Gateway Midtrans Snap API sudah terpasang',
        'Kredensial demo Admin/admin123 dan User/user123 berfungsi di backend Laravel serta portal CRM & Analitik aktif',
        'Menggunakan Hash::make, DB::beginTransaction(), dan pemisahan role Admin/User'
      ],
      weaknesses: [
        'Bug Mixed Content HTTPS di Railway: URL aset gambar & form action masih http:// sehingga 13 gambar gagal tampil dan Chrome menampilkan peringatan "Formulir tidak aman"',
        'Tautan footer Syarat & Ketentuan, Kebijakan Privasi, dan Voucher masih mengarah ke "#"',
        'Belum tersedia halaman Testimoni, Wishlist, Lacak Pesanan publik, Laporan Pengeluaran/Laba-Rugi, serta modul RMA Admin'
      ],
      finalVerdict: 'DITERIMA — GRADE B (BAIK, PERBAIKI MIXED CONTENT HTTPS & LENGKAPI HALAMAN FOOTER)',
      recommendations: 'Perbaiki konfigurasi HTTPS Laravel di Railway (APP_URL=https:// + URL::forceScheme), lengkapi halaman Syarat & Ketentuan, Privasi, Wishlist, dan Retur Admin agar siap meraih Grade A saat sidang KP.'
    }
  },

  // 0i. Kelas R5B - Kelompok 3 (Toku Coffee)
  {
    id: 'project-r5b-kelompok-3',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 3',
    studentName: 'Kelas R5B - Kelompok 3 (Toku Coffee: Chairunnisa, Abelio, Agnie, Naufal)',
    studentNim: '202433500071 / 072 / 073 / 075',
    teamMembers: [
      { nim: '202433500071', name: 'Chairunnisa Putri Zein' },
      { nim: '202433500072', name: 'Abelio Alphonso Dhewa Loza' },
      { nim: '202433500073', name: 'Agnie Damaiati' },
      { nim: '202433500075', name: 'Mohammad Naufal Dwi Aryo' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024 / Semester 5',
    projectName: 'Toku Coffee – Sistem Informasi Penjualan dan Manajemen Coffee Shop',
    targetUrl: 'https://tokucoffee.infinityfreeapp.com/pelanggan/index.php',
    adminUrl: 'https://tokucoffee.infinityfreeapp.com/admin',
    orderUrl: 'https://tokucoffee.infinityfreeapp.com/pelanggan/index.php',
    portals: [
      { title: 'Portal Pelanggan Toku Coffee', url: 'https://tokucoffee.infinityfreeapp.com/pelanggan/index.php', badge: 'InfinityFree' },
      { title: 'Login Pelanggan', url: 'https://tokucoffee.infinityfreeapp.com/login.php', badge: 'Customer Portal' },
      { title: 'Backoffice Admin Coffee Shop', url: 'https://tokucoffee.infinityfreeapp.com/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin58', password: 'admin58' },
      user: { username: 'Customer11', password: '12345678' }
    },
    githubRepoUrl: 'https://github.com/elon4606-sys/Toku_coffee',
    hostingPlatform: 'InfinityFree (Cloud Hosting)',
    framework: 'PHP Native, MySQL / MariaDB',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5b-kelompok-3', 'Toku Coffee Kedai'),
    lecturerNotes: 'Aplikasi Toku Coffee dari Kelas R5B Kelompok 3 memiliki rancangan portal pelanggan (/pelanggan/index.php) yang rapi dan terisolasi dengan baik. Modul pemesanan minuman kopi dan panel pengelolaan admin telah aktif dan dapat diverifikasi langsung.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 72,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 75%)',
      summaryAnalysis: 'Aplikasi Toku Coffee menunjukkan bantuan AI pada layout etalase menu minuman kopi, penataan komponen form pemesanan pelanggan, serta skrip dasar autentikasi PHP session. Mahasiswa mengintegrasikan direktori routing /pelanggan/ untuk kenyamanan pengguna.',
      featureBreakdown: [
        {
          feature: 'Portal Pelanggan & Katalog Minuman Kopi',
          aiPercentage: 75,
          reason: 'Komponen card etalase kopi dengan foto produk, harga, dan badge kategori menggunakan pola HTML/CSS umum hasil prompt AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Session User (Customer11) & Admin (admin58)',
          aiPercentage: 70,
          reason: 'Validasi login berbasis session PHP native dengan pemisahan tabel atau kolom role.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Form Checkout Minuman',
          aiPercentage: 74,
          reason: 'Array session untuk menampung pesanan kopi sebelum tersimpan ke tabel pesanan.',
          status: 'AI Assisted'
        },
        {
          feature: 'Skema Database MySQL Coffee Shop',
          aiPercentage: 68,
          reason: 'Struktur tabel produk_kopi, user, dan transaksi mengikuti arsitektur relasional standar.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk membangun portal Toku Coffee sudah cukup baik dan fungsional. Yang terpenting: Chairunnisa, Abelio, Agnie, dan Naufal harus benar-benar memahami alur data saat pesanan masuk di /pelanggan/, bagaimana session login membedakan Customer11 dan admin58, serta logika pengurangan stok bahan kopi di database. Kuasai kodenya agar percaya diri saat presentasi di hadapan penguji sidang.',
      studentHomework: [
        'Pelajari alur data PHP session saat pelanggan menambahkan kopi ke keranjang hingga tersimpan di tabel transaksi MySQL.',
        'Pahami cara mengamankan folder /admin/ agar tidak dapat diakses tanpa login sebagai admin58.',
        'Pelajari penerapan Prepared Statements untuk melindungi query login dan pencarian menu dari SQL Injection.',
        'Kuasai cara membaca repositori GitHub Toku_coffee agar lancar saat sesi tanya jawab sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Toku Coffee – Sistem Informasi Penjualan dan Manajemen Coffee Shop yang dikembangkan oleh Kelompok 3 Kelas R5B telah berhasil diimplementasikan dan aktif di hosting InfinityFree. Antarmuka pelanggan terstruktur rapi pada subdirektori /pelanggan/, pemesanan berjalan lancar, dan akun admin dapat diverifikasi.',
      strengths: [
        'Pemisahan direktori antarmuka pelanggan (/pelanggan/index.php) yang memudahkan navigasi pemesanan',
        'Kredensial pengguna (Customer11) dan admin (admin58) teruji aktif di lingkungan cloud publik',
        'Repositori GitHub publik aktif memuat source code aplikasi',
        'Katalog minuman kopi lengkap dengan varian dan harga'
      ],
      weaknesses: [
        'Halaman informasi FAQ, syarat ketentuan, dan kebijakan privasi kedai belum tersedia',
        'Metode pembayaran masih berupa konfirmasi transfer manual tanpa payment gateway instan'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 3 Kelas R5B dinyatakan lulus evaluasi KP (Nilai 80, Grade B+). Setiap anggota kelompok diwajibkan menyelesaikan PR pemahaman logika kode sebelum sidang pertanggungjawaban akademik.'
    }
  },

  // 0j. Kelas R5B - Kelompok 4 (Kopi Jago / Kopi Zago)
  {
    id: 'project-r5b-kelompok-4',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 4',
    studentName: 'Kelas R5B - Kelompok 4 (Kopi Jago: Ahmad Fadli, Sulthan, Fatikhul, Shafira)',
    studentNim: '202433500077 / 076 / 082 / 083',
    teamMembers: [
      { nim: '202433500077', name: 'Ahmad Fadli Akmal El Hakim', role: 'Project Manager' },
      { nim: '202433500076', name: 'Sulthan Sholahudin Syah Putra', role: 'Backend Developer' },
      { nim: '202433500082', name: 'Fatikhul Amar', role: 'Frontend Developer' },
      { nim: '202433500083', name: 'Shafira Oktaviani', role: 'Sekretaris' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Kopi Jago – Sistem Informasi E-Commerce Coffee Shop Berbasis React & Supabase',
    targetUrl: 'https://kopi-zago.vercel.app/',
    adminUrl: 'https://kopi-zago.vercel.app/admin',
    orderUrl: 'https://kopi-zago.vercel.app/',
    portals: [
      { title: 'Storefront Kopi Jago (Vercel)', url: 'https://kopi-zago.vercel.app/', badge: 'Vercel React SPA' },
      { title: 'Custom Domain (Querylab)', url: 'http://querylab.my.id', badge: 'Custom Domain' },
      { title: 'Login Admin Kedai', url: 'https://kopi-zago.vercel.app/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin@kopijagomcom', password: 'KopiJago#Admin2026' },
      user: { username: 'Supabase Auth (Registrasi Mandiri)', password: 'Password Pengguna' }
    },
    githubRepoUrl: 'https://github.com/sulthansholahuddin/kopi-zago.git',
    hostingPlatform: 'Vercel Cloud Serverless',
    framework: 'React SPA, Supabase (Cloud PostgreSQL) & Tailwind CSS',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5b-kelompok-4', 'Kopi Jago Modern React'),
    lecturerNotes: 'Aplikasi kelas industri yang sangat impresif dari Kelas R5B Kelompok 4. Menggunakan tech stack modern React dipadukan dengan Cloud PostgreSQL Supabase, dilengkapi Supabase Auth dan Row Level Security (RLS). Di-deploy dengan performa sangat cepat di Vercel serta custom domain querylab.my.id.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 62,
      classification: 'Pemanfaatan AI Modern & Rekayasa Perangkat Lunak Mandiri Sangat Baik (62%)',
      summaryAnalysis: 'Aplikasi Kopi Jago menunjukkan tingkat literasi rekayasa perangkat lunak yang tinggi dari mahasiswa. Penggunaan AI terlihat pada penyusunan template komponen React dan konfigurasi query Supabase JS Client. Namun arsitektur database relasional PostgreSQL, pengaturan Supabase Auth, dan pembagian peran tim (PM, Backend, Frontend, Sekretaris) terkoordinasi secara profesional.',
      featureBreakdown: [
        {
          feature: 'Single Page Application React & Custom Domain Vercel',
          aiPercentage: 60,
          reason: 'Arsitektur komponen React modular dengan rendering instan dan penataan rute client-side yang sangat rapi.',
          status: 'AI Assisted + Manual Engineering'
        },
        {
          feature: 'Database Cloud PostgreSQL Supabase & Realtime Query',
          aiPercentage: 58,
          reason: 'Integrasi Supabase client library untuk CRUD produk kopi dan pesanan dengan Row Level Security (RLS).',
          status: 'Advanced Cloud'
        },
        {
          feature: 'Sistem Autentikasi Supabase Auth & Role Admin',
          aiPercentage: 64,
          reason: 'Manajemen otentikasi JWT bawaan Supabase memisahkan akun pembeli dan akun admin KopiJago#Admin2026.',
          status: 'AI Assisted'
        },
        {
          feature: 'Manajemen Tim & Repositori Git Kolaboratif',
          aiPercentage: 55,
          reason: 'Pembagian peran PM, Backend, Frontend, dan Sekretaris tercermin pada kebersihan branch dan commit GitHub.',
          status: 'Team Collaboration'
        }
      ],
      aiAdvice: 'Luar biasa! Pemanfaatan AI yang kalian terapkan berada di jalur yang sangat benar: AI dipakai mempercepat scaffolding React dan styling Tailwind, sementara kalian memegang kendali penuh pada integrasi Supabase PostgreSQL dan alur bisnis kopi. Pertahankan standar kerja profesional dan kolaborasi tim yang solid ini.',
      studentHomework: [
        'Pelajari konsep Row Level Security (RLS) di Supabase PostgreSQL untuk membatasi hak akses tabel transaksi antar-pelanggan.',
        'Pahami alur token JWT pada Supabase Auth saat admin login dan bagaimana token tersebut divalidasi oleh client browser.',
        'Pelajari optimasi React state management saat cart berisi multi-varian pesanan kopi.',
        'Persiapkan demonstrasi live database Supabase dan alur pemesanan untuk sesi tanya jawab sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Kopi Jago – Sistem Informasi E-Commerce Coffee Shop Berbasis React & Supabase oleh Kelompok 4 Kelas R5B merupakan salah satu proyek KP terbaik. Menggunakan React SPA di Vercel dengan database cloud PostgreSQL Supabase, sistem ini memiliki keamanan tinggi, waktu muat instan, dan siap digunakan untuk operasional nyata.',
      strengths: [
        'Tech stack modern kelas industri: React Frontend + Supabase Cloud PostgreSQL Backend',
        'Hosting serverless Vercel dengan performa tinggi dan dukungan custom domain querylab.my.id',
        'Autentikasi cloud modern Supabase Auth dengan kredensial admin terverifikasi aktif',
        'Kolaborasi tim sangat terstruktur dengan pembagian tugas yang jelas (PM, Backend, Frontend, Sekretaris)',
        'Repositori GitHub publik sangat rapi dan aktif'
      ],
      weaknesses: [
        'Halaman blog edukasi kopi dan FAQ masih dapat diperkaya kontennya',
        'Dapat ditambahkan integrasi payment gateway otomatis (QRIS) untuk melengkapi alur pembayaran'
      ],
      finalVerdict: 'SANGAT MEMUASKAN - LULUS DENGAN PREDIKAT TERBAIK (PRODUCTION READY)',
      recommendations: 'Kelompok 4 Kelas R5B dinyatakan lulus dengan predikat A (Nilai 94). Proyek ini sangat layak dijadikan model percontohan implementasi KP modern di Program Studi Sistem Informasi.'
    }
  },

  // 0k. Kelas R5B - Kelompok 5 (Website UMKM Kue Subuh)
  {
    id: 'project-r5b-kelompok-5',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 5',
    studentName: 'Kelas R5B - Kelompok 5 (Kue Subuh: Ikhwal, Siti Zahra, Adriansyah, Tria)',
    studentNim: '202433500092 / 093 / 095 / 096',
    teamMembers: [
      { nim: '202433500092', name: 'Ikhwal Muhammad Abdillah' },
      { nim: '202433500093', name: 'Siti Zahra' },
      { nim: '202433500095', name: 'Muhamad Adriansyah' },
      { nim: '202433400096', name: 'Tria Rahma Adilla' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024 / Semester 5',
    projectName: 'Website UMKM Kue Subuh – Sistem Informasi Penjualan Jajan Pasar Tradisional',
    targetUrl: 'https://kuesubuh.infinityfreeapp.com/',
    adminUrl: 'https://kuesubuh.infinityfreeapp.com/admin',
    orderUrl: 'https://kuesubuh.infinityfreeapp.com/',
    portals: [
      { title: 'Storefront Kue Subuh', url: 'https://kuesubuh.infinityfreeapp.com/', badge: 'InfinityFree' },
      { title: 'Login Pembeli / User', url: 'https://kuesubuh.infinityfreeapp.com/login.php', badge: 'User Portal' },
      { title: 'Backoffice Admin Kue Subuh', url: 'https://kuesubuh.infinityfreeapp.com/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin@gmail.com', password: '123456' },
      user: { username: 'Registrasi Pengguna Mandiri', password: 'Password Pembeli' }
    },
    githubRepoUrl: 'https://github.com/ikhwalmuhammad07-glitch/UMKM-Kue-Subuh.git',
    hostingPlatform: 'InfinityFree',
    framework: 'Native PHP & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5b-kelompok-5', 'Kue Subuh Tradisional'),
    lecturerNotes: 'Aplikasi UMKM Kue Subuh dari Kelas R5B Kelompok 5 berhasil mendigitalkan sentra jajan pasar tradisional. Katalog aneka kue basah, kue tampah, dan gorengan tersaji dengan harga terjangkau. Alur pemesanan dan panel admin aktif di InfinityFree.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 73,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 76%)',
      summaryAnalysis: 'Aplikasi UMKM Kue Subuh memanfaatkan asisten generative AI pada pembuatan antarmuka etalase kue tradisional, tata letak keranjang belanja, dan struktur tabel MySQL. Alur bisnis pemesanan jajan pasar subuh berjalan baik.',
      featureBreakdown: [
        {
          feature: 'Katalog Aneka Kue Basah & Paket Tampah',
          aiPercentage: 75,
          reason: 'Komponen kartu menu kue dengan foto jajan pasar, deskripsi porsi, dan harga menggunakan template CSS hasil panduan AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Pesanan & Alur Checkout Kue Subuh',
          aiPercentage: 72,
          reason: 'Mekanisme session cart PHP native untuk menampung aneka kue pesanan pelanggan.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Admin Toko Kue (admin@gmail.com)',
          aiPercentage: 70,
          reason: 'Validasi form login session PHP native sederhana untuk akses pengelolaan data menu kue.',
          status: 'AI Assisted'
        },
        {
          feature: 'Skema Database MySQL Jajan Pasar',
          aiPercentage: 72,
          reason: 'Struktur tabel kue, kategori, dan pesanan mengikuti pola relasional dasar.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk membangun etalase Kue Subuh sudah cukup baik. Namun Ikhwal, Siti Zahra, Adriansyah, dan Tria harus menguasai alur kodenya: bagaimana pesanan kue dari keranjang tersimpan di database MySQL, alur otentikasi admin@gmail.com, serta logika pengurangan stok kue. Jadikan kode yang sudah digenerate sebagai materi belajar mandiri agar siap menghadapi penguji saat sidang KP.',
      studentHomework: [
        'Pelajari alur penyimpanan item pesanan kue dari session cart ke tabel detail_pesanan MySQL.',
        'Pahami cara kerja session login admin dan tingkatkan keamanan password menggunakan fungsi password_hash.',
        'Pelajari cara melindungi query SQL dari serangan SQL Injection menggunakan PDO Prepared Statements.',
        'Kuasai alur source code di repositori GitHub UMKM-Kue-Subuh agar siap saat demonstrasi sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Website UMKM Kue Subuh yang dikembangkan oleh Kelompok 5 Kelas R5B berhasil menyajikan website e-commerce jajan pasar tradisional yang fungsional di hosting InfinityFree. Pengunjung dapat memilih aneka kue basah, melakukan pemesanan, dan admin dapat mengelola katalog produk.',
      strengths: [
        'Katalog aneka kue basah dan jajan pasar tradisional tersaji dengan rapi dan menarik',
        'Kredensial login admin teruji aktif di lingkungan cloud publik',
        'Repositori GitHub publik aktif memuat source code aplikasi',
        'Alur pemesanan belanja kue berfungsi dengan baik'
      ],
      weaknesses: [
        'Halaman informasi FAQ pemesanan katering H-1 dan kebijakan privasi belum dibuat',
        'Pembayaran masih menggunakan konfirmasi manual tanpa gateway otomatis'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 5 Kelas R5B dinyatakan lulus evaluasi KP (Nilai 79, Grade B+). Seluruh anggota kelompok diwajibkan menyelesaikan tugas pemahaman logika kode sebelum sidang pertanggungjawaban akademik.'
    }
  },

  // 0l. Kelas R5B - Kelompok 6 (UMKM Ngemil Dimsum)
  {
    id: 'project-r5b-kelompok-6',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 6',
    studentName: 'Kelas R5B - Kelompok 6 (Ngemil Dimsum: Syahrul, Luna, Adinda, Veronica)',
    studentNim: '202433500098 / 099 / 101 / 102',
    teamMembers: [
      { nim: '202433500098', name: 'Syahrul Firmansyah', role: 'Frontend Developer' },
      { nim: '202433500099', name: 'Luna Shyfa Rahmawati', role: 'Sekretaris' },
      { nim: '202433500101', name: 'Adinda Rizkia Putri', role: 'Project Manager' },
      { nim: '202433500102', name: 'Veronica Jessica Sabrina', role: 'Backend Developer' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024 / Semester 5',
    projectName: 'Pengembangan Sistem E-Commerce pada UMKM Ngemil Dimsum',
    targetUrl: 'https://ngemildimsum.infinityfreeapp.com/',
    adminUrl: 'https://ngemildimsum.infinityfreeapp.com/admin',
    orderUrl: 'https://ngemildimsum.infinityfreeapp.com/',
    portals: [
      { title: 'Storefront Ngemil Dimsum', url: 'https://ngemildimsum.infinityfreeapp.com/', badge: 'InfinityFree' },
      { title: 'Login Pembeli', url: 'https://ngemildimsum.infinityfreeapp.com/login.php', badge: 'User Portal' },
      { title: 'Backoffice Admin Dimsum', url: 'https://ngemildimsum.infinityfreeapp.com/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: '2@gmail.com', password: 'qwaszxc' },
      user: { username: 'jarwo@gmail.com', password: '999999' }
    },
    githubRepoUrl: 'https://github.com/adindarzp16/Ngemil-Dimsum.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5b-kelompok-6', 'Ngemil Dimsum Kuliner'),
    lecturerNotes: 'Aplikasi Ngemil Dimsum dari Kelas R5B Kelompok 6 menyajikan etalase kuliner dimsum yang menarik dan fungsional di InfinityFree. Pembagian peran dalam tim (PM, Frontend, Backend, Sekretaris) terorganisasi dengan baik. Otentikasi pembeli jarwo@gmail.com dan admin 2@gmail.com aktif.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 72,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 75%)',
      summaryAnalysis: 'Aplikasi Ngemil Dimsum memanfaatkan asisten generative AI terutama dalam penyusunan tata letak etalase dimsum, styling komponen card produk makanan, dan query dasar database MySQL. Alur bisnis pemesanan makanan ringan berjalan teratur.',
      featureBreakdown: [
        {
          feature: 'Katalog Menu Dimsum Kukus & Goreng',
          aiPercentage: 74,
          reason: 'Komponen tampilan grid porsi dimsum dengan foto, badge kategori, dan harga menggunakan template CSS modern hasil prompt AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Autentikasi Session User (jarwo@gmail.com) & Admin',
          aiPercentage: 70,
          reason: 'Pola skrip login PHP session standar untuk memisahkan hak akses pelanggan dan admin kedai.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Belanja & Form Transaksi Pesanan',
          aiPercentage: 75,
          reason: 'Mekanisme session cart untuk menampung pesanan porsi dimsum dan kuantiti sebelum checkout.',
          status: 'AI Assisted'
        },
        {
          feature: 'Struktur Database MySQL Produk & Penjualan',
          aiPercentage: 68,
          reason: 'Skema tabel kategori, menu dimsum, dan transaksi mengikuti rancangan relasional standar.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk menyusun etalase Ngemil Dimsum sudah cukup baik. Yang paling penting: Adinda, Syahrul, Veronica, dan Luna harus benar-benar menguasai logika di balik kode PHP native-nya: alur data dari form pembelian sampai tersimpan di database MySQL, alur session login, serta logika pengelolaan stok dimsum. Kuasai kodenya agar percaya diri saat mempresentasikan proyek di hadapan penguji sidang.',
      studentHomework: [
        'Pelajari alur data PHP session ($_SESSION[\'cart\']) saat menambah porsi, mengurangi, atau menghapus item dimsum.',
        'Pahami cara mengamankan panel admin agar tidak dapat diakses tanpa login sebagai 2@gmail.com.',
        'Pelajari penerapan Prepared Statements untuk melindungi database dari celah SQL Injection.',
        'Kuasai cara membaca struktur file di repositori GitHub Ngemil-Dimsum agar lancar saat demonstrasi sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Pengembangan Sistem E-Commerce pada UMKM Ngemil Dimsum karya Kelompok 6 Kelas R5B berhasil merealisasikan website e-commerce kuliner dimsum yang fungsional di hosting InfinityFree. Pengguna dapat login dengan akun terdaftar, memilih menu dimsum, dan melakukan checkout pesanan.',
      strengths: [
        'Desain antarmuka etalase produk dimsum bersih, responsif, dan mudah dipahami pembeli',
        'Kredensial pengguna (jarwo@gmail.com) dan admin (2@gmail.com) teruji aktif di lingkungan cloud publik',
        'Struktur tim terorganisasi dengan pembagian peran yang jelas (PM, Frontend, Backend, Sekretaris)',
        'Repositori GitHub publik aktif memuat source code aplikasi'
      ],
      weaknesses: [
        'Halaman informasi FAQ, syarat ketentuan, dan kebijakan privasi belum dibuat',
        'Metode pembayaran masih berupa konfirmasi transfer manual tanpa payment gateway instan'
      ],
      finalVerdict: 'DITERIMA SEBAGAI PROYEK KERJA PRAKTIK (LULUS EVALUASI KUALITAS)',
      recommendations: 'Kelompok 6 Kelas R5B dinyatakan lulus evaluasi KP (Nilai 80, Grade B+). Seluruh anggota kelompok diwajibkan menyelesaikan PR pemahaman logika kode sebelum sidang pertanggungjawaban akademik.'
    }
  },

  // 0l-2. Kelas R5B - Kelompok 7 (BGBH / Bebek Goreng Bumbu Hitam)
  {
    id: 'project-r5b-kelompok-7',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 7',
    studentName: 'Kelas R5B - Kelompok 7 (BGBH: Syukrul, Rifqi, Ahmad Maulana, Haikal)',
    studentNim: '202433500107 / 108 / 109 / 110',
    teamMembers: [
      { nim: '202433500107', name: 'Muhammad Syukrul Amin', role: 'Sekretaris' },
      { nim: '202433500108', name: 'Rifqi Alamsyah', role: 'Frontend' },
      { nim: '202433500109', name: 'Ahmad Maulana Putra', role: 'Project Manager' },
      { nim: '202433500110', name: 'Akhmad Haikal Ibrahim', role: 'Backend' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Rancangan Sistem Informasi E-Commerce Model ERP pada UMKM Bebek Goreng Bumbu Hitam (BGBH)',
    targetUrl: 'https://bgbhshop.infinityfreeapp.com/',
    adminUrl: 'https://bgbhshop.infinityfreeapp.com/admin/dashboard.php',
    orderUrl: 'https://bgbhshop.infinityfreeapp.com/dashboard.php',
    portals: [
      { title: 'Storefront BGBH', url: 'https://bgbhshop.infinityfreeapp.com/', badge: 'InfinityFree SSL' },
      { title: 'Portal Pelanggan (Dashboard/Cart)', url: 'https://bgbhshop.infinityfreeapp.com/dashboard.php', badge: 'Customer Portal' },
      { title: 'Backoffice Admin (RBAC Protected)', url: 'https://bgbhshop.infinityfreeapp.com/admin/dashboard.php', badge: 'Admin Protected' }
    ],
    demoCredentials: {
      admin: { username: '(belum disertakan — Alamsyah910 merupakan password Pelanggan)', password: '(belum disertakan)' },
      user: { username: 'rifqialamsyah3010@gmail.com', password: 'Alamsyah910' }
    },
    githubRepoUrl: '',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5b-kelompok-7', 'Bebek Goreng Bumbu Hitam'),
    lecturerNotes: 'Audit Ulang Live 5 Desember 2026: Kredensial rifqialamsyah3010@gmail.com dengan password Alamsyah910 berhasil masuk ke Portal Pelanggan (dashboard.php). Seluruh fitur Frontend Transaksional berfungsi baik: katalog 15 menu + filter kategori/search + stok live, detail.php dengan 9 pilihan add-on menu + stok per add-on, cart.php, checkout.php (COD & Transfer BCA/BRI/Mandiri/BNI/QRIS/e-wallet + GoSend/GrabExpress/SPX Express/Pickup), tab Profil + Ganti Password, tab Pesanan Saya + timeline kurir, serta tab Ulasan dengan upload foto/video. Kekurangan utama yang menahan nilai pada Grade C (59/100): (1) Email/password khusus Admin untuk membuka /admin/dashboard.php (terproteksi RBAC) belum disertakan; (2) Tidak ada repositori GitHub publik ("-"); (3) Halaman Slide 1 (faq.php, promo.php, blog.php, wishlist.php, terms.php, privacy.php) masih 404/belum ada.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 76,
      classification: 'Kolaborasi AI untuk Storefront & Portal Pelanggan Terstruktur (76%)',
      summaryAnalysis: 'Landing page BGBH serta portal pelanggan terautentikasi (dashboard.php, detail.php, cart.php, checkout.php, tab Profil/Pesanan/Ulasan) tersusun cukup rapi dan fungsional dengan bantuan AI pada struktur HTML/CSS kuliner, keranjang, serta linimasa tracking. Namun audit keamanan kode sumber & backoffice ERP tidak dapat dituntaskan karena source code GitHub kosong dan akun Admin tidak dicantumkan secara terpisah.',
      featureBreakdown: [
        {
          feature: 'Storefront Kuliner & Katalog Add-On (dashboard.php & detail.php)',
          aiPercentage: 78,
          indicator: 'Antarmuka kuliner maroon-emas konsisten dengan filter kategori, pencarian, stok per menu/add-on, dan 26/26 gambar aktif.',
          whatAiDid: 'Membantu menyusun layout landing page, kartu katalog, serta variasi add-on per menu.'
        },
        {
          feature: 'Alur Transaksi Pelanggan (cart.php, checkout.php, & tab Pesanan/Ulasan)',
          aiPercentage: 74,
          indicator: 'Multi-payment (COD, Transfer Bank, QRIS, e-wallet), opsi pickup/kurir simulasi, upload bukti/ulasan, & status pesanan 6 tahap.',
          whatAiDid: 'Menghasilkan komponen form checkout lengkap, filter status pesanan, dan simulasi step pelacakan GrabExpress.'
        }
      ],
      dosenAdvice: 'Portal pelanggan BGBH sebenarnya sudah bagus dan jauh lebih lengkap daripada tampilan beranda luarnya! Agar nilai kalian bisa naik signifikan menuju B+/A sebelum sidang KP: (1) SEGERA kirimkan username/email + password akun Admin yang valid agar backoffice /admin/dashboard.php dapat diaudit dosen; (2) Unggah seluruh source code PHP & dump SQL ke repositori GitHub publik; (3) Lengkapi halaman FAQ, S&K, Kebijakan Privasi, Promo, Blog, & Wishlist agar seluruh kriteria Slide 1 tuntas.',
      homeworkScope: [
        {
          topic: 'Verifikasi Backoffice Admin (/admin/dashboard.php) & Publikasi GitHub',
          description: 'Unggah seluruh berkas PHP + database .sql ke repositori GitHub publik dan serahkan akun demo Admin yang aktif untuk uji CRUD Produk, Stok, Pesanan, & Keuangan.',
          guidingQuestions: 'Bagaimana mekanisme pengecekan session/role pada admin/dashboard.php dan tabel apa yang mencatat mutasi stok setelah checkout?'
        },
        {
          topic: 'Kelengkapan Halaman Informasi Publik (Slide 1) & Integrasi Bukti Bayar',
          description: 'Tambahkan halaman FAQ, Syarat & Ketentuan, Kebijakan Privasi, Promo, Blog, Wishlist, serta form unggah bukti transfer pada pembayaran manual.',
          guidingQuestions: 'Bagaimana status pesanan berpindah dari pending menjadi confirmed di database ketika transfer pelanggan diverifikasi?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Setelah diverifikasi ulang menggunakan kredensial Pelanggan (rifqialamsyah3010@gmail.com / Alamsyah910), aplikasi UMKM Bebek Goreng Bumbu Hitam (BGBH) karya Kelompok 7 Kelas R5B meraih skor 59 / 100 (Grade C — 16 Tuntas, 15 Sebagian, 9 Belum Ada). Seluruh alur transaksi pelanggan di dalam dashboard.php—mulai dari katalog stok real-time, 9 opsi add-on di detail.php, cart.php, checkout.php multi-metode (COD & Transfer/QRIS/e-wallet), profil, riwayat pesanan, tracking kurir simulasi, hingga ulasan—berjalan sangat baik. Nilai masih tertahan di C karena email Admin (/admin/dashboard.php) belum dikirim, tidak ada repo GitHub publik, dan halaman Slide 1 (FAQ/Promo/Blog/Wishlist/S&K/Privasi) masih kosong.',
      businessModelEvaluation: 'Model pemesanan kuliner UMKM Bebek Goreng Bumbu Hitam Madura terwujud dengan baik pada sisi konsumen, termasuk add-on lauk/nasi/sambal terpisah dengan stok masing-masing serta opsi Ambil Sendiri vs Kurir (ongkir tetap Rp 10.000).',
      technicalArchitectureEvaluation: 'Hosting InfinityFree SSL berjalan stabil (26/26 gambar beranda termuat), dan rute /admin/dashboard.php terbukti terproteksi RBAC (mengalihkan pelanggan ke dashboard.php dan anonim ke login.php). Namun tanpa akses Admin dan source code GitHub, keamanan backend (prepared statement, hashing, transaksi stok SQL) dan modul Laporan Keuangan ERP belum dapat diverifikasi.',
      strengths: [
        'Portal Pelanggan terautentikasi (dashboard.php, detail.php, cart.php, checkout.php) terverifikasi live berfungsi penuh dan responsif',
        'Setiap produk & 9 pilihan tambahan menu (add-on) menampilkan stok real-time yang dikelola dari database',
        'Checkout mendukung COD, Transfer Bank (BCA/BRI/Mandiri/BNI), QRIS, e-wallet (OVO/DANA/GoPay/ShopeePay), Pickup, serta riwayat & pelacakan pesanan 6 status + ulasan multimedia',
        'Rute /admin/dashboard.php sudah menerapkan proteksi kontrol akses berbasis peran (RBAC)'
      ],
      weaknesses: [
        'Kredensial login Admin untuk mengakses /admin/dashboard.php belum disertakan pada data pengumpulan (Alamsyah910 teridentifikasi sebagai password akun Pelanggan rifqialamsyah3010@gmail.com)',
        'Tidak ada repositori GitHub publik ("-") sehingga audit kode sumber PHP, SQL Injection, & transaksi database belum dapat dilakukan',
        'Halaman informasi Slide 1 standar (faq.php, promo.php, blog.php, wishlist.php, syarat & ketentuan, kebijakan privasi) masih mengembalikan 404 / belum tersedia'
      ],
      finalVerdict: 'PERLU PEMBINAAN & VERIFIKASI ADMIN/GITHUB (GRADE C — PORTAL PELANGGAN TUNTAS)',
      recommendations: 'Kelompok 7 Kelas R5B meraih peningkatan ke Nilai 59 (Grade C) karena Portal Pelanggan & Checkout telah terverifikasi live. Untuk peningkatan nilai sebelum sidang KP, segera serahkan kredensial login Admin aktif, publikasikan source code + SQL ke GitHub, dan lengkapi halaman Slide 1 (FAQ, S&K, Privasi, Promo, Blog, Wishlist).'
    }
  },

  // 0m. Kelas R5B - Kelompok 8 (Kedai Mie Racik)
  {
    id: 'project-r5b-kelompok-8',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 8',
    studentName: 'Kelas R5B - Kelompok 8 (Kedai Mie Racik: Muhamad Rifal, Zaskia, Zikri, Alponsus)',
    studentNim: '202433500116 / 112 / 113 / 111',
    teamMembers: [
      { nim: '202433500116', name: 'Muhamad Rifal Firdaus', role: 'Project Manager' },
      { nim: '202433500112', name: 'Zaskia Ananda Fahra', role: 'Sekretaris' },
      { nim: '202433500113', name: 'Muhammad Zikri Abdul Malik', role: 'Frontend Developer' },
      { nim: '202433500111', name: 'Alponsus Sinulingga', role: 'Backend Developer' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Kedai Mie Racik',
    targetUrl: 'https://kedaimieracikk.up.railway.app/',
    adminUrl: 'https://kedaimieracikk.up.railway.app/admin',
    orderUrl: 'https://kedaimieracikk.up.railway.app/',
    portals: [
      { title: 'Storefront Kedai Mie Racik', url: 'https://kedaimieracikk.up.railway.app/', badge: 'Railway Cloud PaaS' },
      { title: 'Login Multi-Role', url: 'https://kedaimieracikk.up.railway.app/login', badge: 'User/Admin/Kasir' },
      { title: 'Backoffice ERP Admin', url: 'https://kedaimieracikk.up.railway.app/admin', badge: 'Admin Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'admin123' },
      user: { username: '089531433748', password: '123456' },
      kasir: { username: 'kasir', password: 'kasir123' }
    },
    githubRepoUrl: 'https://github.com/Mrifalfirdaus11/kedaimieracik.git',
    hostingPlatform: 'Railway Cloud PaaS',
    framework: 'PHP Native, MySQL on Railway, Midtrans Sandbox, Biteship API, TablePlus',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5b-kelompok-8', 'Kedai Mie Racik ERP'),
    lecturerNotes: 'Aplikasi kelas enterprise yang sangat luar biasa dari Kelas R5B Kelompok 8! Mengintegrasikan Midtrans QRIS sandbox dan Delivery API Biteship untuk cek tarif ongkir otomatis. Database di-hosting di Railway Cloud dengan TablePlus dan multi-role access (Admin, Kasir, User). Ini adalah salah satu implementasi ERP kuliner paling komprehensif.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 60,
      classification: 'Pemanfaatan AI Modern & Rekayasa Perangkat Lunak Mandiri Sangat Baik (60%)',
      summaryAnalysis: 'Aplikasi Kedai Mie Racik menunjukkan tingkat rekayasa perangkat lunak yang sangat matang. Asisten AI digunakan untuk mempercepat styling UI dan konfigurasi dasar cURL API. Namun mahasiswa berhasil mengintegrasikan 2 API eksternal pihak ketiga (Midtrans Snap & Biteship Delivery), multi-role authentication (Admin, Kasir, Pelanggan), dan cloud database MySQL di Railway secara mandiri.',
      featureBreakdown: [
        {
          feature: 'Integrasi Payment Gateway Midtrans (Snap QRIS & VA Sandbox)',
          aiPercentage: 58,
          reason: 'Integrasi Snap JS token dan handling webhook callback notifikasi pembayaran berhasil dihubungkan ke status transaksi database.',
          status: 'Advanced Integration'
        },
        {
          feature: 'Integrasi Delivery API Biteship (Cek Ongkir & Kurir Sandbox)',
          aiPercentage: 55,
          reason: 'Koneksi REST API Biteship menggunakan cURL PHP untuk mendapatkan kalkulasi tarif ongkir pengiriman mie secara realtime.',
          status: 'Advanced Integration'
        },
        {
          feature: 'Multi-Role Authentication (Admin, Kasir, Pelanggan)',
          aiPercentage: 62,
          reason: 'Pemisahan hak akses tiga tingkat: admin untuk kendali penuh, kasir untuk transaksi POS, dan pelanggan berbasis nomor WhatsApp.',
          status: 'Custom Logic'
        },
        {
          feature: 'Arsitektur Cloud PaaS Railway & Database TablePlus',
          aiPercentage: 65,
          reason: 'Deployment di Railway Cloud dengan koneksi database MySQL cloud yang stabil dan aman.',
          status: 'DevOps & Cloud'
        }
      ],
      aiAdvice: 'Luar biasa! Proyek Kedai Mie Racik ini membuktikan bahwa mahasiswa mampu memanfaatkan AI sebagai pengakselerasi, bukan sekadar copy-paste. Mengintegrasikan Midtrans dan Biteship API sekaligus menunjukkan penguasaan teknologi tingkat tinggi. Pertahankan pemahaman arsitektur ini dan pastikan seluruh anggota tim memahami alur API dan alur database-nya saat sidang.',
      studentHomework: [
        'Pelajari alur komunikasi webhook signature key dari server Midtrans ke backend Kedai Mie Racik saat status berubah menjadi settlement.',
        'Pahami alur request dan response JSON pada Biteship API saat menghitung estimasi ongkir pengiriman mie.',
        'Pelajari Database Transactions (COMMIT/ROLLBACK) saat transaksi melibatkan pengurangan stok bahan baku dan status kasir.',
        'Pastikan PM, Sekretaris, Frontend, dan Backend siap mendemonstrasikan live transaksi saat sesi tanya jawab sidang KP.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Kedai Mie Racik yang dikembangkan oleh Kelompok 8 Kelas R5B merupakan karya luar biasa dan menjadi salah satu standar terbaik proyek Kerja Praktik. Dengan integrasi Midtrans Sandbox, Biteship Delivery API, multi-role (Admin, Kasir, User), dan cloud hosting Railway, sistem ini sudah berada pada level production-ready.',
      strengths: [
        'Integrasi ganda dua layanan industri terkemuka: Payment Gateway Midtrans dan Delivery API Biteship',
        'Multi-role authentication lengkap memisahkan akses Administrator, Kasir POS, dan Pelanggan',
        'Infrastruktur cloud modern Railway PaaS dengan performa tinggi dan SSL HTTPS otomatis',
        'Manajemen tim sangat solid dengan peran terdefinisi (PM, Sekretaris, Frontend, Backend)',
        'Repositori GitHub publik sangat rapi dan aktif'
      ],
      weaknesses: [
        'Dapat ditambahkan modul laporan laba rugi lanjutan berbasis metode FIFO/LIFO persediaan',
        'Halaman FAQ dan artikel kuliner dapat terus diperkaya'
      ],
      finalVerdict: 'SANGAT MEMUASKAN - LULUS DENGAN PREDIKAT TERBAIK (PRODUCTION READY)',
      recommendations: 'Kelompok 8 Kelas R5B dinyatakan lulus dengan predikat A (Nilai 96). Proyek ini sangat layak dijadikan rujukan utama penerapan E-Commerce ERP pada UMKM kuliner di Program Studi Sistem Informasi.'
    }
  },

  // 0n. Kelas R5B - Kelompok 9 (Warung Maem Jadoel)
  {
    id: 'project-r5b-kelompok-9',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5B',
    groupNumber: 'Kelompok 9',
    studentName: 'Kelas R5B - Kelompok 9 (Warung Maem Jadoel: Nazwa, Herdi, Zaskia, Arya)',
    studentNim: '202433500118 / 119 / 120 / 121',
    teamMembers: [
      { nim: '202433500118', name: 'Nazwa Dwi Rahmawati' },
      { nim: '202433500119', name: 'Muhammad Herdi Rangga' },
      { nim: '202433500120', name: 'Zaskia Nazwa Nabila' },
      { nim: '202433500121', name: 'Arya Maulana' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Warung Maem Jadoel – Sistem Informasi Penjualan Kuliner Tradisional Berbasis Web',
    targetUrl: 'https://github.com/aryamln4/Warung-Maem-Jadoel',
    adminUrl: '',
    orderUrl: '',
    portals: [
      { title: 'Source Code Repositori Git', url: 'https://github.com/aryamln4/Warung-Maem-Jadoel.git', badge: 'GitHub Publik' },
      { title: 'Status Live Hosting', url: '', badge: 'Belum di-Deploy Publik' }
    ],
    demoCredentials: {
      admin: { username: 'admin@maemjadoel.test', password: 'Admin123!' },
      user: { username: 'Pemesanan Mandiri / Guest', password: '-' }
    },
    githubRepoUrl: 'https://github.com/aryamln4/Warung-Maem-Jadoel.git',
    hostingPlatform: 'Vercel / Cloud (Belum Aktif)',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-11-26',
    scores: generateGroupSpecificScores('project-r5b-kelompok-9', 'Warung Maem Jadoel'),
    lecturerNotes: 'Aplikasi Warung Maem Jadoel dari Kelas R5B Kelompok 9 memiliki source code yang lengkap dan terstruktur di repositori GitHub publik. Namun, tautan live hosting saat ini belum di-deploy aktif (URL pengumpulan masih kosong: "https://"). Mahasiswa diwajibkan melakukan deployment ke hosting publik (seperti Vercel atau InfinityFree) sebelum tanggal sidang KP.',
    vulnerabilities: [
      {
        id: 'vuln-maem-no-live-hosting',
        title: 'Tautan Live Hosting Belum Di-deploy Publik',
        severity: 'MEDIUM',
        category: 'Deployment Missing',
        description: 'Aplikasi belum dipublikasikan ke server cloud aktif sehingga pengujian interaksi pengguna dan pengujian performa hanya dapat diverifikasi melalui analisis statis kode repositori GitHub.'
      }
    ],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 70% - 78%)',
      summaryAnalysis: 'Aplikasi Warung Maem Jadoel menunjukkan pemanfaatan generative AI pada pembuatan antarmuka etalase masakan tradisional, styling CSS, dan struktur dasar form transaksi pesanan. Source code di GitHub sudah memuat fungsionalitas dasar, namun mahasiswa belum menuntaskan tahapan deployment cloud.',
      featureBreakdown: [
        {
          feature: 'Katalog Menu Masakan Tradisional Jadoel',
          aiPercentage: 75,
          reason: 'Komponen card makanan dengan foto menu kuliner khas, nama masakan, dan harga memiliki pola CSS layout template AI.',
          status: 'AI Assisted'
        },
        {
          feature: 'Keranjang Pesanan & Alur Checkout Makanan',
          aiPercentage: 72,
          reason: 'Array session PHP native untuk mengumpulkan item menu makanan sebelum konfirmasi pesanan.',
          status: 'AI Assisted'
        },
        {
          feature: 'Panel Manajemen Admin (admin@maemjadoel.test)',
          aiPercentage: 70,
          reason: 'Skrip PHP CRUD untuk menambah, mengedit, dan menghapus daftar menu serta memantau pesanan masuk.',
          status: 'AI Assisted'
        },
        {
          feature: 'Skema Database MySQL Warung Jadoel',
          aiPercentage: 70,
          reason: 'Rancangan tabel menu, kategori, pesanan, dan users terkonfigurasi pada file SQL repositori.',
          status: 'AI Assisted'
        }
      ],
      aiAdvice: 'Pemanfaatan AI untuk menyusun kode Warung Maem Jadoel sudah cukup membantu. Namun perhatian penting: Nazwa, Herdi, Zaskia, dan Arya harus segera menuntaskan tahapan deployment ke live hosting (seperti InfinityFree, Vercel, atau 000webhost)! Jangan hanya berhenti di repositori GitHub lokal. Dosen penguji di sidang KP mewajibkan aplikasi bisa diuji secara online. Kuasai juga alur kodenya agar siap saat ditanya.',
      studentHomework: [
        'Deploy aplikasi ke hosting publik aktif (misal InfinityFree atau cloud PaaS) agar aplikasi dapat diakses secara live oleh dewan penguji.',
        'Pahami alur session login admin@maemjadoel.test dan bagaimana session tersebut membatasi akses ke modul admin.',
        'Pelajari cara mengamankan query database menggunakan PDO Prepared Statements untuk mencegah celah SQL Injection.',
        'Kuasai cara membaca dan menjelaskan alur source code di repositori GitHub Warung-Maem-Jadoel saat presentasi sidang.'
      ]
    },
    descriptiveEvaluation: {
      overallSummary: 'Aplikasi Warung Maem Jadoel yang dikembangkan oleh Kelompok 9 Kelas R5B memiliki repositori GitHub publik yang aktif dan memuat berkas source code PHP Native & MySQL secara lengkap. Namun, tautan live hosting belum di-deploy aktif ke cloud. Aplikasi telah memenuhi syarat dasar struktur kode namun mahasiswa wajib mengunggahnya ke hosting publik sebelum sidang.',
      strengths: [
        'Source code aplikasi di repositori GitHub publik lengkap dan memuat rancangan antarmuka etalase kuliner tradisional',
        'Kredensial admin (admin@maemjadoel.test) terkonfigurasi jelas di source code',
        'Struktur relasi database MySQL untuk menu dan pesanan telah dirancang dengan baik'
      ],
      weaknesses: [
        'Tautan live hosting publik belum di-deploy aktif (URL pengumpulan masih kosong: "https://")',
        'Pengujian otomatis end-to-end belum dapat dilakukan pada domain live',
        'Halaman informasi FAQ, syarat ketentuan, dan kebijakan privasi belum dibuat'
      ],
      finalVerdict: 'DITERIMA DENGAN CATATAN (LULUS EVALUASI STATIS - WAJIB DEPLOY SEBELUM SIDANG)',
      recommendations: 'Kelompok 9 Kelas R5B dinyatakan lulus evaluasi berkas statis (Nilai 62, Grade C+). Mahasiswa diwajibkan menyelesaikan proses live hosting publik dan memahami alur logika kodenya sebelum tanggal pelaksanaan sidang KP.'
    }
  },

  // 1. Tokopi (Kerja Praktik) - Kelas S5A
  {
    id: 'project-tokopi-kp',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelas S5A (Tokopi)',
    studentName: 'Kelas S5A - Kelompok Tokopi (Nadia, Rayhan, Rio, Wisnu)',
    studentNim: '202433500002 / 003 / 011 / 947',
    teamMembers: [
      { nim: '202433500002', name: 'Nadia Kusumawati' },
      { nim: '202433500003', name: 'Rayhan Hidayat' },
      { nim: '202433500011', name: 'Rio Fikri Ramadhan' },
      { nim: '202333500947', name: 'Wisnu Mahardika' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026/2027 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP UMKM Coffee Shop Multi Cabang (Tokopi)',
    targetUrl: 'https://tokopi.my.id',
    adminUrl: 'https://admin.tokopi.my.id',
    orderUrl: 'https://order.tokopi.my.id/t.php?token=4fc72fb30a6193b7b7fa69cf',
    portals: [
      { title: 'Company Profile', url: 'https://tokopi.my.id', badge: 'Public' },
      { title: 'Backoffice / ERP Admin', url: 'https://admin.tokopi.my.id', badge: 'Admin ERP' },
      { title: 'QR Ordering (Token)', url: 'https://order.tokopi.my.id/t.php?token=4fc72fb30a6193b7b7fa69cf', badge: 'QR Customer' }
    ],
    demoCredentials: {
      admin: { username: 'owner@tokopi.test', password: 'password' },
      user: { username: 'hidayatrayhan212@gmail.com', password: 'password' }
    },
    githubRepoUrl: 'https://github.com/RIOFIKRIRAMADHAN/TOKOPI',
    hostingPlatform: 'Cloud (Rumahweb)',
    framework: 'PHP 7.4 native + Bootstrap 5, Chart.js, Midtrans QRIS (sandbox) / MySQL',
    evaluationDate: '2026-11-24',
    scores: generateGroupSpecificScores('project-tokopi-kp', 'Coffee Shop Tokopi Multi Cabang'),
    lecturerNotes: 'Proyek Kerja Praktik (KP) yang sangat komprehensif dari Kelas S5A (Kelompok Tokopi). Arsitektur multi-portal (Landing Page, ERP Backoffice, dan QR Customer Ordering) sangat matang dan siap diimplementasikan untuk operasional coffee shop nyata. Integrasi Midtrans QRIS dan visualisasi Chart.js berjalan sangat baik.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 68,
      classification: 'Kombinasi AI & Kustomisasi Mandiri yang Baik (Moderate AI-Assisted, 68%)',
      summaryAnalysis: 'Aplikasi Tokopi dari Kelas S5A menunjukkan tingkat kematangan arsitektur yang tinggi. Penggunaan generative AI terdeteksi pada pembuatan layout Bootstrap 5, konfigurasi charting Chart.js, dan penataan routing multi-subdomain. Namun terdapat banyak sentuhan kustomisasi manual pada integrasi token QR ordering (t.php?token=...) dan SDK Midtrans QRIS sandbox.',
      featureBreakdown: [
        {
          feature: 'Landing Page & Company Profile (tokopi.my.id)',
          aiPercentage: 70,
          indicator: 'Layout Bootstrap 5 card responsif dan navigasi hero banner khas prompt generator template.',
          whatAiDid: 'Menyusun halaman profil UMKM coffee shop multi-cabang.'
        },
        {
          feature: 'Sistem Pemesanan Pelanggan (QR Ordering dengan Token)',
          aiPercentage: 60,
          indicator: 'Logika token URL parameter (?token=4fc72fb...) menunjukkan perancangan alur kustom untuk mencegah pesanan tanpa kehadiran fisik di meja kafe.',
          whatAiDid: 'Membuat alur validasi token meja dan katalog pesanan kopi.'
        },
        {
          feature: 'Backoffice / ERP Admin (admin.tokopi.my.id)',
          aiPercentage: 70,
          indicator: 'Dashboard analitik dengan Chart.js dan tabel manajemen cabang dengan struktur CRUD standar.',
          whatAiDid: 'Menampilkan grafik omzet penjualan dan manajemen data cabang kafe.'
        },
        {
          feature: 'Integrasi Payment Gateway Midtrans QRIS',
          aiPercentage: 65,
          indicator: 'Integrasi Snap API Midtrans sandbox yang disesuaikan dengan webhook callback.',
          whatAiDid: 'Menyediakan pembayaran QRIS otomatis bagi pelanggan kafe.'
        },
        {
          feature: 'Skema Database Multi-Cabang',
          aiPercentage: 70,
          indicator: 'Struktur database relasional dengan kolom branch_id dan foreign key pesanan.',
          whatAiDid: 'Menyusun DDL MySQL untuk mendukung toko multi-cabang.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Biarlah AI sudah mewakili kalian dalam mempercepat pengerjaan fiturnya saat ini, namun tugas utama kalian sebagai calon Sarjana Sistem Informasi adalah mampu belajar dan menguasai bagaimana cara AI tersebut menyusun dan menyelesaikan setiap fitur tersebut.',
      homeworkScope: [
        {
          topic: 'Mekanisme Keamanan Token QR & Validasi Session Meja',
          description: 'Pelajari bagaimana token QR dibuat secara kriptografis (misal: sha256/random_bytes), disimpan di database meja, dan dibatasi masa berlakunya (TTL expiration).',
          guidingQuestions: 'Bagaimana jika pelanggan menyalin link order dengan token meja lalu memesan dari rumah? Bagaimana sistem memvalidasi bahwa pelanggan benar-benar ada di kafe?'
        },
        {
          topic: 'Alur Webhook & Idempotensi Payment Gateway Midtrans',
          description: 'Pahami alur komunikasi asinkron antara server Midtrans dan backend Tokopi saat status transaksi berubah menjadi settlement.',
          guidingQuestions: 'Apa itu webhook signature key? Bagaimana jika Midtrans mengirim notifikasi pembayaran sukses 2 kali secara beruntun?'
        },
        {
          topic: 'Sinkronisasi Multi-Cabang & Inventori Bahan Baku ERP',
          description: 'Pelajari bagaimana pengurangan stok biji kopi, susu, dan sirup dihitung per cabang kafe (Slide 6 ERP).',
          guidingQuestions: 'Di query mana stok cabang berkurang saat transaksi selesai? Bagaimana struktur tabel inventori per cabang?'
        },
        {
          topic: 'Code Literacy & Penguasaan Arsitektur Multi-Domain',
          description: 'Mahasiswa wajib mampu menjelaskan arsitektur routing antara tokopi.my.id, admin.tokopi.my.id, dan order.tokopi.my.id di papan tulis tanpa bantuan AI.',
          guidingQuestions: 'Bagaimana sesi login admin di admin.tokopi.my.id diisolasi agar tidak bercampur dengan sesi pelanggan di order.tokopi.my.id?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Tokopi (Coffee Shop Multi Cabang) dari Kelas S5A karya Nadia Kusumawati, Rayhan Hidayat, Rio Fikri Ramadhan, dan Wisnu Mahardika merupakan salah satu karya Kerja Praktik paling komprehensif. Pemisahan multi-portal subdomain (Landing, Admin ERP, dan QR Ordering Meja) serta integrasi Midtrans QRIS sandbox dan cloud hosting Rumahweb menunjukkan implementasi nyata yang sangat siap pakai.',
      businessModelEvaluation: 'Model bisnis ERP coffee shop multi-cabang diimplementasikan dengan sangat baik. Solusi QR ordering dengan token meja sangat relevan menyelesaikan antrean kasir di jam sibuk UMKM kopi.',
      technicalArchitectureEvaluation: 'Penggunaan PHP 7.4 native, Bootstrap 5, Chart.js, dan MySQL berjalan stabil di cloud server Rumahweb. Pemisahan domain (tokopi.my.id, admin.tokopi.my.id, order.tokopi.my.id) memberikan arsitektur yang terisolasi dengan rapi. Aspek keamanan webhook dan sanitasi query tetap perlu dijaga.',
      strengths: [
        'Arsitektur multi-portal subdomain profesional (Company Profile, Admin ERP, dan QR Ordering)',
        'Inovasi QR Ordering berbasis token meja yang melindungi dari pesanan fiktif',
        'Integrasi payment gateway Midtrans QRIS sandbox aktif dan visualisasi grafik Chart.js',
        'Hosting cloud Rumahweb yang stabil dengan domain resmi berbayar .my.id'
      ],
      weaknesses: [
        'Masa berlaku (TTL) token meja QR perlu ditambahkan batas kedaluwarsa otomatis (misal: 2 jam)',
        'Logika pengurangan stok bahan baku resep (BOM - Bill of Materials) perlu diperinci lebih mendalam',
        'Perlu penguatan sanitasi prepared statement pada seluruh endpoint query order'
      ],
      finalVerdict: 'DITERIMA DENGAN NILAI SANGAT MEMUASKAN (EXCELLENT PRACTICE-READY ERP)',
      recommendations: 'Kelompok Tokopi Kelas S5A dinyatakan sangat siap untuk sidang Kerja Praktik. Mahasiswa diarahkan untuk mematangkan pemahaman arsitektur webhook payment dan modul resep bahan baku saat presentasi sidang.'
    }
  },

  // 1b. Kelas S5A - Kelompok 2 (Milenial Eyewear)
  {
    id: 'project-s5a-kelompok-2',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 2',
    studentName: 'Kelas S5A - Kelompok 2 (Milenial Eyewear: Ahmad, Adelia, Helina, Shafwah)',
    studentNim: '202433500016 / 018 / 020 / 023',
    teamMembers: [
      { nim: '202433500016', name: 'Muhammad Ahmad Fadilah' },
      { nim: '202433500018', name: 'Adelia Syaputri' },
      { nim: '202433500020', name: 'Helina Dwi Ambarwati' },
      { nim: '202433500023', name: 'Shafwah Nada' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026/2027 / Semester 5',
    projectName: 'Milenial Eyewear - Sistem Informasi ERP Optik & Penjualan Kacamata',
    targetUrl: 'http://milenial-eyewear.page.gd/',
    adminUrl: 'http://milenial-eyewear.page.gd/admin/login.php',
    orderUrl: 'http://milenial-eyewear.page.gd/pages/login.php',
    portals: [
      { title: 'Storefront Eyewear', url: 'http://milenial-eyewear.page.gd/', badge: 'Live page.gd' },
      { title: 'Login Pelanggan', url: 'http://milenial-eyewear.page.gd/pages/login.php', badge: 'User Portal' },
      { title: 'Backoffice Admin', url: 'http://milenial-eyewear.page.gd/admin/login.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin (atau admin@milenialeyewear.test)', password: 'admin123' },
      user: { username: 'bois@gmail.com', password: 'password' }
    },
    githubRepoUrl: 'https://github.com/Fadil12121212/ERP-Optik-Kelompok2',
    hostingPlatform: 'Cloud Web Hosting (Apache & MySQL / page.gd)',
    framework: 'PHP 8.2 Native (Modular Architecture & Dual Session Isolation), Bootstrap 5.3.3, MySQL / MariaDB (20 Tabel Relasional)',
    evaluationDate: '2026-11-25',
    scores: generateGroupSpecificScores('project-s5a-kelompok-2', 'Milenial Eyewear'),
    lecturerNotes: 'Aplikasi Milenial Eyewear dari Kelas S5A Kelompok 2 memiliki arsitektur modular yang solid pada PHP 8.2, isolasi sesi ganda antara user dan admin, serta skema relasional 20 tabel untuk mendukung manajemen optik (frame, lensa, resep mata).',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Kombinasi AI & Kustomisasi Arsitektur yang Baik (Moderate-High AI, 74%)',
      summaryAnalysis: 'Aplikasi Milenial Eyewear menunjukkan integrasi yang matang antara template modern Bootstrap 5.3.3 dan penulisan backend PHP 8.2 modular. Pemanfaatan AI teridentifikasi pada penataan skema 20 tabel relasional, alur dual session isolation, dan styling form kacamata. Struktur kode terkelola dengan baik pada repositori GitHub.',
      featureBreakdown: [
        {
          feature: 'Arsitektur Dual Session Isolation & Autentikasi',
          aiPercentage: 75,
          indicator: 'Pemisahan sesi session_name() khusus antara halaman admin dan pelanggan untuk mencegah privilege escalation.',
          whatAiDid: 'Menyusun logika routing login terpisah di /pages/login.php dan /admin/login.php.'
        },
        {
          feature: 'Skema Database Optik Relasional (20 Tabel)',
          aiPercentage: 78,
          indicator: 'Rancangan DDL normalisasi tabel produk frame, ukuran lensa (minus/silinder), resep dokter, dan riwayat pesanan.',
          whatAiDid: 'Menyusun database schema MySQL untuk bisnis kacamata optik.'
        },
        {
          feature: 'Katalog Produk & Form Pemilihan Lensa',
          aiPercentage: 72,
          indicator: 'Grid card Bootstrap 5.3.3 responsif dengan modal input ukuran lensa kacamata.',
          whatAiDid: 'Menyediakan katalog kacamata dengan filter kategori dan harga.'
        },
        {
          feature: 'Backoffice ERP Admin & Manajemen Inventori',
          aiPercentage: 70,
          indicator: 'Tabel CRUD persediaan stok frame dan lensa optik serta verifikasi transaksi.',
          whatAiDid: 'Menampilkan data master optik di panel pengelola.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Biarlah AI sudah mewakili kalian dalam mempercepat pengerjaan fiturnya saat ini, namun tugas utama kalian sebagai calon Sarjana Sistem Informasi adalah mampu belajar dan menguasai bagaimana cara AI tersebut menyusun dan menyelesaikan setiap fitur tersebut.',
      homeworkScope: [
        {
          topic: 'Mekanisme Dual Session Isolation pada PHP',
          description: 'Pelajari bagaimana session_name(), session_set_cookie_params(), dan session_regenerate_id() bekerja untuk memisahkan sesi admin dan pengguna.',
          guidingQuestions: 'Bagaimana sistem memastikan session admin tidak bisa disalahgunakan oleh pengguna umum di browser yang sama?'
        },
        {
          topic: 'Relasi 20 Tabel Database & Integritas Referensial (Foreign Keys)',
          description: 'Pahami relasi antar tabel produk, detail_resep_lensa, orders, dan order_items.',
          guidingQuestions: 'Bagaimana alur penyimpanan data saat pelanggan memesan kacamata dengan resep lensa silinder khusus?'
        },
        {
          topic: 'Sinkronisasi Stok Frame vs Lensa (Slide 6 ERP)',
          description: 'Pelajari bagaimana transaksi pemesanan kacamata mengurangi stok frame dan stok lensa secara bersamaan.',
          guidingQuestions: 'Di query mana stok lensa dan stok frame berkurang? Bagaimana jika salah satu lensa stoknya kosong?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Milenial Eyewear karya Kelompok 2 Kelas S5A (Muhammad Ahmad Fadilah, Adelia Syaputri, Helina Dwi Ambarwati, Shafwah Nada) merupakan karya yang sangat rapi dan berarsitektur kuat. Penggunaan PHP 8.2 modular dengan 20 tabel relasional menunjukkan keseriusan tim dalam memodelkan operasional optik kacamata nyata.',
      businessModelEvaluation: 'Model bisnis optik kacamata modern dengan fitur unggah resep dokter dan pilihan custom lensa sangat relevan dan memiliki nilai komersial yang tinggi bagi UMKM optik kacamata.',
      technicalArchitectureEvaluation: 'Pemisahan dual session isolation, struktur folder modular, dan 20 tabel relasional di MySQL berjalan stabil. Penggunaan Bootstrap 5.3.3 memberikan tampilan yang bersih dan profesional.',
      strengths: [
        'Arsitektur PHP 8.2 modular dengan dual session isolation yang aman',
        'Model relasional 20 tabel database komprehensif untuk spesifikasi optik',
        'Repositori GitHub publik aktif dan terstruktur rapi',
        'Live hosting aktif di cloud page.gd dengan akun demo lengkap'
      ],
      weaknesses: [
        'Koneksi hosting gratis belum dilengkapi sertifikat SSL (HTTPS)',
        'Perlu penambahan transaksi atomik (DB Transaction) saat mengurangi stok frame & lensa sekaligus',
        'Modul retur kacamata rusak perlu dihubungkan otomatis ke jurnal kasir'
      ],
      finalVerdict: 'DITERIMA DENGAN NILAI SANGAT MEMUASKAN (EXCELLENT MODULAR ERP)',
      recommendations: 'Kelompok 2 dinyatakan lulus evaluasi awal Kerja Praktik dengan predikat A. Mahasiswa diarahkan untuk memperdalam pemahaman alur dual session dan relasi foreign key 20 tabel saat sidang.'
    }
  },

  // 1c. Kelas S5A - Kelompok 3 (Kinara Studio Pilates)
  {
    id: 'project-s5a-kelompok-3',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 3',
    studentName: 'Kelas S5A - Kelompok 3 (Kinara Studio: Fachri, Cahya, Meisya, Regi)',
    studentNim: '20243350025 / 029 / 031 / 046',
    teamMembers: [
      { nim: '202433500025', name: 'Fachri Fachlia Zaelani' },
      { nim: '202433500029', name: 'Cahya khairunnisa Palwa' },
      { nim: '202433500031', name: 'Meisya Dwi Syaputri' },
      { nim: '202433500046', name: 'Regi Dwi Septia Mawar' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026/2027 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP Pada Kinara Studio',
    targetUrl: 'https://kinarastudiopilates.infinityfreeapp.com/',
    adminUrl: 'https://kinarastudiopilates.infinityfreeapp.com/admin/login.php',
    orderUrl: 'https://kinarastudiopilates.infinityfreeapp.com/',
    portals: [
      { title: 'Portal Kinara Studio', url: 'https://kinarastudiopilates.infinityfreeapp.com/', badge: 'Live InfinityFree' },
      { title: 'Backoffice Admin', url: 'https://kinarastudiopilates.infinityfreeapp.com/admin/login.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@kinara.studio', password: 'Admin#2026' },
      user: { username: 'customer@kinara.studio', password: 'password123' }
    },
    githubRepoUrl: '',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-11-25',
    scores: generateGroupSpecificScores('project-s5a-kelompok-3', 'Kinara Studio Pilates'),
    lecturerNotes: 'Aplikasi Kinara Studio Pilates dari Kelas S5A Kelompok 3 memodelkan reservasi dan paket kelas pilates kebugaran berbasis ERP. Halaman publik dan admin aktif di hosting InfinityFree.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 76,
      classification: 'Dominan Dibantu AI (High AI-Assisted, 76%)',
      summaryAnalysis: 'Aplikasi Kinara Studio Pilates menunjukkan pemanfaatan generatif AI pada layout frontend paket kebugaran, template booking kelas, dan dashboard admin login. Sistem berjalan online, namun kelompok mahasiswa belum menyertakan link repositori GitHub publik.',
      featureBreakdown: [
        {
          feature: 'Desain Antarmuka & Paket Kelas Pilates',
          aiPercentage: 80,
          indicator: 'Layout card paket sesi pilates dan jadwal instruktur dengan styling Bootstrap terstruktur.',
          whatAiDid: 'Menyusun katalog kelas studio pilates dan tarif sesi.'
        },
        {
          feature: 'Autentikasi Admin Kinara Studio',
          aiPercentage: 75,
          indicator: 'Form login admin terproteksi session di admin/login.php.',
          whatAiDid: 'Membuat alur masuk admin pengelola studio.'
        },
        {
          feature: 'Alur Pemesanan Kelas & Reservasi',
          aiPercentage: 75,
          indicator: 'Form pendaftaran kelas pilates dengan pemilihan jadwal dan konfirmasi.',
          whatAiDid: 'Mengelola alur pemesanan tiket kelas oleh member.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Mahasiswa wajib membuat repositori GitHub publik dan mengunggah seluruh kode proyek agar dapat ditelusuri riwayat komitnya.',
      homeworkScope: [
        {
          topic: 'Version Control & Publikasi Repositori Git',
          description: 'Mahasiswa wajib mempelajari alur git init, commit, dan push ke GitHub agar kode memiliki cadangan dan riwayat terpusat.',
          guidingQuestions: 'Mengapa repositori Git penting dalam pengembangan perangkat lunak kolaboratif tim?'
        },
        {
          topic: 'Logika Kuota Slot Kelas Pilates (Slide 6 ERP)',
          description: 'Pahami bagaimana kuota kursi sesi pilates berkurang secara dinamis saat ada member yang mendaftar.',
          guidingQuestions: 'Bagaimana sistem mencegah overbooking jika kuota satu sesi kelas pilates hanya 10 orang?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Kinara Studio Pilates karya Kelompok 3 Kelas S5A mengangkat topik jasa kebugaran studio pilates yang menarik. Portal publik dan admin telah aktif di hosting cloud InfinityFree.',
      businessModelEvaluation: 'Model bisnis reservasi studio pilates sangat cocok diterapkan dengan konsep ERP untuk mengelola instruktur, jadwal sesi, dan kapasitas ruang studio.',
      technicalArchitectureEvaluation: 'Aplikasi menggunakan PHP Native dan MySQL yang fungsional. Namun, mahasiswa belum menyertakan repositori GitHub resmi untuk audit kode mendalam.',
      strengths: [
        'Tema bisnis pilates studio yang unik dan relevan dengan gaya hidup modern',
        'Sudah aktif di cloud hosting InfinityFree dan dapat diakses publik',
        'Tersedia kredensial admin dan alur reservasi kelas'
      ],
      weaknesses: [
        'Belum menyertakan tautan repositori GitHub publik',
        'Konfirmasi pembayaran masih manual tanpa integrasi gateway otomatis',
        'Belum ada modul refund atau reschedule kelas otomatis'
      ],
      finalVerdict: 'DITERIMA DENGAN CATATAN WAJIB SERAHKAN REPOSITORI GITHUB',
      recommendations: 'Kelompok 3 dinyatakan lulus evaluasi fungsional (Nilai 77, Grade B+). Mahasiswa diwajibkan segera mengunggah source code ke GitHub sebelum pelaksanaan sidang.'
    }
  },

  // 1c-1b. Kelas S5A - Kelompok 4 (Palém58 Caffe & Resto)
  {
    id: 'project-s5a-kelompok-4',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 4',
    studentName: 'Kelas S5A - Kelompok 4 (Palém58: Adinda, Mutiara, Aldilah, Rendi)',
    studentNim: '202433500051 / 057 / 058 / 047',
    teamMembers: [
      { nim: '202433500051', name: 'Adinda Fasya Rahda' },
      { nim: '202433500057', name: 'Mutiara Ramadhani' },
      { nim: '202433500058', name: 'Aldilah Rizki yoga' },
      { nim: '202433500047', name: 'Rendi Hadi Praja' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026/2027 / Semester 5',
    projectName: 'Perancangan Website Menu Digital Berbasis QR Code sebagai Media Pendukung CRM (Palém58 Coffee & Resto)',
    targetUrl: 'https://palem58cafe.fwh.is/cafe-menu',
    adminUrl: 'https://palem58cafe.fwh.is/cafe-menu/admin.php',
    orderUrl: 'https://palem58cafe.fwh.is/cafe-menu',
    portals: [
      { title: 'Menu Digital QR (Pelanggan)', url: 'https://palem58cafe.fwh.is/cafe-menu', badge: 'Live Web' },
      { title: 'Backoffice Kasir / Admin', url: 'https://palem58cafe.fwh.is/cafe-menu/admin.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'adminpalem58', password: 'palem585858' }
    },
    githubRepoUrl: 'https://github.com/dndafsyaa23-hub/website-palem58',
    hostingPlatform: 'InfinityFree (fwh.is)',
    framework: 'PHP Native & MySQL (phpMyAdmin)',
    evaluationDate: '2026-12-08',
    scores: generateGroupSpecificScores('project-s5a-kelompok-4', 'Palém58 Coffee & Resto'),
    lecturerNotes: 'Audit langsung & source code GitHub (dndafsyaa23-hub/website-palem58) pada 8 Desember 2026: Website aktif di palem58cafe.fwh.is/cafe-menu dengan 11 menu, fitur keranjang catatan per item, checkout Dine In/Take Away (QRIS/Kasir), dan pelacakan status 3 tahap (status.php). Login adminpalem58 berhasil masuk live menampilkan 58 pesanan nyata (Rp 586.000 pendapatan terkonfirmasi), CRUD kelola_menu.php aman, serta proteksi XSS htmlspecialchars() bekerja. Kelemahan utama: minim halaman Frontend umum (Tentang Kami/Kontak/FAQ/Testimoni/Promo), modul CRM baru sekadar catatan nama meja (belum ada riwayat/poin member/ulasan), masih ada 1 gambar rusak (EsJeruk.jpeg), serta file setup_admin.php & config.php kredensial DB tersimpan terbuka di repo GitHub tanpa file .sql migrasi.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 70,
      classification: 'Kombinasi AI & Kustomisasi Operasional Kafe (High-Moderate AI-Assisted, 70%)',
      summaryAnalysis: 'Repositori dndafsyaa23-hub/website-palem58 memadukan pola kode PHP Native yang cukup rapi (prepared statement pada login/checkout/kelola_menu, password_verify, sanitasi htmlspecialchars, dan MIME validation gambar) dengan penyesuaian alur kasir kafe Palém58 (tiket dapur struk_admin.php, struk lunas bill.php, dan status progres 3 tahap).',
      featureBreakdown: [
        {
          feature: 'Menu Digital QR, Modal Catatan & Keranjang Session (index.php, keranjang.php)',
          aiPercentage: 68,
          indicator: 'Grid CSS bertema kopi espresso dan popup JS catatan khusus item yang tersimpan dalam PHP session.',
          whatAiDid: 'Membantu menyusun struktur kartu menu responsif dan handler session keranjang.'
        },
        {
          feature: 'Checkout, QRIS, Status Real-Time & Struk (checkout.php, status.php, bill.php)',
          aiPercentage: 70,
          indicator: 'Prepared statement INSERT pesanan + detail_pesanan, gating bill.php berdasarkan status Sudah Dibayar, serta stepper progress.',
          whatAiDid: 'Membantu membuat templat halaman sukses, stepper status, dan tampilan cetak struk.'
        },
        {
          feature: 'Panel Admin Kasir & CRUD Menu Aman (admin.php, kelola_menu.php)',
          aiPercentage: 72,
          indicator: 'Dashboard 4 KPI (Total Menu, Pesanan, Diproses, Pendapatan), update status dual-dropdown, & validasi getimagesize upload gambar.',
          whatAiDid: 'Menghasilkan layout tabel pesanan admin dengan Google Fonts Playfair Display / DM Sans dan validasi upload gambar.'
        }
      ],
      dosenAdvice: 'Secara fungsional inti kasir, QR ordering, dan praktik keamanan dasar PHP (password_verify, prepared statements di CRUD/login/checkout, & htmlspecialchars), aplikasi kalian sudah berjalan sangat baik secara live! Namun karena judul penelitian menonjolkan CRM (Customer Relationship Management), kalian wajib melengkapi sisi relasi pelanggan (seperti form testimoni/ulasan pelanggan, profil member/riwayat kunjungan, atau promo loyalitas) serta segera hapus tes.php, setup_admin.php, dan pisahkan kredensial config.php (.env) dari GitHub publik sebelum sidang.',
      homeworkScope: [
        {
          topic: 'Penguatan Fitur CRM Sesuai Judul Tugas Akhir / KP',
          description: 'Jelaskan bagaimana menu digital QR mendukung CRM lebih dari sekadar mencatat nama dan nomor meja (misalnya data repeat order pelanggan, preferensi rasa, feedback kepuasan, dan promo pelanggan).',
          guidingQuestions: 'Jika penguji bertanya di mana letak modul CRM yang tertulis pada judul proyek, fitur nyata apa yang bisa ditunjukkan dan apa rencana pengembangannya?'
        },
        {
          topic: 'Keamanan Kredensial & Hardening PHP Native',
          description: 'Pahami risiko mengunggah password database InfinityFree di config.php ke GitHub publik, membiarkan setup_admin.php aktif, serta pentingnya mengekspor skema database .sql ke repositori.',
          guidingQuestions: 'Mengapa config.php tidak boleh di-push mentah ke GitHub publik dan mengapa file detail_pesanan.php/checkout.php sebaiknya membungkus dua INSERT dalam mysqli_begin_transaction?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Hasil evaluasi langsung di https://palem58cafe.fwh.is/cafe-menu serta audit repositori GitHub https://github.com/dndafsyaa23-hub/website-palem58 menempatkan "Palém58 Coffee & Resto" dari Kelompok 4 Kelas S5A pada skor 60 / 100 (Grade C — 15 Tuntas, 13 Sebagian, 12 Belum Ada). Alur operasional QR ordering (menu kategori, catatan item, keranjang session, checkout Dine In/Take Away, pembayaran QRIS/Kasir, tiket dapur struk_admin.php, struk pembeli bill.php, serta status.php) berfungsi nyata secara live bersama panel adminpalem58 (tercatat 58 pesanan & Rp 586.000 pendapatan) dengan praktik koding yang cukup aman (mysqli_prepare, password_verify, htmlspecialchars). Namun skor tertahan di Grade C karena 9 halaman Frontend informasional (Tentang Kami, Kontak, FAQ, S&K, Privasi, Testimoni, Blog, Promo, Wishlist) sama sekali belum ada, modul CRM sesuai judul baru sebatas nama pelanggan & catatan pesanan, 1 foto menu (EsJeruk.jpeg) gagal dimuat, serta config.php berisi kredensial DB dan setup_admin.php ikut terbuka di GitHub tanpa file .sql.',
      businessModelEvaluation: 'Alur digital menu berbasis QR Code untuk kafe/resto Palém58 sangat praktis dipakai operasional nyata: pelanggan pesan dari meja (Dine In / Take Away) beserta catatan khusus, kasir mengonfirmasi pembayaran (QRIS/Kasir) & progres dapur, lalu struk lunas otomatis terbuka. Namun cakupan CRM sesuai judul masih sangat minimal.',
      technicalArchitectureEvaluation: 'Dari sisi keamanan dasar, login.php, checkout.php, admin.php, dan kelola_menu.php sudah memakai mysqli_prepare, password_verify, dan htmlspecialchars() yang efektif mencegah SQLi/XSS pada form utama (dibuktikan data uji XSS #57 tampil aman). Kekurangannya ada pada 1 gambar rusak (EsJeruk.jpeg), ketiadaan file .sql di repo GitHub, serta ekspos kredensial config.php dan setup_admin.php di repo publik.',
      strengths: [
        'Alur pemesanan QR live aktif penuh di palem58cafe.fwh.is/cafe-menu serta login adminpalem58 berhasil masuk memantau 58 pesanan nyata',
        'Praktik keamanan koding sudah baik: password_hash/verify, session_regenerate_id, mysqli_prepare pada CRUD & transaksi, serta sanitasi XSS htmlspecialchars()',
        'Pemisahan tiket dapur (struk_admin.php) dengan struk pembeli resmi (bill.php yang terkunci hingga status Sudah Dibayar) sangat realistis untuk operasional kafe',
        'Validasi upload foto menu pada kelola_menu.php memeriksa getimagesize MIME type dan memproteksi menu yang sudah berelasi dengan detail_pesanan'
      ],
      weaknesses: [
        'Aspek CRM pada judul belum terealisasi optimal: belum ada daftar pelanggan, riwayat/poin loyalitas, testimoni/feedback, maupun halaman promo',
        'Halaman informasi Frontend standar (Tentang Kami, Kontak, FAQ, Syarat & Ketentuan, Kebijakan Privasi, Testimoni, Promo) belum dibuat',
        'Satu foto menu (EsJeruk.jpeg) gagal dimuat di beranda (11/12 gambar OK) dan belum tersedia manajemen stok kuantitas/laporan filter tanggal',
        'File config.php berisi kredensial DB InfinityFree, setup_admin.php, dan tes.php ikut terunggah ke repositori GitHub publik tanpa menyertakan skema database (.sql)'
      ],
      finalVerdict: 'CUKUP — PERLU PENAMBAHAN HALAMAN FRONTEND & MODUL CRM SEBELUM SIDANG (GRADE C)',
      recommendations: 'Kelompok 4 Kelas S5A memperoleh Nilai 60 (Grade C). Kelebihan inti POS/QR ordering dan keamanan prepared statement/XSS sudah baik; sebelum sidang KP wajib: (1) tambahkan halaman Frontend standar & fitur nyata pendukung CRM (testimoni/ulasan pelanggan, profil member/riwayat order, promo/poin loyalitas), (2) perbaiki gambar rusak EsJeruk.jpeg, dan (3) hapus tes.php & setup_admin.php serta amankan kredensial config.php dengan .env dan tambahkan file skema .sql ke GitHub.'
    }
  },

  // 1c-2. Kelas S5A - Kelompok 9 (Pitu Pilates)
  {
    id: 'project-s5a-kelompok-9',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 9',
    studentName: 'Kelas S5A - Kelompok 9 (Pitu Pilates: Kemas Rusydi, Richa, Dava)',
    studentNim: '202433500117 / 143 / 122',
    teamMembers: [
      { nim: '202433500117', name: 'Kemas Rusydi Abdul Rauf' },
      { nim: '202433500143', name: 'Richa Aulia' },
      { nim: '202433500122', name: 'Dava Al farizi' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: 'Semester 5 / 2026',
    projectName: 'Pitu Pilates (Sistem Informasi Booking & Paket Kelas Reformer Pilates Studio)',
    targetUrl: 'http://pitu.site.je',
    adminUrl: 'http://pitu.site.je/admin/',
    orderUrl: 'http://pitu.site.je/katalog.php',
    portals: [
      { title: 'Storefront PITU Studio', url: 'http://pitu.site.je', badge: 'InfinityFree Live' },
      { title: 'Login Member PITU', url: 'http://pitu.site.je/login.php', badge: 'User Portal' },
      { title: 'Admin Panel Login', url: 'http://pitu.site.je/admin/', badge: 'Admin ERP' },
      { title: 'Repositori GitHub', url: 'https://github.com/richaaulia08-cpu/pitu', badge: 'Source Code' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'rfqp4gDdpKpZ (ditolak live: Password salah)' },
      user: { username: 'richa / richa@gmail.com', password: 'dQbAvxZMkBnt (ditolak live: Password salah)' }
    },
    githubRepoUrl: 'https://github.com/richaaulia08-cpu/pitu',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native + Bootstrap 5, MySQL (11 Tabel)',
    evaluationDate: '2026-12-08',
    scores: generateGroupSpecificScores('project-s5a-kelompok-9', 'Pitu Pilates Studio'),
    lecturerNotes: 'Audit Update 8 Desember 2026 (Kelompok 9 S5A): Selamat—repositori GitHub publik (richaaulia08-cpu/pitu) beserta skema MySQL 11 tabel (pitu_pilates.sql) kini sudah tersedia dan teraudit penuh! Seluruh modul ERP belakang layar (dashboard.php, produk.php, stok.php generator jadwal, pelanggan.php, pembayaran.php, packing.php, pengiriman.php, retur.php, & laporan.php) serta fitur member (booking 7 bed otomatis pilih coach, kuota paket_member 3/5/10 sesi, bayar.php QRIS + upload_bukti.php, profil.php, & riwayat.php) nyata terimplementasi menggunakan password_hash(). Catatan krusial tersisa sebelum sidang: (1) Kredensial demo live di InfinityFree (richa/richa@gmail.com -> dQbAvxZMkBnt dan admin -> rfqp4gDdpKpZ) masih mengembalikan "Password yang Anda masukkan salah!"; (2) Query SQL masih memakai string interpolation mysqli_query tanpa prepared statement/CSRF/begin_transaction; (3) Halaman Testimoni, Promo, Privasi terpisah, & Pengaturan Website Admin belum tersedia.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 70,
      classification: 'Kombinasi AI & Kustomisasi Domain Studio yang Matang (High-Moderate AI-Assisted, 70%)',
      summaryAnalysis: 'Repositori richaaulia08-cpu/pitu memperlihatkan kustomisasi domain Reformer Pilates yang kuat: penentuan coach otomatis berdasarkan hari/jam (tentukanCoachBooking), generator jadwal 7 bed (admin/stok.php), deduplikasi tagihan paket multi-sesi (admin/pembayaran.php), serta modul reschedule admin/retur.php dengan 11 tabel MySQL. AI membantu mempercepat pembuatan panel ERP admin dan styling Bootstrap 5, sementara keamanan backend masih perlu diperketat dengan prepared statements dan CSRF token.',
      featureBreakdown: [
        {
          feature: 'Landing Page, Visualisasi 7 Bed & Katalog Paket (index.php, katalog.php)',
          aiPercentage: 68,
          indicator: 'Grid Bootstrap 5 dan komponen indikator bed reformer 7 lingkaran dibuat dengan penyesuaian konteks studio nyata di Kranggan.',
          whatAiDid: 'Membantu menyusun layout responsif tabel paket (1, 3, 5, 10 sesi) dan tombol booking cepat per jam.'
        },
        {
          feature: 'Logika Booking Kuota Bed, Coach Otomatis & Paket Member (booking.php, profil.php)',
          aiPercentage: 70,
          indicator: 'booking.php memiliki fallback dinamis SHOW COLUMNS, validasi maksimal 7 peserta, serta pengecekan sisa_sesi paket_member.',
          whatAiDid: 'Membantu menyusun fungsi pemetaan jadwal instruktur dan penghitungan masa berlaku 30/45/60 hari.'
        },
        {
          feature: 'Backoffice ERP Admin Lengkap (/admin/* & pitu_pilates.sql)',
          aiPercentage: 72,
          indicator: 'Mencakup produk, stok, pelanggan, pembayaran, packing, pengiriman, retur, daftar_admin, & laporan dengan password_hash.',
          whatAiDid: 'Menghasilkan antarmuka tabel ERP maroon (#421619), filter periode laporan.php, dan auto-create table migrasi.'
        }
      ],
      dosenAdvice: 'Selamat atas kelengkapan repositori GitHub kalian! Terlihat modul ERP di backend sebenarnya sudah lengkap (hingga Retur, Packing, & Generator Jadwal). Namun agar siap sidang dan bisa mendapat nilai A: (1) SEGERA reset/cocokkan password akun admin & richa@gmail.com di database InfinityFree agar dapat diverifikasi masuk secara live oleh penguji; (2) Ganti query mysqli_query langsung menjadi mysqli_prepare (prepared statements) serta tambahkan CSRF token; (3) Lengkapi Testimoni, Promo, & Pengaturan Website Admin.',
      homeworkScope: [
        {
          topic: 'Sinkronisasi Password Database Live & Keamanan Prepared Statements',
          description: 'Pastikan hash bcrypt pada tabel admin & pelanggan di hosting sesuai dengan kredensial demo (dan periksa mengapa form login.php bertipe email sementara data tertulis username "richa"), lalu migrasikan query SQL ke mysqli_prepare + begin_transaction.',
          guidingQuestions: 'Mengapa richa@gmail.com maupun admin ditolak "Password yang Anda masukkan salah!" saat login di hosting live, dan bagaimana cara aman melakukan query SQL tanpa SQL Injection?'
        },
        {
          topic: 'Pelacakan Sisa Sesi Paket, Auto-Jadwal & Retur/Reschedule',
          description: 'Kuasai alur sinkronisasi tabel booking_sesi, jadwal_kelas, paket_member, dan retur saat pelanggan melakukan reschedule atau admin memverifikasi pembayaran Lunas.',
          guidingQuestions: 'Bagaimana admin/pembayaran.php mendeteksi booking paket multi-sesi agar tidak dihitung sebagai tagihan baru?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Setelah pembaruan Kelompok 9 Kelas S5A menyertakan repositori GitHub publik (https://github.com/richaaulia08-cpu/pitu), nilai "Pitu Pilates" meningkat menjadi 76 / 100 (Grade B+ — 24 Tuntas, 12 Sebagian, 4 Belum Ada). Audit kode sumber memverifikasi keberadaan lengkap modul member (booking 7 bed + auto-coach + paket_member + upload_bukti QRIS + profil/riwayat) maupun panel admin ERP (produk, stok jadwal, pelanggan, pembayaran, packing, pengiriman, retur, & laporan filter periode) dengan 11 tabel MySQL. Nilai belum menyentuh Grade A karena kredensial demo live (admin & richa) masih ditolak saat pengujian di pitu.site.je, masih absennya prepared statements/CSRF, serta belum tersedianya Testimoni, Promo, & Pengaturan Website Admin.',
      businessModelEvaluation: 'Pemodelan bisnis studio Reformer Pilates sangat matang: menggabungkan booking jadwal berbasis slot kapasitas terbatas (7 bed), sistem kuota paket sesi berbatas waktu (30/45/60 hari), penentuan instruktur otomatis sesuai shift, hingga alur reschedule/retur.',
      technicalArchitectureEvaluation: 'Storefront pitu.site.je berjalan bersih tanpa broken image dengan UI/UX boutique studio yang sangat rapi. Di GitHub, kode memakai password_hash/password_verify & 11 tabel SQL lengkap, namun masih memakai mysqli_query interpolasi string tanpa prepared statement maupun CSRF token, serta password pada database produksi InfinityFree belum sesuai dengan kredensial yang dilaporkan.',
      strengths: [
        'Desain UI/UX boutique studio (maroon & cream hangat) sangat estetis, responsif, dan bebas gambar rusak (4/4 OK di beranda)',
        'Repositori GitHub publik lengkap beserta 11 tabel pitu_pilates.sql, logika 7 bed reformer, penjadwalan instruktur otomatis, & saldo sesi paket member',
        'Modul Admin ERP lengkap teraudit di source code mencakup Manajemen Produk, Stok/Jadwal, Pelanggan, Pembayaran, Packing, Pengiriman, Retur, & Laporan Keuangan berfilter',
        'Halaman Edukasi, FAQ, Instruktur, serta Syarat & Ketentuan tertulis sangat lengkap dan kontekstual'
      ],
      weaknesses: [
        'Kredensial demo live di InfinityFree (admin / rfqp4gDdpKpZ dan richa@gmail.com / dQbAvxZMkBnt) masih ditolak pesan "Password yang Anda masukkan salah!" saat diuji langsung',
        'Keamanan backend PHP Native masih menggunakan mysqli_query dengan interpolasi variabel tanpa prepared statements, CSRF token, maupun SQL transaction',
        'Halaman Testimoni, Promo/Voucher, Kebijakan Privasi terpisah, dan Pengaturan Website Admin belum tersedia'
      ],
      finalVerdict: 'BAIK SEKALI — DITERIMA DENGAN GRADE B+ (REPO TERVERIFIKASI, SINKRONKAN PASSWORD LIVE & PREPARED STATEMENT)',
      recommendations: 'Kelompok 9 Kelas S5A naik ke Nilai 76 (Grade B+) berkat publikasi repositori GitHub & kelengkapan modul ERP. Sebelum sidang KP: (1) pastikan password admin & member di database hosting pitu.site.je cocok dengan akun demo, (2) terapkan mysqli_prepare + CSRF, dan (3) tambahkan Testimoni & Promo jika ingin mengejar Grade A.'
    }
  },

  // 1d. Kelas S5A - Kelompok 5 (Bengkel Nexus)
  {
    id: 'project-s5a-kelompok-5',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 5',
    studentName: 'Kelas S5A - Kelompok 5 (Bengkel Nexus: Rahmat, Sinta, Siti, Kanny)',
    studentNim: '202433500060 / 081 / 080 / 074',
    teamMembers: [
      { nim: '202433500060', name: 'Rahmat' },
      { nim: '202433500081', name: 'Sinta Sulastri' },
      { nim: '202433500080', name: 'Siti Nurohmah' },
      { nim: '202433500074', name: 'Kanny Indira Baihaqi' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026/2027 / Semester 5',
    projectName: 'Rancangan Sistem Informasi E-Commerce Model Erp Pada Bengkel Nexus',
    targetUrl: 'https://nexus-demo.kanalab.live/ecommerce',
    adminUrl: 'https://nexus-demo.kanalab.live/erp/login',
    orderUrl: 'https://nexus-demo.kanalab.live/profil-perusahaan',
    portals: [
      { title: 'E-Commerce Bengkel Nexus', url: 'https://nexus-demo.kanalab.live/ecommerce', badge: 'Public Store' },
      { title: 'Backoffice / ERP Admin', url: 'https://nexus-demo.kanalab.live/erp/login', badge: 'Admin ERP' },
      { title: 'Company Profile Perusahaan', url: 'https://nexus-demo.kanalab.live/profil-perusahaan', badge: 'Company Profile' }
    ],
    demoCredentials: {
      admin: { username: 'admin@nexus.test', password: 'password' },
      user: { username: 'siti@nexus.test', password: 'password' }
    },
    githubRepoUrl: '',
    hostingPlatform: 'Hostinger + Cloudflare (nexus-demo.kanalab.live)',
    framework: 'Laravel 13, Tailwind CSS, AlpineJS, MySQL, Midtrans Sandbox, Leaflet Maps',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-s5a-kelompok-5', 'Bengkel Nexus Otomotif ERP'),
    lecturerNotes: 'Aplikasi Bengkel Nexus memiliki arsitektur enterprise modern dengan Laravel 13, Tailwind CSS, AlpineJS, integrasi payment gateway Midtrans Sandbox, modul peta digital Leaflet Maps, dan pemisahan triple portal (Company Profile, E-Commerce, dan ERP Admin).',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 62,
      classification: 'Kombinasi Rekayasa Mahasiswa & AI Tingkat Lanjut (Advanced Integration, 60% - 70%)',
      summaryAnalysis: 'Proyek Bengkel Nexus menunjukkan pemahaman rekayasa perangkat lunak yang sangat tinggi. Mahasiswa mengadopsi stack enterprise Laravel 13, AlpineJS, integrasi API Midtrans payment gateway, dan library geolokasi Leaflet Maps. Pemanfaatan AI digunakan secara profesional untuk scaffolding komponen Tailwind dan helper script integrasi webhook.',
      featureBreakdown: [
        {
          feature: 'Integrasi Payment Gateway Midtrans Sandbox',
          aiPercentage: 60,
          indicator: 'Implementasi Midtrans Snap token generator, callback webhook handler, dan verifikasi signature hash yang aman.',
          whatAiDid: 'Membantu formatting SDK wrapper Midtrans dan controller response.'
        },
        {
          feature: 'Peta Lokasi Bengkel Interaktif (Leaflet Maps)',
          aiPercentage: 58,
          indicator: 'Inisialisasi peta OpenStreetMap via Leaflet JS dengan custom pin marker lokasi bengkel.',
          whatAiDid: 'Menyusun komponen container peta dan event click coordinate.'
        },
        {
          feature: 'Arsitektur Triple Portal (Company Profile, E-Commerce, ERP Backoffice)',
          aiPercentage: 65,
          indicator: 'Pemisahan route group, middleware otentikasi admin/pelanggan, dan layout blade modular.',
          whatAiDid: 'Menghasilkan layout responsif Tailwind CSS dan state AlpineJS.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Upaya mahasiswa membeli domain kanalab.live dan hosting VPS mandiri serta mengintegrasikan Midtrans & Leaflet Maps patut diapresiasi tinggi!',
      homeworkScope: [
        {
          topic: 'Keamanan Webhook Payment Gateway dan Idempotency',
          description: 'Pelajari cara menangani duplicate webhook callbacks dari Midtrans menggunakan idempotency key atau database lock.',
          guidingQuestions: 'Mengapa verifikasi SHA512 signature key dari Midtrans wajib dilakukan sebelum mengubah status order menjadi SUCCESS?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Bengkel Nexus karya Kelompok 5 Kelas S5A (Rahmat, Sinta, Siti, Kanny) adalah proyek percontohan (benchmark) luar biasa dengan penerapan Laravel 13, Tailwind CSS, AlpineJS, Midtrans Sandbox, dan Leaflet Maps.',
      businessModelEvaluation: 'Sangat siap diproduksi untuk digitalisasi bengkel otomotif modern: booking servis montir, penjualan suku cadang online, dan pelacakan riwayat servis berkala.',
      technicalArchitectureEvaluation: 'Arsitektur triple portal (Company Profile, E-Commerce Store, dan ERP Backoffice) sangat solid dengan deployment di Hostinger dan perlindungan Cloudflare CDN.',
      strengths: [
        'Stack modern: Laravel 13, Tailwind CSS, dan AlpineJS yang reaktif dan cepat',
        'Integrasi Payment Gateway nyata: Midtrans Sandbox aktif',
        'Integrasi Peta Digital: Leaflet Maps untuk lokasi fisik bengkel',
        'Domain custom live hosting aktif dan terlindungi Cloudflare (nexus-demo.kanalab.live)',
        'Akun demo kredensial user dan admin berfungsi'
      ],
      weaknesses: [
        'Belum menyertakan tautan repositori GitHub publik pada form pengumpulan',
        'Modul blog tips perawatan mesin kendaraan belum tersedia'
      ],
      finalVerdict: 'DITERIMA (GRADE A / SANGAT MEMUASKAN - PRODUCTION READY)',
      recommendations: 'Segera cantumkan tautan repositori GitHub publik sebelum sidang KP untuk melengkapi berkas portofolio kode.'
    }
  },

  // 1e. Kelas S5A - Kelompok 6 (Aplikasi Pemesanan Warjo)
  {
    id: 'project-s5a-kelompok-6',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 6',
    studentName: 'Kelas S5A - Kelompok 6 (Warjo: Diah Ayu, Raihan Dzaki, Dimas Arif, Istnadia)',
    studentNim: '202433500084 / 085 / 087 / 088',
    teamMembers: [
      { nim: '202433500084', name: 'Diah Ayu Iragani' },
      { nim: '202433500085', name: 'Raihan Dzaki Firansyah' },
      { nim: '202433500087', name: 'Dimas Arif Alamsyah' },
      { nim: '202433500088', name: 'Istnadia' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Aplikasi Pemesanan Warjo',
    targetUrl: 'https://warjo-ten.vercel.app/#home',
    adminUrl: 'https://warjo-ten.vercel.app/',
    orderUrl: 'https://warjo-ten.vercel.app/#home',
    portals: [
      { title: 'Live Warjo (Vercel)', url: 'https://warjo-ten.vercel.app/#home', badge: 'Live Vercel' }
    ],
    demoCredentials: {
      admin: { username: 'admin (on progress)', password: 'on progress' },
      user: { username: 'pelanggan@warjo.local', password: 'password' }
    },
    githubRepoUrl: 'https://github.com/raidrean/warjo',
    hostingPlatform: 'Vercel',
    framework: 'HTML5, CSS3, Vanilla JavaScript, Asset gambar, Cloudflare workers.dev',
    evaluationDate: '2026-11-25',
    scores: generateGroupSpecificScores('project-s5a-kelompok-6', 'Aplikasi Pemesanan Warjo'),
    lecturerNotes: 'Aplikasi Pemesanan Warjo dari Kelas S5A Kelompok 6 telah di-deploy secara modern di Vercel dengan integrasi Cloudflare Workers. Desain menu interaktif dan responsif, panel admin saat ini masih dalam tahap penyelesaian (on progress).',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 72,
      classification: 'Kombinasi AI & Frontend Modern (Moderate AI, 72%)',
      summaryAnalysis: 'Aplikasi Warjo menunjukkan penerapan arsitektur modern Jamstack berbasis Vercel CDN dan serverless Cloudflare Workers. AI dimanfaatkan pada scaffolding antarmuka interaktif JavaScript dan styling CSS responsif. Namun panel admin pengelola toko masih berstatus on-progress.',
      featureBreakdown: [
        {
          feature: 'Desain Katalog Menu & Single Page Application (SPA)',
          aiPercentage: 75,
          indicator: 'Navigasi hash routing (#home, #menu) dan animasi UI responsif.',
          whatAiDid: 'Menyusun katalog makanan & minuman warjo serta tata letak visual.'
        },
        {
          feature: 'Integrasi Cloudflare Workers API',
          aiPercentage: 70,
          indicator: 'Penanganan serverless endpoint untuk menerima request pemesanan.',
          whatAiDid: 'Menghubungkan frontend Vercel dengan Cloudflare Workers backend.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Segera selesaikan panel admin ERP agar pengelolaan data produk dan laporan keuangan dapat dinilai penuh.',
      homeworkScope: [
        {
          topic: 'Penyelesaian Modul Backoffice Admin & RBAC',
          description: 'Mahasiswa wajib menuntaskan halaman login admin dan dashboard pengelolaan data pesanan.',
          guidingQuestions: 'Bagaimana admin memverifikasi pesanan yang masuk dan mengubah statusnya menjadi selesai?'
        },
        {
          topic: 'Arsitektur Serverless Cloudflare Workers',
          description: 'Pahami cara kerja request routing di Cloudflare Workers dan integrasi databasenya (D1/KV/Postgres).',
          guidingQuestions: 'Di mana data pesanan disimpan saat pelanggan menekan tombol pesan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Aplikasi Pemesanan Warjo karya Kelompok 6 Kelas S5A telah memiliki antarmuka pelanggan yang menarik dan berhasil di-deploy ke infrastruktur serverless Vercel global. Repositori GitHub publik tersedia.',
      businessModelEvaluation: 'Model pemesanan mandiri untuk warung kuliner kekinian sangat solutif untuk mempercepat layanan pelanggan.',
      technicalArchitectureEvaluation: 'Penggunaan Vercel dan Cloudflare Workers menunjukkan adopsi teknologi edge modern. Namun ketiadaan panel admin yang fungsional (masih on-progress) menjadi catatan utama.',
      strengths: [
        'Deploy modern ke Vercel CDN dengan kecepatan loading tinggi',
        'Repositori GitHub publik aktif di github.com/raidrean/warjo',
        'Tampilan antarmuka single-page yang bersih dan responsif'
      ],
      weaknesses: [
        'Panel admin masih dalam tahap pengerjaan (on-progress) sehingga belum bisa dinilai penuh',
        'Belum ada modul laporan keuangan dan analitik penjualan di sisi admin',
        'Mekanisme sinkronisasi stok bahan baku belum terotomatisasi'
      ],
      finalVerdict: 'DITERIMA DENGAN CATATAN SELESAIKAN PANEL ADMIN',
      recommendations: 'Kelompok 6 dinyatakan lulus evaluasi sementara (Nilai 71, Grade B). Mahasiswa wajib menyelesaikan panel admin dan autentikasi sebelum tanggal sidang.'
    }
  },

  // 1e. Kelas S5A - Kelompok 7 (Perancangan dan Pembuatan Aplikasi Bolang.com)
  {
    id: 'project-s5a-kelompok-7',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 7',
    studentName: 'Kelas S5A - Kelompok 7 (Bolang.com: James, Nurul Baeihaky, Geovani, Ridwan)',
    studentNim: '202433500094 / 090 / 089 / 097',
    teamMembers: [
      { nim: '202433500094', name: 'James A Daulima' },
      { nim: '202433500090', name: 'Nurul Baeihaky' },
      { nim: '202433500089', name: 'Geovani Rakha Firdaus' },
      { nim: '202433500097', name: 'Muhammad Ridwan' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024 / Semester 5',
    projectName: 'Aplikasi Bolang.com (Platform Booking Lapangan Olahraga Premium)',
    targetUrl: 'https://bolangbook.my.id/bolang/',
    adminUrl: 'https://bolangbook.my.id/bolang-admin/login.php',
    orderUrl: 'https://bolangbook.my.id/bolang/',
    portals: [
      { title: 'Storefront Bolang.com (User)', url: 'https://bolangbook.my.id/bolang/', badge: 'Rumahweb Live' },
      { title: 'Backoffice Admin Bolang.com', url: 'https://bolangbook.my.id/bolang-admin/login.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'password' },
      user: { username: 'Daftar mandiri (pelanggan)', password: 'Daftar mandiri via menu Login / Daftar' }
    },
    githubRepoUrl: '',
    hostingPlatform: 'Rumahweb',
    framework: 'PHP Native, HTML, CSS, JavaScript, MySQL (phpMyAdmin)',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-s5a-kelompok-7', 'Bolang.com'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 62/C → 82/B+): Peningkatan signifikan! Hosting kini pindah ke cloud berbayar Rumahweb (https://bolangbook.my.id/bolang/ & /bolang-admin/). Sisa teks "Google Apps Script" sudah dibersihkan, seluruh menu Slide 1 (Tentang, Kontak, FAQ, S&K, Privasi, Blog, Testimoni, Promo, Wishlist) ditambahkan di storefront, serta login Admin (admin/password) berhasil masuk ke Backoffice ERP lengkap dengan Verifikasi Pembayaran, Check-In E-Ticket QR, Reschedule & Refund, Kuota & Peringatan Slot, Kategori Olahraga, Laporan Keuangan (Laba Bersih Rp 2.385.000 / Pendapatan Rp 3.220.000 / 11 Transaksi), CRM, RBAC, & Pengaturan Web. Catatan tersisa: isi data katalog Lapangan/Promo agar tampil penuh saat filter storefront, perbaiki 1 gambar broken (1/2 OK), & unggah source code ke GitHub.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 76,
      classification: 'Kombinasi AI & Kustomisasi ERP Lengkap (High AI-Assisted, 76%)',
      summaryAnalysis: 'Pasca Revisi 1 (14 Des 2026), Bolang.com membersihkan teks artefak "Google Apps Script" di footer dan membangun struktur lengkap Backoffice ERP di Rumahweb. Namun kelompok tetap belum menyertakan tautan repositori GitHub publik sehingga inspeksi sanitasi query/CSRF belum dapat diverifikasi di level kode sumber.',
      featureBreakdown: [
        {
          feature: 'Storefront Dark-Emerald & Modul Layanan Olahraga (/bolang/)',
          aiPercentage: 78,
          indicator: 'Antarmuka dark-emerald mencakup 10 navigasi Slide 1 dan form Cek Booking BOL-xxxx.',
          whatAiDid: 'Menyusun komponen SPA/landing, accordion FAQ, dan halaman kebijakan.'
        },
        {
          feature: 'Backoffice ERP Lengkap (/bolang-admin/) di Rumahweb',
          aiPercentage: 74,
          indicator: 'Sidebar terstruktur 3 kelompok (Utama, Katalog & Kuota, Tata Kelola & Laporan) dengan metrik Pendapatan & Laba Bersih.',
          whatAiDid: 'Membantu menyusun antarmuka Check-In E-Ticket QR, Kuota Slot, Reschedule & Refund, Laporan L/R, CRM, dan RBAC.'
        }
      ],
      dosenAdvice: 'Apresiasi atas peningkatan besar dari Nilai 62 (Grade C) menjadi Nilai 82 (Grade B+) dan migrasi ke hosting Rumahweb yang stabil! Agar siap sidang dan menembus Grade A, wajib segera: (1) pastikan data Lapangan & Promo tampil aktif di filter katalog storefront (saat diuji tampil kosong) + perbaiki 1 gambar rusak, dan (2) unggah source code + skema SQL ke GitHub publik agar keamanan kode teraudit.',
      homeworkScope: [
        {
          topic: 'Sinkronisasi Data Katalog Storefront & Aset Gambar',
          description: 'Pastikan query tampilan filter katalog di /bolang/ memunculkan daftar lapangan & promo aktif di MySQL serta memperbaiki 1 gambar rusak (1/2 OK).',
          guidingQuestions: 'Mengapa saat klik tab Lapangan di storefront muncul "Tidak ada lapangan sesuai filter", padahal di Admin ERP sudah ada 11 transaksi?'
        },
        {
          topic: 'Publikasi Repositori GitHub & Keamanan Kode PHP',
          description: 'Unggah kode sumber (tanpa password produksi) dan dump .sql ke GitHub publik agar penggunaan prepared statement dan session admin dapat diverifikasi.',
          guidingQuestions: 'Di file mana perhitungan Laba Bersih Rp 2.385.000 di Dashboard Admin dihasilkan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Pasca Revisi 1 (14 Desember 2026), nilai "Aplikasi Bolang.com" dari Kelompok 7 Kelas S5A melonjak +20 poin dari 62 (Grade C) menjadi 82 / 100 (Grade B+ — 33 Tuntas, 7 Sebagian, 0 Belum Ada). Hosting berbayar Rumahweb di https://bolangbook.my.id/bolang/ dan /bolang-admin/ berjalan sangat responsif dengan panel Admin ERP yang kini lengkap (E-Ticket Check-In QR, Kuota Slot, Reschedule/Refund, Laporan Laba/Rugi Rp 2.385.000, CRM, & Pengaturan Website). Nilai belum mencapai Grade A karena repositori GitHub belum tersedia ("-"), katalog filter lapangan di storefront tampil kosong saat diuji, dan masih ada 1 gambar gagal muat.',
      businessModelEvaluation: 'Adaptasi bisnis sewa lapangan olahraga (non-fisik) kini sangat matang: memadukan anti-bentrok slot, promo voucher, E-Ticket QR check-in di arena, serta modul reschedule & refund.',
      technicalArchitectureEvaluation: 'Migrasi ke Rumahweb .my.id meningkatkan keandalan layanan, dan login admin/password bekerja lancar menuju dashboard ERP. Namun ketiadaan repositori GitHub publik serta bug filter katalog storefront ("Tidak ada lapangan sesuai filter") perlu segera dituntaskan.',
      strengths: [
        'Lonjakan progres +20 poin (62 C → 82 B+) disertai migrasi sukses ke hosting berbayar Rumahweb .my.id',
        'Panel ERP Admin (/bolang-admin/) sangat komprehensif dengan data live (Pendapatan Rp 3.220.000, Laba Bersih Rp 2.385.000, 11 Transaksi)',
        'Modul Frontend Slide 1 (FAQ, Testimoni, Blog, Tentang, Kontak, Promo, Wishlist, S&K, Privasi) & sisa teks Apps Script sudah dibenahi'
      ],
      weaknesses: [
        'Belum menyertakan repositori GitHub publik (-)',
        'Filter katalog Lapangan & Promo di storefront menampilkan daftar kosong saat diuji dan 1 gambar beranda rusak (1/2 OK)',
        'Payment gateway masih verifikasi manual oleh admin'
      ],
      finalVerdict: 'BAIK SEKALI — MENINGKAT KE GRADE B+ PASCA REVISI 1 (WAJIB LENGKAPI DATA KATALOG & GITHUB)',
      recommendations: 'Kelompok 7 Kelas S5A naik ke Nilai 82 (Grade B+). Sebelum sidang KP: (1) pastikan data lapangan/promo ter-render penuh di storefront & perbaiki 1 gambar rusak, dan (2) publikasikan source code ke GitHub untuk audit keamanan PHP.'
    }
  },

  // 1f. Kelas S5A - Kelompok 8 (Ayam Cabe Ijo)
  {
    id: 'project-s5a-kelompok-8',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas S5A',
    groupNumber: 'Kelompok 8',
    studentName: 'Kelas S5A - Kelompok 8 (Ayam Cabe Ijo: Nauraleza & Rofiatul Lutfi)',
    studentNim: '202433500105 / 202433500104',
    teamMembers: [
      { nim: '202433500105', name: 'Muhammad Nauraleza Nadjad' },
      { nim: '202433500104', name: 'Rofiatul Lutfi' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Ayam Cabe Ijo',
    targetUrl: '',
    adminUrl: '',
    orderUrl: '',
    portals: [
      { title: 'Aplikasi Offline Lokal', url: '', badge: 'Belum di-Hosting' }
    ],
    demoCredentials: {
      admin: { username: '-', password: '-' },
      user: { username: 'kamis123@gmail.com', password: '123454321' }
    },
    githubRepoUrl: '',
    hostingPlatform: 'Belum di-Hosting (Lokal)',
    framework: 'Bootstrap 5, PHP native, MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-s5a-kelompok-8', 'Ayam Cabe Ijo'),
    lecturerNotes: 'Aplikasi Ayam Cabe Ijo karya Kelompok 8 Kelas S5A dibangun menggunakan Bootstrap 5 dan PHP Native secara offline/lokal. Mahasiswa belum melakukan deployment cloud dan tidak menyertakan repositori Git publik.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 65,
      classification: 'Aplikasi Lokal Offline (Local Offline, 65%)',
      summaryAnalysis: 'Aplikasi Ayam Cabe Ijo sudah memiliki rancangan kode PHP dan antarmuka Bootstrap 5, namun masih berada di lingkungan komputer lokal dan belum di-deploy ke server cloud publik serta tidak menggunakan repositori GitHub.',
      featureBreakdown: [
        {
          feature: 'Desain Antarmuka Menu Ayam Cabe Ijo',
          aiPercentage: 70,
          indicator: 'Layout Bootstrap 5 card daftar makanan dan tombol pemesanan.',
          whatAiDid: 'Menyusun tampilan katalog menu kuliner lokal.'
        },
        {
          feature: 'Autentikasi Pengguna Demo',
          aiPercentage: 65,
          indicator: 'Akun pelanggan kamis123@gmail.com tersimpan di database lokal MySQL.',
          whatAiDid: 'Menyediakan data autentikasi user demo.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Mahasiswa diwajibkan segera men-deploy aplikasi ini ke hosting publik (seperti InfinityFree atau Vercel) dan membuat repositori GitHub sebelum sidang evaluasi.',
      homeworkScope: [
        {
          topic: 'Deployment Aplikasi Web ke Server Cloud',
          description: 'Pelajari cara mengunggah file PHP dan database MySQL lokal (phpMyAdmin) ke hosting cloud.',
          guidingQuestions: 'Bagaimana cara mengekspor database .sql lokal dan mengimpornya ke hosting server publik?'
        },
        {
          topic: 'Penggunaan Git dan GitHub',
          description: 'Pahami pentingnya Git sebagai portofolio dan pelacak kode versi.',
          guidingQuestions: 'Mengapa calon lulusan Sistem Informasi wajib memiliki akun dan portofolio di GitHub?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Ayam Cabe Ijo karya Kelompok 8 Kelas S5A (Muhammad Nauraleza Nadjad & Rofiatul Lutfi) memiliki konsep kuliner yang baik dengan Bootstrap 5 dan PHP Native. Namun belum adanya hosting cloud dan repositori git publik menjadi kendala penilaian utama.',
      businessModelEvaluation: 'Ide kuliner ayam cabe ijo sangat potensial untuk UMKM rumah makan, namun memerlukan alur pemesanan online yang dapat diakses publik.',
      technicalArchitectureEvaluation: 'Penggunaan Bootstrap 5 dan PHP native memberikan fondasi yang baik, tetapi harus segera dipindahkan dari localhost ke server cloud.',
      strengths: [
        'Konsep kuliner ayam cabe ijo yang mudah dipahami',
        'Tersedia akun user demo (kamis123@gmail.com)'
      ],
      weaknesses: [
        'Belum di-deploy ke cloud hosting publik (masih di localhost)',
        'Tidak menggunakan repositori Git publik',
        'Belum ada akun admin yang aktif'
      ],
      finalVerdict: 'DITERIMA DENGAN CATATAN WAJIB DEPLOY KE CLOUD HOSTING',
      recommendations: 'Kelompok 8 diberikan nilai pembinaan (47, Grade D). Mahasiswa diwajibkan segera men-deploy aplikasi ke cloud dan membuat repositori GitHub publik sebelum sidang Kerja Praktik.'
    }
  },

  // 2. Kelompok 1 - Mamah Catering
  {
    id: 'project-r5i-kelompok-1',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 1',
    studentName: 'Kelompok 1 - Mamah Catering (Rizky, Ersya, Rizal, Azril, Zuhdi)',
    studentNim: '202433500440 / 441 / 442 / 443 / 501',
    teamMembers: [
      { nim: '202433500440', name: 'Rizky Ramadhan' },
      { nim: '202433500441', name: 'Ersya Rivana' },
      { nim: '202433500442', name: 'Ahmad Rizal Zidane Nugroho' },
      { nim: '202433500443', name: 'Azril Afriyansyah' },
      { nim: '202433500501', name: 'Muhammad Zuhdi' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Enterprise Resource Planning (ERP) Berbasis WEB pada UMKM Mamah Catering',
    targetUrl: 'https://mamah--catering.free.nf/',
    adminUrl: 'https://mamah--catering.free.nf/login_admin.php',
    orderUrl: 'https://mamah--catering.free.nf/',
    portals: [
      { title: 'Storefront Mamah Catering', url: 'https://mamah--catering.free.nf/', badge: 'Live HTTPS' },
      { title: 'Admin ERP Panel', url: 'https://mamah--catering.free.nf/login_admin.php', badge: 'Admin ERP' },
      { title: 'Repo Baru GitHub', url: 'https://github.com/rizalzidanen-spec/MAMAHCATERING.git', badge: 'GitHub' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'admin123' },
      user: { username: 'ahmad@gmail.com (Ahmad Rizal)', password: 'ahmad123' }
    },
    githubRepoUrl: 'https://github.com/rizalzidanen-spec/MAMAHCATERING.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-r5i-kelompok-1', 'Katering Mamah Catering'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 59/C → 83/B+): Peningkatan +24 poin! Mamah Catering kini aktif live di https://mamah--catering.free.nf/ (34/34 gambar OK) beserta repo baru MAMAHCATERING.git + db_catering.sql. Storefront kini memuat lengkap #promo (kode diskon DB), #wishlist-modal, #testimoni (3 ulasan bintang), #blog (#article-modal), #faq (accordion & cari), #tentang, & #cara-order. Admin berhasil login (admin/admin123) menampilkan Omset Selesai Rp 16.604.800 (30 Baru, 15 Diproses, 6 Selesai), Stok Bahan Baku (BOM), CRM Pelanggan (VIP/Tetap/Baru), Pengembalian/Penukaran, & Laporan Keuangan. Celah tersisa: login_admin.php masih memakai plain-text password comparison & SQL interpolasi tanpa CSRF token, pemicu modal #legal-modal (S&K/Privasi) belum ditautkan di footer, serta modul Pengaturan Website belum tersedia.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Pasca Revisi 1 (14 Desember 2026), nilai "Mamah Catering" dari Kelompok 1 Kelas R5I meningkat pesat +24 poin dari 59 (Grade C) menjadi 83 / 100 (Grade B+ — 31 Tuntas, 8 Sebagian, 1 Belum Ada). Website kini live penuh di InfinityFree (https://mamah--catering.free.nf/, 34/34 gambar OK) dengan repositori MAMAHCATERING.git. Storefront kini lengkap dengan Promo DB, Wishlist, Testimoni, Blog (#article-modal), & FAQ interaktif; sementara panel admin (admin/admin123) mengintegrasikan BOM bahan baku, logistik, jurnal pembukuan, RMA retur, & CRM. Celah keamanan/kelengkapan utama yang masih perlu dibenahi: autentikasi admin tanpa password_hash/CSRF token, pemicu modal S&K/Privasi (#legal-modal) belum terhubung di footer, serta belum adanya halaman Pengaturan Website admin.',
      businessModelEvaluation: 'Model bisnis katering Pre-Order 3 Hari / 7 Hari (200–500 porsi nasi kotak, prasmanan, snack, minuman) dengan pemotongan bahan baku per porsi & pencatatan modal otomatis sangat kuat secara operasional ERP.',
      technicalArchitectureEvaluation: 'Admin.php memakai mysqli_begin_transaction untuk mengikat update status, catat logistik, dan potong stok bahan_baku, sementara index.php memiliki modal lengkap (#wishlist-modal, #article-modal, #faqSearchInput). Namun login_admin.php masih memakai perbandingan password teks biasa + interpolasi SQL tanpa CSRF token, dan config koneksi.php InfinityFree ikut terbuka di GitHub.',
      strengths: [
        'Berhasil deploy live HTTPS di InfinityFree (34/34 gambar OK) + menyertakan repo MAMAHCATERING.git dan db_catering (3).sql',
        'Fitur storefront lengkap: Katalog 5 kategori, Promo DB, Wishlist localStorage, Testimoni rating bintang, Blog & modal artikel (#blog), FAQ pencarian interaktif (#faq), & Cek Status Pesanan',
        'Integrasi BOM stok bahan baku, logistik tahap pesanan, RMA retur, segmentasi CRM (VIP/Tetap/Baru), & 51 transaksi nyata (Omset Selesai Rp 16.604.800)'
      ],
      weaknesses: [
        'Keamanan login_admin.php masih membandingkan password plain-text dan memakai query interpolasi langsung tanpa prepared statement / CSRF token',
        'Modal Syarat & Ketentuan / Kebijakan Privasi (#legal-modal) sudah disiapkan di index.php tetapi tautan pemicunya di footer / script.js belum tersambung, serta halaman Pengaturan Website admin belum tersedia',
        'Kredensial koneksi database InfinityFree (proses/koneksi.php) ikut terunggah ke repositori publik'
      ],
      finalVerdict: 'BAIK SEKALI — MENINGKAT KE GRADE B+ (83/100) PASCA REVISI 1 (PERKUAT KEAMANAN LOGIN ADMIN & CSRF)',
      recommendations: 'Kelompok 1 Kelas R5I naik ke Nilai 83 (Grade B+). Sebelum sidang: (1) perbaiki login_admin.php memakai password_hash/verify + prepared statement + CSRF token, (2) sambungkan tombol S&K/Kebijakan Privasi di footer ke #legal-modal, dan (3) tambahkan menu Pengaturan Website di admin.'
    }
  },

  // 3. Kelompok 2 - DICO Community
  {
    id: 'project-r5i-kelompok-2',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 2',
    studentName: 'Kelompok 2 - DICO Community (Bagus Putra Aryansyah et al.)',
    studentNim: '202433500450 / 451 / 452 / 453 / 458',
    teamMembers: [
      { nim: '202433500450', name: 'Bagus Putra Aryansyah' },
      { nim: '202433500451', name: 'Davina Nur Maulidia' },
      { nim: '202433500452', name: 'Maulidia Ramadhani Azahra' },
      { nim: '202433500453', name: 'Bima Sakti Prabandaru' },
      { nim: '202433500458', name: 'Wining Zulham Ramzi Akbar' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'DICO Community Web Platform',
    targetUrl: 'https://dico-community.gt.tc/web',
    adminUrl: 'https://dico-community.gt.tc/erp/',
    orderUrl: 'https://dico-community.gt.tc/web/event.html',
    portals: [
      { title: 'Portal Web DICO', url: 'https://dico-community.gt.tc/web', badge: 'InfinityFree Live' },
      { title: 'ERP Backoffice DICO', url: 'https://dico-community.gt.tc/erp/', badge: 'ERP / HRM' }
    ],
    demoCredentials: {
      admin: { username: 'Belum disertakan pada Revisi 1', password: 'Cek tabel users / database' },
      user: { username: 'Daftar mandiri via login.html?mode=daftar', password: 'Buat akun peserta' }
    },
    githubRepoUrl: 'https://github.com/Byte-Eater911/Dico-Community.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native (Vanilla) & MySQL',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-r5i-kelompok-2', 'Komunitas DICO Community'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 70/B → 73/B): DICO Community melakukan migrasi besar dari prototipe Vercel menjadi aplikasi PHP Native + MySQL di InfinityFree (https://dico-community.gt.tc/web & /erp/) dengan 88 prepared statements, password_verify, dan modul backoffice ERP (CRM, Event, Finance, HRM, Dashboard Stats). Catatan kekurangan: file SQL di repo (sql304_infinityfree_com.sql) kosong tanpa skema CREATE TABLE, 1 foto expert kosong (27/28 OK), belum ada token CSRF, kredensial DB InfinityFree terbuka di config/database.php, dan halaman FAQ/S&K/Privasi/Promo belum ada.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Pasca Revisi 1 (14 Desember 2026), nilai "DICO Community" meningkat dari 70 menjadi 73 / 100 (Grade B — 24 Tuntas, 10 Sebagian, 6 Belum Ada). Kelompok berhasil memigrasikan platform komunitas menjadi sistem Native PHP + MySQL di InfinityFree (https://dico-community.gt.tc/web) lengkap dengan katalog event/workshop, alur pendaftaran + unggah bukti bayar, serta folder backoffice erp/ (CRM, Event, Finance, HRM). Nilai belum naik ke B+/A karena skema .sql di repositori masih kosong (24 baris tanpa tabel), tidak ada kredensial uji admin ERP, belum ada FAQ/Syarat/Privasi/Promo, dan absennya CSRF.',
      businessModelEvaluation: 'Transformasi dari portal statis menjadi manajemen Event, Expert/Pembicara, CRM peserta, dan HRM/Finance internal menjadikan proyek jauh lebih relevan dengan topik ERP komunitas.',
      technicalArchitectureEvaluation: 'Endpoint erp/api/ menggunakan mysqli_prepare (88 kemunculan) & password_verify, serta front-end terhubung via fetch JSON (DEMO_MODE = false). Namun dump SQL repo tidak berisi skema tabel, terdapat 1 broken img (assets/images/experts/.jpg), dan kredensial config/database.php ter-commit terbuka.',
      strengths: [
        'Migrasi nyata ke PHP Native + MySQL di InfinityFree dengan desain UI modern (27/28 gambar OK)',
        'Integrasi alur Event, Pendaftaran, Pembayaran bukti transfer, serta modul ERP (CRM, Finance, Event, HRM)',
        'Autentikasi backend memakai prepared statement dan password_verify'
      ],
      weaknesses: [
        'File dump sql304_infinityfree_com.sql di repo GitHub kosong tanpa DDL CREATE TABLE; kredensial DB config/database.php ikut terunggah terbuka',
        'Kredensial admin demo untuk mengakses /erp/ tidak disertakan sehingga backoffice hanya teraudit dari kode sumber',
        'Halaman FAQ, Syarat & Ketentuan, Kebijakan Privasi, Promo, Wishlist, & Pengembalian/Pembatalan tiket belum tersedia serta nihil token CSRF'
      ],
      finalVerdict: 'BAIK — GRADE B (MIGRASI PHP/MYSQL TERVERIFIKASI, LENGKAPI DUMP SQL & KEAMANAN)',
      recommendations: 'Kelompok 2 Kelas R5I memperoleh Nilai 73 (Grade B). Sebelum sidang: (1) ekspor lengkap struktur & dummy data ke .sql di GitHub tanpa membocorkan password DB hosting, (2) sediakan akun demo admin untuk uji /erp/, dan (3) lengkapi FAQ/Syarat/Privasi/CSRF serta perbaiki 1 foto expert.'
    }
  },

  // 4. Kelompok 3 - Pabrik Tahu Sumedang (Zam Jagad et al.)
  {
    id: 'project-r5i-kelompok-3',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 3',
    studentName: 'Kelompok 3 - Pabrik Tahu Sumedang (Zam Jagad, Ernest, Taqiyyah, Kevin)',
    studentNim: '202433500454 / 455 / 456 / 457',
    teamMembers: [
      { nim: '202433500454', name: 'Zam Jagad' },
      { nim: '202433500455', name: 'Ernest William Imanuel Hutabarat' },
      { nim: '202433500456', name: 'Taqiyyah Nurresiani' },
      { nim: '202433500457', name: 'Kevin Helvino' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Enterprise Resource Planning (ERP) Berbasis Web pada Pabrik Tahu Sumedang',
    targetUrl: 'https://tahu-sumedang-store-swart.vercel.app/',
    adminUrl: 'https://tahu-sumedang-store-swart.vercel.app/admin',
    orderUrl: 'https://tahu-sumedang-store-swart.vercel.app/',
    portals: [
      { title: 'Tahu Sumedang Store (Vercel)', url: 'https://tahu-sumedang-store-swart.vercel.app/', badge: 'Live Vercel' }
    ],
    demoCredentials: {
      admin: { username: 'owner@tahusumedang.local', password: 'owner123' },
      user: { username: 'customer@tahusumedang.local', password: 'customer123' }
    },
    githubRepoUrl: 'https://github.com/ernestwilliam1/tahu-sumedang-store',
    hostingPlatform: 'Vercel',
    framework: 'Next.js 16, Prisma 5.22, SQLite, Tailwind CSS 4, Framer Motion, GSAP, Supabase, Vercel',
    evaluationDate: '2026-11-24',
    scores: generateGroupSpecificScores('project-r5i-kelompok-3', 'Pabrik Tahu Sumedang ERP'),
    lecturerNotes: 'Aplikasi Pabrik Tahu Sumedang dibangun dengan teknologi modern (Next.js 16, Prisma, Tailwind 4, GSAP). Animasi halus, alur pesanan terstruktur, dan integrasi database berjalan sangat baik.',
    vulnerabilities: []
  },

  // 4. Kelompok 4 - Budiarti Risol (Dela, Nurul, Ananda, Nabilla)
  {
    id: 'project-r5i-kelompok-4',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 4',
    studentName: 'Kelompok 4 - Budiarti Risol (Dela, Nurul, Ananda, Nabilla)',
    studentNim: '202433500458 / 459 / 462 / 463',
    teamMembers: [
      { nim: '202433500458', name: 'Dela Mareta Ardyaputri' },
      { nim: '202433500459', name: 'Nurul' },
      { nim: '202433500462', name: 'Ananda Agustini' },
      { nim: '202433500463', name: 'Nabilla Nur Sabrina' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Pengembangan Sistem Pemasaran dan Pemesanan Berbasis Web untuk Memperluas Jangkauan Pasar UMKM Budiarti Risol',
    targetUrl: 'https://budiartirisol.gamer.gd/',
    adminUrl: 'https://budiartirisol.gamer.gd/RisolBudiarti/admin/dashboard.php',
    orderUrl: 'https://budiartirisol.gamer.gd/RisolBudiarti/user/',
    portals: [
      { title: 'Storefront Risol Budiarti (HTTPS)', url: 'https://budiartirisol.gamer.gd/', badge: 'InfinityFree SSL' },
      { title: 'Backoffice Admin ERP', url: 'https://budiartirisol.gamer.gd/RisolBudiarti/admin/dashboard.php', badge: 'Admin ERP' },
      { title: 'Login Multi-Role (User/Admin)', url: 'https://budiartirisol.gamer.gd/RisolBudiarti/user/login.php', badge: 'Auth Portal' }
    ],
    demoCredentials: {
      admin: { username: 'admin@budiarti.com', password: 'admin123' },
      user: { username: 'delamareta11@gmail.com', password: 'harimauca376' }
    },
    githubRepoUrl: 'https://github.com/nurul459/budiarti-risol',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native (mysqli Prepared + ACID), MySQL (16 Tabel), Chart.js, PHPMailer SMTP',
    evaluationDate: '2026-12-01',
    scores: generateGroupSpecificScores('project-r5i-kelompok-4', 'UMKM Budiarti Risol'),
    lecturerNotes: 'RE-AUDIT UPDATE (1 Desember 2026): Peningkatan kualitas yang sangat signifikan dari evaluasi awal (78/B+ → 92/A). Seluruh modul yang sebelumnya kosong (Blog, Wishlist, RMA Pengembalian & Penukaran dengan upload foto bukti, CRM lengkap + Chart.js, Laporan Keuangan Laba/Rugi + Pengeluaran, dan Analitik Pengunjung) kini sudah terimplementasi dan live di HTTPS https://budiartirisol.gamer.gd/. Arsitektur transaksi checkout sudah menerapkan SQL ACID (mysqli_begin_transaction + FOR UPDATE), prepared statement, password_hash, dan reset password PHPMailer SMTP. Catatan penyempurnaan minor: integrasikan potongan kode promo ke subtotal checkout, tambahkan proteksi CSRF token, dan pertimbangkan API payment gateway (Midtrans/Xendit) untuk verifikasi otomatis.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 72,
      classification: 'Kombinasi AI & Penyempurnaan Mandiri yang Matang (High-Moderate AI-Assisted, 72%)',
      summaryAnalysis: 'Pasca pembaruan besar (commit 06b2faa — 16 tabel MySQL, 34 file admin, 28 file user), aplikasi Budiarti Risol menunjukkan iterasi rekayasa yang serius dan terstruktur (terlihat dari riwayat migrasi SQL tahap 3–11, sanitasi dump SQL, serta dokumentasi README dengan Mermaid ERD). Bantuan generative AI tetap kuat pada penataan antarmuka artisan CSS, konfigurasi Chart.js, serta pola transaksi ACID mysqli_prepare, namun penyesuaian domain UMKM Depok (varian risol, kurir GoSend/GrabExpress, alur RMA foto bukti) menunjukkan pemahaman bisnis yang semakin matang.',
      featureBreakdown: [
        {
          feature: 'Storefront Artisan, Blog, Wishlist & Profil (/user/)',
          aiPercentage: 75,
          indicator: 'Palet warna kustom (#542D1C & #F8EFE5), accordion FAQ, dan 28 halaman pelanggan dibangun dengan struktur CSS terpadu yang konsisten.',
          whatAiDid: 'Membantu menyusun layout editorial storefront, blog 4 artikel WebP, wishlist, dan alur reset password PHPMailer.'
        },
        {
          feature: 'Checkout ACID Transaction & Auto Stock Sync (process_order.php)',
          aiPercentage: 70,
          indicator: 'Penggunaan mysqli_begin_transaction, SELECT ... FOR UPDATE, atomic stock update, dan mysqli_rollback mencerminkan pola best-practice backend berbantuan AI.',
          whatAiDid: 'Menyusun transaksi database atomik untuk mencegah stok minus dan sinkronisasi otomatis ke tabel orders, order_details, dan pembayaran.'
        },
        {
          feature: 'ERP Backoffice, Keuangan Laba/Rugi & CRM (/admin/)',
          aiPercentage: 72,
          indicator: 'Dashboard Chart.js 7 hari, CRM donut chart pelanggan aktif 6 bulan, modul pengeluaran, dan RMA upload bukti mengikuti pola dashboard ERP modern.',
          whatAiDid: 'Membangun 34 halaman operasional admin mulai dari stok/low-stock alert, pengiriman, pembayaran, RMA, hingga laporan laba bersih.'
        },
        {
          feature: 'Keamanan Autentikasi & Sanitasi Repo Publik',
          aiPercentage: 68,
          indicator: 'Penerapan password_hash/password_verify, session_regenerate_id(true), prepared statements, serta pembersihan kredensial/data pelanggan di dump SQL repo.',
          whatAiDid: 'Menyusun mekanisme autentikasi aman serta dokumentasi ERD Mermaid & panduan instalasi README.md.'
        },
        {
          feature: 'Migrasi Database Bertahap (16 Tabel & 6 Foreign Key)',
          aiPercentage: 75,
          indicator: 'Terdapat 8 berkas migration_tahap*.sql dan helper ensure_erp_tables.php yang menunjukkan pengembangan inkremental terarah.',
          whatAiDid: 'Menghasilkan skema relasional 16 tabel (users, products, orders, pembayaran, pengiriman, pengembalian_penukaran, pengeluaran, crm_interaksi, visitor_logs).'
        }
      ],
      dosenAdvice: 'Apresiasi besar atas kemajuan luar biasa dari revisi yang kalian kerjakan! Aplikasi sekarang sudah setara standar ERP UMKM yang matang. Namun ingat prinsip utama: kamu boleh menggunakan AI sebagai akselerator, tetapi sebagai calon Sarjana Sistem Informasi kalian wajib menguasai penuh alur transaksi ACID (begin_transaction & FOR UPDATE), cara kerja prepared statement, relasi 16 tabel database, serta alur sinkronisasi dari pembayaran ke pengiriman dan laporan laba rugi tanpa membuka AI saat sidang.',
      homeworkScope: [
        {
          topic: 'Transaksi Database ACID & Row Locking (process_order.php)',
          description: 'Pelajari mengapa process_order.php menggunakan mysqli_begin_transaction(), SELECT ... FOR UPDATE, dan mysqli_rollback() saat mengurangi stok risol.',
          guidingQuestions: 'Apa yang terjadi jika dua pelanggan memesan risol terakhir di detik yang sama? Bagaimana baris FOR UPDATE mencegah stok menjadi minus?'
        },
        {
          topic: 'Sinkronisasi Lintas Modul ERP (Pembayaran → Pengiriman → Laba Rugi)',
          description: 'Pahami bagaimana persetujuan pembayaran di admin/pembayaran.php otomatis memasukkan data ke tabel pengiriman dan menghitung pendapatan di admin/laporan.php.',
          guidingQuestions: 'Mengapa pesanan yang status pembayarannya masih Menunggu Verifikasi tidak dihitung sebagai pendapatan di Laporan Keuangan?'
        },
        {
          topic: 'Keamanan Web: Prepared Statements, Password Hashing & CSRF',
          description: 'Kuasai perbedaan mysqli_prepare vs mysqli_query langsung, fungsi session_regenerate_id(true), serta rencana penambahan CSRF token pada form admin.',
          guidingQuestions: 'Di baris mana password dicek saat login, dan bagaimana cara menambahkan proteksi CSRF token pada form hapus/ubah status?'
        },
        {
          topic: 'Integrasi Voucher Promo & Payment Gateway Masa Depan',
          description: 'Siapkan rancangan alur bagaimana kode promo (RISOL10/ONGKIRGRATIS) dapat divalidasi di tabel promo dan memotong subtotal checkout secara otomatis.',
          guidingQuestions: 'Tabel dan kolom apa yang perlu ditambahkan agar kode promo memiliki batas kuota dan masa berlaku aktif?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Hasil re-audit terbaru (1 Desember 2026) atas proyek "Pengembangan Sistem Pemasaran dan Pemesanan Berbasis Web untuk Memperluas Jangkauan Pasar UMKM Budiarti Risol" karya Kelompok 4 (Kelas R5I) menunjukkan lompatan kualitas yang luar biasa (naik dari 78/B+ menjadi 92/A). Seluruh 40 kriteria silabus kini telah terpenuhi tanpa satupun modul kosong (37 Tuntas, 3 Sebagian), aktif melalui HTTPS di https://budiartirisol.gamer.gd/ dengan 16 tabel database relasional dan tampilan artisan kuliner yang sangat profesional.',
      businessModelEvaluation: 'Model bisnis e-commerce ERP untuk UMKM kuliner rumahan (Budiarti Risol Depok) dirancang sangat menyeluruh: mencakup storefront katalog 12 produk (Asin, Manis, Paket Hemat), wishlist, blog, pembayaran QRIS & COD, lacak pesanan via Order ID & No HP, pengajuan RMA pengembalian/penukaran dengan bukti foto, pengiriman GoSend/GrabExpress, CRM pelanggan, hingga laporan laba rugi bersih.',
      technicalArchitectureEvaluation: 'Arsitektur PHP Native (mysqli) + MySQL 16 tabel sangat solid dan rapi: menerapkan prepared statements, password_hash/password_verify, session_regenerate_id(true), transaksi SQL ACID (FOR UPDATE + rollback) saat checkout, PHPMailer Gmail SMTP untuk reset password, visualisasi Chart.js, serta dokumentasi README + Mermaid ERD dan dump SQL yang sudah disanitasi dari data sensitif.',
      strengths: [
        'Lompatan revisi menyeluruh: 0 fitur missing, seluruh modul ERP (RMA foto bukti, CRM Chart.js, Laporan Keuangan & Pengeluaran, Analitik Pengunjung, Blog, Wishlist) aktif live di HTTPS',
        'Transaksi checkout memakai SQL ACID (begin_transaction, SELECT FOR UPDATE, atomic stock deduction, rollback) yang mencegah race condition stok',
        'Kualitas UI/UX artisan kuliner (#542D1C & #F8EFE5) sangat konsisten dan profesional di Storefront maupun Backoffice Admin',
        'Praktik keamanan & dokumentasi repositori sangat baik (prepared statements, password_hash, PHPMailer reset password, sanitasi dump SQL & Mermaid ERD di README)'
      ],
      weaknesses: [
        'Verifikasi pembayaran QRIS masih berbasis unggah bukti & konfirmasi admin manual (belum webhook API otomatis Midtrans/Xendit)',
        'Kode voucher pada halaman Promo (RISOL10, BELI5GRATIS1, ONGKIRGRATIS) belum memotong nominal secara otomatis pada form checkout dan ongkir masih flat Rp 7.000',
        'Belum menerapkan token CSRF pada form POST admin/user dan masih berjalan di shared hosting gratis InfinityFree'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — DITERIMA DENGAN GRADE A (PRODUCTION-READY UMKM ERP)',
      recommendations: 'Kelompok 4 menunjukkan progres perbaikan yang patut menjadi percontohan. Dinyatakan lulus evaluasi dengan Grade A (92/100). Fokuskan persiapan sidang pada penguasaan logika transaksi ACID, relasi 16 tabel ERP, dan demonstrasi langsung alur ujung-ke-ujung dari pemesanan hingga laporan laba bersih.'
    }
  },

  // 5. Kelompok 5 - Chicken Crunchy Roll (Evi, Damar, Alexa, Jasmine)
  {
    id: 'project-r5i-kelompok-5',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 5',
    studentName: 'Kelompok 5 - Chicken Crunchy Roll (Evi, Damar, Alexa, Jasmine)',
    studentNim: '202433500470 / 467 / 465 / 466',
    teamMembers: [
      { nim: '202433500470', name: 'Evi Solemah Ariyanti' },
      { nim: '202433500467', name: 'Damar Ganang Ardimansyah' },
      { nim: '202433500465', name: 'Alexa Nayla Diandrazka' },
      { nim: '202433500466', name: 'Jasmine Putri Raissa' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi Model ERP pada chicken crunchy roll',
    targetUrl: 'https://chickencruncyroll.free.nf',
    adminUrl: 'https://chickencruncyroll.free.nf/auth/login.php',
    orderUrl: 'https://chickencruncyroll.free.nf/user/menu.php',
    portals: [
      { title: 'Live Crunchy Roll', url: 'https://chickencruncyroll.free.nf', badge: 'InfinityFree SSL' },
      { title: 'Login Admin / User', url: 'https://chickencruncyroll.free.nf/auth/login.php', badge: 'Admin & User' },
      { title: 'Menu Pelanggan', url: 'https://chickencruncyroll.free.nf/user/menu.php', badge: 'Customer Menu' }
    ],
    demoCredentials: {
      admin: { username: 'damarardimansyah@gmail.com', password: 'damar123456' },
      user: { username: 'emmaemma@gmail.com', password: 'emmaemma123' }
    },
    githubRepoUrl: 'https://github.com/damarardimansyah-bit/chicken-crunchy-roll',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native, HTML, CSS, JavaScript, MySQL',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-r5i-kelompok-5', 'Chicken Crunchy Roll'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 81/B+ → 85/A): Website kini aktif HTTPS stabil di https://chickencruncyroll.free.nf (6/6 gambar OK) + audit mendalam kode GitHub (131 prepared statement, 59 token CSRF, 312 PDO/transaksi). Seluruh halaman Frontend (Menu, Blog, FAQ, Tentang Kami, Testimoni, Syarat, Privasi) & Backoffice Admin ERP (Products, Inventory, Restocks, Suppliers, Reports daily/monthly, Top Products, Low Stock Alert, Settings) lengkap! Catatan kecil: lengkapi modul retur pesanan & pisahkan Wishlist agar makin sempurna.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Pasca Revisi 1 (14 Desember 2026), nilai "Chicken Crunchy Roll" dari Kelompok 5 Kelas R5I meningkat dari 81 (Grade B+) menjadi 85 / 100 (Grade A — 34 Tuntas, 5 Sebagian, 1 Belum Ada). Situs HTTPS di https://chickencruncyroll.free.nf/ berjalan lancar tanpa broken image (6/6 OK) dilengkapi fitur racik saus/bubuk/filling, kontrol jam buka toko (10:00–22:00 WIB), halaman lengkap (Blog, FAQ, Tentang Kami, Testimoni, Syarat, Privasi), serta backend PDO dengan 131 prepared statements, 59 proteksi CSRF, manajemen supplier/restock, dan laporan penjualan harian/bulanan.',
      businessModelEvaluation: 'Model F&B made-to-order dengan kustomisasi saus/tabur/filling dan kontrol otomatis jam operasional toko sangat realistis diterapkan.',
      technicalArchitectureEvaluation: 'Kode backend PHP Native berbasis PDO dengan prepared statements (131), proteksi CSRF (59), dan modul ERP modular teruji solid. Tinggal melengkapi fitur retur/komplain pesanan serta menyertakan kredensial uji terbaru jika ada perubahan akun.',
      strengths: [
        'Tautan HTTPS aktif bersih (6/6 gambar OK) dilengkapi halaman Blog, FAQ, Tentang Kami, Testimoni, Syarat & Ketentuan, dan Kebijakan Privasi',
        'Keamanan backend kuat menggunakan PDO prepared statements (131) & token CSRF (59) serta transaksi database terstruktur',
        'Modul ERP Admin komprehensif: Manajemen Inventori, Restock, Supplier, Low Stock Warning, Pengaturan Jam Buka, & Laporan Penjualan'
      ],
      weaknesses: [
        'Belum tersedia modul retur / pembatalan pesanan di admin maupun fitur Wishlist khusus',
        'Kredensial demo uji tidak dicantumkan ulang pada pengajuan link Revisi 1'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — NAIK KE GRADE A PASCA REVISI 1',
      recommendations: 'Kelompok 5 Kelas R5I meraih Nilai 85 (Grade A). Pertahankan penguasaan kode PDO/CSRF untuk persiapan tanya jawab sidang KP.'
    }
  },

  // 6. Kelompok 6 - Cemilan Nusantara Jangekkita
  {
    id: 'project-r5i-kelompok-6',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 6',
    studentName: 'Kelompok 6 - Jangekkita (Siti Khadijah Al Khair)',
    studentNim: '202433500473',
    teamMembers: [
      { nim: '202433500473', name: 'Siti Khadijah Al Khair' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Cemilan Nusantara-Jangekkita',
    targetUrl: 'https://jangekkita.my.id/',
    adminUrl: 'https://jangekkita.my.id/admin',
    orderUrl: 'https://jangekkita.my.id/',
    portals: [
      { title: 'Portal Jangekkita', url: 'https://jangekkita.my.id/', badge: 'Live Custom Domain' }
    ],
    demoCredentials: {
      admin: { username: 'admin@gmail.com', password: '123qweasd' },
      user: { username: 'tes3@gmail.com', password: '12345678' }
    },
    githubRepoUrl: '',
    hostingPlatform: 'Gohost.id / Cloud (.my.id)',
    framework: 'PHP & MySQL',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-r5i-kelompok-6', 'Cemilan Nusantara Jangekkita'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 74/B → 81/B+): Hasil refresh audit live di https://jangekkita.my.id/ mengonfirmasi peningkatan fungsional storefront yang sangat rapi! Seluruh 12/12 gambar produk tampil sempurna, pencarian & filter Matang/Mentah/Paling Laris aktif, tampilan stok real-time (mis. Stok tersedia: 135) & rating bintang pembeli tampil live, serta halaman /faq/, /blog/, /terms/, /privacy/, dan /wishlist/ kini terverifikasi aktif penuh. Catatan agar bisa ke Grade A: rute /about/ & /admin/ mengembalikan 404 Not Found, serta mahasiswa belum menyertakan tautan GitHub publik maupun URL panel admin aktif.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Hasil evaluasi ulang pada https://jangekkita.my.id/ (14 Desember 2026) menaikkan nilai "Cemilan Nusantara - Jangekkita" (Siti Khadijah Al Khair, Kelas R5I Kelompok 6) dari 74 (Grade B) menjadi 81 / 100 (Grade B+ — 31 Tuntas, 8 Sebagian, 1 Belum Ada). Halaman depan, pencarian, stok live, rating produk, FAQ, Blog, Syarat & Ketentuan, Kebijakan Privasi, dan Favorit/Wishlist berfungsi bersih tanpa broken image (12/12 OK). Namun nilai tertahan di B+ karena URL /admin/ & /about/ 404 serta belum adanya tautan repositori GitHub publik untuk mengaudit kode backend ERP.',
      businessModelEvaluation: 'Toko camilan kerupuk kulit dengan kategori Matang/Mentah, pelacakan stok live, dan peringkat produk terlaris/rating sudah sangat layak secara komersial UMKM.',
      technicalArchitectureEvaluation: 'Website live dengan domain .my.id responsif, rapi, dan rute publik (/shop/, /faq/, /blog/, /terms/, /privacy/, /wishlist/) lengkap. Ketiadaan source code GitHub & URL aktif panel admin membatasi verifikasi keamanan PHP dan alur pembukuan backoffice.',
      strengths: [
        'Tampilan e-commerce artisan sangat rapi, bersih, dan seluruh 12/12 gambar termuat sempurna',
        'Rute Frontend (/shop/, /faq/, /blog/, /terms/, /privacy/, /wishlist/) aktif penuh beserta stok tersedia live & rating produk',
        'Kontak langsung WhatsApp & fitur pencarian produk berjalan responsif'
      ],
      weaknesses: [
        'Belum menyertakan tautan repositori GitHub publik untuk audit kode sumber & database',
        'Rute /admin/ dan /about/ mengembalikan 404 Not Found sehingga portal ERP admin & modul retur tidak dapat diuji langsung'
      ],
      finalVerdict: 'BAIK SEKALI — NAIK KE GRADE B+ PASCA REFRESH WEBSITE (SERTAKAN GITHUB & LINK ADMIN AKTIF)',
      recommendations: 'Kelompok 6 Kelas R5I naik ke Nilai 81 (Grade B+). Sebelum sidang KP, wajib mengunggah source code ke GitHub publik dan mencantumkan URL panel admin yang aktif.'
    }
  },

  // 7. Kelompok 7 - Sistem Informasi Toko Malaya
  {
    id: 'project-r5i-kelompok-7',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 7',
    studentName: 'Kelompok 7 - Toko Malaya (Fadzli, Neneng, Shofiatunnisa, Putri Nayla)',
    studentNim: '202433500487 / 490 / 493 / 494',
    teamMembers: [
      { nim: '202433500487', name: 'FADZLI SURYA PRATAMA' },
      { nim: '202433500490', name: 'NENENG FATIMAH' },
      { nim: '202433500493', name: 'SHOFIATUNNISA' },
      { nim: '202433500494', name: 'PUTRI NAYLA RIYU CANAYA' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Sistem Informasi Toko Malaya',
    targetUrl: 'https://tokomalaya.free.nf/',
    adminUrl: 'https://tokomalaya.free.nf/auth/login.php',
    orderUrl: 'https://tokomalaya.free.nf/pelanggan/produk.php',
    portals: [
      { title: 'Storefront Toko Malaya', url: 'https://tokomalaya.free.nf/', badge: 'Live HTTPS' },
      { title: 'Portal Login (Admin / Karyawan / Kasir / User)', url: 'https://tokomalaya.free.nf/auth/login.php', badge: 'Multi-Role RBAC' }
    ],
    demoCredentials: {
      admin: { username: 'admin@tokomalaya.com', password: 'admin123' },
      karyawan: { username: 'rika93@gmail.com', password: 'rika9302' },
      kasir: { username: 'kasir@tokomalaya.com', password: 'kasir123' }
    },
    githubRepoUrl: 'https://github.com/punay05/tokomalayaa',
    hostingPlatform: 'InfinityFree',
    framework: 'Native PHP & MySQL',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-r5i-kelompok-7', 'Sembako Toko Malaya'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 75/B+ → 97/A): REVISI LUAR BIASA (+22 poin)! Website live HTTPS di https://tokomalaya.free.nf/ (9/9 gambar OK) beserta repo baru punay05/tokomalayaa. KETIGA AKUN ROLE (Admin admin@tokomalaya.com, Karyawan rika93@gmail.com, Kasir kasir@tokomalaya.com) teruji berhasil LOGIN LIVE ke dashboard masing-masing! Dilengkapi Payment Gateway Midtrans Snap (config via env vars aman!), 271 prepared statements, 315 CSRF token, HRM Penggajian/Shift/Cuti, POS Kasir, Supplier/Pembelian, Retur 3 role, CRM, Blog, Testimoni, Voucher, & Wishlist. Layak predikat Production-Ready ERP Grade A.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Pasca Revisi 1 (14 Desember 2026), nilai "Sistem Informasi Toko Malaya" (Kelompok 7 Kelas R5I: Fadzli, Neneng, Shofiatunnisa, Putri Nayla) melonjak +22 poin dari 75 (Grade B+) menjadi 97 / 100 (Grade A — 40 Tuntas, 0 Sebagian, 0 Belum Ada). Pengujian live pada https://tokomalaya.free.nf/ (9/9 gambar OK) dan audit repo GitHub punay05/tokomalayaa membuktikan keberhasilan login nyata untuk 3 role berbeda (Admin, Karyawan, dan Kasir), integrasi Payment Gateway Midtrans Snap, kelengkapan seluruh 40 kriteria ERP + modul HRM Kepegawaian (Shift, Gaji, Cuti), serta keamanan coding unggul (271 prepared statements, 315 token CSRF, dan pemisahan secret Midtrans lewat environment variable).',
      businessModelEvaluation: 'Menyatukan E-Commerce sembako online (pelanggan + Midtrans) dan operasional toko fisik (POS Kasir, supplier, penggajian karyawan, & retur) ke dalam satu sistem terintegrasi.',
      technicalArchitectureEvaluation: 'Arsitektur PHP Native multi-portal terbaik dengan keamanan sangat tinggi: 271 prepared statement, 315 pengecekan CSRF, proteksi role session per direktori, dan config/midtrans.php yang membaca credential dari getenv() tanpa hardcode.',
      strengths: [
        'Keempat role (Pelanggan, Kasir, Karyawan, Admin) terstruktur rapi dan seluruh 3 akun uji staff teruji berhasil login live',
        'Integrasi Midtrans Snap API (config/midtrans_helper.php & midtrans_callback.php) serta keamanan credential env-var',
        'Standar keamanan sangat tinggi di kelasnya: 271 prepared statements, 315 CSRF token, dan password_verify',
        'Cakupan 40/40 kriteria lengkap ditambah modul HRM (Jadwal Shift, Penggajian, Pengajuan Cuti)'
      ],
      weaknesses: [
        'Kredensial demo db pada repo tetap perlu dijaga terisolasi lewat .env di produksi; pastikan mode sandbox/callback Midtrans siap didemokan saat sidang'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — PRODUCTION-READY ERP GRADE A (LONJAKAN REVISI TERBAIK)',
      recommendations: 'Kelompok 7 Kelas R5I meraih Nilai 97 (Grade A). Siapkan skenario demo live transaksi Midtrans + alur POS Kasir dan pahami mekanisme signature verification webhook saat sidang.'
    }
  },

  // 8. Kelompok 8 - Mampir Kopi
  {
    id: 'project-r5i-kelompok-8',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5I',
    groupNumber: 'Kelompok 8',
    studentName: 'Kelompok 8 - Mampir Kopi (Amar, Dimas, Siti Afiifah, Alfino)',
    studentNim: '202433500496 / 498 / 499 / 500',
    teamMembers: [
      { nim: '202433500496', name: 'Amar Zulkarnain' },
      { nim: '202433500498', name: 'Dimas Marshelus Bororing' },
      { nim: '202433500499', name: 'Siti Afiifah' },
      { nim: '202433500500', name: 'Alfino Gabriel Morales' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP Mampir Kopi',
    targetUrl: 'https://mampirkopi.free.nf',
    adminUrl: 'https://mampirkopi.free.nf/admin.html',
    orderUrl: 'https://mampirkopi.free.nf/menu.html',
    portals: [
      { title: 'Storefront Mampir Kopi', url: 'https://mampirkopi.free.nf', badge: 'Live HTTPS' },
      { title: 'Admin Panel ERP', url: 'https://mampirkopi.free.nf/admin.html', badge: 'Super Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'admin123' },
      user: { username: 'zulkarnainamar56@gmail.com', password: '123456' }
    },
    githubRepoUrl: 'https://github.com/amrzlkrnn/perancangan-sistem-informasi-ecommerce-model-erp-mampir-kopi',
    hostingPlatform: 'InfinityFree',
    framework: 'Native PHP (PDO) & MySQL',
    evaluationDate: '2026-12-14',
    scores: generateGroupSpecificScores('project-r5i-kelompok-8', 'Mampir Kopi UMKM'),
    lecturerNotes: 'PENILAIAN REVISI 1 (14 Des 2026 — Skor Awal 70/B → 95/A): LOMPATAN LUAR BIASA (+25 poin)! Website live HTTPS di https://mampirkopi.free.nf/ (20/21 gambar OK), kedua akun (User zulkarnainamar56@gmail.com & Super Admin admin/admin123) berhasil LOGIN LIVE! Seluruh 10 halaman Frontend ada (Tentang, Kontak+Maps, FAQ, S&K, Privasi, Testimoni, Blog, Promo voucher HEMAT5/MAMPIR20, Wishlist, Profil+Alamat). Backoffice ERP lengkap dengan Jurnal Keuangan debit/kredit idempoten otomatis & ekspor native Excel .xlsx 2-sheet (api/export.php)! Keamanan PDO 118 prepared statements + CSRF.',
    vulnerabilities: [],
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Pasca Revisi 1 (14 Desember 2026), nilai "Mampir Kopi" (Kelompok 8 Kelas R5I: Amar, Dimas, Siti Afiifah, Alfino) melesat +25 poin dari 70 (Grade B) menjadi 95 / 100 (Grade A — 39 Tuntas, 1 Sebagian, 0 Belum Ada). Storefront https://mampirkopi.free.nf/ maupun panel Admin (https://mampirkopi.free.nf/admin.html) berjalan penuh dengan login User & Super Admin yang terbukti berhasil live. Audit api/shop.php, api/admin.php, dan api/export.php mengungkap arsitektur PDO yang kokoh (118 prepared statement, check_csrf, bcrypt), CMS Konten dinamis, Buku Alamat Pengantaran/COD, Alert Stok Menipis, Pengembalian & Refund, Jurnal Keuangan debit-kredit otomatis, serta fitur ekspor Excel .xlsx 2-sheet asli.',
      businessModelEvaluation: 'Sangat matang untuk operasional kedai kopi modern: menggabungkan ambil di kasir dan pengiriman kurir/COD, promo voucher bersyarat, CMS halaman publik, serta akuntansi jurnal transaksi otomatis.',
      technicalArchitectureEvaluation: 'Backend PHP PDO terstruktur dengan REST-like JSON API, validasi panjang input & kalender ketat, idempoten jurnal_keuangan (UNIQUE sumber+ref), serta ZipArchive generator .xlsx tanpa dependensi berat. Catatan kecil: perbaiki 1 tag <img> kosong (20/21 OK) & verifikasi bayar masih manual.',
      strengths: [
        'Kenaikan skor tertinggi (+25 poin, 70 B → 95 A) dengan keberhasilan login live untuk akun User maupun Super Admin',
        'Fitur akuntansi ERP istimewa: Jurnal Keuangan debit/kredit otomatis (idempoten) & generator Excel .xlsx 2-sheet asli via ZipArchive',
        'Kelengkapan penuh 10 halaman Frontend (CMS Konten, FAQ, Blog, Testimoni, Promo HEMAT5/MAMPIR20, Wishlist, Kontak Maps, S&K, Privasi) & buku alamat pengiriman',
        'Keamanan solid memakai PDO prepared statement (118), CSRF check di semua POST, bcrypt, & sanitasi upload gambar'
      ],
      weaknesses: [
        'Masih terdapat 1 elemen gambar dengan src kosong pada halaman beranda (20/21 OK) serta verifikasi pembayaran masih konfirmasi manual oleh admin'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — PRODUCTION-READY ERP GRADE A (LONJAKAN KUALITAS ISTIMEWA)',
      recommendations: 'Kelompok 8 Kelas R5I meraih Nilai 95 (Grade A). Bersihkan 1 tag gambar kosong pada index.html dan kuasai logika jurnal_keuangan serta generator OpenXML export.php untuk sidang KP.'
    }
  },

  // 5. KELAS R5D (5 Kelompok Proyek)
  // 5a. Kelas R5D - Kelompok 1 (RM Rajosalero)
  {
    id: 'project-r5d-kelompok-1',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 1',
    studentName: 'Kelas R5D - Kelompok 1 (RM Rajosalero: Habibi, Dzeyka, Syaskia, Tiara, Nur Azizah)',
    studentNim: '202433500181 / 184 / 185 / 186 / 232',
    teamMembers: [
      { nim: '202433500181', name: 'Habibi Fazl' },
      { nim: '202433500184', name: 'Muhamad Dzeyka Alia Dzaki' },
      { nim: '202433500185', name: 'Syaskia Putri Azhira' },
      { nim: '202433500186', name: 'Tiara Febriza' },
      { nim: '202433500232', name: 'Nur Azizah Riyanto' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5 (Ganjil)',
    projectName: 'RM Rajosalero (Sistem Pemesanan dan Manajemen Restoran)',
    targetUrl: 'http://rajosalero.rf.gd',
    adminUrl: 'http://rajosalero.rf.gd/admin/login.php',
    orderUrl: 'http://rajosalero.rf.gd',
    portals: [
      { title: 'Website RM Rajosalero (Pelanggan)', url: 'http://rajosalero.rf.gd', badge: 'Public Web' },
      { title: 'Backoffice Admin & Kasir', url: 'http://rajosalero.rf.gd/admin/login.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'admin123' },
      user: { username: 'pelanggan (no telp: 123456)', password: '123456' }
    },
    githubRepoUrl: 'https://github.com/syaskiaazhira-bit/RM_Rajosalero',
    hostingPlatform: 'InfinityFree (Cloud / hosting PHP & MySQL)',
    framework: 'PHP native + MySQL (MariaDB)',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-1', 'RM Rajosalero Restoran Padang'),
    lecturerNotes: 'Aplikasi sistem pemesanan dan manajemen restoran RM Rajosalero memiliki etalase menu masakan Padang yang rapi, alur pemesanan meja dan takeaway, serta dashboard admin kasir aktif di InfinityFree.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Aplikasi RM Rajosalero memanfaatkan bantuan generative AI untuk menghasilkan layout tampilan etalase menu masakan Padang dan struktur query CRUD PHP dasar. Alur pemesanan meja dan kasir sudah disesuaikan dengan kebutuhan rumah makan.',
      featureBreakdown: [
        {
          feature: 'Desain Etalase Menu Rumah Makan Padang',
          aiPercentage: 75,
          indicator: 'Pola card menu makanan dengan label harga dan tombol pesan responsif.',
          whatAiDid: 'Menyusun komponen grid katalog makanan Padang dan navigasi pemesanan.'
        },
        {
          feature: 'Autentikasi & Backoffice Kasir',
          aiPercentage: 72,
          indicator: 'Pemisahan autentikasi user (pelanggan no telp) dan admin kasir di subfolder /admin/.',
          whatAiDid: 'Menyusun session login dan pengalihan hak akses kasir.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Kuasai mekanisme pengelolaan session PHP dan keamanan validasi input pada form pemesanan makanan.',
      homeworkScope: [
        {
          topic: 'Keamanan Autentikasi dan Sanitasi Form',
          description: 'Pelajari implementasi prepared statements PDO/mysqli dan pencegahan SQL Injection pada input form nomor telepon/login.',
          guidingQuestions: 'Mengapa validasi nomor telepon dan sanitasi input form krusial sebelum query dieksekusi ke database?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek RM Rajosalero karya Kelompok 1 Kelas R5D (Habibi, Dzeyka, Syaskia, Tiara, Nur Azizah) berhasil mengimplementasikan sistem pemesanan kuliner Padang yang fungsional dengan portal pelanggan dan admin aktif.',
      businessModelEvaluation: 'Model bisnis pemesanan restoran RM Rajosalero relevan bagi operasional UMKM kuliner untuk mendokumentasikan antrean pesanan makan di tempat maupun bawa pulang.',
      technicalArchitectureEvaluation: 'Struktur PHP Native dan MySQL berjalan stabil di InfinityFree dengan pemisahan direktori publik dan admin login.',
      strengths: [
        'Live hosting aktif dan responsif di InfinityFree (rajosalero.rf.gd)',
        'Repositori GitHub publik lengkap dan tertata rapi',
        'Tersedia kredensial user dan admin untuk pengujian langsung'
      ],
      weaknesses: [
        'Belum terintegrasi dengan payment gateway otomatis (masih manual transfer/kasir)',
        'Sinkronisasi bahan baku dapur masih memerlukan otomatisasi stok'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Tingkatkan keamanan autentikasi dengan hashing password yang lebih kuat dan tambahkan laporan neraca laba rugi periodik pada panel admin.'
    }
  },

  // 5c. Kelas R5D - Kelompok 3 (Taichan Bara)
  {
    id: 'project-r5d-kelompok-3',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 3',
    studentName: 'Kelas R5D - Kelompok 3 (Taichan Bara: Halisa, Ega, Jose, Zalva)',
    studentNim: '202433500193 / 196 / 197 / 198',
    teamMembers: [
      { nim: '202433500193', name: 'Halisa Amalia' },
      { nim: '202433500196', name: 'Ega Pramudiya' },
      { nim: '202433500197', name: 'Jose Fernando' },
      { nim: '202433500198', name: 'Zalva Ayu Febriyanti Putri' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / 5 (Ganjil)',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP Pada UMKM Taichan Bara',
    targetUrl: 'http://taichanbara.rf.gd',
    adminUrl: 'http://taichanbara.rf.gd/admin/',
    orderUrl: 'http://taichanbara.rf.gd',
    portals: [
      { title: 'Website Pemesanan Taichan Bara', url: 'http://taichanbara.rf.gd', badge: 'Public Web' },
      { title: 'Portal SuperAdmin Kasir', url: 'http://taichanbara.rf.gd/admin/', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'halisaamelia18@gmail.com', password: 'halisadanbill' },
      user: { username: 'billskarsgard@gmail.com', password: 'billdanhalisa' }
    },
    githubRepoUrl: 'https://github.com/halisaamalia/Kelompok-3-UMKM-Taichan-Bara.git',
    hostingPlatform: 'Shared Web Hosting PHP & MySQL (InfinityFree)',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-3', 'UMKM Taichan Bara'),
    lecturerNotes: 'Aplikasi e-commerce ERP UMKM Taichan Bara memiliki alur pemesanan sate taichan dengan opsi level pedas sambal bara, keranjang dinamis, dan portal SuperAdmin kasir aktif di InfinityFree.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Proyek Taichan Bara memanfaatkan bantuan AI untuk merancang etalase kuliner sate taichan pedas yang atraktif dan skrip PHP session keranjang belanja. Mahasiswa telah melengkapi repositori GitHub dengan source code publik dan akun uji SuperAdmin.',
      featureBreakdown: [
        {
          feature: 'Katalog Varian Sate Taichan & Sambal Bara',
          aiPercentage: 76,
          indicator: 'Grid menu responsif dengan foto makanan, opsi jumlah tusuk, dan variasi sambal.',
          whatAiDid: 'Menyusun layout komponen etalase makanan dan form pemesanan.'
        },
        {
          feature: 'Portal SuperAdmin Kasir Kedai',
          aiPercentage: 72,
          indicator: 'Tabel daftar pesanan masuk dengan status bakar/siap saji dan verifikasi kasir.',
          whatAiDid: 'Menyusun alur antrean pesanan dan session login SuperAdmin.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Pahami mekanisme pengelolaan stok bahan baku daging ayam per tusuk sate saat pesanan masuk.',
      homeworkScope: [
        {
          topic: 'Manajemen Inventaris Bahan Baku Sate (ERP Sederhana)',
          description: 'Pelajari cara menghitung estimasi kebutuhan bahan baku (tusuk sate, gramasi daging ayam, cabai) berdasarkan riwayat penjualan harian.',
          guidingQuestions: 'Bagaimana sistem ERP dapat memberikan notifikasi alert ketika stok daging ayam mendekati batas minimum?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek UMKM Taichan Bara karya Kelompok 3 Kelas R5D (Halisa, Ega, Jose, Zalva) berhasil menghadirkan solusi e-commerce kuliner sate taichan yang fungsional dengan antarmuka yang bersih dan akun demo SuperAdmin yang valid.',
      businessModelEvaluation: 'Sangat relevan untuk kedai kuliner malam / UMKM sate taichan yang ingin melayani pesan antar dan reservasi dine-in mandiri.',
      technicalArchitectureEvaluation: 'PHP Native dan MySQL berjalan stabil di live hosting InfinityFree, repositori GitHub publik tertata rapi.',
      strengths: [
        'Live hosting aktif dan responsif di taichanbara.rf.gd',
        'Repositori GitHub publik lengkap dengan struktur kode yang jelas',
        'Kredensial lengkap untuk akun pelanggan dan SuperAdmin kasir'
      ],
      weaknesses: [
        'Belum terintegrasi payment gateway otomatis (masih konfirmasi kasir manual)',
        'Belum ada modul pilihan tingkat kepedasan sambal secara bertingkat di checkout'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Tambahkan opsi kustomisasi level sambal bara pada form pemesanan dan kembangkan modul rekapitulasi stok tusuk sate otomatis di panel admin.'
    }
  },

  // 5b. Kelas R5D - Kelompok 4 (Wasibu)
  {
    id: 'project-r5d-kelompok-4',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 4',
    studentName: 'Kelas R5D - Kelompok 4 (Wasibu: Laila, Ayuni, Ade Aulia, Zya Aqilla)',
    studentNim: '202433500199 / 200 / 201 / 202',
    teamMembers: [
      { nim: '202433500199', name: 'Laila Suryani Tanjung' },
      { nim: '202433500200', name: 'Ayuni' },
      { nim: '202433500201', name: 'Ade Aulia Rahman' },
      { nim: '202433500202', name: 'Zya Aqilla Zhifa' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5 (Ganjil)',
    projectName: 'Wasibu (Sistem Pemesanan Makanan & Minuman Berbasis Web)',
    targetUrl: 'https://wasibu.site.je',
    adminUrl: 'https://wasibu.site.je/admin',
    orderUrl: 'https://wasibu.site.je',
    portals: [
      { title: 'Website Pemesanan Wasibu', url: 'https://wasibu.site.je', badge: 'Public Web' },
      { title: 'Portal Admin Wasibu', url: 'https://wasibu.site.je/admin', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'wasibu', password: 'wasibu123' },
      user: { username: 'janedoe', password: 'janedoe123' }
    },
    githubRepoUrl: 'https://github.com/qwertzee/Wasibu.git',
    hostingPlatform: 'InfinityFree (Cloud / hosting PHP & MySQL)',
    framework: 'PHP native + MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-4', 'Wasibu Food & Drink'),
    lecturerNotes: 'Aplikasi Wasibu menghadirkan sistem pemesanan makanan dan minuman berbasis web dengan antarmuka yang bersih pada domain custom site.je, dilengkapi panel admin untuk pemrosesan order.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 75,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Aplikasi Wasibu menggunakan generator AI untuk menyusun kerangka antarmuka HTML/CSS pemesanan makanan dan modul PHP session keranjang belanja. Mahasiswa menunjukkan adaptasi yang baik dalam penyesuaian domain dan kredensial demo.',
      featureBreakdown: [
        {
          feature: 'Antarmuka Katalog Makanan & Minuman',
          aiPercentage: 78,
          indicator: 'Styling CSS card dan tombol kuantitas item yang konsisten.',
          whatAiDid: 'Menghasilkan layout responsif katalog produk kuliner.'
        },
        {
          feature: 'Panel Administrasi Wasibu',
          aiPercentage: 72,
          indicator: 'Tabel daftar pesanan masuk dengan status dropdown dan aksi update.',
          whatAiDid: 'Membuat alur manajemen status transaksi di dashboard admin.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Mahasiswa harus memahami alur lifecycle session keranjang belanja saat pelanggan melakukan checkout.',
      homeworkScope: [
        {
          topic: 'Manajemen State Session dan Transaksi Database',
          description: 'Pelajari konsep ACID transactions pada MySQL saat mengurangi stok produk makanan setelah pesanan dikonfirmasi.',
          guidingQuestions: 'Bagaimana mencegah race condition jika dua pelanggan memesan porsi makanan terakhir secara bersamaan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Wasibu karya Kelompok 4 Kelas R5D (Laila, Ayuni, Ade Aulia, Zya Aqilla) berhasil menghadirkan solusi e-commerce makanan & minuman dengan domain site.je yang unik serta alur belanja yang lengkap.',
      businessModelEvaluation: 'Sangat cocok untuk kafe atau kedai makan modern yang membutuhkan pemesanan digital mandiri tanpa antrean kasir konvensional.',
      technicalArchitectureEvaluation: 'Integrasi PHP Native dan MySQL bekerja lancar di live server, struktur tabel relasional pesanan dan menu terdefinisi dengan baik.',
      strengths: [
        'Domain live hosting aktif dan mudah diingat (wasibu.site.je)',
        'Akun pengujian user dan admin lengkap dan valid',
        'Desain antarmuka bersih dan user-friendly'
      ],
      weaknesses: [
        'Belum tersedia fitur pelacakan pengiriman kurir eksternal',
        'Belum ada halaman FAQ dan syarat ketentuan pemesanan'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Tambahkan fitur cetak struk nota belanja PDF dan notifikasi status pesanan via WhatsApp/Email.'
    }
  },

  // 5c. Kelas R5D - Kelompok 5 (Nasi Uduk Betawi Hj.Mina)
  {
    id: 'project-r5d-kelompok-5',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 5',
    studentName: 'Kelas R5D - Kelompok 5 (Nasi Uduk Betawi: Dhea, Rafsanjani, Firzi, Fahri)',
    studentNim: '202433500203 / 204 / 205 / 206',
    teamMembers: [
      { nim: '202433500203', name: 'Dhea rohaya' },
      { nim: '202433500204', name: 'M Rafsanjani' },
      { nim: '202433500205', name: 'M Firzi alfarizi' },
      { nim: '202433500206', name: 'Fahri akbar komara' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5 (Ganjil)',
    projectName: 'Nasi Uduk Betawi Hj.Mina',
    targetUrl: 'https://nasiuduk.rf.gd/',
    adminUrl: 'https://nasiuduk.rf.gd/admin/',
    orderUrl: 'https://nasiuduk.rf.gd/',
    portals: [
      { title: 'Website Nasi Uduk Hj. Mina', url: 'https://nasiuduk.rf.gd/', badge: 'Public Web' },
      { title: 'Dashboard Admin ERP', url: 'https://nasiuduk.rf.gd/admin/', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'fahri@nasiudukhjmina.local', password: 'Fahri123!' },
      user: { username: 'Belum ada (Bisa registrasi mandiri)', password: '-' }
    },
    githubRepoUrl: 'https://github.com/mfirzialfarizi-prog/nasi-uduk-erp',
    hostingPlatform: 'InfinityFree (Cloud / hosting PHP & MySQL)',
    framework: 'PHP native + MySQL (MariaDB)',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-5', 'Nasi Uduk Betawi'),
    lecturerNotes: 'Aplikasi Nasi Uduk Betawi Hj. Mina menghadirkan digitalisasi pemesanan makanan tradisional khas Betawi dengan manajemen pesanan dan menu di dashboard admin.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 76,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Proyek Nasi Uduk Betawi Hj. Mina mengadopsi bantuan AI pada penataan visual katalog kuliner tradisional Betawi dan skrip PHP admin operasional. Alur data dan pengelolaan menu disesuaikan dengan skema paket katering.',
      featureBreakdown: [
        {
          feature: 'Katalog Paket Kuliner Nasi Uduk Betawi',
          aiPercentage: 78,
          indicator: 'Grid tampilan menu paket nasi uduk komplit dan opsi lauk tambahan.',
          whatAiDid: 'Menyusun layout komponen etalase makanan dan form kuantitas.'
        },
        {
          feature: 'Otentikasi Admin ERP',
          aiPercentage: 74,
          indicator: 'Implementasi login admin menggunakan email lokal dan verifikasi password.',
          whatAiDid: 'Menyusun modul proteksi halaman admin dan dashboard ringkasan.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Mahasiswa disarankan menyediakan akun pelanggan default siap pakai agar proses QA tester lebih efisien.',
      homeworkScope: [
        {
          topic: 'Otomatisasi Seeding Data Uji',
          description: 'Pelajari cara membuat migration dan seeder database untuk akun demo pelanggan dan produk awal.',
          guidingQuestions: 'Mengapa seeder akun demo sangat penting dalam pengujian software profesional?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Nasi Uduk Betawi Hj. Mina karya Kelompok 5 Kelas R5D (Dhea, Rafsanjani, Firzi, Fahri) berhasil mendigitalkan UMKM kuliner Betawi dengan fitur katalog dan manajemen pesanan yang baik.',
      businessModelEvaluation: 'Potensial untuk dikembangkan menjadi platform pesanan katering nasi kotak harian dan acara keluarga.',
      technicalArchitectureEvaluation: 'PHP Native dan MySQL berjalan di InfinityFree, struktur kode di GitHub rapi dan mudah ditelusuri.',
      strengths: [
        'Konsep kearifan lokal kuliner Betawi yang otentik',
        'Repositori GitHub publik aktif dengan riwayat commit yang jelas',
        'Admin dashboard fungsional untuk rekap transaksi'
      ],
      weaknesses: [
        'Belum menyertakan akun user default (penguji harus register mandiri)',
        'Opsi pengantaran kurir dan ongkir masih bersifat statis'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Sediakan data akun user default dan kembangkan integrasi hitung ongkos kirim berbasis jarak (Biteship/RajaOngkir).'
    }
  },

  // 5d. Kelas R5D - Kelompok 6 (Mochi-time)
  {
    id: 'project-r5d-kelompok-6',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 6',
    studentName: 'Kelas R5D - Kelompok 6 (Mochi-time: Ade Surya, Nazwa, Hubertus, Rifha)',
    studentNim: '202433500213 / 207 / 231 / 210',
    teamMembers: [
      { nim: '202433500213', name: 'Ade surya bintang widodo' },
      { nim: '202433500207', name: 'Nazwa aulia' },
      { nim: '202433500231', name: 'Hubertus surya B' },
      { nim: '202433500210', name: 'Rifha fadillah' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5 (Ganjil)',
    projectName: 'Mochi-time (Aplikasi berbasis website pemesanan snack mochi)',
    targetUrl: 'https://mochitime.infinityfree.io/?i=1',
    adminUrl: 'https://mochitime.infinityfree.io/login.php',
    orderUrl: 'https://mochitime.infinityfree.io/?i=1',
    portals: [
      { title: 'Website Mochi-time', url: 'https://mochitime.infinityfree.io/?i=1', badge: 'Public Web' },
      { title: 'Login Multi-Role (Owner/Staff/User)', url: 'https://mochitime.infinityfree.io/login.php', badge: 'Multi-Role ERP' }
    ],
    demoCredentials: {
      admin: { username: 'owner@gmail.com (Owner) / staff@gmail.com (Staff)', password: 'password123' },
      user: { username: 'budi@gmail.com', password: 'password123' }
    },
    githubRepoUrl: 'https://github.com/Evelry/Mochi-time',
    hostingPlatform: 'InfinityFree (Cloud / hosting PHP & MySQL)',
    framework: 'PHP native + MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-6', 'Mochi-time Snack'),
    lecturerNotes: 'Aplikasi Mochi-time memiliki keunggulan pada arsitektur otentikasi multi-role (Owner, Staff, dan Customer), katalog varian mochi yang menarik, dan pelaporan operasional.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 70,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Mochi-time mendemonstrasikan implementasi role-based access control (RBAC) yang sangat baik untuk 3 tingkatan (Owner, Staff, User). AI digunakan sebagai asisten styling antarmuka bertema manis/ceria dan query rekap laporan.',
      featureBreakdown: [
        {
          feature: 'Role-Based Access Control (Owner, Staff, User)',
          aiPercentage: 68,
          indicator: 'Pembedaan hak akses view dan controller yang rapi antara staf operasional dan pemilik usaha.',
          whatAiDid: 'Menyusun percabangan kondisi otentikasi hak akses role.'
        },
        {
          feature: 'Etalase Produk Snack Mochi Interaktif',
          aiPercentage: 72,
          indicator: 'Desain visual pastel bertema dessert modern Jepang dengan detail varian rasa.',
          whatAiDid: 'Menyusun layout responsif katalog mochi dan animasi hover card.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Pembagian hak akses multi-role (Owner vs Staff) ini sudah sangat baik dan harus terus dipertahankan saat menjelaskan sidang KP.',
      homeworkScope: [
        {
          topic: 'Audit Keamanan RBAC (Role-Based Access Control)',
          description: 'Pelajari cara mencegah Privilege Escalation pada session pengguna sehingga user tidak bisa mengakses menu owner via URL tampering.',
          guidingQuestions: 'Bagaimana memastikan middleware pengecekan level role dieksekusi sebelum konten halaman di-render?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Mochi-time karya Kelompok 6 Kelas R5D (Ade Surya, Nazwa, Hubertus, Rifha) sangat memuaskan dengan integrasi multi-role yang lengkap (Owner, Staff, Customer) serta UI yang memikat.',
      businessModelEvaluation: 'Sangat cocok untuk bisnis kekinian F&B makanan penutup dan hampers oleh-oleh dengan segmentasi anak muda.',
      technicalArchitectureEvaluation: 'Penerapan multi-role login pada PHP native berjalan mulus, struktur tabel database memisahkan hak akses secara konsisten.',
      strengths: [
        'Fitur Multi-Role lengkap (Owner, Staff, User) dengan kredensial jelas',
        'Desain antarmuka modern, responsif, dan konsisten',
        'Live hosting dan repositori GitHub aktif dan siap uji'
      ],
      weaknesses: [
        'Belum ada modul informasi masa kedaluwarsa/penyimpanan mochi di halaman detail',
        'Penanganan retur pesanan rusak masih dilakukan manual'
      ],
      finalVerdict: 'DITERIMA (GRADE A / SANGAT MEMUASKAN)',
      recommendations: 'Pertahankan kualitas arsitektur RBAC ini dan tambahkan modul inventory bahan baku tepung/isian mochi untuk staf dapur.'
    }
  },

  // 5e. Kelas R5D - Kelompok 8 (Pangeran Condet)
  {
    id: 'project-r5d-kelompok-8',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 8',
    studentName: 'Kelas R5D - Kelompok 8 (Pangeran Condet: Shella, Ramlihot, Raihan, Zidan)',
    studentNim: '202433500221 / 222 / 224 / 225',
    teamMembers: [
      { nim: '202433500221', name: 'Shella Putri Novianti' },
      { nim: '202433500222', name: 'Ramlihot Marholong Sarumpaet' },
      { nim: '202433500224', name: 'Muhammad Raihan Setiawan' },
      { nim: '202433500225', name: 'Zidan Mulya Pratama' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP Pada UMKM Pangeran Condet',
    targetUrl: 'https://pangerancondet.rf.gd',
    adminUrl: 'https://pangerancondet.rf.gd/admin/',
    orderUrl: 'https://pangerancondet.rf.gd',
    portals: [
      { title: 'Website E-Commerce Pangeran Condet', url: 'https://pangerancondet.rf.gd', badge: 'Public Web' },
      { title: 'Dashboard ERP Admin', url: 'https://pangerancondet.rf.gd/admin/', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@pangerancondet.id', password: 'password123' },
      user: { username: 'Mulya.Zidan@gmail.com', password: 'password123' }
    },
    githubRepoUrl: 'https://github.com/zidanmulya/pangeran-condet-erp',
    hostingPlatform: 'InfinityFree (Cloud Shared Hosting)',
    framework: 'PHP Native (PHP 8.2, PDO) & MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-8', 'UMKM Pangeran Condet'),
    lecturerNotes: 'Aplikasi UMKM Pangeran Condet mengimplementasikan PHP 8.2 PDO yang modern, alur transaksi e-commerce lengkap, manajemen persediaan, serta neraca keuangan yang baik.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 68,
      classification: 'Kolaborasi Mandiri & AI Terarah (Balanced AI & Student Coding, 65% - 75%)',
      summaryAnalysis: 'Aplikasi Pangeran Condet menunjukkan kematangan teknis yang tinggi dengan adopsi PHP 8.2 dan PDO. Bantuan AI dimanfaatkan secara proporsional untuk optimasi query dan komponen UI dashboard tanpa mengorbankan pemahaman struktur database.',
      featureBreakdown: [
        {
          feature: 'Arsitektur PHP 8.2 PDO Database Layer',
          aiPercentage: 65,
          indicator: 'Penggunaan class koneksi PDO dengan error handling TRY-CATCH dan prepared statements anti SQL Injection.',
          whatAiDid: 'Membantu formatting boilerplate koneksi PDO dan wrapper query.'
        },
        {
          feature: 'Modul ERP Persediaan & Laporan Penjualan',
          aiPercentage: 70,
          indicator: 'Kalkulasi otomatis pengurangan stok produk saat transaksi berstatus lunas.',
          whatAiDid: 'Menyusun logika perhitungan omset dan rekapitulasi grafik penjualan.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Pemilihan PHP 8.2 PDO patut diapresiasi karena menerapkan standar penulisan kode modern yang aman.',
      homeworkScope: [
        {
          topic: 'Optimalisasi Indeks Database dan Profiling Query',
          description: 'Pelajari cara menambahkan INDEX pada kolom foreign key (id_produk, id_pesanan) di MySQL untuk menjamin performa saat data bertambah ribuan.',
          guidingQuestions: 'Mengapa perintah EXPLAIN pada query SELECT membantu mendeteksi bottleneck performa database?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek UMKM Pangeran Condet karya Kelompok 8 Kelas R5D (Shella, Ramlihot, Raihan, Zidan) merupakan salah satu karya terbaik di kelasnya dengan penggunaan PHP 8.2 PDO yang terstruktur, aman, dan berorientasi produksi.',
      businessModelEvaluation: 'Model e-commerce ERP terintegrasi ini siap diaplikasikan langsung pada UMKM Pangeran Condet untuk mendongkrak omset penjualan daring.',
      technicalArchitectureEvaluation: 'Fondasi teknis sangat solid dengan pemanfaatan PDO, isolasi kredensial, dan modul inventaris stok otomatis.',
      strengths: [
        'Arsitektur backend modern menggunakan PHP 8.2 dengan PDO abstraction',
        'Live hosting aktif, stabil, dan cepat diakses (pangerancondet.rf.gd)',
        'Kredensial lengkap untuk akun pelanggan dan admin ERP',
        'Repositori GitHub publik dengan dokumentasi commit yang rapi'
      ],
      weaknesses: [
        'Belum terpasang sertifikat SSL HTTPS custom (masih default shared hosting)',
        'Modul retur barang masih memerlukan alur persetujuan admin bertingkat'
      ],
      finalVerdict: 'DITERIMA (GRADE A / SANGAT MEMUASKAN)',
      recommendations: 'Tingkatkan menjadi arsitektur MVC sederhana atau integrasikan dengan API WhatsApp Gateway untuk pengiriman notifikasi resi otomatis kepada pelanggan.'
    }
  },

  // 5f. Kelas R5D - Kelompok 2 (Aeris Beaute)
  {
    id: 'project-r5d-kelompok-2',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 2',
    studentName: 'Kelas R5D - Kelompok 2 (Aeris Beaute: Jesica, Rafael, Bagas, Aisyah, Aisa)',
    studentNim: '202433500188 / 189 / 191 / 192 / 515',
    teamMembers: [
      { nim: '202433500188', name: 'Jesica Az Zahra' },
      { nim: '202433500189', name: 'M.Rafael Jibran' },
      { nim: '202433500191', name: 'Bagas Budi Wardhanah' },
      { nim: '202433500192', name: 'Aisyah Putri Salsabilah' },
      { nim: '202433500515', name: 'Aisa loilatu' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Aeris Beaute (Pemesanan kosmetik online)',
    targetUrl: 'https://aerisbeaute.rf.gd',
    adminUrl: 'https://aerisbeaute.rf.gd/admin/',
    orderUrl: 'https://aerisbeaute.rf.gd',
    portals: [
      { title: 'Website E-Commerce Kosmetik', url: 'https://aerisbeaute.rf.gd', badge: 'Public Web' },
      { title: 'Portal 4-Role ERP (Admin/Kasir/Gudang)', url: 'https://aerisbeaute.rf.gd/admin/', badge: 'Multi-Role ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@aerisbeaute.id (Admin) / kasir@aerisbeaute.id (Kasir) / gudang@aerisbeaute.id (Gudang)', password: 'password123' },
      user: { username: 'bagas123@gmail.com', password: '12345678' }
    },
    githubRepoUrl: 'https://github.com/mrjibran04/AERIS_BEAUTE.git',
    hostingPlatform: 'InfinityFree (Cloud Shared Hosting)',
    framework: 'PHP native & mysql',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-2', 'Aeris Beaute Kosmetik'),
    lecturerNotes: 'Aplikasi Aeris Beaute memiliki keunggulan arsitektur ERP komprehensif dengan pemisahan 4 hak akses (User, Admin, Kasir, dan Gudang), manajemen stok batch kecantikan, dan laporan penjualan.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 69,
      classification: 'Kolaborasi Mandiri & AI Terarah (Balanced AI & Student Coding, 65% - 75%)',
      summaryAnalysis: 'Aeris Beaute menunjukkan perancangan sistem yang matang dengan integrasi 4 level hak akses pengguna (RBAC). AI digunakan untuk menyusun estetika visual e-commerce kosmetik yang lembut dan elegan, sementara logika isolasi hak akses kasir dan gudang dikembangkan secara struktural.',
      featureBreakdown: [
        {
          feature: 'Arsitektur 4 Role ERP (Admin, Kasir, Gudang, User)',
          aiPercentage: 65,
          indicator: 'Pemisahan navigasi sidebar dan kontrol aksi yang terisolasi per level peran pengguna.',
          whatAiDid: 'Menyusun boilerplate session check dan redirect hak akses per role.'
        },
        {
          feature: 'Desain Etalase Produk Kosmetik & Skincare',
          aiPercentage: 72,
          indicator: 'Layout responsif modern dengan palet warna rose-gold feminin dan filter kategori kosmetik.',
          whatAiDid: 'Menghasilkan komponen card produk, badge stok, dan keranjang belanja.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Pemisahan peran Petugas Gudang untuk stok dan Kasir untuk transaksi adalah nilai tambah besar dalam implementasi ERP.',
      homeworkScope: [
        {
          topic: 'Audit Alur Barang Gudang ke Kasir (Supply Chain ERP)',
          description: 'Pelajari konsep First-In First-Out (FIFO) pada batch kadaluwarsa produk kosmetik di sistem pergudangan.',
          guidingQuestions: 'Bagaimana tabel stok di database mencatat tanggal kadaluwarsa (expired date) per batch produk kosmetik?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Aeris Beaute karya Kelompok 2 Kelas R5D (Jesica, Rafael, Bagas, Aisyah, Aisa) merupakan implementasi ERP yang sangat baik dengan pembagian peran operasional 4-role (User, Admin, Kasir, Gudang) yang siap pakai.',
      businessModelEvaluation: 'Sangat cocok untuk bisnis retail kecantikan modern yang memiliki toko fisik (POS Kasir) sekaligus gudang persediaan dan penjualan daring.',
      technicalArchitectureEvaluation: 'PHP Native dan MySQL berjalan stabil di hosting InfinityFree, alur pemisahan hak akses admin, kasir, dan gudang teruji lancar.',
      strengths: [
        'Dukungan 4 Role lengkap: User, Admin, Kasir, dan Gudang dengan kredensial jelas',
        'Desain UI/UX e-commerce kosmetik yang elegan dan ramah pengguna',
        'Repositori GitHub publik lengkap dan live hosting aktif'
      ],
      weaknesses: [
        'Belum terintegrasi payment gateway otomatis (masih simulasi transfer manual)',
        'Belum ada modul konsultasi shade tester kosmetik interaktif'
      ],
      finalVerdict: 'DITERIMA (GRADE A / SANGAT MEMUASKAN)',
      recommendations: 'Tambahkan fitur pencatatan expired date kosmetik di modul Gudang dan cetak nota struk thermal pada modul Kasir.'
    }
  },

  // 5g. Kelas R5D - Kelompok 7 (Struggle For Victory)
  {
    id: 'project-r5d-kelompok-7',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 7',
    studentName: 'Kelas R5D - Kelompok 7 (Struggle For Victory: Rafli, Mukhsin, Zefa, Aditya)',
    studentNim: '202433500216 / 218 / 219 / 220',
    teamMembers: [
      { nim: '202433500216', name: 'Rafli Gumilang' },
      { nim: '202433500218', name: 'Mukhsin Ramdani' },
      { nim: '202433500219', name: 'Zefa Putra Adipradana' },
      { nim: '202433500220', name: 'Aditya Maulana' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Pengembangan Sistem Informasi E-Commerce Fashion Streetwear Berbasis Web Pada Brand Struggle For Victory',
    targetUrl: 'https://struggle-for-victory.ct.ws',
    adminUrl: 'https://struggle-for-victory.ct.ws/admin/',
    orderUrl: 'https://struggle-for-victory.ct.ws',
    portals: [
      { title: 'Website Brand Streetwear SFV', url: 'https://struggle-for-victory.ct.ws', badge: 'Public Web' },
      { title: 'Dashboard Admin SFV Studio', url: 'https://struggle-for-victory.ct.ws/admin/', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@sfv.demo', password: 'sfv-demo' },
      user: { username: 'Pelanggan01@sfv.studio', password: 'uwWyWkSVxU' }
    },
    githubRepoUrl: 'https://github.com/mukhsinramdani4-art/STRUGGLE-SFV-FULLSTACK-V2',
    hostingPlatform: 'InfinityFree (Cloud Shared Hosting)',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-7', 'Struggle For Victory Streetwear'),
    lecturerNotes: 'Aplikasi e-commerce brand streetwear Struggle For Victory memiliki estetika desain visual urban yang kuat pada domain ct.ws, sistem varian ukuran apparel, dan portal admin studio.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 73,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Struggle For Victory memanfaatkan bantuan generative AI untuk merancang tema gelap (dark mode) streetwear yang stylish dan fungsionalitas keranjang belanja multi-ukuran. Dokumentasi GitHub dan kredensial demo disediakan dengan sangat terstruktur.',
      featureBreakdown: [
        {
          feature: 'Desain Visual Apparel Streetwear Urban',
          aiPercentage: 75,
          indicator: 'Tipografi modern, dark aesthetic, dan layout lookbook koleksi artikel pakaian.',
          whatAiDid: 'Menyusun styling CSS responsif dan interaksi visual katalog pakaian.'
        },
        {
          feature: 'Manajemen Varian Ukuran & Order Admin',
          aiPercentage: 70,
          indicator: 'Penanganan atribut ukuran (S, M, L, XL) pada form pemesanan dan tabel order.',
          whatAiDid: 'Membantu query relasi produk ke varian ukuran pakaian.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Mahasiswa harus menguasai relasi tabel stok per varian size pakaian agar tidak terjadi minus stock.',
      homeworkScope: [
        {
          topic: 'Normalisasi Database Varian Produk',
          description: 'Pelajari konsep normalisasi 1NF hingga 3NF untuk produk fashion yang memiliki banyak ukuran dan warna.',
          guidingQuestions: 'Mengapa stok ukuran baju harus dipisah ke tabel relasional produk_varian dan bukan digabung dalam satu kolom string?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Struggle For Victory karya Kelompok 7 Kelas R5D (Rafli, Mukhsin, Zefa, Aditya) berhasil menyajikan e-commerce fashion streetwear yang stylish, responsif, dan lengkap dengan akun demo kredensial studio.',
      businessModelEvaluation: 'Sangat potensial diaplikasikan pada industri distro fashion independen dan rilisan artikel pakaian berkala (limited drop).',
      technicalArchitectureEvaluation: 'Implementasi PHP Native dan MySQL berjalan baik pada domain custom ct.ws, repositori GitHub terorganisir dengan rapi.',
      strengths: [
        'Identitas visual branding streetwear yang kuat dan memikat',
        'Domain live hosting aktif di struggle-for-victory.ct.ws',
        'Kredensial akun uji admin dan user unik terkonfigurasi dengan baik'
      ],
      weaknesses: [
        'Belum terintegrasi API ongkos kirim real-time (JNE/SiCepat/J&T)',
        'Belum ada halaman panduan size chart ukuran pakaian'
      ],
      finalVerdict: 'DITERIMA (GRADE A / SANGAT MEMUASKAN)',
      recommendations: 'Integrasikan API RajaOngkir untuk perhitungan tarif pengiriman ekspedisi dan tambahkan modal panduan size chart pada halaman detail pakaian.'
    }
  },

  // 5h. Kelas R5D - Kelompok 9 (Crunchy Chicken)
  {
    id: 'project-r5d-kelompok-9',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5D',
    groupNumber: 'Kelompok 9',
    studentName: 'Kelas R5D - Kelompok 9 (Crunchy Chicken: Fariz, Raisi, Leonel, Herlina)',
    studentNim: '202433500230 / 226 / 228 / 229',
    teamMembers: [
      { nim: '202433500230', name: 'Fariz Putra Ramadhan' },
      { nim: '202433500226', name: 'Raisi Putriana Harsyid' },
      { nim: '202433500228', name: 'Leonel Indra leimena' },
      { nim: '202433500229', name: 'Herlina Nurul Sa\'diah' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5 (Ganjil)',
    projectName: 'PERANCANGAN SISTEM INFORMASI E-COMMERCE MODEL ERP PADA UMKM CRUNCHY CHICKEN',
    targetUrl: 'http://crunchychicken.site.je',
    adminUrl: 'http://crunchychicken.site.je/admin/',
    orderUrl: 'http://crunchychicken.site.je',
    portals: [
      { title: 'Website Pemesanan Crunchy Chicken', url: 'http://crunchychicken.site.je', badge: 'Public Web' },
      { title: 'Dashboard Admin Kasir Dapur', url: 'http://crunchychicken.site.je/admin/', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@crunchychicken.id', password: 'miwacantik!' },
      user: { username: 'garowgariw@gmail.com', password: 'garow123' }
    },
    githubRepoUrl: 'https://github.com/farizputraaaaaa/crunchychickennn',
    hostingPlatform: 'InfinityFree (Cloud Share Hosting)',
    framework: 'PHP Native Dan MYSQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5d-kelompok-9', 'Crunchy Chicken UMKM'),
    lecturerNotes: 'Aplikasi e-commerce ERP UMKM Crunchy Chicken memiliki katalog paket ayam krispi yang menggugah selera pada domain site.je, fitur keranjang belanja, dan panel admin kasir.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 75,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Proyek Crunchy Chicken memanfaatkan bantuan AI pada penataan antarmuka etalase kuliner cepat saji dan query dasar manajemen pesanan kasir. Mahasiswa melakukan penyesuaian domain hosting site.je dan alur input data pesanan.',
      featureBreakdown: [
        {
          feature: 'Katalog Menu Paket Ayam Krispi & Saus',
          aiPercentage: 76,
          indicator: 'Komponen visual card makanan dengan tombol pilihan porsi dan saus pedas/keju.',
          whatAiDid: 'Menyusun grid menu makanan cepat saji dan interaksi keranjang.'
        },
        {
          feature: 'Panel Kasir dan Antrean Pesanan Admin',
          aiPercentage: 72,
          indicator: 'Pencatatan daftar pesanan masuk dengan status proses dan verifikasi pembayaran kasir.',
          whatAiDid: 'Menyusun tampilan antrean transaksi dan rekapitulasi penjualan harian.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Pahami mekanisme session dan validasi form checkout makanan agar data pesanan tidak hilang saat koneksi lambat.',
      homeworkScope: [
        {
          topic: 'Penanganan Transaksi Kasir dan Laporan Penjualan',
          description: 'Pelajari cara membuat query agregasi (SUM, COUNT, GROUP BY) untuk rekapitulasi laba kotor harian outlet ayam krispi.',
          guidingQuestions: 'Bagaimana query SQL menghasilkan laporan menu terlaris dalam rentang tanggal tertentu?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Crunchy Chicken karya Kelompok 9 Kelas R5D (Fariz, Raisi, Leonel, Herlina) menghadirkan solusi e-commerce kuliner cepat saji yang fungsional dengan antarmuka yang bersih pada domain site.je.',
      businessModelEvaluation: 'Relevan untuk UMKM makanan siap saji yang ingin melayani pemesanan bawa pulang (takeaway) dan pesan antar mandiri.',
      technicalArchitectureEvaluation: 'PHP Native dan MySQL berjalan lancar di InfinityFree, kredensial demo user dan admin aktif dan siap diuji.',
      strengths: [
        'Live hosting aktif di domain crunchychicken.site.je',
        'Kredensial lengkap dan valid untuk akun customer dan admin',
        'Desain antarmuka katalog menu makanan yang jelas dan informatif'
      ],
      weaknesses: [
        'Belum ada modul pilihan pengantaran kurir ojek online lokal',
        'Sinkronisasi bahan baku dapur potongan ayam masih semi-manual'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Tambahkan fitur cetak tiket pesanan dapur otomatis dan integrasikan pilihan level kepedasan cabai pada opsi checkout.'
    }
  },

  // 6. KELAS R5C (2 Kelompok Proyek)
  // 6a. Kelas R5C - Kelompok 1 (Roos & Fleur)
  {
    id: 'project-r5c-kelompok-1',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 1',
    studentName: 'Kelas R5C - Kelompok 1 (Roos & Fleur: Rakhi, Lintang, Jessyka, Rizky, Ismail)',
    studentNim: '202433500123 / 125 / 126 / 128 / 179',
    teamMembers: [
      { nim: '202433500123', name: 'Rakhi Dul Fitra Novian' },
      { nim: '202433500125', name: 'Lintang Naina Sari' },
      { nim: '202433500126', name: 'Jessyka Septiany' },
      { nim: '202433500128', name: 'Rizky Amirudin' },
      { nim: '202433500179', name: 'Muhammad Ismail Juventino' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026-2027 / 5',
    projectName: 'Roos & Fleur (E-Commerce Florist & Gift Shop)',
    targetUrl: 'https://roosfleur.rf.gd/',
    adminUrl: 'https://roosfleur.rf.gd/admin/',
    orderUrl: 'https://roosfleur.rf.gd/',
    portals: [
      { title: 'Website Florist Roos & Fleur', url: 'https://roosfleur.rf.gd/', badge: 'Public Store' },
      { title: 'Portal Admin Toko Bunga', url: 'https://roosfleur.rf.gd/admin/', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'ismailjuventino10@gmail.com', password: 'mismailjvtno21' },
      user: { username: 'email bebas (registrasi mandiri)', password: '-' }
    },
    githubRepoUrl: 'https://github.com/rizkyamirudinamirudin252-alt/Roos-Fleur',
    hostingPlatform: 'InfinityFree (Cloud Shared Hosting)',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5c-kelompok-1', 'Roos & Fleur Florist'),
    lecturerNotes: 'Aplikasi e-commerce florist dan gift shop Roos & Fleur memiliki desain bertema floral yang estetik, katalog buket bunga terstruktur, dan portal admin kasir aktif di InfinityFree.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 74,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Proyek Roos & Fleur memanfaatkan bantuan AI pada penataan visual katalog buket bunga yang elegan dan skrip PHP session keranjang belanja. Mahasiswa telah melengkapi repositori GitHub dengan source code publik dan akun admin toko.',
      featureBreakdown: [
        {
          feature: 'Katalog Buket Bunga & Hadiah Kustom',
          aiPercentage: 75,
          indicator: 'Grid etalase bunga responsif dengan foto produk, filter kategori buket, dan form kartu ucapan.',
          whatAiDid: 'Menyusun komponen tampilan etalase florist dan input pesan hadiah.'
        },
        {
          feature: 'Portal Admin Toko Florist',
          aiPercentage: 72,
          indicator: 'Pencatatan daftar pesanan masuk dengan status perangkaian buket dan verifikasi kasir.',
          whatAiDid: 'Menyusun dashboard manajemen transaksi dan ringkasan omset harian.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Mahasiswa disarankan menyediakan akun pelanggan default siap pakai agar proses QA tester lebih efisien.',
      homeworkScope: [
        {
          topic: 'Otomatisasi Seeding Akun Pelanggan Uji',
          description: 'Pelajari cara menyisipkan akun demo user langsung pada query database seeder agar penguji tidak perlu register mandiri.',
          guidingQuestions: 'Mengapa seeder akun demo sangat penting dalam pengujian software profesional?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Roos & Fleur karya Kelompok 1 Kelas R5C (Rakhi, Lintang, Jessyka, Rizky, Ismail) berhasil menghadirkan solusi e-commerce toko bunga dan hadiah yang estetik, fungsional, dan terorganisir.',
      businessModelEvaluation: 'Sangat cocok untuk bisnis retail florist, buket wisuda, parcel hari raya, dan hampers hadiah kustom.',
      technicalArchitectureEvaluation: 'PHP Native dan MySQL berjalan stabil di hosting InfinityFree, repositori GitHub publik aktif dan dapat ditinjau.',
      strengths: [
        'Desain visual floral yang anggun, responsif, dan rapi',
        'Live hosting aktif di roosfleur.rf.gd',
        'Repositori GitHub publik lengkap dan tertata'
      ],
      weaknesses: [
        'Belum menyertakan akun user default (penguji harus register mandiri)',
        'Belum terintegrasi API ongkos kirim kurir instan (GrabExpress/GoSend)'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Sediakan akun user demo default dan tambahkan fitur kalender pemilihan tanggal pengantaran buket pada form checkout.'
    }
  },

  // 6b. Kelas R5C - Kelompok 6 (Sweetbites)
  {
    id: 'project-r5c-kelompok-6',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 6',
    studentName: 'Kelas R5C - Kelompok 6 (Sweetbites: Ardy, Alika, Sohib, Putri Nuril)',
    studentNim: '202433500158 / 159 / 160 / 165',
    teamMembers: [
      { nim: '202433500158', name: 'Ardy Agustiar' },
      { nim: '202433500159', name: 'Alika Putri Septiani' },
      { nim: '202433500160', name: 'Muhammad Sohib Dwi Putra' },
      { nim: '202433500165', name: 'Putri Nuril Manzily' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / 5',
    projectName: 'Sweetbites (Sistem Pemesanan Kue & Dessert)',
    targetUrl: 'https://sweetbites.free.je',
    adminUrl: 'https://sweetbites.free.je/admin',
    orderUrl: 'https://sweetbites.free.je',
    portals: [
      { title: 'Website Bakery Sweetbites', url: 'https://sweetbites.free.je', badge: 'Public Store' },
      { title: 'Portal Admin Sweetbites', url: 'https://sweetbites.free.je/admin', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@sweetbites.com', password: '12345' },
      user: { username: 'dwi@gmail.com', password: '123456' }
    },
    githubRepoUrl: 'https://github.com/ArdyAgustiar16/Kelompok-6-Rekaya-E-Bisnis',
    hostingPlatform: 'InfinityFree (domain .free.je)',
    framework: 'Php Native dan MySQL',
    evaluationDate: '2026-11-27',
    scores: generateGroupSpecificScores('project-r5c-kelompok-6', 'Sweetbites Bakery'),
    lecturerNotes: 'Aplikasi Sweetbites menghadirkan sistem pemesanan kue dan dessert berbasis web pada domain free.je dengan antarmuka yang bersih, katalog bakery lengkap, dan panel admin kasir.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 75,
      classification: 'Dibantu AI Terarah (Targeted AI Assistance, 70% - 80%)',
      summaryAnalysis: 'Proyek Sweetbites memanfaatkan bantuan AI untuk merancang etalase kue dan dessert yang menggugah selera dan penataan modul session keranjang belanja. Repositori GitHub publik dan akun uji pelanggan serta admin disediakan dengan baik.',
      featureBreakdown: [
        {
          feature: 'Katalog Kue, Pastry & Dessert Box',
          aiPercentage: 78,
          indicator: 'Grid menu responsif dengan foto kue, pilihan rasa/topper, dan kalkulasi total belanja.',
          whatAiDid: 'Menyusun komponen tampilan etalase bakery dan keranjang belanja.'
        },
        {
          feature: 'Portal Admin Toko Kue',
          aiPercentage: 72,
          indicator: 'Manajemen antrean produksi kue dapur dan laporan penjualan harian.',
          whatAiDid: 'Menyusun alur pemrosesan pesanan dan session login admin.'
        }
      ],
      dosenAdvice: 'Kamu boleh menggunakan AI, tapi yang paling penting kamu harus tahu Alur, Logika, Tujuan, Cara Membaca Coding-nya, dan Cara Membangun Coding-nya dari nol. Pahami mekanisme pengurangan stok kue ready stock saat transaksi checkout diselesaikan.',
      homeworkScope: [
        {
          topic: 'Manajemen Stok Kue dan Tanggal Kadaluwarsa',
          description: 'Pelajari cara menambahkan atribut masa simpan (shelf life) kue pada tabel produk database untuk menjamin kesegaran produk kue basah.',
          guidingQuestions: 'Bagaimana query database menampilkan daftar kue yang harus dijual lebih dulu berdasarkan tanggal pembuatan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek Sweetbites karya Kelompok 6 Kelas R5C (Ardy, Alika, Sohib, Putri Nuril) berhasil menghadirkan solusi e-commerce toko kue dan dessert yang manis, fungsional, dan lengkap dengan akun demo kredensial.',
      businessModelEvaluation: 'Sangat cocok untuk bisnis bakery, kue ulang tahun custom, dessert box, dan hampers kue kering.',
      technicalArchitectureEvaluation: 'PHP Native dan MySQL berjalan stabil di hosting InfinityFree pada domain free.je, repositori GitHub publik tertata rapi.',
      strengths: [
        'Desain antarmuka toko kue yang bersih, cerah, dan ramah pengguna',
        'Live hosting aktif di sweetbites.free.je',
        'Akun demo kredensial user dan admin lengkap dan valid'
      ],
      weaknesses: [
        'Belum terintegrasi payment gateway otomatis (masih simulasi transfer kasir manual)',
        'Belum ada modul pemilihan jam pick-up kue di outlet'
      ],
      finalVerdict: 'DITERIMA (GRADE B+ / BAIK SEKALI)',
      recommendations: 'Tambahkan fitur pilihan jam pengambilan kue (pick-up time) dan integrasikan opsi lilin/ucapan ulang tahun pada form checkout.'
    }
  },

  // 6c. Kelas R5C - Kelompok 2 (UMKM Agen AYA)
  {
    id: 'project-r5c-kelompok-2',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 2',
    studentName: 'Kelas R5C - Kelompok 2 (Agen AYA: Hildan, Zaskia, Albar, Ilham)',
    studentNim: '202433500129 / 132 / 134 / 137',
    teamMembers: [
      { nim: '202433500129', name: 'Hildan Putra Dharma' },
      { nim: '202433500132', name: 'Zaskia Irwandy Sapoetry' },
      { nim: '202433500134', name: 'Albar Rulia Ananda' },
      { nim: '202433500137', name: 'Ilham Arifin' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: 'TA 2026/2027 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM Agen AYA',
    targetUrl: 'https://agenaya.rf.gd/',
    adminUrl: 'https://agenaya.rf.gd/admin/dashboard.php',
    orderUrl: 'https://agenaya.rf.gd/customer/produk.php',
    portals: [
      { title: 'Storefront Agen AYA', url: 'https://agenaya.rf.gd/customer/index.php', badge: 'InfinityFree SSL' },
      { title: 'Login Pelanggan', url: 'https://agenaya.rf.gd/customer/login.php', badge: 'User Portal' },
      { title: 'Admin ERP Agen AYA', url: 'https://agenaya.rf.gd/admin/dashboard.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin', password: 'admin123' },
      user: { username: 'csagenaya', password: 'csagenaya24' }
    },
    githubRepoUrl: 'https://github.com/hildanputrad-byte/Agen-AYA',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native (PDO Prepared + CSRF), MySQL, Midtrans Snap',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-2', 'UMKM Agen AYA'),
    lecturerNotes: 'Audit Live 5 Desember 2026: Aplikasi Agen AYA (agenaya.rf.gd) beroperasi sangat stabil dengan seluruh 40 kriteria Slide 1–6 terpenuhi lengkap. Storefront Gas LPG & Air Mineral memuat 22/22 gambar tanpa cacat (0 broken image). Kredensial customer (csagenaya/csagenaya24) & admin (admin/admin123) keduanya aktif live; Panel Admin merekam 55 pesanan nyata (Rp 3.661.000), manajemen stok, pengiriman + history tracking, pengeluaran operasional & supplier, pengembalian/penukaran (RMA), CRM & ulasan, kupon promo, blog, FAQ, S&K, serta analitik. Source code PHP Native menerapkan PDO prepared statements, check_csrf(), PDO beginTransaction(), serta webhook Midtrans.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 70,
      classification: 'Kombinasi AI & Adaptasi Bisnis Distribusi yang Matang (70%)',
      summaryAnalysis: 'Repositori hildanputrad-byte/Agen-AYA memiliki struktur modular bersih (/customer/, /admin/, /api/, /components/, /database/ dengan 16 skrip migrasi bertahap). Generative AI tampak membantu merancang layout e-commerce hijau segar serta boilerplate API Midtrans dan grafik dashboard, namun seluruh modul ERP (pengiriman area agen, pengembalian galon/gas, klaim kupon, & pembukuan supplier) terintegrasi nyata dengan data operasional toko.',
      featureBreakdown: [
        {
          feature: 'Storefront Pelanggan, Katalog, Kupon & Lacak Pesanan (/customer/)',
          aiPercentage: 72,
          indicator: 'Antarmuka hijau putih bersih dengan 0 broken images, fitur wishlist, riwayat, & cetak struk.',
          whatAiDid: 'Membantu menyusun CSS responsif app.css dan 24 halaman fitur pelanggan terintegrasi.'
        },
        {
          feature: 'API Transaksi, Keamanan CSRF & Midtrans (/api/)',
          aiPercentage: 68,
          indicator: 'Seluruh endpoint mutasi memeriksa check_csrf(), menggunakan PDO prepared statements & beginTransaction().',
          whatAiDid: 'Membantu menyusun handler checkout, sinkronisasi stok, & callback midtrans-notification.php.'
        },
        {
          feature: 'Backoffice ERP Admin Lengkap (/admin/)',
          aiPercentage: 70,
          indicator: 'Terdapat 20 halaman manajemen operasional mencakup Stok, Supplier Expenses, RMA Retur, CRM, & Analitik.',
          whatAiDid: 'Menyusun antarmuka tabel ERP, pelacakan kurir, dan rekap laporan keuangan.'
        }
      ],
      dosenAdvice: 'Karya yang sangat solid dan lengkap dari ujung ke ujung—bahkan data transaksi (55 order nyata) sudah hidup dan seluruh gambar bebas error. Untuk kesiapan sidang KP, pelajari alur migrasi SQL bertahap di folder /database/, cara kerja proteksi check_csrf(), serta bagaimana PDO beginTransaction() di api/order.php menjaga konsistensi stok LPG/galon.',
      homeworkScope: [
        {
          topic: 'Atomisitas Checkout & Sinkronisasi Stock Movements (api/order.php)',
          description: 'Pelajari bagaimana api/order.php menggabungkan cek alamat, ongkir shipping_options, PDO beginTransaction(), dan pengurangan stok.',
          guidingQuestions: 'Apa fungsi PDO::beginTransaction() pada api/order.php bila salah satu item di keranjang gagal divalidasi?'
        },
        {
          topic: 'Arsitektur Midtrans Webhook & Verifikasi Pembayaran Ganda',
          description: 'Kuasai alur kerja api/midtrans-create.php vs api/midtrans-notification.php serta fallback pembayaran QRIS manual.',
          guidingQuestions: 'Bagaimana midtrans-notification.php memvalidasi bahwa notifikasi status pembayaran benar berasal dari Midtrans?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi "UMKM Agen AYA" karya Kelompok 2 Kelas R5C meraih nilai sangat memuaskan 94 / 100 (Grade A — 40 Kriteria Tuntas). Aplikasi distribusi Gas LPG & Air Mineral ini hidup stabil di https://agenaya.rf.gd/ tanpa error gambar (22/22 aktif), portal Customer maupun Admin teruji dengan data nyata (55 pesanan, omzet Rp 3,66 juta), serta repositori GitHub memenuhi standar keamanan PDO + CSRF + ACID.',
      businessModelEvaluation: 'Sangat tepat guna untuk agen distribusi LPG & air mineral harian: menggabungkan pilihan area pengiriman lokal, QRIS & Midtrans, klaim kupon promo, cetak struk, serta pencatatan pengeluaran kulakan supplier.',
      technicalArchitectureEvaluation: 'PHP Native berarsitektur modular (/api/, /customer/, /admin/, /components/) dengan PDO prepared statements menyeluruh, token CSRF pada setiap endpoint POST, transaksi database atomik, webhook Midtrans, dan 16 berkas migrasi SQL terstruktur.',
      strengths: [
        'Cakupan 40/40 kriteria silabus Slide 1–6 tercapai utuh hingga modul RMA Retur, CRM, Pengeluaran Supplier, Blog, FAQ, S&K, Kebijakan Privasi, & Analitik',
        'Integritas visual & aset sangat baik: 0 gambar rusak pada halaman live di InfinityFree',
        'Kredensial demo Admin (admin/admin123) & Customer (csagenaya/csagenaya24) teruji valid dengan 55 order live di sistem',
        'Implementasi keamanan kuat: PDO prepared statements, check_csrf() di API, dan PDO beginTransaction()'
      ],
      weaknesses: [
        'Masih berjalan pada infrastruktur shared hosting gratis InfinityFree sehingga disarankan migrasi ke VPS/Cloud untuk skenario produksi komersial penuh',
        'Beberapa halaman kebijakan dapat ditambah log persetujuan versi pengguna'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — DITERIMA DENGAN GRADE A (PRODUCTION-READY UMKM ERP)',
      recommendations: 'Kelompok 2 Kelas R5C dinyatakan lulus evaluasi dengan Grade A (94/100). Persiapkan demo sidang langsung mulai dari checkout pelanggan + kupon diskon, verifikasi pembayaran/kurir oleh admin, hingga pengurangan stok & laporan keuangan.'
    }
  },

  // 6d. Kelas R5C - Kelompok 3 (UMKM ChocoLush)
  {
    id: 'project-r5c-kelompok-3',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 3',
    studentName: 'Kelas R5C - Kelompok 3 (ChocoLush: Fahrizal, Reva, Puput, Veriska)',
    studentNim: '202433500138 / 139 / 141 / 144',
    teamMembers: [
      { nim: '202433500138', name: 'Fahrizal Akbar' },
      { nim: '202433500139', name: 'Reva Destiya' },
      { nim: '202433500141', name: 'Puput Septiana' },
      { nim: '202433500144', name: 'Veriska Nur Rahmah' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem E-Commerce Model Enterprise Resource Planning (ERP) pada UMKM ChocoLush',
    targetUrl: 'https://tokochocolush.rf.gd/coco_dengan_promo/coco/user/user.php',
    adminUrl: 'https://tokochocolush.rf.gd/coco_dengan_promo/coco/admin/dashboard.php',
    orderUrl: 'https://tokochocolush.rf.gd/coco_dengan_promo/coco/user/user.php',
    portals: [
      { title: 'Portal User ChocoLush (Login Gate)', url: 'https://tokochocolush.rf.gd/coco_dengan_promo/coco/user/user.php', badge: 'InfinityFree SSL' },
      { title: 'Dashboard Admin ChocoLush', url: 'https://tokochocolush.rf.gd/coco_dengan_promo/coco/admin/dashboard.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@chocolush.com', password: 'admin123' },
      user: { username: '(tidak dicantumkan — tersedia tombol Daftar)', password: '-' }
    },
    githubRepoUrl: 'https://github.com/fahrizalakbar2004-bot/project_chocolush',
    hostingPlatform: 'InfinityFree (rf.gd)',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-3', 'UMKM ChocoLush'),
    lecturerNotes: 'Audit Live & Repo 5 Desember 2026: Portal Admin ChocoLush (admin@chocolush.com / admin123) terverifikasi aktif live dengan 30 pesanan, 8 pelanggan, grafik penjualan 7 hari, menu terlaris, alert stok ("Perlu Restock"), Produk, Promo, Blog & Berita, Transaksi, CS, & Laporan. Pada folder user/ terdapat file blog, faq, kebijakan_privasi, syarat_ketentuan, wishlist, lacak_pesanan, keranjang, dan checkout. Namun terdapat catatan penting: (1) Halaman awal user.php langsung memaksa pengunjung ke login.php tanpa preview katalog toko & kelompok belum menyerahkan akun demo User; (2) Keamanan kode di GitHub rentan karena login.php/register.php masih memakai md5() + query SQL raw mysqli_query tanpa prepared statements menyeluruh maupun CSRF token; (3) Belum ada modul Kategori terpisah, RMA Retur, CRM Leads, & Pengaturan Website Admin.',
    vulnerabilities: [
      {
        id: 'vuln-chocolush-md5-sqli',
        title: 'Penggunaan Hash MD5 & Query String Interpolation (Potensi SQL Injection)',
        severity: 'HIGH',
        description: 'File login.php, register.php, dan beberapa query di repositori masih menggunakan md5($_POST["password"]) serta penggabungan variabel langsung di mysqli_query() tanpa prepared statement.',
        remediation: 'Migrasi seluruh autentikasi ke password_hash() / password_verify() dan wajib ubah semua query input user menjadi prepared statements (mysqli_prepare).'
      }
    ],
    aiAudit: {
      overallPercentage: 76,
      classification: 'Dominan Dibantu AI dengan Inkonsistensi Pola Kode (High AI-Assisted, 76%)',
      summaryAnalysis: 'Repositori project_chocolush memperlihatkan dua gaya penulisan kode berbeda: beberapa file baru di user/ (wishlist.php, edit_profil.php, pesanan.php) sudah memakai mysqli_prepare, sementara modul inti (login.php, register.php, checkout.php, dashboard.php, laporan.php) masih menggunakan md5() dan mysqli_query string mentah. Pola tampilan pastel pink dan navigasi emoji admin khas iterasi prompt bertahap.',
      featureBreakdown: [
        {
          feature: 'Dashboard Admin, Grafik 7 Hari & Alert Restock',
          aiPercentage: 78,
          indicator: 'Kartu statistik Total Pesanan (30), Terjual (33), Pelanggan (8), dan grafik mingguan di admin/dashboard.php.',
          whatAiDid: 'Membantu menyusun layout sidebar admin ChocoLush dan query agregasi statistik harian.'
        },
        {
          feature: 'Halaman Member & E-Commerce (/user/*.php)',
          aiPercentage: 75,
          indicator: 'Koleksi 20+ file user (blog, faq, privacy, terms, wishlist, review_produk) terkunci di balik sesi login.',
          whatAiDid: 'Menyusun template halaman kebijakan, promo, serta logika CRUD wishlist/profil.'
        },
        {
          feature: 'Sistem Autentikasi (login.php, register.php)',
          aiPercentage: 72,
          indicator: 'Masih mengandalkan md5() hashing dan interpolasi variabel string SQL.',
          whatAiDid: 'Menghasilkan skrip login dasar sebelum ditingkatkan ke standar keamanan PHP modern.'
        }
      ],
      dosenAdvice: 'Portal Admin dan halaman-halaman di folder user/ sudah cukup kaya fitur, namun saya wajib memberi catatan keras pada aspek keamanan dan UX: (1) JANGAN gunakan md5() untuk password lagi—ganti ke password_hash(); (2) Ubah semua query raw mysqli_query yang menerima input user menjadi prepared statements untuk mencegah SQL Injection; (3) Buka tampilan katalog beranda untuk pengunjung umum sebelum wajib login saat checkout, dan sediakan akun demo User.',
      homeworkScope: [
        {
          topic: 'Migrasi Keamanan Autentikasi (MD5 → password_hash) & Anti SQL-Injection',
          description: 'Perbaiki login.php, register.php, dan checkout.php agar menggunakan prepared statements penuh serta password_verify().',
          guidingQuestions: 'Mengapa md5() tidak aman untuk menyimpan kata sandi di database modern, dan bagaimana serangan SQL Injection terjadi pada register.php?'
        },
        {
          topic: 'Pembukaan Storefront Publik & Kelengkapan Modul ERP yang Kurang',
          description: 'Izinkan tamu melihat katalog kunafa/brownies di halaman utama tanpa login, sediakan akun demo pelanggan, serta tambahkan modul Manajemen Kategori, RMA Retur, dan Pengaturan Website Admin.',
          guidingQuestions: 'Mengapa toko e-commerce sebaiknya menampilkan katalog produk kepada pengunjung sebelum meminta login?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Proyek "UMKM ChocoLush" karya Kelompok 3 Kelas R5C meraih nilai 68 / 100 (Grade B — 10 Tuntas, 27 Sebagian, 3 Belum Ada). Dashboard Admin di https://tokochocolush.rf.gd/coco_dengan_promo/coco/admin/dashboard.php aktif dengan data pesanan & stok, dan folder user/ memuat banyak halaman pendukung, namun skor tertahan karena storefront terkunci tembok login, tidak diserahkannya akun demo user, kelemahan keamanan MD5 + raw SQL, serta tidak adanya modul Kategori, Pengaturan Website, & RMA Retur.',
      businessModelEvaluation: 'Fokus produk dessert kekinian (Choco Kunafa, Brownis) dengan promo dan poin ulasan sudah menarik, tetapi pengunjung baru tidak dapat melihat menu apapun sebelum mendaftar akun.',
      technicalArchitectureEvaluation: 'PHP Native + MySQL berjalan stabil di InfinityFree rf.gd tanpa error PHP. Secara rekayasa perangkat lunak, terdapat kelemahan serius pada login.php & register.php (hash MD5, raw SQL interpolation, tanpa CSRF token) serta penempatan file proyek masih bersarang dalam sub-folder /coco_dengan_promo/coco/.',
      strengths: [
        'Dashboard Admin (admin@chocolush.com / admin123) aktif live menampilkan 30 pesanan, grafik 7 hari, menu terlaris, & alert stok menipis',
        'Modul Blog & Berita, Promo, Laporan, serta CS tersedia dalam navigasi Admin maupun folder user/',
        'Repositori GitHub publik tersedia lengkap dengan file SQL chocolush.sql'
      ],
      weaknesses: [
        'Kelemahan keamanan: masih memakai MD5 password & mysqli_query string mentah tanpa prepared statements di beberapa file inti',
        'Storefront langsung memaksa redirect ke login.php dan tidak menyertakan akun demo Customer',
        'Belum tersedia modul Manajemen Kategori, Manajemen Pengguna/RBAC admin, Pengaturan Website, dan RMA Pengembalian/Penukaran'
      ],
      finalVerdict: 'DITERIMA BERSYARAT — GRADE B (WAJIB PERBAIKI KEAMANAN MD5/SQLI & BUKA HALAMAN DEPAN PUBLIK)',
      recommendations: 'Segera ganti hash MD5 ke password_hash(), terapkan prepared statements di seluruh file PHP, buka halaman etalase publik agar tamu bisa melihat katalog sebelum login, dan tambahkan modul Kategori serta Retur.'
    }
  },

  // 6d-2. Kelas R5C - Kelompok 4 (PizzaGaza)
  {
    id: 'project-r5c-kelompok-4',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 4',
    studentName: 'Kelas R5C - Kelompok 4 (PizzaGaza: Nabila, Rizky, Zahra, Maura)',
    studentNim: '202433500146 / 147 / 148 / 149',
    teamMembers: [
      { nim: '202433500146', name: 'Nabila Shouqi Anzamzami', role: 'Ketua / Lead Developer' },
      { nim: '202433500147', name: 'Rizky Faturrachman', role: 'Anggota Pengembang' },
      { nim: '202433500148', name: 'Zahra Salsabila', role: 'Anggota Pengembang' },
      { nim: '202433500149', name: 'Maura Wilaudy Shaqina', role: 'Anggota Pengembang' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'PizzaGaza (Sistem Informasi E-Commerce & Manajemen Pemesanan Toko Pizza)',
    targetUrl: 'https://pizzaagazaa.xo.je/',
    adminUrl: 'https://pizzaagazaa.xo.je/admin/index.php',
    orderUrl: 'https://pizzaagazaa.xo.je/menu.php',
    portals: [
      { title: 'Storefront PizzaGaza', url: 'https://pizzaagazaa.xo.je/', badge: 'InfinityFree SSL' },
      { title: 'Admin ERP Panel', url: 'https://pizzaagazaa.xo.je/admin/index.php', badge: 'Admin Dashboard' },
      { title: 'Repositori GitHub', url: 'https://github.com/nabilashouqi21/PizzaGaza.git', badge: 'Source Code' }
    ],
    demoCredentials: {
      admin: { username: 'admin@pizza.com', password: 'admin123' },
      user: { username: 'nurul@gmail.com', password: '12345678' }
    },
    githubRepoUrl: 'https://github.com/nabilashouqi21/PizzaGaza.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native & MySQL',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-4', 'PizzaGaza Toko Pizza'),
    lecturerNotes: 'Audit Live & Repo 5 Desember 2026: Storefront PizzaGaza (pizzaagazaa.xo.je) & panel Admin terverifikasi aktif untuk kedua role (User nurul@gmail.com & Admin admin@pizza.com). Halaman Slide 1–2 terimplementasi rapi: Beranda (6/6 gambar OK), Menu (14/14 gambar OK), Detail ukuran Small/Medium/Large + Ulasan DB, Cart/Checkout (GoSend/GrabExpress, COD/Bank Transfer, voucher PIZZAGAZA20/HEMAT15K), Promo, Wishlist, Blog + FAQ accordion, Tentang Kami, Profil, Pelacakan 4 tahap, serta Syarat/Privasi/Pengiriman/Pembatalan. Di panel Admin tersedia Dashboard KPI (16 order, Rp 553.000, Chart.js 7 hari), Kelola Menu, Kelola Pesanan (prepared statements), Laporan Penjualan + ekspor Excel/PDF, Moderasi Ulasan, & CMS Artikel. Temuan utama yang perlu diperbaiki: (1) chat.php & admin/chat.php mengembalikan 403 Forbidden di InfinityFree; (2) checkout.php membaca $_POST["total_final"] dari hidden input klien tanpa validasi voucher server-side; (3) config.php repo masih localhost tanpa dump .sql; (4) masih ada fallback MD5 di login.php & query string mentah di sebagian file.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 73,
      classification: 'Kolaborasi AI Terstruktur pada Storefront & Backoffice PHP (73%)',
      summaryAnalysis: 'Repositori nabilashouqi21/PizzaGaza memiliki struktur fitur yang kaya untuk aplikasi PHP Native—meliputi CMS Blog/FAQ, moderasi ulasan di admin/edit_ulasan.php, ekspor Excel/PDF di admin/laporan_penjualan.php, dan UI admin sidebar gelap berbasis FontAwesome/Chart.js. Perbedaan gaya koding antara file baru (memakai SHOW COLUMNS + mysqli_prepare) dengan file inti lama (query mysqli langsung & hidden input total_final) menunjukkan pengembangan bertahap dibantu AI yang masih membutuhkan penyeragaman keamanan backend.',
      featureBreakdown: [
        {
          feature: 'Storefront Kuliner, Halaman Kebijakan & CMS Blog/FAQ',
          aiPercentage: 76,
          indicator: 'Halaman blog.php, promo.php, wishlist.php, serta 4 halaman kebijakan layanan tersusun seragam dan responsif.',
          whatAiDid: 'Membantu merancang UI storefront, akordeon FAQ, dan skrip salin voucher promo.'
        },
        {
          feature: 'Admin Analytics, Laporan Excel/PDF & Moderasi Ulasan',
          aiPercentage: 72,
          indicator: 'admin/laporan_penjualan.php dan admin/edit_ulasan.php menggunakan mysqli_prepare & SHOW COLUMNS dinamis.',
          whatAiDid: 'Membantu menyusun filter tanggal laporan, ekspor HTML-table ke .xls, dan grafik Chart.js.'
        },
        {
          feature: 'Autentikasi, Checkout & Manajemen Stok/Order',
          aiPercentage: 70,
          indicator: 'login.php mendukung password_verify plus fallback md5(); checkout.php mempercayai input POST total_final.',
          whatAiDid: 'Menyusun kalkulasi diskon/ongkir JS di checkout serta update status order 4 tahap.'
        }
      ],
      dosenAdvice: 'Secara kelengkapan fitur dan tampilan, PizzaGaza sudah masuk kategori baik (Grade B+). Sebelum sidang KP, kalian wajib membenahi 3 hal krusial berikut: (1) Hitung ulang total harga & validasi kode promo murni di sisi server (PHP) pada checkout.php jangan mengambil nilai hidden input total_final dari browser; (2) Hilangkan fallback MD5 dan seragamkan seluruh query PHP memakai prepared statement + begin_transaction; (3) Perbaiki error 403 Forbidden pada chat.php/admin/chat.php di InfinityFree.',
      homeworkScope: [
        {
          topic: 'Perbaikan Keamanan Checkout Server-Side & Hapus Fallback MD5',
          description: 'Ubah checkout.php agar menghitung ulang subtotal + ongkir - diskon langsung dari database/server (abaikan $_POST[total_final]), tambahkan mysqli_begin_transaction, dan hapus cabang md5() pada login.php.',
          guidingQuestions: 'Apa risiko keamanan jika checkout.php langsung menyimpan $_POST["total_final"] dari hidden input HTML ke tabel orders?'
        },
        {
          topic: 'Audit Hosting InfinityFree (chat.php 403) & Export Skema SQL',
          description: 'Sertakan berkas pizza_store.sql di GitHub tanpa kredensial produksi serta cari penyebab 403 Forbidden pada chat.php di InfinityFree (misalnya aturan WAF nama file atau permission).',
          guidingQuestions: 'Mengapa file laporan_penjualan.php sudah aman dengan mysqli_prepare sementara edit_menu.php masih rawan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi e-commerce toko pizza "PizzaGaza" karya Kelompok 4 Kelas R5C meraih nilai 76 / 100 (Grade B+ — 26 Tuntas, 13 Sebagian, 1 Belum Ada). Baik portal pelanggan (nurul@gmail.com) maupun panel admin (admin@pizza.com) aktif berjalan di InfinityFree (pizzaagazaa.xo.je) dengan fitur e-commerce Slide 1–2 lengkap, pelacakan pesanan 4 tahap, CMS Artikel/Blog, moderasi Ulasan, serta Laporan Penjualan ekspor Excel/PDF. Nilai belum menembus Grade A karena kendala 403 pada chat.php, celah security hidden input total_final di checkout.php, fallback MD5, serta belum tersedianya modul Pelanggan, Kategori Menu, RMA, dan Pengaturan Website di admin.',
      businessModelEvaluation: 'Proses bisnis pemesanan pizza sudah natural dan sesuai UMKM F&B: varian ukuran Small/Medium/Large, stok per varian menu, catatan pesanan, kode promo, kurir instan GoSend/GrabExpress, serta halaman kebijakan pengiriman & pembatalan.',
      technicalArchitectureEvaluation: 'PHP Native + MySQL berjalan mulus dengan 0 gambar rusak di beranda/menu. Repositori GitHub nabilashouqi21/PizzaGaza dapat diaudit dan menunjukkan penggunaan mysqli_prepare pada modul laporan/artikel/pesanan, namun masih terdapat campuran query langsung, ketiadaan CSRF token, fallback MD5 di login.php, kepercayaan input total_final di checkout.php, serta ketiadaan file dump .sql di repo.',
      strengths: [
        'Portal Storefront, Pelanggan (nurul@gmail.com), dan Admin (admin@pizza.com) seluruhnya aktif live dan terverifikasi penuh',
        'Fitur Slide 1–2 sangat lengkap: Beranda, Menu (14/14 gambar OK), Detail Varian & Ulasan DB, Promo, Wishlist, Blog CMS, FAQ akordeon, 4 halaman Kebijakan, serta Tracker 4 tahap di pesanan.php',
        'Admin Backoffice dilengkapi KPI Dashboard (Chart.js 7 hari), Kelola Menu CRUD, Status Pesanan 4 tahap, Moderasi Ulasan, CMS Blog, serta Laporan Penjualan dengan ekspor Excel (.xls) & cetak PDF',
        'Repositori GitHub publik tersedia dan beberapa modul admin baru sudah menerapkan mysqli_prepare dengan baik'
      ],
      weaknesses: [
        'Rute fitur Bantuan / Live Chat (chat.php dan admin/chat.php) mengembalikan 403 Forbidden di hosting live InfinityFree',
        'Celah keamanan pada checkout.php: mengambil $_POST["total_final"] dari hidden field browser tanpa kalkulasi ulang server-side serta belum memakai SQL transaction',
        'Keamanan campuran: login.php masih memiliki fallback md5(), sebagian file belum memakai prepared statement/CSRF, dan repo GitHub belum menyertakan file .sql database',
        'Modul ERP backoffice khusus Pelanggan, Manajemen Kategori Menu, Manajemen Kurir, Pengaturan Toko, CRM Leads, dan RMA Pengembalian belum tersedia'
      ],
      finalVerdict: 'DITERIMA — GRADE B+ (SIAP SIDANG DENGAN REKOMENDASI PERBAIKAN KEAMANAN CHECKOUT & CHAT.PHP)',
      recommendations: 'Kelompok 4 Kelas R5C dinyatakan lulus evaluasi KP dengan Grade B+ (76/100). Wajib memperbaiki validasi server-side total_final di checkout.php, mengatasi 403 pada chat.php di InfinityFree, menghapus fallback MD5, dan melampirkan dump SQL di GitHub sebelum sidang.'
    }
  },

  // 6e. Kelas R5C - Kelompok 5 (NERF Toko Bangunan)
  {
    id: 'project-r5c-kelompok-5',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 5',
    studentName: 'Kelas R5C - Kelompok 5 (NERF Toko Bangunan: Uswatun, Fahri, Elang, Rio)',
    studentNim: '202433500151 / 152 / 154 / 157',
    teamMembers: [
      { nim: '202433500151', name: 'Uswatun Nazwa' },
      { nim: '202433500152', name: 'Ahmad Fahri Husaeni' },
      { nim: '202433500154', name: 'Elang Amanulloh Krisamudra' },
      { nim: '202433500157', name: 'Muhammad Rio Ferdiyanto' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'NERF Toko Bangunan (Sistem Informasi E-Commerce Material Konstruksi Model ERP)',
    targetUrl: 'https://nerf.xo.je/',
    adminUrl: 'https://nerf.xo.je/masuk.php',
    orderUrl: 'https://nerf.xo.je/beranda.php',
    portals: [
      { title: 'Portal Masuk NERF', url: 'https://nerf.xo.je/masuk.php', badge: 'InfinityFree SSL' },
      { title: 'Beranda Pelanggan NERF', url: 'https://nerf.xo.je/beranda.php', badge: 'Customer Portal' }
    ],
    demoCredentials: {
      admin: { username: 'Admin', password: 'Admin123 (gagal: "Password salah." saat audit)' },
      user: { username: 'ahmad@mail.com', password: 'ahmad1234' }
    },
    githubRepoUrl: 'https://github.com/uswtnzwa/NERF_Toko_Bangunann.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native (HTML, CSS, JavaScript) & MySQL',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-5', 'NERF Toko Bangunan'),
    lecturerNotes: 'Audit Live & Repo 5 Desember 2026: Secara rancangan repositori GitHub (uswtnzwa/NERF_Toko_Bangunann), struktur aplikasinya sangat lengkap (19 tabel SQL termasuk CRM leads/interaksi, keuangan/pengeluaran, analitik kunjungan, retur, tracking, artikel SEO, FAQ, S&K, password_hash, prepared statements, & begin_transaction di checkout). NAMUN pada pengujian LIVE di https://nerf.xo.je/ ditemukan 3 kegagalan deploy kritis: (1) Kredensial Admin "Admin / Admin123" gagal masuk ("Password salah."); (2) Setelah login user (ahmad@mail.com / ahmad1234) ke beranda.php, muncul teks HTML rusak (\';">) dan error "Database belum terhubung. Nyalakan MySQL di XAMPP..." sehingga Data Kategori & Produk GAGAL tampil karena file config/fungsi/db.php (db_opsional) lupa diperbarui dari 127.0.0.1/root ke kredensial InfinityFree; (3) Root index.php memaksa redirect ke masuk.php dan belum ada halaman Promo maupun Kebijakan Privasi terpisah.',
    vulnerabilities: [
      {
        id: 'vuln-nerf-db-config-leak',
        title: 'Kegagalan Konfigurasi Koneksi Database Live (db_opsional Mengarah ke 127.0.0.1 XAMPP)',
        severity: 'HIGH',
        description: 'File config/fungsi/db.php di server produksi nerf.xo.je masih mengarah ke $host="127.0.0.1", $user="root", $pass="", sehingga setelah user login beranda.php menampilkan error "Database belum terhubung" dan gagal memuat katalog.',
        remediation: 'Samakan kredensial database pada config/fungsi/db.php dengan config/koneksi.php (atau satu sumber koneksi terpusat) di hosting InfinityFree dan perbaiki atribut HTML \';"> yang rusak di beranda.php.'
      }
    ],
    aiAudit: {
      overallPercentage: 77,
      classification: 'Dibantu AI Terstruktur pada Repo namun Terkendala Sinkronisasi Deploy (77%)',
      summaryAnalysis: 'Repositori NERF Toko Bangunan memiliki arsitektur PHP Native yang rapi (pemisahan folder config/, migrations/ 8 file SQL, assets/css modular, password_hash bcrypt, mysqli prepared statements, & begin_transaction saat checkout). Namun proses deployment manual ke InfinityFree menyisakan ketidaksinkronan antara config/koneksi.php dengan config/fungsi/db.php serta akun Admin di database produksi.',
      featureBreakdown: [
        {
          feature: 'Arsitektur Backend, 19 Tabel SQL & Keamanan Repo (config/fungsi/)',
          aiPercentage: 76,
          indicator: 'Terdapat 8 skrip migrasi bertahap (keuangan, analitik, crm, tracking_pengiriman), password_hash(), & begin_transaction().',
          whatAiDid: 'Membantu merancang fungsi-fungsi helper db_opsional, checkout atomik, CRM leads/interaksi, & modul analitik.'
        },
        {
          feature: 'Storefront Pelanggan & Katalog Material Konstruksi',
          aiPercentage: 78,
          indicator: 'Desain biru navy profesional di masuk.php & beranda.php, tetapi broken HTML \';"> & gagal koneksi db_opsional di server live.',
          whatAiDid: 'Menghasilkan styling CSS modular (hero.css, katalog.css, checkout.css) serta halaman FAQ, Artikel, S&K, & CS.'
        }
      ],
      dosenAdvice: 'Potensi aplikasi NERF ini sebenarnya sangat tinggi (bahkan hampir mendekati Grade A di level source code GitHub!), namun kualitas diukur dari aplikasi LIVE yang bisa dipakai pengguna. Segera perbaiki 2 kesalahan fatal saat deploy ke InfinityFree: satukan koneksi DB di config/fungsi/db.php agar beranda tidak memunculkan error XAMPP, dan periksa password akun Admin di tabel `admin` database InfinityFree supaya kami bisa mengaudit panel ERP-nya.',
      homeworkScope: [
        {
          topic: 'Konsolidasi Konfigurasi Koneksi Database (koneksi.php vs db.php)',
          description: 'Hapus duplikasi kredensial MySQL di config/fungsi/db.php agar seluruh halaman publik memakai satu konfigurasi koneksi hosting yang valid.',
          guidingQuestions: 'Mengapa halaman masuk.php berhasil login memakai ahmad@mail.com sementara beranda.php menampilkan pesan "Database belum terhubung"?'
        },
        {
          topic: 'Verifikasi Akun Admin, Storefront Publik & Penambahan Promo/Privasi',
          description: 'Pastikan akun Admin/Admin123 sesuai dengan hash bcrypt di tabel admin InfinityFree, hapus markup rusak \';">, dan lengkapi halaman Promo & Kebijakan Privasi.',
          guidingQuestions: 'Bagaimana menguji ulang sinkronisasi stok dan alur checkout di nerf.xo.je setelah database terhubung penuh?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi "NERF Toko Bangunan" karya Kelompok 5 Kelas R5C memperoleh skor 63 / 100 (Grade C — 7 Tuntas, 31 Sebagian, 2 Belum Ada — Wajib Perbaiki Deployment Live Sebelum Sidang). Meskipun repositori GitHub memiliki kode & 19 tabel ERP yang sangat menjanjikan, audit langsung pada https://nerf.xo.je/ menemukan kegagalan koneksi database pada beranda live ("Database belum terhubung / XAMPP", kategori & produk tidak termuat), artefak HTML rusak \';">, serta penolakan kredensial Admin ("Password salah.").',
      businessModelEvaluation: 'Konsep e-commerce toko bahan bangunan (semen, besi/baja, kayu, cat, keramik) dengan CRM leads proyek, multi-alamat, & ongkir material sangat relevan, namun saat ini belum dapat beroperasi di hosting live karena katalog gagal dimuat.',
      technicalArchitectureEvaluation: 'Di GitHub, kode PHP Native sudah baik (bcrypt, prepared statements, SQL transaction, 8 migrasi SQL). Kelemahan terletak pada praktik deployment di InfinityFree: file config/fungsi/db.php masih berisi $host="127.0.0.1" (XAMPP lokal) dan root index.php langsung memaksa redirect ke masuk.php.',
      strengths: [
        'Struktur repositori GitHub rapi dengan 19 tabel database ERP lengkap (CRM, Keuangan, Analitik, Retur, Tracking, FAQ, Artikel SEO, & S&K)',
        'Kode sudah menerapkan password_hash (bcrypt), prepared statements, dan begin_transaction() pada alur checkout',
        'Login akun pelanggan (ahmad@mail.com / ahmad1234) berhasil diverifikasi masuk ke beranda.php'
      ],
      weaknesses: [
        'Error live pada beranda.php: menampilkan tag rusak (\';">) dan pesan "Database belum terhubung... Nyalakan MySQL di XAMPP" sehingga seluruh kategori & produk gagal dimuat',
        'Kredensial demo Admin (Admin / Admin123) ditolak ("Password salah.") sehingga panel Admin ERP tidak dapat diaudit live',
        'Pengunjung publik dipaksa ke halaman masuk.php tanpa tampilan etalase publik; halaman Promo & Kebijakan Privasi belum tersedia'
      ],
      finalVerdict: 'PERLU PERBAIKAN DEPLOYMENT (GRADE C — WAJIB PERBAIKI KONEKSI DB LIVE & LOGIN ADMIN)',
      recommendations: 'Segera perbaiki config/fungsi/db.php di hosting InfinityFree agar terhubung ke database produksi, perbaiki markup \';"> di beranda.php, perbarui kredensial Admin yang valid, serta ajukan audit ulang agar nilai dapat naik signifikan.'
    }
  },

  // 6e-2. Kelas R5C - Kelompok 7 (UMKM ATK & Alat Jahit Ranita Jaya)
  {
    id: 'project-r5c-kelompok-7',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 7',
    studentName: 'Kelas R5C - Kelompok 7 (Ranita Jaya: Reva, Cahya, Mazhida, Nanda)',
    studentNim: '202433500166 / 167 / 168 / 169',
    teamMembers: [
      { nim: '202433500166', name: 'Muhammad Reva Caneza Irawan', role: 'Ketua / Lead Developer' },
      { nim: '202433500167', name: 'Cahya Puspita Sari', role: 'Anggota Pengembang' },
      { nim: '202433500168', name: 'Mazhida Al Muzaaqy', role: 'Anggota Pengembang' },
      { nim: '202433500169', name: 'Nanda Cantika Kenzabrina', role: 'Anggota Pengembang' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UMKM ATK & Alat Jahit Ranita Jaya',
    targetUrl: 'https://anita-aya-ahit-ab701b.subhub.tr/project_atk_jahit/',
    adminUrl: 'https://anita-aya-ahit-ab701b.subhub.tr/project_atk_jahit/admin/',
    orderUrl: 'https://anita-aya-ahit-ab701b.subhub.tr/project_atk_jahit/pelanggan/pages/katalog.php',
    portals: [
      { title: 'Storefront Pelanggan', url: 'https://anita-aya-ahit-ab701b.subhub.tr/project_atk_jahit/pelanggan/index.php', badge: 'Hokas Live' },
      { title: 'Admin ERP Ranita Jaya', url: 'https://anita-aya-ahit-ab701b.subhub.tr/project_atk_jahit/admin/', badge: 'Enterprise ERP' },
      { title: 'Repositori GitHub', url: 'https://github.com/almuzaaqym-afk/project_atk_jahit.git', badge: 'Source Code' }
    ],
    demoCredentials: {
      admin: { username: 'admin@gmail.com', password: 'admin123' },
      user: { username: 'pelanggan@gmail.com', password: 'pelanggan123' }
    },
    githubRepoUrl: 'https://github.com/almuzaaqym-afk/project_atk_jahit.git',
    hostingPlatform: 'Hokas',
    framework: 'PHP Native, MySQL (25 Tabel), Xendit QRIS, DomPDF',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-7', 'UMKM Ranita Jaya'),
    lecturerNotes: 'Audit Live & Repo 5 Desember 2026: Ranita Jaya menampilkan arsitektur PHP Native ERP yang sangat matang: 25 tabel MySQL (termasuk lokasi_rak, produk_varian_gambar, pembelian, supplier, voucher, admin_log_aktivitas, cs_chat/cs_message, pembayaran_xendit), integrasi Xendit QRIS lengkap dengan webhook transaksi ACID (hash_equals X-CALLBACK-TOKEN + SELECT FOR UPDATE + rollback stok otomatis saat gagal/expired), ekspor PDF DomPDF, serta kontrol akses multi-role Owner/Admin. Kedua akun (pelanggan@gmail.com & admin@gmail.com) terverifikasi aktif di Hokas dengan data nyata (12 produk, 691 total stok, omzet Rp 125.000). Catatan pengurangan minor: belum tersedianya halaman Syarat & Ketentuan, Kebijakan Privasi, Blog, & modul RMA Retur; skema pengiriman baru mendukung Pickup di Toko; serta sempat terjadi blip 502 sesaat di server subhub.tr.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 68,
      classification: 'Rekayasa ERP Matang Berbantuan AI (68%)',
      summaryAnalysis: 'Repositori almuzaaqym-afk/project_atk_jahit menunjukkan rekayasa sistem ERP retail yang serius: 25 tabel ternormalisasi, penggunaan konsisten mysqli_prepare + mysqli_begin_transaction, proteksi CSRF token (hash_equals), Composer DomPDF, serta integrasi nyata Payment Gateway Xendit QRIS lengkap dengan PANDUAN_XENDIT_SANDBOX.md dan skema rollback stok idempoten.',
      featureBreakdown: [
        {
          feature: 'Storefront Pelanggan, Varian SKU & Live CS Queue',
          aiPercentage: 70,
          indicator: 'Pemisahan pelanggan/guest vs pelanggan/user, ulasan khusus pembeli produk, Wishlist favorit, serta Pusat Bantuan live queue CS.',
          whatAiDid: 'Membantu menyusun antarmuka katalog, varian stok dinamis JS, dan komponen widget live chat.'
        },
        {
          feature: 'Integrasi Xendit QRIS Webhook & Checkout ACID',
          aiPercentage: 65,
          indicator: 'xendit-webhook.php memvalidasi callback token via hash_equals dan melakukan SELECT ... FOR UPDATE dalam mysqli_begin_transaction().',
          whatAiDid: 'Membantu boilerplate Xendit HTTP request dan penanganan state SUCCEEDED/FAILED/EXPIRED/CANCELED.'
        },
        {
          feature: 'Backoffice ERP: Rak Gudang, Supplier, PO, Laporan PDF & Log Audit',
          aiPercentage: 68,
          indicator: 'Modul lengkap mencakup admin/lokasi/, admin/supplier/, admin/pembelian/, admin/laporan/export_pdf.php, hak_akses.php, & admin_log_aktivitas.',
          whatAiDid: 'Menyusun template tabel ERP, grafik omzet multi-periode, dan generator laporan DomPDF.'
        }
      ],
      dosenAdvice: 'Kualitas rekayasa ERP kalian sangat mengesankan—mulai dari Xendit QRIS webhook dengan FOR UPDATE, Lokasi Rak gudang, PO Supplier, hingga Admin Log Aktivitas sudah bertaraf industri. Untuk menyempurnakan nilai menuju puncak saat sidang nanti: lengkapi halaman Syarat & Ketentuan, Kebijakan Privasi, Blog/Info ATK, modul pengajuan Retur (RMA), serta pastikan aset gambar katalog dimuat cepat di hosting subhub.tr.',
      homeworkScope: [
        {
          topic: 'Webhook Xendit QRIS Idempoten & Rollback Stok Varian',
          description: 'Kuasai alur xendit-webhook.php dari verifikasi HTTP_X_CALLBACK_TOKEN hingga pemulihan stok produk_varian ketika status FAILED/EXPIRED/CANCELED.',
          guidingQuestions: 'Mengapa xendit-webhook.php mengunci baris pembayaran memakai SELECT ... FOR UPDATE dan mengecek $oldStatus === PENDING sebelum memulihkan stok?'
        },
        {
          topic: 'Alur Purchase Order (PO), Lokasi Rak & Penambahan Slide 1 Legal',
          description: 'Pahami sinkronisasi stok masuk dari admin/pembelian/tambah.php ke tabel produk/produk_varian dan tambahkan halaman Syarat & Ketentuan, Privasi, serta RMA Retur.',
          guidingQuestions: 'Bagaimana sistem mencatat jejak aktivitas administrator pada tabel admin_log_aktivitas saat mengubah stok atau status pesanan?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi e-commerce ERP "UMKM ATK & Alat Jahit Ranita Jaya" karya Kelompok 7 Kelas R5C meraih nilai tinggi 83 / 100 (Grade B+ — 30 Tuntas, 6 Sebagian, 4 Belum Ada). Sistem ini menonjol lewat arsitektur 25 tabel MySQL yang sangat komprehensif: manajemen varian + lokasi rak gudang, Purchase Order ke supplier, integrasi Payment Gateway Xendit QRIS dengan webhook transaksi ACID (FOR UPDATE + rollback stok otomatis), ekspor laporan PDF (DomPDF), antrean Customer Service live, serta Audit Log Admin. Skor tertahan di batas atas B+ (83) semata karena ketiadaan halaman Blog, Syarat & Ketentuan, Kebijakan Privasi, modul RMA Retur, serta model pengambilan Pickup-only tanpa ongkir kurir.',
      businessModelEvaluation: 'Sangat relevan untuk UMKM toko alat tulis & perlengkapan jahit dengan katalog ratusan variasi (mis. jarum/isi stapler per ukuran/tipe), penempatan rak fisik toko, serta model beli & ambil langsung di toko (Pickup) dengan bayar QRIS instan.',
      technicalArchitectureEvaluation: 'Praktik rekayasa perangkat lunak PHP Native sangat baik: mysqli_prepare konsisten, password_hash, CSRF token hash_equals pada mutasi profil & pembelian, mysqli_begin_transaction di PO/Stok/Xendit Webhook, DomPDF via Composer, serta RBAC Owner/Admin & Audit Log. Catatan teknis kecil berupa stabilitas cold-start subhub.tr (sempat 502 sesaat) & pemuatan awal beberapa gambar katalog.',
      strengths: [
        'Arsitektur Enterprise PHP Native + 25 Tabel MySQL lengkap: Multi-Varian, Multi-Rak (lokasi_rak), PO Pembelian, Supplier, Voucher, & Admin Log Aktivitas',
        'Integrasi pembayaran Xendit QRIS nyata lengkap dengan xendit-webhook.php (verifikasi token hash_equals, FOR UPDATE, idempotensi, & rollback stok otomatis)',
        'Keamanan kode solid (prepared statements, CSRF token, password_hash, SQL transactions, RBAC Owner/Admin) & laporan DomPDF (Penjualan, Pembelian, Stok, Produk Terlaris)',
        'Kedua akun uji (pelanggan@gmail.com & admin@gmail.com) terverifikasi aktif live beserta modul Live Chat CS & Pusat Bantuan'
      ],
      weaknesses: [
        'Belum tersedia halaman Blog/Artikel, Syarat & Ketentuan, Kebijakan Privasi, dan modul pengajuan Retur/Penukaran (RMA)',
        'Model pengiriman masih berfokus pada Pickup di Toko (belum memiliki kalkulator ongkir multi-ekspedisi & manajemen kurir)',
        'Stabilitas server hosting Hokas (subhub.tr) sempat menampilkan 502 Bad Gateway sesaat pada permintaan awal & beberapa gambar katalog lambat dimuat'
      ],
      finalVerdict: 'SANGAT BAIK — DITERIMA DENGAN GRADE B+ (ENTERPRISE BACKEND ERP & XENDIT QRIS)',
      recommendations: 'Kelompok 7 Kelas R5C dinyatakan lulus evaluasi KP dengan Grade B+ (83/100). Pertahankan kualitas arsitektur backend ERP ini; tambahkan halaman Syarat & Ketentuan, Kebijakan Privasi, Blog, & Retur (RMA) jika ingin menyempurnakan skor ke Grade A saat sidang.'
    }
  },

  // 6f. Kelas R5C - Kelompok 8 (UD Sri Tani Rejeki)
  {
    id: 'project-r5c-kelompok-8',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 8',
    studentName: 'Kelas R5C - Kelompok 8 (UD Sri Tani Rejeki: Kurnia, Syifa, Eqk Anna, Adelia)',
    studentNim: '202433500170 / 171 / 173 / 174',
    teamMembers: [
      { nim: '202433500170', name: 'Kurnia Eka Pratiwi' },
      { nim: '202433500171', name: 'Syifa Qathrunnada' },
      { nim: '202433500173', name: 'Eqk Anna Meylansa Puspita' },
      { nim: '202433500174', name: 'Adelia Fernanda Saputri' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2024 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada UD Sri Tani Rejeki',
    targetUrl: 'https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/',
    adminUrl: 'https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/admin/index.php',
    orderUrl: 'https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/products.php',
    portals: [
      { title: 'Storefront UD Sri Tani Rejeki', url: 'https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/', badge: 'InfinityFree SSL' },
      { title: 'Login Multi-Role', url: 'https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/login.php', badge: 'User & Admin Auth' },
      { title: 'Dashboard Admin ERP', url: 'https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/admin/index.php', badge: 'Admin ERP' }
    ],
    demoCredentials: {
      admin: { username: 'admin@sritani.com', password: 'admin123' },
      user: { username: 'adel@gmail.com', password: 'adel123' }
    },
    githubRepoUrl: 'https://github.com/callmenada/SriTaniRejeki.git',
    hostingPlatform: 'InfinityFree',
    framework: 'PHP Native (PDO), MySQL, HTML, CSS, JavaScript',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-8', 'UD Sri Tani Rejeki'),
    lecturerNotes: 'Audit Live 5 Desember 2026: Website UD Sri Tani Rejeki (2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/) tampil sangat bersih dan berjalan stabil dengan 0 gambar rusak (10/10 aset normal). Baik akun pelanggan (adel@gmail.com / adel123) maupun Admin (admin@sritani.com / admin123) berhasil login live. Versi live sudah dilengkapi Katalog Produk (12 item Benih/Pupuk/Polybag), Promo & Diskon, Blog & Berita, FAQ, Ulasan & Rating, Keranjang, Pesanan Saya (7 order live, Rp 430.000), Supplier Barang Masuk, Manajemen Stok, Laporan Penjualan, dan CMS Landing Page. Catatan perbaikan penting: (1) Repositori GitHub SriTaniRejeki hanya berisi arsip .zip versi lama (tidak di-commit sebagai source code terurai dan database.sql masih memuat MD5); (2) Modul Syarat & Ketentuan, Kebijakan Privasi, Wishlist, CRM, Analitik Pengunjung, dan RMA Retur belum tersedia.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 73,
      classification: 'Kombinasi AI & Pengembangan Inkremental Produk (73%)',
      summaryAnalysis: 'Website live UD Sri Tani Rejeki menunjukkan pengembangan lanjutan yang jauh lebih lengkap dibanding arsip .zip di repositori GitHub (penambahan modul Blog, FAQ, Promo, Ulasan, Supplier Barang Masuk, dan CMS Landing Page). PDO prepared statements dan transaksi SELECT ... FOR UPDATE diterapkan pada checkout. Namun kebiasaan mengunggah proyek ke GitHub dalam bentuk file .zip perlu diperbaiki agar riwayat kode versi terbaru dapat diaudit.',
      featureBreakdown: [
        {
          feature: 'Storefront Toko Pertanian Hijau Bersih (0 Broken Images)',
          aiPercentage: 75,
          indicator: 'Layout sidebar navigasi pelanggan yang rapi dengan 5 kategori produk pertanian dan banner promosi.',
          whatAiDid: 'Membantu menyusun stylesheet customer.css/products.css responsif serta struktur menu pelanggan.'
        },
        {
          feature: 'Checkout PDO Transaction & Dashboard Admin Live',
          aiPercentage: 71,
          indicator: 'Pemakaian PDO::beginTransaction() + SELECT stock FOR UPDATE di checkout.php dan ringkasan 7 pesanan nyata di Admin.',
          whatAiDid: 'Menghasilkan query PDO laporan dashboard, pengelolaan pesanan/stok, serta modul supplier barang masuk.'
        }
      ],
      dosenAdvice: 'Secara fungsionalitas inti di server live, toko pertanian kalian sudah bersih, gambar semua tampil, dan transaksi pelanggan benar-benar berjalan. Untuk naik ke Grade A pada sidang nanti: (1) Ekstrak dan push source code VERSI TERBARU ke GitHub (jangan upload file .zip, pastikan password admin sudah memakai password_hash bukan MD5); (2) Lengkapi halaman Syarat & Ketentuan, Kebijakan Privasi, Wishlist, serta modul CRM, Analitik, & Retur di panel Admin.',
      homeworkScope: [
        {
          topic: 'Praktik Git Proper (Source Code Terurai Tanpa .zip) & Keamanan Hashing',
          description: 'Commit langsung folder source code versi live + export SQL terbaru (tanpa MD5) ke GitHub agar version control & keamanan kode terverifikasi.',
          guidingQuestions: 'Mengapa repository GitHub sebaiknya berisi file source code langsung dibandingkan arsip .zip?'
        },
        {
          topic: 'Kelengkapan Slide 1 & Slide 4 (S&K, Privasi, Wishlist, CRM, Analitik, Retur)',
          description: 'Tambahkan halaman Wishlist pelanggan, Syarat & Ketentuan, Kebijakan Privasi, serta fitur CRM Leads & Grafik Analitik Pengunjung pada admin sidebar.',
          guidingQuestions: 'Bagaimana menambahkan tabel visitor_logs dan crm_interactions agar melengkapi panel laporan penjualan yang sudah ada?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi "UD Sri Tani Rejeki" karya Kelompok 8 Kelas R5C meraih nilai 74 / 100 (Grade B — 27 Tuntas, 7 Sebagian, 6 Belum Ada). Penampilan live di https://2015sritanirejeki.rf.gd/str/ud_sri_tani_rejeki/ sangat bersih dan bebas gambar rusak (10/10 normal), dengan login User & Admin aktif serta data transaksi nyata. Nilai tertahan karena repositori GitHub hanya mengunggah arsip .zip versi lama (yang SQL-nya masih memakai MD5) serta belum adanya Wishlist, S&K, Kebijakan Privasi, CRM, Analitik, dan RMA Retur.',
      businessModelEvaluation: 'Sangat sesuai untuk retail sarana produksi pertanian (benih, pupuk, pestisida, polybag) dengan opsi Pick Up di toko maupun pengiriman kurir JNE, ulasan pelanggan, dan pencatatan supplier barang masuk.',
      technicalArchitectureEvaluation: 'PHP Native PDO + MySQL berjalan lancar di InfinityFree dengan beginTransaction() & row locking FOR UPDATE pada checkout. Kekurangan utama terletak pada manajemen repositori GitHub (file .zip usang vs live server terbaru) dan masih adanya MD5 pada seed admin di archive SQL.',
      strengths: [
        'Tampilan antarmuka hijau pertanian sangat bersih, konsisten, dan 0 gambar rusak pada beranda live',
        'Kredensial demo Pelanggan (adel@gmail.com / adel123) dan Admin (admin@sritani.com / admin123) keduanya aktif dengan data order nyata',
        'Fitur live mencakup Promo, Blog & Berita, FAQ, Ulasan, Supplier Barang Masuk, Stok, & Laporan Penjualan'
      ],
      weaknesses: [
        'Repositori GitHub masih berisi file .zip versi lama (tidak terurai dalam commit Git) dan dump SQL di dalamnya memuat MD5',
        'Belum tersedia halaman Syarat & Ketentuan, Kebijakan Privasi, Wishlist pelanggan, maupun modul CRM, Analitik Pengunjung, & Retur Admin'
      ],
      finalVerdict: 'DITERIMA — GRADE B (BAIK, RAPIIKAN REPO GIT TANPA ZIP & LENGKAPI CRM/RMA)',
      recommendations: 'Unggah source code versi terbaru (hasil live InfinityFree) secara langsung ke GitHub tanpa kompresi .zip, pastikan seluruh password admin di DB memakai password_hash(), dan tambahkan Wishlist, S&K, Privasi, serta modul CRM & Analitik.'
    }
  },

  // 6g. Kelas R5C - Kelompok 9 (Apotek Premysis Medika)
  {
    id: 'project-r5c-kelompok-9',
    isGroup: true,
    groupType: 'Kerja Praktik (KP)',
    classGroup: 'Kelas R5C',
    groupNumber: 'Kelompok 9',
    studentName: 'Kelas R5C - Kelompok 9 (Apotek Premysis Medika: Dion, Laksamana, Ficrie, Davin)',
    studentNim: '202433500175 / 176 / 177 / 178',
    teamMembers: [
      { nim: '202433500175', name: 'Dion Tulus Fredo Marbun' },
      { nim: '202433500176', name: 'Laksamana Tan Malaka' },
      { nim: '202433500177', name: 'Muhammad Ficrie El Ghaznavy' },
      { nim: '202433500178', name: 'Davin Putra Subekti' }
    ],
    courseName: 'Kerja Praktik (KP)',
    prodi: 'Sistem Informasi',
    academicYear: '2026 / Semester 5',
    projectName: 'Perancangan Sistem Informasi E-Commerce Model ERP pada Apotek Premysis Medika',
    targetUrl: 'https://yon.page.gd/',
    adminUrl: 'https://yon.page.gd/admin',
    orderUrl: 'https://yon.page.gd/produk',
    portals: [
      { title: 'Storefront Apotek Premysis Medika', url: 'https://yon.page.gd/', badge: 'Laravel + React Live' },
      { title: 'Panel Admin ERP Apotek', url: 'https://yon.page.gd/admin', badge: 'Admin KPI' },
      { title: 'Panel Apoteker (Resep & Order)', url: 'https://yon.page.gd/admin/pesanan', badge: 'Pharmacist RBAC' }
    ],
    demoCredentials: {
      admin: { username: 'admin@apotek.test (Apoteker: apoteker@apotek.test / password)', password: 'password' },
      user: { username: 'percobaan@gmail.com', password: 'percobaan' }
    },
    githubRepoUrl: 'https://github.com/DionTulus/apotek',
    hostingPlatform: 'InfinityFree',
    framework: 'Laravel 12, React 19 + Inertia.js, TailwindCSS, MySQL, Biteship API, Midtrans Snap',
    evaluationDate: '2026-12-05',
    scores: generateGroupSpecificScores('project-r5c-kelompok-9', 'Apotek Premysis Medika'),
    lecturerNotes: 'Audit Live & Repo 5 Desember 2026: Apotek Premysis Medika merupakan salah satu proyek paling matang secara arsitektur perangkat lunak di angkatan ini (Laravel 12 + React 19 + Inertia.js + MySQL + Midtrans Snap + Biteship API + 81 Pest Feature Tests). Ketiga role RBAC terverifikasi aktif LIVE di InfinityFree (https://yon.page.gd/): Customer (percobaan@gmail.com), Apoteker (apoteker@apotek.test -> /admin/pesanan + 135 order, terblokir 403 di /admin), dan Admin (admin@apotek.test -> /admin KPI, antrean 42 pesanan, grafik Recharts). Seluruh 40 kriteria silabus plus domain khusus farmasi (Verifikasi Resep Dokter, Stok Batch/FEFO kedaluwarsa, Purchase Order Supplier, Retur & Refund, Jurnal Keuangan CSV, CRM Leads) terimplementasi. Satu-satunya temuan minor di hosting live InfinityFree adalah 10 gambar homepage (/logo_klinik2.png & /storage/products/...) gagal muat akibat symlink public/storage di shared hosting.',
    vulnerabilities: [],
    aiAudit: {
      overallPercentage: 65,
      classification: 'Arsitektur Enterprise Berbantuan AI & Uji Terotomatisasi Tinggi (65%)',
      summaryAnalysis: 'Repositori DionTulus/apotek memperlihatkan disiplin rekayasa modern: 30+ Model Eloquent, 12 Enum terketik (DrugClass, PrescriptionStatus, Role, PaymentStatus), Service Layer (CheckoutService, FinanceService, BiteshipService, PaymentService), Middleware RBAC ketat, 2FA + WebAuthn Passkeys, serta 81 automated feature tests (Pest PHP). AI berperan dalam akselerasi komponen UI React/Tailwind serta boilerplate webhook, namun integrasi domain apotek (resep & FEFO batch) dan coverage test menunjukkan penguasaan sistem yang sangat kuat.',
      featureBreakdown: [
        {
          feature: 'Storefront React 19 + Inertia.js, Upload Resep & Biteship',
          aiPercentage: 68,
          indicator: 'Antarmuka SPA React modern untuk katalog klasifikasi obat BPOM, multi-alamat ongkir Biteship, & Midtrans Snap.',
          whatAiDid: 'Membantu merangkai halaman TSX storefront (home, catalog, checkout, tracking, blog, faq, privacy).'
        },
        {
          feature: 'Service Layer Transaksional, FEFO Batch & RBAC 3 Role',
          aiPercentage: 62,
          indicator: 'Pemakaian DB::transaction + lockForUpdate di controller Purchase/Stock/Prescription/Webhook serta EnsureRole middleware.',
          whatAiDid: 'Membantu menyusun integrasi BiteshipWebhookController, MidtransWebhookController, & FinanceService.'
        },
        {
          feature: 'Automated Feature Testing Suite (tests/Feature/)',
          aiPercentage: 65,
          indicator: 'Terdapat suite uji CheckoutAndPaymentTest, BiteshipWebhookTest, AuthAndRoleTest, & StorefrontPagesTest.',
          whatAiDid: 'Membantu menghasilkan skenario test Pest/PHPUnit untuk menguji alur kritikal.'
        }
      ],
      dosenAdvice: 'Arsitektur Laravel + React Inertia + Biteship + Midtrans + 81 test ini luar biasa dan layak jadi standar rujukan. Sebelum sidang, pastikan kalian memperbaiki satu kekurangan visual di InfinityFree (symlink /storage/products & path /logo_klinik2.png agar gambar obat & logo tampil 100%) serta pelajari baik-baik cara kerja lockForUpdate di FEFO batch, Verifikasi Resep Apoteker, dan Service Layer karena penguji pasti mendalami alur kompleks tersebut.',
      homeworkScope: [
        {
          topic: 'Perbaikan Aset Gambar /storage Symlink di Shared Hosting InfinityFree',
          description: 'Salin atau serve file public/storage/products & logo_klinik2.png agar tidak broken di shared hosting yang membatasi symlink.',
          guidingQuestions: 'Mengapa php artisan storage:link sering bermasalah di shared hosting InfinityFree dan bagaimana fallback serving gambarnya?'
        },
        {
          topic: 'Alur Verifikasi Resep Apoteker, FEFO Batch & Pemulihan Stok Otomatis',
          description: 'Kuasai kode PrescriptionVerificationController dan CheckoutService untuk pemotongan batch kedaluwarsa serta rollback stok bila resep ditolak.',
          guidingQuestions: 'Bagaimana sistem mengembalikan stok batch obat bila Apoteker menekan tombol Reject pada resep pasien?'
        }
      ]
    },
    descriptiveEvaluation: {
      evaluator: 'Faik Bajsair, S.Kom., M.Kom.',
      prodi: 'Program Studi Sistem Informasi',
      academicRole: 'Dosen Penguji / Academic Quality Analyst',
      executiveSummary: 'Aplikasi "Apotek Premysis Medika" karya Kelompok 9 Kelas R5C meraih skor sangat tinggi 96 / 100 (Grade A — 37 Tuntas, 3 Sebagian, 0 Belum Ada). Dibangun dengan stack enterprise Laravel 12 + React 19 + Inertia.js + Midtrans Snap + Biteship + Pest Feature Tests, sistem ini terverifikasi aktif live untuk 3 peran berbeda (Customer, Apoteker, & Admin) pada https://yon.page.gd/. Satu-satunya pengurangan nilai adalah 10 gambar produk/logo di hosting InfinityFree yang perlu perbaikan symlink/path aset.',
      businessModelEvaluation: 'Pemodelan ERP Farmasi sangat komprehensif: memisahkan obat bebas vs obat wajib resep dokter (verifikasi Apoteker), pelacakan nomor batch & kedaluwarsa (FEFO), Purchase Order ke supplier PBF, pengiriman kurir Biteship, COD/Midtrans, retur & refund, hingga jurnal keuangan CSV.',
      technicalArchitectureEvaluation: 'Pola arsitektur Clean Service Layer + Enums + Policies + Fortify Auth (2FA & Passkeys) + DB::transaction with lockForUpdate + 81 Feature Tests merupakan kualitas terbaik di kelasnya. Di hosting InfinityFree (shared hosting), aset /storage/products/* dan /logo_klinik2.png belum terbaca (404/broken) sehingga perlu penyesuaian konfigurasi path publik.',
      strengths: [
        'Arsitektur teknologi modern & kokoh: Laravel 12, React 19 Inertia.js, TailwindCSS 4, Recharts, Fortify, Biteship API, Midtrans Snap, & 81 Feature Tests',
        'Integrasi RBAC 3 role teruji live di produksi: Customer, Apoteker (/admin/pesanan + 403 block pada /admin), dan Admin (/admin KPI)',
        'Kedalaman domain ERP farmasi tinggi: verifikasi resep apoteker, inventori FEFO per batch/expired, PO supplier, RMA, CRM leads, dan ekspor jurnal CSV',
        'Cakupan lengkap seluruh 40 kriteria Slide 1–6 tanpa satupun fitur missing'
      ],
      weaknesses: [
        'Pada deployment InfinityFree (https://yon.page.gd/), 10 gambar produk (/storage/products/...) dan /logo_klinik2.png gagal dimuat karena kendala path/symlink storage di shared hosting',
        'Tampilan admin KPI bulan berjalan menampilkan Rp 0 karena dataset order terbanyak tercatat pada akhir November 2026'
      ],
      finalVerdict: 'SANGAT MEMUASKAN — DITERIMA DENGAN GRADE A (ENTERPRISE ARCHITECTURE ERP)',
      recommendations: 'Kelompok 9 Kelas R5C dinyatakan lulus dengan Grade A (96/100). Segera salin aset gambar ke direktori publik yang dapat dibaca InfinityFree agar 100% thumbnail obat tampil saat presentasi sidang KP.'
    }
  }
];

export const INITIAL_PRESET_PROJECTS = RAW_PRESET_PROJECTS.map(p => ({
  ...p,
  aiAudit: p.aiAudit || generateDefaultAiAudit(p),
  descriptiveEvaluation: p.descriptiveEvaluation || generateDefaultDescriptiveEvaluation(p)
}));
