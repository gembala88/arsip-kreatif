
      /* ================================================================
         KONFIGURASI PEMASANGAN, diisi pemilik situs saat deploy.
         Lihat bagian "Panduan Pemasangan" (langkah 5 & 6) di halaman ini.
         INSTALLATION CONFIG, filled in by the site owner at deploy time.
         See the "Installation Guide" section (steps 5 & 6) on this page.
         ================================================================ */
      var CONFIG = {
        privyAppId: '',      // App ID dari dashboard Privy, kosongkan = login mode pratinjau
        walletAddress: '0xE4757A4002b9528d84fab739b6dC03261d11b5A5',   // Alamat wallet EVM penerimaan pembayaran crypto, kosongkan = placeholder tampil
        paymentGateway: ''   // 'midtrans' / 'xendit' setelah gateway terhubung via backend, kosongkan = metode non-crypto tampil "Segera hadir". API key gateway TIDAK PERNAH diisi di sini.
      };

      var LANG = 'id';

      var T = {
        id: {
          navCatalog:'Katalog Website', navPricing:'Paket File & Harga', navProducts:'Produk Digital',
          navAdv:'Keunggulan', navPay:'Pembayaran', navAccess:'Akses Saya', navGuide:'Panduan Pasang', navSecurity:'Keamanan', navFaq:'FAQ',
          navSignIn:'Masuk', navStart:'Pesan File',
          menuLabel:'Menu', navCats:'Kategori Desain', pickKicker:'Koleksi Desain per Kategori', modelsWord:'model',
          drawerNote:'<strong>Yang dijual di sini: file template website.</strong> Bukan makanan, bukan baju, bukan barang fisik. Foto pada contoh hanya isi tampilan template untuk jenis usaha tersebut.',
          sellNote:'<strong>Kami menjual file template website, bukan barang fisik.</strong> Foto makanan, pakaian, rumah, dan lainnya pada contoh adalah isi tampilan di dalam template untuk jenis usaha itu. Kategori Restaurant, misalnya, adalah template website untuk usaha restoran, bukan makanan yang dijual.',
          tplPill:'Template Website · File Digital',
          dMp:'Banyak penjual, panel seller & admin', dCp:'Profil, layanan, studi kasus', dLp:'Halaman promosi satu fokus', dFs:'Katalog, lookbook, checkout', dRt:'Menu digital, reservasi, pesan antar', dCl:'Booking dokter & janji temu', dPr:'Listing, agen, simulasi KPR', dPf:'Galeri karya & studi kasus', dDi:'RSVP, amplop digital, galeri acara', dDb:'Panel admin, grafik, data', dBl:'Artikel, kategori, newsletter', dEd:'Katalog kursus, instruktur, harga, daftar', dNw:'Berita utama, ticker, banyak seksi', dAg:'Studi kasus, layanan, paket harga',
          authPoint1:'Login Google dan wallet Privy otomatis masih segera hadir, belum aktif.',
          authPoint2:'Login wallet EVM juga segera hadir, belum bisa dihubungkan dari halaman ini.',
          authPoint3:'Setelah login dan verifikasi on-chain aktif, file yang sudah Anda beli tercatat di bagian Akses Saya. Saat ini file dikirim bersama paket setelah pembayaran terkonfirmasi.',
          ptMp:'Website Marketplace', ptCp:'Website Company Profile', ptLp:'Website Landing Page', ptFs:'Website Fashion', ptRt:'Website Restoran', ptCl:'Website Klinik', ptPr:'Website Properti', ptPf:'Website Portofolio', ptDi:'Website Undangan Digital', ptDb:'Website Dashboard', ptBl:'Website Blog', ptSs:'Website SaaS', ptTv:'Website Travel', ptEd:'Website Kursus', ptNw:'Website Berita', ptAg:'Website Agensi',
          bbHome:'Beranda', bbCategory:'Kategori',
          tplNote:'Yang dijual file desain website, bukan makanan atau barang. Kamu dapat file lengkap yang siap dipasang.',
          buyStepsTitle:'Cara beli dalam 3 langkah',
          buyStep1:'Pesan lewat formulir Pesan File. Login Google, wallet Privy, dan wallet EVM masih segera hadir.',
          buyStep2:'Pilih file yang Anda mau, bayar dengan crypto, lalu kirim hash transaksi bersama pesanan Anda.',
          buyStep3:'Setelah pembayaran terkonfirmasi, file dikirim bersama paket pesanan Anda. Unduh langsung dari halaman ini belum tersedia.',
          egLabel:'Contoh tampilan', packTitle:'Yang kamu dapat',
          advKicker:'Keunggulan Kami', advTitle:'Kenapa file website dari ARSIP KREATIF',
          advLead:'Klik tiap keunggulan untuk melihat buktinya di mockup. Ini yang kamu dapatkan di setiap file, di semua 16 kategori.',
          advUrl:'contoh.arsipkreatif/keunggulan', pointsTitle:'Poin unggulan desain ini',
          previewBtn:'Lihat Tampilan Penuh & Isi Desain', tapImgHint:'Ketuk gambar untuk tampilan penuh', pvPhotoTitle:'Foto tampilan ukuran penuh', pvTitle:'Tampilan penuh',
          pvMapTitle:'Peta isi website ini — semua slide, halaman, dan panelnya',
          pvMapNote:'Ketuk nomor slide untuk melompat ke tampilannya. Semua yang ada di dalam file desain ini ditampilkan satu per satu di bawah, dari halaman pembeli sampai panel admin.',
          pvSlide:'Slide', pvHome:'Beranda', pvSamples:'Contoh produk & isi tampilan',
          pvTagPage:'Halaman pembeli', pvTagPanel:'Panel', pvTagSample:'Contoh isi', pvTagAdv:'Keunggulan',
          pvStatus:['Aktif','Selesai','Menunggu'],
          pvSamplesData:{
            mp:['Sneakers lari ringan','Tas selempang kulit','Kopi arabika 200 g','Kaos polos premium'],
            cp:['Studi kasus: renovasi kantor pusat','Layanan konsultasi & pendampingan','Studi kasus: pembangunan gudang','Layanan audit & kepatuhan'],
            lp:['Paket Starter','Paket Tumbuh','Paket Bisnis','Paket Enterprise'],
            fs:['Kemeja linen pria','Gaun midi floral','Sneakers putih klasik','Tas tangan anyaman'],
            rt:['Nasi goreng spesial','Ayam bakar madu','Es teh tarik','Puding karamel'],
            cl:['Konsultasi dokter umum','Pemeriksaan & perawatan gigi','Fisioterapi & rehabilitasi','Konsultasi anak'],
            pr:['Rumah 2 lantai di kawasan asri','Apartemen studio pusat kota','Tanah kavling siap bangun','Villa tepi pantai'],
            pf:['Identitas brand untuk kafe','Aplikasi keuangan mobile','Kemasan produk perawatan kulit','Situs perusahaan logistik'],
            di:['Momen lamaran','Sesi foto pre-wedding','Hari acara','Resepsi & pesta'],
            db:['Modul penjualan','Modul inventaris','Modul laporan','Modul pengguna & peran'],
            bl:['Artikel utama minggu ini','Panduan praktis untuk pemula','Wawancara tokoh','Review & rekomendasi'],
            ss:['Modul inti produk','Modul laporan & analitik','Modul integrasi','Modul penagihan'],
            tv:['Paket wisata 3 hari 2 malam','Tur kota sehari penuh','Paket bulan madu','Sewa unit & armada'],
            ed:['Kelas bahasa untuk pemula','Kelas coding dari nol','Kelas desain grafis','Kelas bisnis & marketing'],
            nw:['Berita utama hari ini','Liputan khusus redaksi','Cerita dari daerah','Opini & analisis'],
            ag:['Studi kasus: rebranding retail','Studi kasus: kampanye digital','Studi kasus: situs e-commerce','Studi kasus: konten media sosial']
          },
          svSearch:{ mp:'Cari produk, merek, atau toko…', fs:'Cari koleksi, ukuran, atau warna…', rt:'Cari menu favoritmu…', cl:'Cari dokter atau layanan…', pr:'Cari properti di kotamu…', tv:'Cari destinasi atau hotel…', ed:'Cari kelas atau mentor…', bl:'Cari artikel…', nw:'Cari berita hari ini…', cp:'Cari layanan perusahaan…', ag:'Cari studi kasus…', pf:'Cari karya…', lp:'Cari paket yang cocok…', ss:'Cari fitur produk…', db:'Cari modul…', di:'Cari momen acara…' },
          svPopular:'Paling dicari', svMenuTop:'Menu andalan', svToday:'Jadwal hari ini', svFeatured:'Pilihan unggulan', svLatest:'Terbaru minggu ini', svFrom:'Mulai', svNight:'/malam', svSold:'terjual', svLearners:'peserta', svOpen:'Buka', svBook:'Booking',
          advItems:[
            { t:'Lengkap sampai ke dalam, bukan cuma halaman depan', d:'Setiap desain punya struktur utuh: halaman produk, keranjang, checkout, sampai panel admin mandiri.', rows:['Halaman depan + halaman isi yang lengkap','Alur belanja / booking sampai selesai','Panel admin mandiri untuk mengelola konten'], stat:'Struktur lengkap per desain' },
            { t:'Sudah diuji satu per satu sebelum dijual', d:'Tampilan diperiksa, tautan dan tombol dicoba, tata letak dicek di ponsel dan desktop, dan isi paket dicocokkan dengan daftar isinya.', rows:['Tampilan & tata letak di ponsel + desktop','Semua tautan dan tombol dicoba','Isi paket dicocokkan dengan daftar isi'], stat:'Lolos uji = tampil di katalog' },
            { t:'File sumber 100% diserahkan ke kamu', d:'Satu folder utama berisi file coding lengkap (HTML, CSS, JS) dan folder aset yang dinamai jelas per bagian halaman.', rows:['File HTML, CSS, JS siap unggah ke hosting','Aset gambar & ikon terorganisir per bagian','Tanpa file tambahan yang membingungkan'], stat:'100% file sumber' },
            { t:'Siap pasang sendiri, panduan bahasa Indonesia', d:'Panduan singkat langkah demi langkah: membuka file, mengganti teks dan gambar, lalu mengunggah, tanpa harus menghubungi kami.', rows:['Panduan membuka & mengedit file','Cara mengganti teks dan gambar','Langkah mengunggah sampai tayang'], stat:'Panduan langkah demi langkah' }
          ],
          packItems:['Satu folder utama berisi file coding lengkap (HTML, CSS, JS), siap unggah ke hosting','Folder aset gambar dan ikon, dinamai jelas per bagian halaman','Panduan singkat berbahasa Indonesia: cara membuka file, mengganti teks dan gambar, lalu mengunggah','File lisensi penggunaan','Tanpa file tambahan yang membingungkan, semua isi folder langsung terpakai'],
          heroKicker:'Website & Produk Digital',
          heroTitle:'Website yang terlihat <span class="accent-i">mahal,</span><br />dibangun untuk menjual.',
          heroLead:'ARSIP KREATIF menjual file desain website untuk semua kategori bisnis. Isinya file UX/UI lengkap, mockup tampilan beserta seluruh isinya, dari marketplace sampai undangan digital, plus file mentah siap pakai untuk tim dan agen AI Anda. Kami jual file saja: bukan jasa, bukan hosting, bukan pembuatan custom. Pembayaran hanya dengan crypto dari wallet Anda sendiri. Login dan verifikasi on-chain masih segera hadir dan belum aktif, jadi pesan lewat formulir Pesan File, lalu file Anda terima bersama paket setelah pembayaran terkonfirmasi.',
          heroFileNote:'<strong>Yang kamu beli adalah file digital.</strong> File saja, bukan jasa hosting dan bukan pembuatan website custom. Kamu membeli file desainnya, lalu kamu pasang sendiri mengikuti panduan. File dikirim bersama paket setelah pembayaran crypto kamu terkonfirmasi.',
          heroCta1:'Lihat Katalog Desain', heroCta2:'Cara Pemasangan',
          stat1:'kategori desain website', stat2:'lini produk dalam satu studio', stat3:'file sumber diserahkan ke klien',
          heroTag:'Contoh tampilan: <em>Landing Page Premium</em>',
          catKicker:'Katalog Website', catTitle:'Pilih kategori, lihat contoh tampilannya',
          catLead:'Setiap kategori tersedia dalam beberapa versi gaya. Klik detail untuk membandingkan versi dan melihat isi file-nya secara lengkap sebelum membeli. Yang dijual di sini adalah file digital, file desainnya yang Anda beli, bukan jasa pembuatan dan bukan hosting.',
          chipAll:'Semua', chipBiz:'Bisnis', chipCreative:'Kreatif & Konten', chipService:'Layanan & Booking',
          catNote:'Semua tampilan di katalog ini adalah contoh desain orisinal ARSIP KREATIF untuk menunjukkan gaya dan struktur tiap kategori, bukan proyek klien. Foto pada contoh bersifat ilustrasi suasana kategori.',
          catDepth:'Setiap desain bukan cuma halaman depan: strukturnya lengkap sampai ke dalam, halaman produk, keranjang, checkout, sampai panel admin mandiri, dan struktur lengkapnya bisa Anda periksa di detail tiap kategori sebelum membeli. Target koleksi kami 20 desain per kategori; yang tampil di katalog hanya desain yang sudah selesai dan lolos uji.',
          mpKicker:'Koleksi Website Marketplace', mpTitle:'20 desain Website Marketplace, selesai & teruji',
          mpLead:'Kategori marketplace adalah kategori pertama yang koleksinya lengkap: 20 desain dengan niche dan gaya visual yang berbeda-beda. Klik kartu mana pun untuk membuka detail lengkapnya, struktur sisi pembeli, panel seller, panel admin, dan varian gayanya.',
          mpNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          mpCount:'20 desain selesai', mpViewAll:'Lihat semua 20 desain', mpDesign:'Desain', mpFirstNiche:'Marketplace Umum Multi Vendor',
          cpKicker:'Koleksi Website Company Profile', cpTitle:'20 desain Website Company Profile, selesai & teruji',
          cpLead:'Kategori company profile kini lengkap juga: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari firma hukum sampai operator wisata. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman publik, panel admin, dan varian gayanya.',
          cpNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          cpCount:'20 desain selesai', cpViewAll:'Lihat semua 20 desain', cpFirstNiche:'Company Profile Korporat',
          cpPublicTitle:'Halaman Publik', cpAdminTitle:'Panel Admin Perusahaan',
          structCpPublic:['Beranda (hero, ringkasan layanan, klien, CTA)','Tentang perusahaan (sejarah, visi & misi, nilai, tim & pimpinan)','Layanan: satu halaman per layanan (detail, proses, harga mulai)','Studi kasus & proyek (daftar proyek + halaman detail per proyek)','Blog & wawasan (daftar artikel + halaman artikel)','FAQ perusahaan','Kontak (formulir, peta, cabang, jam operasional)'],
          structCpAdmin:['Dashboard ringkasan perusahaan','Kelola inquiry & permintaan penawaran masuk','Kelola layanan & halaman layanan','Kelola studi kasus & proyek','Kelola artikel blog','Pesan kontak masuk','Pengaturan perusahaan (profil, logo, kontak, SEO dasar)'],
          lpKicker:'Koleksi Website Landing Page', lpTitle:'20 desain Website Landing Page, selesai & teruji',
          lpLead:'Kategori landing page juga sudah lengkap: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari SaaS analitik sampai peluncuran marketplace. Klik kartu mana pun untuk membuka detail lengkapnya, urutan seksi halaman, panel editor dan analitik, dan varian gayanya.',
          lpNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          lpCount:'20 desain selesai', lpViewAll:'Lihat semua 20 desain', lpFirstNiche:'Landing Page Premium',
          fsKicker:'Koleksi Website Fashion', fsTitle:'20 desain Website Fashion, selesai & teruji',
          fsLead:'Kategori fashion store kini lengkap juga: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari fashion wanita elegan sampai seragam kerja. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman toko, panel admin toko, dan varian gayanya.',
          fsNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          fsCount:'20 desain selesai', fsViewAll:'Lihat semua 20 desain', fsFirstNiche:'Toko Fashion Umum',
          fsFrontTitle:'Halaman Toko', fsAdminTitle:'Panel Admin Toko',
          structFsFront:['Beranda toko (hero koleksi terbaru, kategori unggulan, produk pilihan)','Halaman kategori (wanita, pria, anak, sepatu, aksesori)','Listing produk dengan filter ukuran, warna, harga, dan bahan','Detail produk (galeri foto, pilihan ukuran dan warna, panduan ukuran, ulasan)','Lookbook dan koleksi musiman','Keranjang belanja','Checkout singkat (boleh checkout tamu, pembayaran crypto)','Konfirmasi pesanan dan pelacakan pengiriman','Akun pembeli dan riwayat pesanan'],
          structFsAdmin:['Dashboard penjualan (omzet, pesanan hari ini, produk terlaris)','Pesanan (daftar, status, pengiriman, pengembalian)','Produk dan stok (varian ukuran dan warna, stok per gudang)','Pelanggan (data pembeli, riwayat belanja, grup pelanggan)','Kupon dan promo (kode diskon, flash sale, gratis ongkir)','Laporan (penjualan, produk, pelanggan, ekspor CSV)','Pengaturan toko (profil, pembayaran crypto, ongkir, pajak)'],
          rtKicker:'Koleksi Website Restoran', rtTitle:'20 desain Website Restoran, selesai & teruji',
          rtLead:'Kategori restaurant juga sudah lengkap: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari fine dining sampai food truck. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman restoran, panel admin restoran lengkap dengan POS kasir, dan varian gayanya.',
          rtNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          rtCount:'20 desain selesai', rtViewAll:'Lihat semua 20 desain', rtFirstNiche:'Restoran dan Kuliner Umum',
          rtFrontTitle:'Halaman Restoran', rtAdminTitle:'Panel Admin Restoran',
          structRtFront:['Beranda (hero, jam buka, alamat, tombol booking meja)','Menu teks per seksi (pembuka, utama, penutup, minuman, paket)','Booking dan pemesanan (reservasi meja, pesan antar, ambil di tempat)','Tentang chef dan dapur (profil chef, cerita dapur, bahan lokal)','Private dining dan event (paket acara, kapasitas ruangan, permintaan khusus)','Galeri (interior, hidangan, suasana)','Kontak (peta, jam operasional, telepon, formulir)'],
          structRtAdmin:['POS kasir (pesanan dine in, pembayaran crypto, struk)','Pesanan (dapur, antar, ambil di tempat, status real time)','Reservasi dan kalender (booking meja, daftar tunggu, acara)','Meja (denah ruangan, status meja, gabung meja)','Menu dan kategori (harga, foto, ketersediaan, paket)','Dapur (antrean masak, stok bahan kritis, waktu saji)','Pelanggan (riwayat kunjungan, preferensi, program loyalitas)','Staf (jadwal shift, peran kasir, dapur, pelayan)','Inventaris (stok bahan, pemasok, opname)','Pembayaran (metode crypto, rekonsiliasi, pengembalian)','Laporan (penjualan, menu terlaris, jam ramai)','Kupon (kode promo, voucher, diskon member)','Pengaturan restoran (profil, jam buka, pajak, layanan)'],
          clKicker:'Koleksi Website Klinik', clTitle:'20 desain Website Klinik, selesai & teruji',
          clLead:'Kategori clinic kini lengkap juga: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari klinik umum sampai telemedicine. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman klinik, panel admin klinik, dan varian gayanya.',
          clNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          clCount:'20 desain selesai', clViewAll:'Lihat semua 20 desain', clFirstNiche:'Klinik dan Kesehatan Umum',
          clFrontTitle:'Halaman Klinik', clAdminTitle:'Panel Admin Klinik',
          structClFront:['Beranda (spesialisasi, lokasi, jam praktik, CTA janji temu)','Profil dokter (foto, spesialisasi, jadwal praktik per dokter)','Layanan: satu halaman per layanan (detail tindakan, persiapan, tarif)','Janji temu (form pintar: pilih layanan, dokter, tanggal, dan jam)','Info pasien (alur kunjungan, syarat berkas, pembayaran crypto)','Lokasi dan kontak (peta, alamat, telepon, formulir pesan)','Privasi (kebijakan data pasien dan rekam medis)','Blog edukasi (artikel kesehatan per kategori)'],
          structClAdmin:['Permintaan janji temu (daftar masuk dengan status: menunggu, terkonfirmasi, selesai, batal)','Jadwal dokter (kalender praktik, cuti, jam tambahan)','Daftar pasien (data pasien dan riwayat kunjungan)','Layanan (kelola layanan, tarif, durasi tindakan)','Artikel (tulis dan terbitkan artikel edukasi)','Pesan (pesan masuk dari formulir kontak)','Pengaturan klinik (profil, jam operasional, lokasi, pembayaran crypto)'],
          prKicker:'Koleksi Website Properti', prTitle:'20 desain Website Properti, selesai & teruji',
          prLead:'Kategori property juga sudah lengkap: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari rumah subsidi sampai villa Bali. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman properti, panel mandiri empat peran, dan varian gayanya.',
          prNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          prCount:'20 desain selesai', prViewAll:'Lihat semua 20 desain', prFirstNiche:'Properti dan Real Estate Umum',
          prFrontTitle:'Halaman Properti', prAdminTitle:'Panel Admin Platform', prAgentTitle:'Panel Agen', prOwnerTitle:'Panel Owner', prBuyerTitle:'Panel Buyer',
          structPrFront:['Beranda (hero pencarian beli, sewa, dan komersial)','Kategori properti (rumah, apartemen, tanah, komersial, villa)','Properti unggulan (pilihan editor dan listing terbaru)','Lokasi populer (kota dan kawasan favorit)','Agen unggulan (agen terverifikasi dengan rating)','Pencarian dan listing (filter harga, tipe, kamar, luas, lokasi)','Detail properti (galeri foto, denah, spesifikasi, kalkulator KPR)','Profil agen dan agensi (portofolio listing dan kontak agen)','Panduan area (profil kawasan, fasilitas, kisaran harga)','Valuasi rumah (estimasi harga dari data pembanding)','Open house (jadwal kunjungan dan pendaftaran)','Blog (tips membeli, menjual, dan investasi properti)'],
          structPrAdmin:['Dashboard platform (total listing, pengguna, transaksi)','Kelola listing (moderasi, unggulan, arsip)','Kelola pengguna dan peran (admin, agen, owner, buyer)','Kelola agen dan agensi (verifikasi dan lisensi)','Laporan platform (aktivitas, listing terlaris, kawasan populer)','Pengaturan platform (kategori, biaya, pembayaran crypto)'],
          structPrAgent:['Dashboard agen (listing aktif dan leads masuk)','Kelola listing sendiri (tambah, ubah, foto, status)','Leads dan jadwal survei (prospek, tindak lanjut, kunjungan)','Komisi (riwayat komisi dan status pembayaran)','Profil agen (foto, lisensi, area kerja)'],
          structPrOwner:['Dashboard owner (properti milik sendiri)','Titip jual dan sewa (ajukan properti dan status tayang)','Penawaran masuk (daftar penawaran dari buyer)','Dokumen properti (sertifikat, IMB, arsip digital)','Laporan performa listing (dilihat, disimpan, dihubungi)'],
          structPrBuyer:['Dashboard buyer (pencarian tersimpan)','Favorit (properti disimpan dan perbandingan)','Riwayat survei (jadwal kunjungan dan hasilnya)','Simulasi KPR tersimpan (skenario cicilan per properti)','Penawaran saya (status penawaran yang diajukan)'],
          pfKicker:'Koleksi Website Portofolio', pfTitle:'20 desain Website Portofolio, selesai & teruji',
          pfLead:'Kategori portofolio kini lengkap juga: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari fotografer sampai studio kreatif. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman portofolio, panel admin portofolio, dan varian gayanya.',
          pfNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          pfCount:'20 desain selesai', pfViewAll:'Lihat semua 20 desain', pfFirstNiche:'Portofolio Kreatif Umum',
          pfFrontTitle:'Halaman Portofolio', pfAdminTitle:'Panel Admin Portofolio',
          structPfFront:['Beranda (nama dan spesialisasi besar, 3 sampai 6 karya terbaik langsung tampil di layar pertama)','Indeks karya (semua proyek dengan filter per tipe karya)','Studi kasus per proyek (tantangan, proses, dan hasil terukur per proyek)','Tentang (profil, keahlian, alat kerja, dan pengalaman)','Kontak (formulir pesan, email, dan tautan media sosial)'],
          structPfAdmin:['Daftar proyek (tambah, ubah, urutkan, dan arsipkan proyek)','Studi kasus (tulis studi kasus dan angka hasil per proyek)','Halaman tentang (profil, foto, dan daftar keahlian)','Pesan masuk (pesan dari formulir kontak)','Pengaturan (profil tampil, domain, dan SEO dasar)'],
          diKicker:'Koleksi Website Undangan Digital', diTitle:'20 desain Website Undangan Digital, selesai & teruji',
          diLead:'Kategori undangan digital juga sudah lengkap: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari pernikahan adat Jawa sampai baby shower. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halaman undangan, panel admin undangan, dan varian gayanya.',
          diNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          diCount:'20 desain selesai', diViewAll:'Lihat semua 20 desain', diFirstNiche:'Undangan Pernikahan Umum',
          diFrontTitle:'Halaman Undangan', diAdminTitle:'Panel Admin Undangan',
          structDiFront:['Hero (nama yang merayakan dan tanggal acara, dengan hitung mundur)','Blok esensial (jam acara, alamat lengkap, dress code, dan tombol peta)','Jadwal acara (susunan acara per sesi dari awal sampai selesai)','Profil dan cerita (profil yang merayakan dan cerita perjalanan, bila ada)','Galeri foto (foto terbaik untuk dibagikan ke tamu)','Travel dan menginap (rute, parkir, dan rekomendasi penginapan terdekat)','RSVP (konfirmasi kehadiran dengan batas waktu yang jelas)','Buku ucapan (ucapan dan doa dari tamu)','Amplop digital (kirim hadiah lewat crypto atau sesuai petunjuk acara)','FAQ (pertanyaan yang sering ditanya tamu)'],
          structDiAdmin:['Daftar tamu (tambah tamu, grup tamu, dan tautan personal per tamu)','RSVP masuk (daftar konfirmasi hadir dan jumlah tamu pendamping)','Ucapan (moderasi ucapan dan doa dari tamu)','Pengaturan acara (tanggal, lokasi, dress code, dan batas RSVP)'],
          dbKicker:'Koleksi Website Dashboard', dbTitle:'20 desain Website Dashboard, selesai & teruji',
          dbLead:'Kategori dashboard kini lengkap juga: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari analitik penjualan sampai metrik SaaS. Klik kartu mana pun untuk membuka detail lengkapnya, struktur app shell, data dan grafik, pengaturan, halaman auth, dan varian gayanya.',
          dbNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          dbCount:'20 desain selesai', dbViewAll:'Lihat semua 20 desain', dbFirstNiche:'Dashboard & Aplikasi Web Umum',
          dbFirstAlt:'Monitor menampilkan dashboard analitik dengan grafik dan kartu KPI di meja kerja',
          dbShellTitle:'App Shell & Modul', dbDataTitle:'Data, KPI & Grafik', dbSystemTitle:'Pengaturan & Aktivitas', dbAuthTitle:'Auth & Halaman Status',
          structDbShell:['App shell: sidebar navigasi yang bisa diciutkan dan topbar berisi pencarian global, tombol buat baru, notifikasi, dan menu profil','Beranda panel: ringkasan modul utama sesuai niche desain, siap dibuka dari sidebar','Navigasi modul lengkap per niche dengan ikon, label, dan badge jumlah data','Breadcrumb dan judul halaman yang konsisten di semua layar','Mode gelap dan terang untuk seluruh panel, mengikuti tema varian yang dipilih'],
          structDbData:['KPI tile: angka utama, persentase tren naik atau turun, dan sparkline 7 hari terakhir','Grafik utama: garis, batang, dan donat dengan pemilih rentang tanggal dan perbandingan periode','Grafik pendukung per modul: funnel, target vs realisasi, dan aktivitas per jam','Tabel data: pencarian, filter per kolom, urutkan, pilihan jumlah baris, dan pagination','Badge status berwarna di tabel dan daftar (aktif, menunggu, selesai, gagal, arsip)','Indikator live: titik status real time dan label waktu terakhir diperbarui','Ekspor laporan ke CSV dan PDF dari setiap halaman data'],
          structDbSystem:['Pengaturan per tab: profil dan workspace, tim dan peran, notifikasi, keamanan, integrasi, dan penagihan','Manajemen pengguna dan hak akses per peran (admin, manajer, staf, penonton)','Activity log: riwayat aktivitas semua pengguna dengan filter waktu, aktor, dan jenis aksi','Pengaturan tampilan: tema panel, kepadatan tabel, dan bahasa antarmuka'],
          structDbAuth:['Login (email dan kata sandi, opsi ingat saya, tautan lupa kata sandi)','Register (daftar akun baru dan terima undangan tim)','Lupa kata sandi (formulir email dan halaman atur ulang kata sandi)','Halaman status: 404 tidak ditemukan, 403 tanpa akses, dan halaman error umum'],
          blKicker:'Koleksi Website Blog', blTitle:'20 desain Website Blog, selesai & teruji',
          blLead:'Kategori blog melengkapi koleksinya: 20 desain dengan niche dan gaya visual yang berbeda-beda, dari blog teknologi sampai blog sejarah. Klik kartu mana pun untuk membuka detail lengkapnya, struktur sisi pembaca, panel admin blog, dan varian gayanya.',
          blNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          blCount:'20 desain selesai', blViewAll:'Lihat semua 20 desain', blFirstNiche:'Blog & Majalah Online Umum', ssCount:'20 desain selesai', ssViewAll:'Lihat semua 20 desain', tvCount:'20 desain selesai', tvViewAll:'Lihat semua 20 desain',
          blFrontTitle:'Sisi Pembaca', blAdminTitle:'Panel Admin Blog',
          structBlFront:['Beranda: janji topik blog, artikel unggulan besar, dan daftar artikel terbaru','Halaman kategori: semua artikel per kategori dengan sampul, ringkasan, dan pagination','Halaman artikel: kolom baca yang nyaman, daftar isi otomatis, info penulis, artikel terkait, dan tombol bagikan','Halaman penulis: profil penulis, spesialisasi, dan semua artikelnya','Arsip dan tag: arsip artikel per bulan dan halaman per tag','Pencarian: cari artikel dengan saran langsung saat mengetik','Newsletter signup: formulir langganan di beranda, sidebar artikel, dan akhir artikel','Tentang: cerita blog, janji editorial, dan profil tim penulis','Kontak: formulir pesan, alamat redaksi, dan tautan media sosial'],
          structBlAdmin:['Tulis dan ubah artikel: editor blok, draf, jadwal terbit, pratinjau, dan pengaturan SEO per artikel','Kategori dan tag: tambah, ubah, dan hitung artikel per kategori dan tag','Komentar dan moderasi: setujui, balas, sembunyikan, dan tandai spam','Subscriber newsletter: daftar pelanggan, status langganan, dan ekspor CSV','Statistik baca: artikel terpopuler, sumber trafik, dan tren pembaca per hari','Pengaturan blog: judul, logo, menu navigasi, halaman statis, dan SEO dasar'],
          ssKicker:'Koleksi Website SaaS', ssTitle:'20 desain Website SaaS, selesai & teruji',
          ssLead:'Kategori SaaS dan startup berisi 20 desain situs SaaS lengkap multi halaman, bukan landing page satu halaman: ada halaman fitur, harga, dokumentasi, blog, dan preview dashboard. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halamannya sampai panel admin mandiri, dan varian gayanya.',
          ssNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          ssFirstNiche:'SaaS Analitik Data',
          heroLine:'File digital desain website siap pakai, 16 kategori, 320 desain.',
          cardSub:'20 halaman, File HTML + aset, Sudah diuji',
          modalTestiTitle:'Testimoni klien',
          modalTestiNote:'Video testimoni asli dari klien akan tampil di sini begitu kami terima. Kami tidak menampilkan testimoni rekaan.',
          modalFaq:[{q:'Bagaimana cara membayar?', a:'Pembayaran hanya dengan crypto. Simpan hash transaksi Anda, hash dicocokkan saat pesanan diproses, lalu file dikirim bersama paket setelah pembayaran terkonfirmasi. Verifikasi on-chain otomatis belum aktif.'},{q:'Apa saja yang saya terima?', a:'Satu folder utama berisi file coding lengkap (HTML, CSS, JS), folder aset gambar dan ikon, panduan singkat pemasangan, dan file lisensi penggunaan.'},{q:'Apakah file ini bisa untuk proyek klien?', a:'Bisa. Satu lisensi berlaku untuk satu pembeli dan boleh dipakai untuk proyek pribadi maupun komersial, termasuk proyek klien, tanpa batas jumlah proyek.'}],
          ssPagesTitle:'Halaman Publik Situs', ssDashTitle:'Preview Dashboard Pengguna', ssPanelTitle:'Panel Admin Mandiri',
          structSsPages:['Beranda produk: janji utama, logo pelanggan, dan ajakan coba gratis','Halaman fitur: satu halaman per modul dengan tangkapan layar dan manfaatnya','Halaman harga: paket bulanan dan tahunan, tabel perbandingan, dan FAQ penagihan','Halaman solusi: halaman per segmen pengguna dan per industri','Dokumentasi: panduan mulai cepat, panduan fitur, dan referensi API','Blog produk: pengumuman fitur, artikel edukasi, dan studi kasus','Halaman daftar dan masuk: registrasi, verifikasi email, dan undangan tim','Halaman keamanan: kebijakan privasi, kepatuhan, dan status layanan','Kontak dan demo: formulir demo terjadwal dan dukungan penjualan'],
          structSsDash:['Ringkasan: kartu metrik utama sesuai niche produk dan grafik tren','Modul inti: area kerja utama produk sesuai niche, misalnya pipeline, papan tugas, atau antrean tiket','Data dan laporan: tabel data, filter, dan ekspor ke CSV dan PDF','Kolaborasi: komentar, penyebutan anggota, dan riwayat aktivitas','Notifikasi: pusat pemberitahuan di dalam aplikasi dan email ringkasan','Integrasi: daftar aplikasi terhubung dan kunci API','Pengaturan workspace: profil tim, peran anggota, dan penagihan langganan'],
          structSsPanel:['Dashboard operator: total pelanggan, pendapatan langganan, dan pengguna aktif','Kelola pelanggan: daftar akun bisnis, paket aktif, dan status pembayaran','Kelola paket dan harga: fitur per paket, harga, dan masa uji coba','Penagihan crypto: tagihan, status verifikasi hash, dan pengingat perpanjangan','Kelola pengguna internal: admin, dukungan, dan peran terbatas','Log aktivitas dan audit: riwayat perubahan penting di platform','Pengaturan platform: email sistem, halaman status, dan pengumuman'],
          tvKicker:'Koleksi Website Travel', tvTitle:'20 desain Website Travel, selesai & teruji',
          tvLead:'Kategori travel dan hotel berisi 20 desain dengan niche dan gaya visual yang berbeda-beda, dari agen travel umum sampai agen tiket pesawat dan kereta. Klik kartu mana pun untuk membuka detail lengkapnya, struktur sisi wisatawan, area pelanggan, panel admin mandiri, dan varian gayanya.',
          tvNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          tvFirstNiche:'Agen Travel Umum',
          tvFrontTitle:'Sisi Wisatawan', tvCustTitle:'Area Pelanggan', tvPanelTitle:'Panel Admin Mandiri',
          structTvFront:['Beranda: pencarian destinasi, paket unggulan, dan musim terbaik','Katalog paket: semua paket dan unit per kategori dengan foto dan harga mulai','Detail paket dan unit: itinerary atau fasilitas, galeri, syarat, dan ketersediaan','Pencarian dan filter: destinasi, tanggal, durasi, anggaran, dan tipe perjalanan','Booking: data peserta, pilihan tambahan, dan pembayaran crypto','Konfirmasi dan e-tiket: kode booking, voucher, dan instruksi titik kumpul','Testimoni dan galeri: cerita tamu dan foto perjalanan nyata','Blog perjalanan: panduan destinasi dan tips perjalanan','Kontak dan cabang: alamat kantor, jam layanan, dan formulir pesan'],
          structTvCust:['Pesanan saya: daftar booking dan status pembayaran','E-tiket dan voucher: unduh dan tampilkan saat keberangkatan','Ubah jadwal dan pembatalan: formulir permintaan dan status prosesnya','Riwayat perjalanan: trip selesai dan ulasan yang sudah diberikan','Profil pelanggan: data diri, dokumen perjalanan, dan kontak darurat'],
          structTvPanel:['Dashboard operator: booking hari ini, pendapatan, dan okupansi atau kuota terisi','Kelola paket dan unit: harga, foto, fasilitas, dan ketersediaan','Kelola jadwal: keberangkatan, armada, kamar, dan kuota per tanggal','Kelola booking: konfirmasi, pembayaran crypto, ubah jadwal, dan pembatalan','Kelola mitra dan pemandu: supir, pemandu, instruktur, dan pembagian tugas','Kelola pelanggan: data tamu, riwayat perjalanan, dan pesan masuk','Laporan: penjualan per paket, musim tersibuk, dan sumber pemesanan','Pengaturan situs: promo, halaman statis, dan metode pembayaran crypto'],
          edKicker:'Koleksi Website Kursus', edTitle:'20 desain Website Kursus, selesai & teruji',
          edLead:'Kategori education dan kursus online berisi 20 desain situs kursus lengkap, bukan blog: ada katalog kursus, halaman instruktur, daftar harga, dan alur pendaftaran sampai pembayaran. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halamannya sampai panel admin mandiri, dan varian gayanya.',
          edNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          edCount:'20 desain selesai', edViewAll:'Lihat semua 20 desain', edFirstNiche:'Kursus Bahasa Inggris',
          edCatalogTitle:'Katalog dan Halaman Kursus', edTeacherTitle:'Instruktur dan Pendaftaran', edPanelTitle:'Panel Admin Mandiri',
          structEdCatalog:['Beranda: janji hasil belajar, kursus unggulan, dan pencarian kursus','Katalog kursus: semua kelas per kategori dengan level, durasi, dan harga','Detail kursus: silabus per pertemuan, prasyarat, dan hasil belajar','Halaman kategori: kelas per topik, misalnya bahasa, coding, atau desain','Jadwal kelas: sesi langsung, kelas rekaman, dan kalender angkatan','Testimoni dan hasil alumni: cerita lulusan dan portofolio karya'],
          structEdTeacher:['Halaman instruktur: profil, keahlian, pengalaman, dan kelas yang diajar','Halaman harga: harga per kelas, paket bundel, dan promo angkatan','Alur pendaftaran: pilih kelas, isi data, pilih jadwal, bayar dengan crypto','Konfirmasi dan akses kelas: jadwal, tautan kelas online, dan materi awal','FAQ calon siswa: syarat, refund, sertifikat, dan cara belajar'],
          structEdPanel:['Dashboard operator: siswa aktif, pendaftaran baru, dan pendapatan kursus','Kelola kursus: materi, silabus, harga, dan jadwal per kelas','Kelola instruktur: profil, jadwal mengajar, dan honor per sesi','Kelola pendaftaran: konfirmasi pembayaran crypto, ubah jadwal, dan pembatalan','Kelola siswa: progres belajar, kehadiran, dan sertifikat','Laporan: kursus terlaris, tingkat selesai, dan sumber pendaftaran','Pengaturan situs: promo, halaman statis, dan metode pembayaran crypto'],
          nwKicker:'Koleksi Website Berita', nwTitle:'20 desain Website Berita, selesai & teruji',
          nwLead:'Kategori berita dan majalah berisi 20 desain portal berita multi seksi, bukan blog personal: ada berita utama, ticker breaking news, ruang iklan, dan banyak rubrik. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halamannya sampai panel redaksi mandiri, dan varian gayanya.',
          nwNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          nwCount:'20 desain selesai', nwViewAll:'Lihat semua 20 desain', nwFirstNiche:'Portal Berita Umum',
          nwHeadTitle:'Berita Utama dan Ticker', nwSectionTitle:'Seksi, Rubrik, dan Iklan', nwPanelTitle:'Panel Redaksi Mandiri',
          structNwHead:['Berita utama: satu cerita terbesar dengan foto besar di posisi teratas','Ticker breaking news: teks berjalan untuk kabar terbaru dan liputan langsung','Sorotan editor: pilihan redaksi dan berita terpopuler hari ini','Indeks berita terbaru: daftar kronologis semua berita per jam terbit'],
          structNwSection:['Seksi dan rubrik: halaman per kanal dengan berita utama kanal masing masing','Halaman berita: judul, ringkasan, foto dan video, info penulis, dan berita terkait','Ruang iklan: header, sidebar, di dalam artikel, dan halaman khusus sponsor','Halaman penulis dan topik: profil jurnalis dan semua tulisannya per topik','Newsletter dan notifikasi: formulir langganan kabar harian','Tentang redaksi: profil media, pedoman media siber, dan info iklan'],
          structNwPanel:['Dashboard redaksi: berita terbit hari ini, trafik, dan berita menunggu tayang','Tulis dan ubah berita: editor artikel, foto utama, tag, dan jadwal terbit','Kelola kanal dan rubrik: tambah kanal, urutan menu, dan halaman khusus','Moderasi komentar: setujui, sembunyikan, dan tandai spam','Kelola iklan: posisi, masa tayang, dan materi dari pemasang iklan','Kelola jurnalis dan peran: reporter, editor, dan admin media','Statistik baca: berita terpopuler, sumber trafik, dan tren per kanal','Pengaturan portal: logo, menu, halaman statis, dan SEO dasar'],
          agKicker:'Koleksi Website Agensi', agTitle:'20 desain Website Agensi, selesai & teruji',
          agLead:'Kategori agensi kreatif dan digital berisi 20 desain situs agensi jasa, bukan company profile korporat umum: ada studi kasus, daftar layanan, dan paket harga yang jelas untuk tiap niche jasa. Klik kartu mana pun untuk membuka detail lengkapnya, struktur halamannya sampai panel admin mandiri, dan varian gayanya.',
          agNote:'Keenam belas kategori kini sudah mencapai 20 desain: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS dan startup, travel dan hotel, education dan kursus online, berita dan majalah, dan agensi kreatif dan digital. Koleksi perpustakaan mockup ARSIP KREATIF lengkap: 320 desain, 20 desain per kategori.',
          agCount:'20 desain selesai', agViewAll:'Lihat semua 20 desain', agFirstNiche:'Agensi Digital Marketing',
          agCaseTitle:'Studi Kasus dan Layanan', agPackTitle:'Paket Harga dan Brief', agPanelTitle:'Panel Admin Mandiri',
          structAgCase:['Beranda agensi: janji hasil untuk klien, logo klien, dan angka capaian utama','Daftar layanan: satu halaman per layanan dengan cakupan kerja dan hasil yang dijanjikan','Studi kasus: daftar proyek per industri dengan tantangan, proses, dan hasil terukur','Detail studi kasus: galeri proyek, testimoni klien, dan angka sebelum sesudah','Profil tim: pimpinan dan spesialis per divisi dengan keahlian masing masing','Blog wawasan: artikel strategi dan tren untuk calon klien'],
          structAgPack:['Paket harga: tingkatan paket jasa dengan isi, durasi, dan harga mulai yang jelas','Formulir brief proyek: kebutuhan, anggaran, tenggat, dan kontak calon klien','Alur konsultasi: pilih jadwal panggilan, terima ringkasan, dan tindak lanjut penawaran','Halaman penawaran: dokumen proposal dan status persetujuan klien','FAQ calon klien: cara kerja sama, revisi, pembayaran crypto, dan kepemilikan file','Kontak dan lokasi: alamat studio, jam layanan, dan kanal komunikasi'],
          structAgPanel:['Dashboard agensi: brief masuk, proyek berjalan, dan nilai penawaran aktif','Kelola studi kasus: tambah proyek, galeri, hasil, dan testimoni klien','Kelola layanan dan paket: isi paket, harga, dan urutan tampil','Kelola brief dan lead: status tindak lanjut, catatan, dan ekspor CSV','Kelola tim: profil anggota, divisi, dan halaman karier','Kelola blog: tulis artikel, kategori, dan jadwal terbit','Pengaturan situs: logo, menu, halaman statis, dan SEO dasar'],
          lpFlowTitle:'Urutan Seksi Halaman', lpPanelTitle:'Panel Editor & Analitik',
          structLpFlow:['Bilah navigasi (logo, menu, tombol CTA)','Hero (judul utama, subjudul, CTA, visual produk)','Logo bar (deretan logo mitra & media)','Seksi problem (masalah yang dirasakan pengunjung)','Solution showcase (solusi & fitur utama dengan visual)','Social proof (angka hasil, kutipan pengguna, rating)','How it works (cara kerja dalam 3 langkah)','Pricing preview (paket & harga contoh)','FAQ (akordeon)','Final CTA & footer'],
          structLpPanel:['Editor halaman (ubah copy, gambar, & harga tanpa kode)','A/B test (varian hero & CTA, pemenang dipilih dari data)','Analitik konversi per seksi','Kelola lead masuk (daftar, status, ekspor CSV)','Pengaturan domain & publikasi'],
          mpBuyerTitle:'Sisi Pembeli', mpSellerTitle:'Panel Seller', mpAdminTitle:'Panel Admin',
          structBuyer:['Beranda marketplace','Halaman kategori','Hasil pencarian & filter','Halaman toko seller','Detail produk (galeri foto, varian, ulasan)','Keranjang belanja','Checkout satu halaman','Konfirmasi & pelacakan pesanan','Akun pembeli & riwayat pesanan','Ulasan & rating','Pusat bantuan & pengembalian'],
          structSeller:['Dashboard seller','Produk & stok','Pesanan masuk & pengiriman','Penghasilan & payout','Pesan dari pembeli','Pengaturan toko'],
          structAdmin:['Moderasi seller & produk','Manajemen pengguna','Manajemen kategori','Komisi & biaya layanan','Pesanan & pembayaran','Sengketa & pengembalian dana','Konten & kampanye','Analitik & laporan'],
          demoTitle:'Video demo: pengujian terhadap website uji kami sendiri',
          demoLead:'Slot di bawah ini disiapkan untuk video contoh penggunaan file lini keamanan terhadap website uji milik ARSIP KREATIF sendiri, situs yang memang kami bangun untuk diuji, bukan situs milik orang lain. Videonya diisi begitu rekamannya selesai dibuat.',
          demoSlot:'Video Demo: Website Uji Sendiri', demoSoon:'Segera hadir, menunggu rekaman demo asli',
          detailStructure:'Struktur lengkap di dalam file',
          priceKicker:'Paket File Website', priceTitle:'Semua yang dijual di sini adalah file',
          priceLead:'Tidak ada jasa di studio ini, yang Anda beli selalu file digital yang lengkap dan siap pasang: file desain, kode, aset, dan panduannya. Bayar dengan crypto, simpan hash transaksi Anda, dan file dikirim bersama paket setelah pembayaran terkonfirmasi. Harga di bawah adalah harga contoh untuk gambaran; angka final selalu dikonfirmasi tertulis sebelum Anda membayar.',
          fromLabel:'Mulai dari', samplePrice:'Harga contoh', pickBtn:'Pilih',
          cryptoNote:'Pembayaran hanya lewat crypto. Verifikasi on-chain belum aktif.',
          tiers:[
            { name:'Paket File: Landing Page', for:'File satu kategori untuk promosi produk atau campaign dengan satu tujuan jelas.', amount:'$20', pick:'Paket File: Landing Page', btn:'Pilih Paket File Ini',
              feats:['File lengkap 1 halaman: tampilan + seluruh isinya','Struktur copywriting siap ganti teks & brand Anda','Tombol WhatsApp & formulir leads sudah terpasang di file','File panduan pemasangan langkah demi langkah','Lisensi pakai untuk 1 brand / proyek'] },
            { name:'Paket File: Website Bisnis', for:'File kategori bisnis: company profile, toko online, restoran, klinik, properti, dan sejenisnya.', amount:'$35', pick:'Paket File: Website Bisnis', btn:'Pilih Paket File Ini', featured:true,
              feats:['File sampai 10 halaman + katalog produk','File panel admin siap pasang termasuk di dalamnya','Integrasi pembayaran crypto & WhatsApp sudah ada di file','File panduan setup SEO, peta, & analitik','Semua versi gaya kategori yang dipilih ikut disertakan'] },
            { name:'Paket File: Marketplace & Sistem', for:'File marketplace multi-vendor, dashboard, dan aplikasi web dengan alur lengkap.', amount:'$50', pick:'Paket File: Marketplace & Sistem', btn:'Pilih Paket File Ini',
              feats:['File arsitektur & fitur lengkap per kategori','Modul akun penjual, komisi, & laporan penjualan di dalam file','File dashboard admin lengkap','Dokumentasi pemasangan & penggunaan tertulis di dalam paket','Lisensi komersial untuk proyek klien Anda'] }
          ],
          addonsTitle:'Produk Tambahan: File & Kit',
          addonsLead:'Semuanya juga file digital, pelengkap agar brand tampil utuh, bisa dibeli terpisah atau digabung dengan paket file.',
          addons:[
            { name:'Paket Logo & Branding', desc:'Logo utama + varian, palet warna, tipografi, dan panduan pemakaian brand dalam satu file kit.', price:'$20' },
            { name:'Template Media Sosial', desc:'30 template feed & story siap edit dengan gaya brand Anda, konsisten tanpa desainer harian.', price:'$10' },
            { name:'Kit SEO (File Panduan & Checklist)', desc:'File panduan riset kata kunci, struktur halaman, meta, sitemap, dan checklist pendaftaran ke Google Search Console, Anda kerjakan sendiri mengikuti langkahnya.', price:'$20' },
            { name:'Kit Maintenance (File Checklist & Panduan)', desc:'File checklist + panduan backup, update keamanan, dan cek kecepatan agar Anda bisa merawat situs sendiri setiap bulan.', price:'$15' }
          ],
          dpKicker:'Produk Digital: File Mentah', dpTitle:'Beli sekali, pakai untuk banyak proyek',
          dpLead:'File sumber lengkap dengan lisensi penggunaan komersial untuk proyek Anda dan klien Anda. Dikirim sebagai arsip rapi dengan panduan pemasangan.',
          dpItems:[
            { img:__I[0], alt:'Monitor ultrawide menampilkan timeline perangkat lunak editing video di studio',
              cat:'Untuk Agen AI & Editor', name:'Agent Pack: Editing Video', pick:'Agent Pack: Editing Video', price:'$25', btn:'Minta Detail',
              desc:'Paket file kerja agar agen AI atau editor Anda menghasilkan video vertikal setara standar studio, tanpa coba-coba.',
              feats:['Preset subtitle di zona aman terukur (TikTok 660 px · Shorts 672 px dari bawah)','Aturan framing: pembicara di tengah mengikuti audio yang sedang bicara','Struktur hook 0–3 detik + pola sorotan kata kunci','Template thumbnail pembuka untuk tiap video','Panduan judul, hashtag, dan penamaan file untuk konten affiliator'] },
            { img:__I[1], alt:'Gedung perkantoran modern dilihat dari sudut bawah sebagai ilustrasi kategori company profile',
              cat:'Untuk Developer & Freelancer', name:'Bundle File Mentah Website', pick:'Bundle File Mentah Website (16 kategori)', price:'$50', btn:'Minta Detail',
              desc:'Seluruh katalog desain dalam satu bundle, titik awal profesional untuk proyek klien Anda berikutnya.',
              feats:['16 kategori desain, masing-masing beberapa versi gaya','Kode bersih, responsif, dan mudah diganti brand','Aset gambar & panduan kustomisasi per kategori','Lisensi komersial untuk proyek klien','Update versi minor selama 6 bulan'] }
          ],
          navAffiliate:'Afiliasi', navPublish:'Publikasi App', navBrand:'Brand Kit',
          affKicker:'Program Afiliasi', affTitle:'Promosikan file kami, terima komisi crypto',
          affLead:'Program afiliasi masih segera hadir dan belum berjalan, pendaftaran affiliator belum dibuka. Rencananya seperti affiliator TikTok Shop dan Tokopedia: Anda membagikan link dan video berisi file kami, dan setiap pembelian dari link Anda menghasilkan komisi. Komisi rencananya dibayar dalam crypto (USDC/USDT) ke wallet Anda setelah program aktif. Semua produknya file digital, jadi tidak ada stok dan tidak ada urusan pengiriman.',
          affSteps:[
            { t:'Daftar & dapatkan link unik', d:'Pendaftaran affiliator belum dibuka. Setelah program aktif, Anda mengisi formulir pemesanan dan memilih "Program Afiliasi" untuk menerima link referral unik yang menandai semua penjualan dari Anda.' },
            { t:'Buat video & bagikan', d:'Promosikan lewat video vertikal ala TikTok / Tokopedia Play, story, atau postingan biasa. Materi contoh dan panduan hook 0–3 detik ada di Agent Pack: Editing Video.' },
            { t:'Pembeli membayar', d:'Pembeli dari link Anda membayar dengan crypto seperti biasa. Atribusi referral rencananya tersimpan 30 hari sejak klik pertama.' },
            { t:'Komisi cair dalam crypto', d:'Setelah program aktif dan pembayaran pembeli terkonfirmasi, komisi Anda tercatat dan dibayarkan dalam USDC/USDT ke alamat wallet Anda.' }
          ],
          affTierTitle:'Rencana komisi per kategori (angka contoh)',
          affTiers:[
            { name:'Affiliator: File Website', for:'Komisi dari penjualan paket file & template website lewat link Anda.', amount:'10%', pick:'Program Afiliasi: File Website', btn:'Affiliator Segera Hadir',
              feats:['Berlaku untuk semua paket file website','Atribusi klik 30 hari','Laporan klik & penjualan per link','Payout crypto USDC / USDT'] },
            { name:'Affiliator: Produk Digital', for:'Komisi dari agent pack, bundle file mentah, dan kit tambahan.', amount:'15%', pick:'Program Afiliasi: Produk Digital', btn:'Affiliator Segera Hadir', featured:true,
              feats:['Berlaku untuk agent pack & bundle','Atribusi klik 30 hari','Materi video contoh siap pakai','Payout crypto USDC / USDT'] },
            { name:'Affiliator: Lini Keamanan', for:'Komisi dari file lini Arsip Kreatif Security (lisensi terpisah).', amount:'20%', pick:'Program Afiliasi: Lini Keamanan', btn:'Affiliator Segera Hadir',
              feats:['Komisi tertinggi untuk produk spesialis','Atribusi klik 30 hari','Hanya untuk promosi yang sah & berizin','Payout crypto USDC / USDT'] }
          ],
          affVideoTitle:'Video produk & affiliator',
          affVideoLead:'Feed video vertikal seperti TikTok dan Tokopedia Play: tiap video memamerkan satu file lengkap dengan tag produknya. Slot di bawah disiapkan untuk video asli, video demo kami dan video affiliator pertama akan tampil di sini; kami tidak memasang video rekaan.',
          affVideos:[
            { plat:'TikTok', title:'Tur 60 detik: isi file Marketplace Multi-Vendor', tag:'File: Marketplace Multi-Vendor', dur:'0:60' },
            { plat:'Tokopedia Play', title:'Unboxing digital: Agent Pack: Editing Video', tag:'Agent Pack: Editing Video', dur:'0:45' },
            { plat:'TikTok', title:'Affiliator pertama: cara saya mempromosikan file UX/UI', tag:'Program Afiliasi', dur:'0:30' },
            { plat:'Reels', title:'Sebelum–sesudah: mockup Landing Page Premium', tag:'File: Landing Page Premium', dur:'0:35' }
          ],
          affSoon:'Segera hadir, menunggu video asli',
          affNote:'Catatan: program afiliasi masih segera hadir dan belum berjalan. Video asli ditanam sebagai berkas video atau embed resmi TikTok/YouTube begitu tersedia. Angka komisi adalah angka contoh rencana program dan dikonfirmasi tertulis saat pendaftaran affiliator dibuka dan diproses.',
          affJoin:'Affiliator Segera Hadir',
          pubKicker:'Catatan Deploy & Publikasi', pubTitle:'Dari website jadi aplikasi di Play Store & App Store',
          pubLead:'Panel ini situs statis, jadi jalur tercepat ke toko aplikasi adalah membungkusnya sebagai PWA lalu menerbitkannya sebagai aplikasi. Catatan langkahnya di bawah, kerjakan setelah situs tayang (lihat Panduan Pemasangan).',
          pubSteps:[
            { t:'1. Jadikan PWA', d:'Tambahkan berkas manifest.webmanifest (nama aplikasi, ikon 192px & 512px, warna tema) dan service worker sederhana agar situs bisa dipasang dari browser ("Add to Home Screen") dan tetap terbuka saat koneksi buruk. Situs ini sudah responsif dan HTTPS, dua syarat utamanya sudah terpenuhi.' },
            { t:'2. Uji kesiapan PWA', d:'Jalankan audit Lighthouse di Chrome DevTools (kategori PWA harus lolos) atau masukkan URL situs ke pwabuilder.com, skor dan paket unduhannya menunjukkan apa yang masih kurang.' },
            { t:'3. Terbitkan ke Google Play (jalur TWA)', d:'Buat akun Google Play Console (biaya pendaftaran satu kali US$25). Hasilkan paket Android dengan Bubblewrap CLI atau PWABuilder dari manifest situs, formatnya Trusted Web Activity (TWA), jadi aplikasi menampilkan situs Anda layar penuh tanpa bilah alamat. Unggah berkas .aab, isi listing (judul, deskripsi, screenshot), lalu kirim untuk ditinjau.' },
            { t:'4. Hubungkan situs & aplikasi (Digital Asset Links)', d:'Agar TWA tampil layar penuh, taruh berkas .well-known/assetlinks.json di situs berisi sidik jari SHA-256 dari kunci penanda tangan aplikasi Anda. Tanpa berkas ini aplikasi tetap jalan, tetapi menampilkan bilah alamat browser.' },
            { t:'5. Terbitkan ke App Store (jalur pembungkus)', d:'Apple tidak menerima TWA; bungkus PWA dengan Capacitor atau paket iOS dari PWABuilder, lalu build & tanda tangani lewat Xcode. Butuh akun Apple Developer (US$99 per tahun) dan pengiriman lewat App Store Connect. Perhatikan Guideline 4.2 Apple: aplikasi yang sekadar menyalin website bisa ditolak, tambahkan nilai aplikasi seperti notifikasi push, mode offline, atau akses cepat akun agar lolos tinjauan.' },
            { t:'6. Loloskan tinjauan toko', d:'Siapkan URL kebijakan privasi, alamat kontak, dan akun uji untuk peninjau. Google Play meninjau aplikasi baru biasanya beberapa hari; App Store umumnya 1–3 hari per pengiriman. Perbaikan yang diminta peninjau cukup diunggah sebagai versi baru, situsnya sendiri tidak perlu diubah.' },
            { t:'7. Update tanpa rilis ulang', d:'Karena aplikasi membungkus situs yang sama, perubahan isi, harga, dan katalog cukup deploy ulang situsnya, aplikasi di ponsel pengguna langsung menampilkan versi terbaru tanpa update dari toko. Rilis ulang hanya perlu bila ikon, nama, atau konfigurasi pembungkus berubah.' }
          ],
          pubCostTitle:'Biaya & persiapan (ringkasan jujur)',
          pubCosts:[
            'Google Play Console: US$25 sekali bayar untuk seumur akun, jalur termurah dan tercepat untuk Android.',
            'Apple Developer Program: US$99 per tahun, wajib untuk App Store, dan butuh Mac/Xcode atau layanan build cloud untuk menandatangani aplikasi.',
            'Biaya toko dibayar dengan kartu kredit/debit internasional; bila kartu bank Indonesia Anda ditolak, alternatifnya kartu virtual (VCC) dari penyedia pihak ketiga. Biaya situs dan produk kami sendiri tetap diutamakan crypto.',
            'Tidak ada biaya toko untuk jalur PWA murni ("Add to Home Screen"), pakai ini sambil menunggu proses Play Store / App Store.',
            'Domain & HTTPS aktif adalah syarat semua jalur di atas; keduanya sudah diatur di Panduan Pemasangan.'
          ],
          payPrimary:'Utama · Paling Efisien',
          bkKicker:'Brand Kit & Lisensi', bkTitle:'Logo, warna, font, dan aturan pakainya',
          bkLead:'Kit ini merangkum identitas ARSIP KREATIF beserta aturan lisensinya, ditulis apa adanya. Pembeli bisa membaca persis apa yang termasuk di dalam kit, hak apa yang mereka dapat dari file yang dibeli, dan hak apa yang tetap milik pemilik toko.',
          bkLogoTitle:'Logo ARSIP KREATIF',
          bkLogoNote:'Logo mark tetap sama, hanya nama yang berubah dari nama sebelumnya. Versi terang dipakai di latar gelap, versi gelap dipakai di latar terang.',
          bkPalTitle:'Palet warna',
          bkColors:[{n:'Tinta',h:'#171410'},{n:'Kuningan',h:'#9A7B34'},{n:'Kuningan Lembut',h:'#C9AE6E'},{n:'Kertas',h:'#FAF8F3'},{n:'Arang',h:'#14110B'}],
          bkFontNote:'Font: Marcellus untuk judul, Manrope untuk teks isi, dan Cormorant Garamond italic untuk aksen kata tertentu.',
          bkKitTitle:'Isi brand kit',
          bkKit:['File logo mark dan wordmark (SVG dan PNG, versi terang dan gelap)','Palet warna lengkap dengan kode hex','Font yang dipakai untuk judul dan isi','Aturan pakai logo, tertulis di halaman ini juga','Template kartu produk dan header untuk tampilan toko'],
          bkRulesTitle:'Aturan pakai logo',
          bkRules:['Beri jarak aman di sekeliling logo, minimal setinggi huruf A pada wordmark.','Jangan mengubah warna, proporsi, atau susunan logo.','Jangan meletakkan logo di latar yang ramai atau foto yang penuh pola.','Jangan menambahkan bayangan, gradasi, atau efek lain pada logo.','Pakai versi terang di latar gelap dan versi gelap di latar terang.'],
          bkLogoLicTitle:'Lisensi logo & brand',
          bkLogoLic:['Logo dan nama ARSIP KREATIF adalah milik pemilik toko.','Pembeli file tidak mendapat hak apa pun atas logo dan brand ini. Yang dibeli hanya file produknya.','Logo tidak boleh dijual kembali, dibagikan, atau diakui sebagai milik sendiri.','Logo tidak boleh dipakai untuk meniru toko ini atau membuat toko yang menyerupainya.','Logo yang tampil di dalam mockup hanya contoh tampilan. Pembeli wajib menggantinya dengan brand mereka sendiri.'],
          bkFileLicTitle:'Lisensi file produk',
          bkFileLic:['Satu lisensi berlaku untuk satu pembeli.','File boleh dipakai untuk proyek pribadi dan komersial, termasuk proyek klien, tanpa batas jumlah proyek.','File tidak boleh dijual kembali sebagai file, dibagikan gratis, atau diunggah ke situs berbagi file.','File tidak boleh diklaim sebagai karya sendiri.','File lini keamanan hanya untuk pengujian sistem milik sendiri atau yang sudah memberi izin tertulis.','Melanggar lisensi berarti akses dicabut dan tidak ada pengembalian dana.'],
          bkDraftNote:'Catatan jujur: brand ini belum final. Domain website belum dibeli, jadi nama dan logo masih bisa berubah setelah domain resmi didapat. Aturan lisensi di atas berlaku untuk brand yang tampil di halaman ini.',
          payKicker:'Pembayaran', payTitle:'Checkout: bayar dengan crypto',
          payLead:'Pembayaran di toko ini hanya lewat crypto (USDC, USDT, ETH, BNB di jaringan EVM). Transfer ke alamat wallet penerimaan, lalu simpan hash transaksi Anda dan kirimkan bersama pesanan. Verifikasi on-chain belum aktif di halaman ini, jadi hash dicocokkan saat pesanan diproses dan file dikirim bersama paket setelah pembayaran terkonfirmasi. Login Google, wallet Privy, dan login wallet EVM masih segera hadir, belum bisa dipakai.',
          payCoinsNote:'Jaringan EVM: Ethereum · BNB Chain · Base · Polygon',
          payMethodsTitle:'Metode pembayaran',
          payActive:'Aktif, pembayaran crypto', paySoon:'Segera hadir',
          payMethods:[
            { n:'Crypto: USDC · USDT · ETH · BNB', d:'Satu-satunya metode pembayaran di toko ini. Transfer ke alamat wallet penerimaan, lalu simpan tx hash Anda untuk dicocokkan saat pesanan diproses. Verifikasi on-chain otomatis belum aktif di halaman ini.', live:true }
          ],
          qaStrip:'<strong>Setiap file diuji sebelum dijual.</strong> Tampilannya diperiksa satu per satu, tautan dan tombol dicoba, tata letak dicek di ponsel dan desktop, dan isi paket dicocokkan dengan daftar isinya. File yang belum lolos uji tidak tampil sebagai tersedia.',
          paySteps:[
            { t:'1. Pesan file', d:'Pilih file dari katalog, lalu susun pesanan lewat formulir Pesan File. Login Google, wallet Privy, dan login wallet EVM masih segera hadir dan belum aktif di halaman ini.' },
            { t:'2. Pilih file', d:'Pilih file dari katalog dan terima rincian final totalnya dalam crypto. Tidak ada biaya tersembunyi.' },
            { t:'3. Bayar dengan crypto', d:'Transfer tepat sejumlah total ke alamat wallet penerimaan di samping, dari wallet EVM Anda sendiri.' },
            { t:'4. Simpan hash transaksi', d:'Setelah transfer, simpan hash transaksi (tx hash) Anda dan kirimkan bersama pesanan. Verifikasi on-chain otomatis belum aktif, jadi hash dicocokkan saat pesanan diproses, bukan dibuka otomatis oleh halaman ini.' },
            { t:'5. File dikirim bersama paket', d:'Setelah pembayaran terkonfirmasi, file yang Anda beli dikirim bersama paket pesanan Anda. Unduh langsung dari halaman ini belum tersedia.' }
          ],
          payWalletLabel:'Alamat wallet penerimaan (EVM)',
          payWalletPlaceholder:'0x0000…0000, alamat asli diatur pemilik situs saat pemasangan (Panduan langkah 6)',
          payCopy:'Salin Alamat', payCopied:'Alamat tersalin.', payCopyFail:'Gagal menyalin otomatis, salin alamat secara manual.',
          payWalletNotSet:'Alamat belum diatur, pemilik situs mengisi walletAddress di blok CONFIG saat pemasangan.',
          payWalletNote:'Selalu cocokkan alamat ini dengan alamat yang kami sebutkan di pesan konfirmasi pesanan Anda. Transfer ke jaringan yang salah tidak dapat dikembalikan.',
          verifyTitle:'Sudah bayar? Simpan hash transaksi Anda',
          verifyLead:'Setelah transfer, salin hash transaksi (tx hash) dari wallet atau explorer Anda dan simpan baik baik. Verifikasi on-chain belum aktif di halaman ini, jadi tombol di bawah hanya memeriksa format hash dan tidak membuka akses apa pun. Hash Anda dicocokkan saat pesanan diproses, lalu file dikirim bersama paket setelah pembayaran terkonfirmasi.',
          verifyPh:'Tempel tx hash di sini, contoh: 0x…',
          verifyBtn:'Periksa Format Hash',
          verifyNote:'Panel ini hanya memeriksa format hash di perangkat Anda. Verifikasi on-chain (jumlah, alamat tujuan, dan jaringan) belum aktif karena indexer dan backend belum terhubung. Akses file tetap terkunci sampai backend verifikasi terhubung, lihat Panduan Pemasangan langkah 5 sampai 6.',
          verifyEmpty:'Tempel hash transaksi Anda dulu, hash diawali 0x dan berisi 66 karakter.',
          verifyInvalid:'Format hash tidak valid. Hash transaksi EVM harus diawali 0x diikuti 64 karakter heksadesimal. Periksa kembali salinan Anda, jangan menebak hash.',
          verifyChecking:'Memeriksa format hash…',
          verifyOk:'Format hash valid. Verifikasi on-chain belum aktif, jadi hash ini tidak membuka akses apa pun. Simpan hash Anda dan kirimkan bersama pesanan: hash dicocokkan saat pesanan diproses, lalu file dikirim bersama paket setelah pembayaran terkonfirmasi.',
          verifyPending:'Format hash valid. Verifikasi on-chain belum aktif, jadi hash ini tidak membuka akses apa pun. Simpan hash Anda dan kirimkan bersama pesanan: hash dicocokkan saat pesanan diproses, lalu file dikirim bersama paket setelah pembayaran terkonfirmasi.',
          verifyProdLabel:'Produk yang dibeli',
          notHosting:'<strong>Yang kamu beli adalah file digital.</strong> File saja, bukan jasa hosting dan bukan pembuatan website custom. Kamu membeli file desainnya, file dikirim bersama paket setelah pembayaran terkonfirmasi, lalu kamu pasang sendiri. Hosting dan domain tetap milik dan kendali Anda sendiri; cara pasang & rekomendasi deploy ada di Panduan Pemasangan.',
          accessKicker:'Akses Saya', accessTitle:'File yang Anda beli, terkunci sampai verifikasi aktif',
          accessLead:'Bagian ini menampilkan daftar file pesanan Anda. Login dan verifikasi on-chain belum aktif, jadi semua file masih terkunci di halaman ini. Setelah pembayaran terkonfirmasi, file Anda dikirim bersama paket pesanan, bukan diunduh dari halaman ini.',
          accessNote:'Daftar di atas hanya tampilan. Akses file tetap terkunci sampai backend verifikasi terhubung saat pemasangan penuh. File yang sudah dibayar dikirim bersama paket setelah pembayaran terkonfirmasi.',
          accessLocked:'Terkunci, verifikasi on-chain belum aktif',
          accessOpen:'Terkunci, menunggu backend verifikasi terhubung',
          accessItems:[
            { name:'File Mentah Website', desc:'Arsip kode sumber dan aset kategori yang Anda beli. File dikirim bersama paket setelah pembayaran terkonfirmasi.' },
            { name:'Mockup Desain Website', desc:'File mockup tampilan terpilih (versi gaya yang Anda pesan) dalam resolusi penuh, dikirim bersama paket pesanan.' },
            { name:'Produk Digital & Lisensi', desc:'Agent pack, bundle, dan lisensi penggunaan komersial untuk produk yang Anda beli, dikirim bersama paket pesanan.' }
          ],
          secKicker:'Arsip Kreatif Security: Lini Terpisah', secTitle:'File keamanan untuk pemburu celah',
          secLead:'Lini keamanan berdiri sendiri dengan harga dan lisensi yang berbeda dari produk studio. Sama seperti lini studio, yang dijual di sini adalah file digital, perangkat kerja audit keamanan aplikasi web untuk penggunaan yang sah: program bug bounty resmi, pentest berizin, dan riset pertahanan. Tidak ada jasa konsultasi atau pendampingan.',
          secItems:[
            { name:'Skill Pack: Audit Web', desc:'Kumpulan file skill agen untuk audit API, otorisasi, logika bisnis, dan injeksi, sudah ditinjau dan dikoreksi mengikuti referensi praktik terbaik.', price:'$125', pick:'Lini Keamanan: Skill Pack Audit Web' },
            { name:'Playbook & Template Laporan', desc:'Metodologi hunting terstruktur, checklist per kelas kerentanan, dan template laporan yang siap lolos triase program bounty.', price:'$125', pick:'Lini Keamanan: Playbook & Template Laporan' },
            { name:'Paket File PoC & Bukti Temuan', desc:'Template catatan bukti, format tangkapan layar & log, dan struktur folder arsip temuan agar submission Anda rapi dan bisa ditinjau ulang.', price:'$125', pick:'Lini Keamanan: Paket File PoC & Bukti Temuan' }
          ],
          secNote:'Catatan lisensi: materi lini keamanan hanya untuk pengujian pada sistem milik sendiri atau yang memberi izin tertulis. Harga lini ini tidak dapat digabung dengan promo lini studio.',
          testiTitle:'Testimoni video klien',
          testiLead:'Kami menyiapkan ruang khusus untuk video testimoni asli dari klien lini keamanan. Slot di bawah ini akan diisi begitu video pertama kami terima, kami tidak menampilkan testimoni rekaan.',
          testiSlot:'Testimoni Video', testiSoon:'Segera hadir, menunggu video asli klien',
          secPickBtn:'Pilih File Ini',
          procKicker:'Cara Kerja', procTitle:'Dari pilih file sampai file di tangan Anda',
          procSteps:[
            { t:'Pilih File', d:'Telusuri katalog, buka detailnya, dan periksa isi paketnya, tampilan, versi gaya, dan semua yang Anda dapat di dalam file, transparan sebelum membeli.' },
            { t:'Bayar dengan Crypto', d:'Susun pesanan lewat formulir Pesan File, lalu transfer totalnya dalam crypto ke alamat wallet penerimaan. Login masih segera hadir dan belum diperlukan.' },
            { t:'Simpan Hash', d:'Simpan hash transaksi Anda dan kirimkan bersama pesanan. Verifikasi on-chain otomatis belum aktif, jadi hash dicocokkan saat pesanan diproses.' },
            { t:'Terima File & Pasang Sendiri', d:'Setelah pembayaran terkonfirmasi, file dikirim bersama paket pesanan Anda. Pasang sendiri mengikuti Panduan Pemasangan, file sepenuhnya milik Anda.' }
          ],
          guideKicker:'Panduan Pemasangan', guideTitle:'Panel siap pasang: tayangkan sendiri, tanpa ribet',
          guideLead:'Situs ini dirancang sebagai panel jadi yang tinggal dipasang ke klien. Ikuti langkah berikut dari awal sampai tayang; tidak ada langkah yang mengharuskan menghubungi kami.',
          guideSteps:[
            { t:'Siapkan berkas situs', d:'Paket situs terdiri dari berkas index.html dan folder assets. Jangan pisahkan keduanya, semua gambar dibaca dari folder assets dengan jalur relatif, jadi struktur folder harus tetap utuh.' },
            { t:'Deploy ke Vercel (rekomendasi utama)', d:'Buka vercel.com, daftar gratis, pilih Add New → Project, lalu unggah folder situs (drag & drop) atau hubungkan repositori Git Anda, dan klik Deploy. Dalam waktu kurang dari semenit situs tayang dengan HTTPS aktif dan CDN global, gratis untuk skala kecil, dan setiap perubahan berkas otomatis menayangkan versi terbaru.' },
            { t:'Alternatif deploy lain', d:'Netlify dan Cloudflare Pages bekerja dengan cara yang sama: seret folder situs ke dashboard, selesai. Untuk hosting sendiri (cPanel / VPS), unggah index.html dan folder assets ke direktori public_html lewat File Manager atau FTP, lalu pastikan HTTPS aktif dari panel hosting.' },
            { t:'Hubungkan domain sendiri', d:'Di Vercel: Settings → Domains → masukkan domain Anda, lalu tambahkan record DNS (A / CNAME) yang ditampilkan ke penyedia domain Anda. Tunggu propagasi (biasanya menit sampai beberapa jam); sertifikat HTTPS diterbitkan otomatis. Langkah serupa berlaku di Netlify dan Cloudflare Pages.' },
            { t:'Aktifkan login Google → wallet otomatis (Privy)', d:'Daftar di privy.io dan buat aplikasi baru. Di dashboard Privy: (1) aktifkan metode login Google sebagai metode utama, (2) aktifkan Embedded Wallets → "Create wallets automatically for users who do not have one" agar setiap klien yang masuk dengan Google langsung mendapat wallet tanpa menyadarinya, (3) aktifkan juga login Wallet eksternal (EVM) sebagai jalur alternatif, dan (4) tambahkan domain situs Anda ke daftar domain yang diizinkan. Salin App ID, lalu tempel ke variabel privyAppId pada blok CONFIG di bagian atas skrip index.html. Untuk verifikasi hash otomatis, hubungkan layanan indexer/backend Anda (mis. webhook explorer atau RPC node) yang membaca tx hash, memeriksa jumlah + alamat tujuan + jaringan, lalu menandai akses produk sebagai terbuka pada akun Privy klien. Sebelum langkah ini selesai, tombol login hanya menampilkan petunjuk segera hadir dan kotak verifikasi hanya memeriksa format hash tanpa membuka akses.' },
            { t:'Atur alamat wallet pembayaran', d:'Pada blok CONFIG yang sama, isi walletAddress dengan alamat wallet EVM milik Anda (format 0x…). Alamat ini otomatis tampil di bagian Pembayaran dan dipakai tombol Salin Alamat. Uji dulu dengan transfer nominal kecil, dan jangan pernah menaruh kunci privat atau seed phrase di berkas situs mana pun.' },
            { t:'Opsional nanti: gateway pembayaran (kartu, bank, e-wallet)', d:'Toko ini berjalan crypto saja, jadi langkah ini tidak wajib. Kalau nanti Anda ingin menambah kartu kredit, transfer bank Indonesia, DANA, GoPay, OVO, atau QRIS, daftar gateway pembayaran (Midtrans atau Xendit) atas nama Anda, lengkapi verifikasi usaha, lalu hubungkan lewat backend/indexer Anda, API key gateway TIDAK PERNAH ditaruh di berkas situs statis ini, melainkan di server backend, dan notifikasi pembayaran (webhook) dari gateway yang menandai akses file sebagai terbuka, persis seperti verifikasi hash pada crypto. Uji dulu seluruh alur di mode sandbox sebelum live.' },
            { t:'Ganti harga contoh & foto contoh', d:'Semua angka bertanda "harga contoh" adalah placeholder, ganti dengan harga Anda di data katalog dan paket pada skrip. Foto contoh di folder assets boleh diganti foto produk Anda sendiri dengan nama berkas yang sama.' },
            { t:'Isi testimoni video asli', d:'Begitu video testimoni pertama dari klien Anda terima, ganti slot "Segera hadir" di lini keamanan dengan berkas video asli (elemen video) atau embed pemutar Anda. Jangan pernah memasang testimoni rekaan, satu video asli jauh lebih meyakinkan daripada tiga video palsu.' },
            { t:'Checklist sebelum tayang ke klien', d:'Pastikan: HTTPS aktif, login Privy sudah diuji dengan akun Google dan wallet sungguhan, alamat wallet pembayaran sudah benar, harga final sudah terpasang, dan 2FA aktif di akun Vercel, Privy, dan registrar domain Anda.' }
          ],
          hardTitle:'Keamanan panel ini: sudah ditinjau & diuji sendiri',
          hardItems:[
            'Tanpa server & tanpa database: panel ini statis, jadi tidak ada data pengguna yang tersimpan atau bisa bocor dari sisi kami.',
            'Semua isian formulir hanya tersusun di perangkat pengunjung (di memori tab) dan dirender sebagai teks murni, bukan HTML, sehingga tidak bisa disisipi skrip (anti-XSS).',
            'Header Content-Security-Policy terpasang membatasi sumber skrip, gaya, dan gambar hanya dari domain sendiri dan Google Fonts, dan halaman hanya boleh tampil di dalam bingkai (frame) domain sendiri.',
            'Tidak ada pelacak, analitik pihak ketiga, atau skrip eksternal selain font, permukaan serangan dibuat seminimal mungkin.',
            'Kami menguji panel ini sendiri dengan pola serangan umum (injeksi pada formulir, manipulasi tautan, dan payload XSS dasar) sebelum diserahkan.',
            'Kredensial login (Privy App ID) bersifat publik secara desain, tetapi dibatasi per domain di dashboard Privy, kunci privat tidak pernah ada di berkas situs.'
          ],
          faqKicker:'Sering Ditanyakan', faqTitle:'Sebelum Anda memesan',
          faq:[
            { q:'Apa yang sebenarnya saya beli di sini?', a:'File digital, hanya itu. Yang kamu beli adalah file desain UX/UI (mockup tampilan lengkap dengan seluruh isinya), file kode, aset, dan panduan pemasangannya. Ini bukan jasa hosting, bukan pembuatan website custom, dan tidak ada server yang kami sediakan untuk Anda. Anda beli file desainnya, file dikirim bersama paket setelah pembayaran terkonfirmasi dari hash transaksi, lalu Anda pasang sendiri mengikuti Panduan Pemasangan.' },
            { q:'Bagaimana cara membayar? Apakah harus crypto?', a:'Ya, pembayaran di toko ini hanya lewat crypto (USDC, USDT, ETH, BNB di jaringan EVM). Transfer ke alamat wallet penerimaan, lalu simpan hash transaksi Anda dan kirimkan bersama pesanan. Verifikasi on-chain otomatis belum aktif, jadi hash dicocokkan saat pesanan diproses dan file dikirim bersama paket setelah pembayaran terkonfirmasi. Alurnya selalu sama: pilih file, bayar, kirim hash, terima file bersama paket.' },
            { q:'Apakah file-nya diuji dulu sebelum dijual?', a:'Ya. Setiap file diuji sebelum dijual: tampilannya diperiksa satu per satu, tautan dan tombol dicoba, tata letak dicek di lebar ponsel dan desktop, dan isi paket dicocokkan dengan daftar isi yang tertulis. File yang belum lolos uji tidak ditampilkan sebagai tersedia.' },
            { q:'Saya tidak punya wallet crypto. Bagaimana cara masuk dan membayar?', a:'Untuk sekarang Anda tidak perlu masuk sama sekali. Login Google dengan wallet Privy otomatis dan login wallet EVM masih segera hadir, belum aktif di halaman ini. Susun pesanan lewat formulir Pesan File, bayar dengan crypto dari wallet Anda sendiri ke alamat wallet penerimaan, lalu kirim hash transaksinya bersama pesanan untuk dicocokkan saat pesanan diproses.' },
            { q:'Apakah ARSIP KREATIF menyediakan hosting seperti Hostinger?', a:'Tidak. Kami bukan penyedia hosting dan tidak menyewakan server. Yang kami sediakan adalah file website, mockup desain, dan aset digital dengan branding Anda, file-nya menjadi milik Anda sepenuhnya. Hosting dan domain Anda kelola sendiri atas nama Anda; cara pasang dan rekomendasi deploy (Vercel, Netlify, Cloudflare Pages, atau hosting sendiri) ada lengkap di Panduan Pemasangan, jadi Anda tidak terkunci ke kami.' },
            { q:'Apakah harga di halaman ini sudah final?', a:'Belum. Semua angka di halaman ini adalah harga contoh untuk gambaran kisaran. Harga final selalu kami konfirmasi tertulis sebelum Anda membayar, tidak ada biaya kejutan setelahnya.' },
            { q:'Berapa versi desain yang bisa saya pilih?', a:'Setiap kategori di katalog memiliki beberapa versi gaya (misalnya terang klasik, gelap elegan, atau berani kontras). Anda memilih satu versi sebagai dasar, lalu warna dan tipografi disesuaikan dengan brand Anda.' },
            { q:'Apakah saya menerima file sumbernya?', a:'Ya, file sumber memang produknya. Setiap pembelian adalah file digital lengkap (kode sumber + aset + panduan) yang menjadi milik Anda setelah pembayaran terverifikasi, termasuk paket file marketplace dan sistem.' },
            { q:'Saya mau memasang panel ini untuk klien saya sendiri. Apa saja yang perlu diatur?', a:'Ikuti Panduan Pemasangan di halaman ini: deploy (kami rekomendasikan Vercel), hubungkan domain, aktifkan login Privy, isi alamat wallet pembayaran Anda, dan ganti harga contoh. Semua pengaturan terpusat di blok CONFIG di bagian atas berkas, tidak perlu menghubungi kami untuk setiap pemasangan.' },
            { q:'Kenapa lini keamanan harganya terpisah?', a:'Lini keamanan berisi perangkat kerja profesional untuk audit dan bug bounty dengan lisensi berbeda dan pendampingan khusus, sehingga dikelola dan dihargai terpisah dari produk studio.' },
            { q:'Bagaimana program afiliasinya bekerja?', a:'Program afiliasi masih segera hadir dan belum berjalan, pendaftaran affiliator belum dibuka. Rencananya seperti affiliator TikTok Shop / Tokopedia: daftar, terima link referral unik, lalu promosikan file kami, paling efektif lewat video vertikal dengan tag produk. Setiap pembelian dari link Anda dalam masa atribusi 30 hari menghasilkan komisi (angka contoh: 10% file website, 15% produk digital, 20% lini keamanan) yang rencananya dibayarkan dalam crypto USDC/USDT ke wallet Anda setelah program aktif dan pembayaran pembeli terkonfirmasi.' },
            { q:'Bisakah toko ini jadi aplikasi di Play Store / App Store?', a:'Bisa. Panel ini situs statis yang dijadikan PWA, lalu diterbitkan ke Google Play sebagai Trusted Web Activity (Bubblewrap/PWABuilder; biaya Play Console US$25 sekali bayar) dan ke App Store lewat pembungkus Capacitor (Apple Developer US$99/tahun). Langkah lengkapnya ada di bagian Catatan Deploy & Publikasi di halaman ini. Karena aplikasinya membungkus situs yang sama, update isi cukup lewat deploy situs, tanpa rilis ulang ke toko.' },
            { q:'Bagaimana cara memesan?', a:'Isi formulir pemesanan di bawah, salin ringkasan pesanannya, lalu kirimkan ke kami lewat kanal yang kami berikan saat Anda menghubungi studio. Kami membalas dengan total pembayaran dalam crypto dan langkah checkout yang jelas. Setelah Anda membayar, kirim hash transaksinya bersama pesanan, dan begitu pembayaran terkonfirmasi, file dikirim bersama paket pesanan Anda. Tidak ada proses pengerjaan atau antrean jasa.' }
          ],
          ctKicker:'Pesan File', ctTitle:'Susun pesanan file Anda dalam semenit',
          ctLead:'Isi formulir pemesanan ini, lalu salin ringkasan pesanannya dan kirimkan ke kami. Ingat: yang Anda pesan adalah file digital, bukan jasa dan bukan hosting. Setelah pembayaran crypto Anda terkonfirmasi, file dikirim bersama paket pesanan Anda.',
          fName:'Nama / nama usaha', fNamePh:'cth. Toko Berkah Jaya',
          fContact:'Kontak yang bisa dihubungi', fContactPh:'Nomor WhatsApp atau email',
          fNeed:'Saya tertarik pada',
          fBudget:'Perkiraan anggaran',
          budgetOpts:['Belum tahu, minta rekomendasi','Di bawah $25','$25–$50','$50–$125','Di atas $125'],
          fMsg:'Ceritakan kebutuhan Anda', fMsgPh:'cth. Saya butuh toko online untuk produk fashion, sekitar 50 produk, pembayaran crypto…',
          fSubmit:'Susun Pesanan Saya',
          outTitle:'Ringkasan Pesanan', outEmpty:'Ringkasan pesanan akan muncul di sini setelah formulir diisi…',
          copyBtn:'Salin Pesanan',
          ctHint:'Tempel ringkasan pesanan ini ke pesan WhatsApp atau email Anda ke studio. Kami membalas maksimal 1×24 jam kerja dengan total pembayaran dalam crypto dan langkah verifikasi hash-nya.',
          optSelect:'Pilih file…', optOther:'Lainnya / belum tahu, minta rekomendasi',
          templatePrefix:'File: ', servicePrefix:'Paket File: ',
          briefHead:'PESANAN FILE: ARSIP KREATIF',
          bName:'Nama / usaha', bContact:'Kontak', bNeed:'Kebutuhan', bBudget:'Anggaran', bDetail:'Detail',
          bEmpty:'(belum diisi)',
          briefClosing:'Mohon info total final (dalam crypto) untuk file ini. Saya paham yang saya beli adalah file digital dan saya pasang sendiri. Terima kasih.',
          copyOkMsg:'Ringkasan pesanan tersalin, tinggal tempel ke WhatsApp atau email.',
          copyFailMsg:'Gagal menyalin otomatis; tekan lama teks pesanan untuk menyalin manual.',
          needFirstMsg:'Susun pesanan dulu lewat tombol "Susun Pesanan Saya".',
          footDesc:'Toko file digital: paket file website semua kategori, file mentah untuk developer dan agen AI, serta lini file keamanan terpisah untuk audit dan bug bounty. Kami jual file saja, bukan jasa, bukan hosting. Pembayaran dengan crypto.',
          footRights:'© 2026 ARSIP KREATIF. Harga pada halaman ini adalah harga contoh; harga final dikonfirmasi saat konsultasi.',
          authTitle:'Masuk ke ARSIP KREATIF',
          authLead:'Login masih segera hadir dan belum aktif di halaman ini. Rencananya, masuk dengan Google akan membuatkan wallet crypto lewat Privy di belakang layar, tanpa install ekstensi dan tanpa seed phrase. Untuk sekarang, pesan file lewat formulir Pesan File tanpa perlu masuk.',
          authGoogle:'Masuk dengan Google via Privy (segera hadir)', authWallet:'Hubungkan wallet EVM (segera hadir)',
          authAltNote:'Jalur EVM juga masih segera hadir. Setelah login aktif, Anda bisa menghubungkan wallet, membayar seperti biasa, lalu mengirim hash transaksinya untuk dicocokkan saat pesanan diproses.',
          authNoteDemo:'Mode pratinjau: login aktif setelah pemilik situs menghubungkan kredensial Privy (App ID) saat pemasangan, lihat Panduan Pemasangan, langkah 5. Belum ada data yang dikirim ke mana pun dari tombol ini.',
          authNoteReady:'Privy terkonfigurasi (App ID terdeteksi), tetapi integrasi SDK Privy belum selesai, jadi login tetap belum aktif sampai pemasangan panel tuntas, lihat Panduan Pemasangan, langkah 5.',
          badge:'Contoh Desain', fileBadge:'FILE DIGITAL', qaBadge:'SUDAH DIUJI', detailBtn:'Lihat Detail', svCta:'Mulai Sekarang', svNav:['Beranda','Produk','Tentang','Kontak'],
          dashAria:'Ilustrasi tampilan dashboard aplikasi web',
          dashK1:'Pesanan', dashK2:'Pendapatan', dashK3:'Pengguna aktif',
          detailCatSuffix:' · Contoh Desain', detailVersions:'Pilih versi gaya',
          detailIncludes:'Isi paket template', detailPriceLabel:'Template mulai · harga contoh',
          orderBtn:'Pesan Versi Ini', orderPrefix:'Pesan: ',
          wpLabel:'Warna latar', themeLight:'Terang', themeDark:'Gelap',
          wpDefault:'Bawaan studio', wpKrem:'Krem pasir', wpSage:'Sage', wpLangit:'Biru langit', wpMawar:'Mawar lembut'
        },

        en: {
          navCatalog:'Website Catalog', navPricing:'File Packages & Pricing', navProducts:'Digital Products',
          navAdv:'Why Us', navPay:'Payment', navAccess:'My Access', navGuide:'Install Guide', navSecurity:'Security', navFaq:'FAQ',
          navSignIn:'Sign In', navStart:'Order Files',
          menuLabel:'Menu', navCats:'Design Categories', pickKicker:'Design Collection by Category', modelsWord:'models',
          drawerNote:'<strong>What we sell here: website template files.</strong> Not food, not clothing, not physical goods. Photos in the samples are just the display content inside each template for that business type.',
          sellNote:'<strong>We sell website template files, not physical products.</strong> Photos of food, clothing, houses, and more in the samples are the display content inside templates for those business types. The Restaurant category, for example, is a website template for restaurant businesses, not food for sale.',
          tplPill:'Website Template · Digital File',
          dMp:'Many sellers, seller & admin panels', dCp:'Profile, services, case studies', dLp:'Single focus promo page', dFs:'Catalog, lookbook, checkout', dRt:'Digital menus, reservations, delivery orders', dCl:'Doctor booking & appointments', dPr:'Listings, agents, mortgage simulator', dPf:'Work gallery & case studies', dDi:'RSVP, digital envelopes, event gallery', dDb:'Admin panel, charts, data', dBl:'Articles, categories, newsletter', dEd:'Course catalog, instructors, pricing, enrollment', dNw:'Top stories, ticker, many sections', dAg:'Case studies, services, pricing plans',
          authPoint1:'Google sign-in and the automatic Privy wallet are still coming soon, not active yet.',
          authPoint2:'EVM wallet sign-in is also coming soon and cannot be connected from this page yet.',
          authPoint3:'Once sign-in and on-chain verification are live, your purchased files will be listed in the My Access section. For now, files are sent with your package once payment is confirmed.',
          ptMp:'Marketplace Website', ptCp:'Company Profile Website', ptLp:'Landing Page Website', ptFs:'Fashion Website', ptRt:'Restaurant Website', ptCl:'Clinic Website', ptPr:'Property Website', ptPf:'Portfolio Website', ptDi:'Digital Invitation Website', ptDb:'Dashboard Website', ptBl:'Blog Website', ptSs:'SaaS Website', ptTv:'Travel Website', ptEd:'Course Website', ptNw:'News Website', ptAg:'Agency Website',
          bbHome:'Home', bbCategory:'Categories',
          tplNote:'What is sold here is a website design file, not food or goods. You get the complete file, ready to install.',
          buyStepsTitle:'How to buy in 3 steps',
          buyStep1:'Order through the Order a File form. Google sign-in, the Privy wallet, and EVM wallets are still coming soon.',
          buyStep2:'Pick the file you want, pay in crypto, then send the transaction hash with your order.',
          buyStep3:'Once your payment is confirmed, your file is sent with your order package. Direct download from this page is not available yet.',
          egLabel:'Sample display', packTitle:'What you get',
          advKicker:'Why Choose Us', advTitle:'Why website files from ARSIP KREATIF',
          advLead:'Tap each advantage to see the proof in the mockup. This is what you get in every file, across all 16 categories.',
          advUrl:'contoh.arsipkreatif/keunggulan', pointsTitle:'Design highlights',
          previewBtn:'View Full Preview & Inside Pages', tapImgHint:'Tap the image for the full view', pvPhotoTitle:'Full-size display photo', pvTitle:'Full preview',
          pvMapTitle:'Map of this website — every slide, page, and panel',
          pvMapNote:'Tap a slide number to jump to its view. Everything inside this design file is shown one by one below, from the buyer pages to the admin panel.',
          pvSlide:'Slide', pvHome:'Home page', pvSamples:'Sample products & content',
          pvTagPage:'Buyer page', pvTagPanel:'Panel', pvTagSample:'Sample content', pvTagAdv:'Advantages',
          pvStatus:['Active','Done','Pending'],
          pvSamplesData:{
            mp:['Lightweight running sneakers','Leather sling bag','Arabica coffee 200 g','Premium plain t-shirt'],
            cp:['Case study: head office renovation','Consulting & advisory services','Case study: warehouse build','Audit & compliance services'],
            lp:['Starter plan','Growth plan','Business plan','Enterprise plan'],
            fs:['Men linen shirt','Floral midi dress','Classic white sneakers','Woven handbag'],
            rt:['Special fried rice','Honey grilled chicken','Pulled iced tea','Caramel pudding'],
            cl:['General practitioner consult','Dental check & care','Physiotherapy & rehab','Pediatric consult'],
            pr:['Two storey house in a green area','City center studio apartment','Ready to build land plot','Beachfront villa'],
            pf:['Brand identity for a cafe','Mobile finance app','Skincare product packaging','Logistics company website'],
            di:['The proposal moment','Pre-wedding photo session','The big day','Reception & party'],
            db:['Sales module','Inventory module','Reports module','Users & roles module'],
            bl:['Top story of the week','Practical guide for beginners','People interview','Reviews & recommendations'],
            ss:['Core product module','Reports & analytics module','Integrations module','Billing module'],
            tv:['3 days 2 nights trip package','Full day city tour','Honeymoon package','Unit & fleet rental'],
            ed:['Beginner language class','Coding from zero class','Graphic design class','Business & marketing class'],
            nw:['Top story of the day','Editorial special report','Stories from the regions','Opinion & analysis'],
            ag:['Case study: retail rebranding','Case study: digital campaign','Case study: e-commerce site','Case study: social media content']
          },
          svSearch:{ mp:'Search products, brands, or stores…', fs:'Search collections, sizes, or colors…', rt:'Search your favorite dish…', cl:'Search doctors or services…', pr:'Search property in your city…', tv:'Search destinations or hotels…', ed:'Search classes or mentors…', bl:'Search articles…', nw:'Search today\u2019s news…', cp:'Search company services…', ag:'Search case studies…', pf:'Search works…', lp:'Find your plan…', ss:'Search product features…', db:'Search modules…', di:'Search event moments…' },
          svPopular:'Best sellers', svMenuTop:'Signature menu', svToday:'Today\u2019s schedule', svFeatured:'Featured picks', svLatest:'Latest this week', svFrom:'From', svNight:'/night', svSold:'sold', svLearners:'learners', svOpen:'Open', svBook:'Book',
          advItems:[
            { t:'Complete all the way in, not just a front page', d:'Every design has a full structure: product pages, cart, checkout, through to a self-managed admin panel.', rows:['Front page + complete inner pages','Shopping / booking flow through to completion','Self-managed admin panel for your content'], stat:'Complete structure per design' },
            { t:'Tested one by one before it is sold', d:'The layout is inspected, links and buttons are tried, the layout is checked on phone and desktop, and the package contents are matched against its manifest.', rows:['Layout checked on phone + desktop','Every link and button tried','Package contents matched to the manifest'], stat:'Passed testing = listed in the catalog' },
            { t:'100% of the source files handed over to you', d:'One main folder with the complete code files (HTML, CSS, JS) and an asset folder clearly named per page section.', rows:['HTML, CSS, JS files ready to upload to hosting','Image & icon assets organized per section','No confusing extra files'], stat:'100% source files' },
            { t:'Install it yourself, guide in plain steps', d:'A short step-by-step guide: open the files, replace text and images, then upload, without having to contact us.', rows:['Guide to opening & editing the files','How to replace text and images','Upload steps until it is live'], stat:'Step-by-step guide' }
          ],
          packItems:['One main folder with the complete coding files (HTML, CSS, JS), ready to upload to hosting','An assets folder for images and icons, clearly named per page section','A short guide in Indonesian: how to open the files, replace text and images, then upload','A usage license file','No confusing extra files, everything in the folder is ready to use'],
          heroKicker:'Websites & Digital Products',
          heroTitle:'Websites that look <span class="accent-i">expensive,</span><br />built to sell.',
          heroLead:'ARSIP KREATIF sells website design files for every business category. Each one is a complete UX/UI file, the mockup screens with everything in them, from marketplaces to digital invitations, plus ready-to-use source files for your team and your AI agents. We sell files only: no services, no hosting, no custom builds. Payment is crypto only, from your own wallet. Sign-in and on-chain verification are still coming soon and are not active yet, so order through the Order a File form, then receive your file with your package once your payment is confirmed.',
          heroFileNote:'<strong>What you are buying is a digital file.</strong> A file only, not a hosting service and not a custom website build. You buy the design file and install it yourself following the guide. The file is sent with your package once your crypto payment is confirmed.',
          heroCta1:'Browse the Design Catalog', heroCta2:'How Installation Works',
          stat1:'website design categories', stat2:'product lines in one studio', stat3:'source files handed to the client',
          heroTag:'Sample design: <em>Premium Landing Page</em>',
          catKicker:'Website Catalog', catTitle:'Pick a category, preview the design',
          catLead:'Every category comes in several style versions. Open the details to compare versions and see the complete file contents before you buy. What is sold here is a digital file, you buy the design file, not a build service and not hosting.',
          chipAll:'All', chipBiz:'Business', chipCreative:'Creative & Content', chipService:'Services & Booking',
          catNote:'Every design in this catalog is an original ARSIP KREATIF sample showing the style and structure of each category, not client work. Photos in the samples illustrate the mood of each category.',
          catDepth:'Every design is more than a front page: its structure runs deep, product pages, cart, checkout, all the way to a standalone admin panel, and you can inspect the full structure in each category detail before buying. Our collection target is 20 designs per category; the catalog only shows designs that are finished and have passed testing.',
          mpKicker:'Marketplace Website Collection', mpTitle:'20 Marketplace Website designs, finished & tested',
          mpLead:'The marketplace category is the first with a complete collection: 20 designs with different niches and visual styles. Click any card to open its full details, the buyer side structure, seller panel, admin panel, and style variants.',
          mpNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          mpCount:'20 designs finished', mpViewAll:'View all 20 designs', mpDesign:'Design', mpFirstNiche:'General Multi-Vendor Marketplace',
          cpKicker:'Company Profile Website Collection', cpTitle:'20 Company Profile Website designs, finished & tested',
          cpLead:'The company profile category is now complete too: 20 designs with different niches and visual styles, from law firms to tour operators. Click any card to open its full details, the public page structure, admin panel, and style variants.',
          cpNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          cpCount:'20 designs finished', cpViewAll:'View all 20 designs', cpFirstNiche:'Corporate Company Profile',
          cpPublicTitle:'Public Pages', cpAdminTitle:'Company Admin Panel',
          structCpPublic:['Home (hero, services overview, clients, CTA)','About the company (history, vision & mission, values, team & leadership)','Services: one page per service (details, process, starting price)','Case studies & projects (project list + detail page per project)','Blog & insights (article list + article page)','Company FAQ','Contact (form, map, branches, opening hours)'],
          structCpAdmin:['Company summary dashboard','Manage incoming inquiries & quotation requests','Manage services & service pages','Manage case studies & projects','Manage blog articles','Incoming contact messages','Company settings (profile, logo, contact, basic SEO)'],
          lpKicker:'Landing Page Website Collection', lpTitle:'20 Landing Page Website designs, finished & tested',
          lpLead:'The landing page category is complete as well: 20 designs with different niches and visual styles, from analytics SaaS to a marketplace launch. Click any card to open its full details, the page section order, the editor and analytics panel, and style variants.',
          lpNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          lpCount:'20 designs finished', lpViewAll:'View all 20 designs', lpFirstNiche:'Premium Landing Page',
          fsKicker:'Fashion Website Collection', fsTitle:'20 Fashion Website designs, finished & tested',
          fsLead:'The fashion store category is now complete too: 20 designs with different niches and visual styles, from elegant women fashion to work uniforms. Click any card to open its full details, the store page structure, store admin panel, and style variants.',
          fsNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          fsCount:'20 designs finished', fsViewAll:'View all 20 designs', fsFirstNiche:'General Fashion Store',
          fsFrontTitle:'Store Pages', fsAdminTitle:'Store Admin Panel',
          structFsFront:['Store home (new collection hero, featured categories, picked products)','Category pages (women, men, kids, shoes, accessories)','Product listing with size, color, price, and fabric filters','Product detail (photo gallery, size and color options, size guide, reviews)','Lookbook and seasonal collections','Shopping cart','Short checkout (guest checkout allowed, crypto payment)','Order confirmation and delivery tracking','Buyer account and order history'],
          structFsAdmin:['Sales dashboard (revenue, today orders, best sellers)','Orders (list, status, shipping, returns)','Products and stock (size and color variants, stock per warehouse)','Customers (buyer data, purchase history, customer groups)','Coupons and promos (discount codes, flash sales, free shipping)','Reports (sales, products, customers, CSV export)','Store settings (profile, crypto payments, shipping, tax)'],
          rtKicker:'Restaurant Website Collection', rtTitle:'20 Restaurant Website designs, finished & tested',
          rtLead:'The restaurant category is complete as well: 20 designs with different niches and visual styles, from fine dining to food trucks. Click any card to open its full details, the restaurant page structure, the restaurant admin panel complete with a POS cashier, and style variants.',
          rtNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          rtCount:'20 designs finished', rtViewAll:'View all 20 designs', rtFirstNiche:'General Restaurant and Culinary',
          rtFrontTitle:'Restaurant Pages', rtAdminTitle:'Restaurant Admin Panel',
          structRtFront:['Home (hero, opening hours, address, book a table button)','Text menu per section (starters, mains, desserts, drinks, packages)','Booking and ordering (table reservations, delivery, takeaway)','About the chef and kitchen (chef profile, kitchen story, local ingredients)','Private dining and events (event packages, room capacity, special requests)','Gallery (interior, dishes, atmosphere)','Contact (map, opening hours, phone, form)'],
          structRtAdmin:['POS cashier (dine-in orders, crypto payments, receipts)','Orders (kitchen, delivery, takeaway, real-time status)','Reservations and calendar (table bookings, waiting list, events)','Tables (floor plan, table status, merged tables)','Menu and categories (prices, photos, availability, packages)','Kitchen (cooking queue, critical ingredient stock, serving times)','Customers (visit history, preferences, loyalty program)','Staff (shift schedules, cashier, kitchen, and server roles)','Inventory (ingredient stock, suppliers, stocktaking)','Payments (crypto methods, reconciliation, refunds)','Reports (sales, best-selling menus, peak hours)','Coupons (promo codes, vouchers, member discounts)','Restaurant settings (profile, opening hours, tax, services)'],
          clKicker:'Clinic Website Collection', clTitle:'20 Clinic Website designs, finished & tested',
          clLead:'The clinic category is now complete too: 20 designs with different niches and visual styles, from general clinics to telemedicine. Click any card to open its full details, the clinic page structure, the clinic admin panel, and style variants.',
          clNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          clCount:'20 designs finished', clViewAll:'View all 20 designs', clFirstNiche:'General Clinic and Healthcare',
          clFrontTitle:'Clinic Pages', clAdminTitle:'Clinic Admin Panel',
          structClFront:['Home (specializations, location, practice hours, appointment CTA)','Doctor profiles (photo, specialization, practice schedule per doctor)','Services: one page per service (procedure details, preparation, prices)','Appointments (smart form: pick a service, doctor, date, and time)','Patient information (visit flow, document requirements, crypto payment)','Location and contact (map, address, phone, message form)','Privacy (patient data and medical record policy)','Education blog (health articles per category)'],
          structClAdmin:['Appointment requests (incoming list with statuses: pending, confirmed, done, cancelled)','Doctor schedules (practice calendar, leave, extra hours)','Patient list (patient data and visit history)','Services (manage services, prices, procedure durations)','Articles (write and publish education articles)','Messages (incoming messages from the contact form)','Clinic settings (profile, operating hours, location, crypto payment)'],
          prKicker:'Property Website Collection', prTitle:'20 Property Website designs, finished & tested',
          prLead:'The property category is complete as well: 20 designs with different niches and visual styles, from subsidized housing to Bali villas. Click any card to open its full details, the property page structure, the four role standalone panel, and style variants.',
          prNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          prCount:'20 designs finished', prViewAll:'View all 20 designs', prFirstNiche:'General Property and Real Estate',
          prFrontTitle:'Property Pages', prAdminTitle:'Platform Admin Panel', prAgentTitle:'Agent Panel', prOwnerTitle:'Owner Panel', prBuyerTitle:'Buyer Panel',
          structPrFront:['Home (buy, rent, and commercial search hero)','Property categories (houses, apartments, land, commercial, villas)','Featured properties (editor picks and newest listings)','Popular locations (favorite cities and areas)','Featured agents (verified agents with ratings)','Search and listings (filters for price, type, rooms, size, location)','Property details (photo gallery, floor plan, specifications, mortgage calculator)','Agent and agency profiles (listing portfolio and agent contact)','Area guides (area profiles, facilities, price ranges)','Home valuation (price estimates from comparable data)','Open house (visit schedules and registration)','Blog (tips for buying, selling, and property investment)'],
          structPrAdmin:['Platform dashboard (total listings, users, transactions)','Manage listings (moderation, featured, archive)','Manage users and roles (admin, agent, owner, buyer)','Manage agents and agencies (verification and licenses)','Platform reports (activity, top listings, popular areas)','Platform settings (categories, fees, crypto payment)'],
          structPrAgent:['Agent dashboard (active listings and incoming leads)','Manage own listings (add, edit, photos, status)','Leads and viewing schedules (prospects, follow ups, visits)','Commissions (commission history and payment status)','Agent profile (photo, license, work areas)'],
          structPrOwner:['Owner dashboard (own properties)','Consign sales and rentals (submit a property and its live status)','Incoming offers (offer list from buyers)','Property documents (certificates, building permits, digital archive)','Listing performance reports (viewed, saved, contacted)'],
          structPrBuyer:['Buyer dashboard (saved searches)','Favorites (saved properties and comparisons)','Viewing history (visit schedules and outcomes)','Saved mortgage simulations (installment scenarios per property)','My offers (status of submitted offers)'],
          pfKicker:'Portfolio Website Collection', pfTitle:'20 Portfolio Website designs, finished & tested',
          pfLead:'The portfolio category is now complete too: 20 designs with different niches and visual styles, from photographers to creative studios. Click any card to open its full details, the portfolio page structure, the portfolio admin panel, and style variants.',
          pfNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          pfCount:'20 designs finished', pfViewAll:'View all 20 designs', pfFirstNiche:'General Creative Portfolio',
          pfFrontTitle:'Portfolio Pages', pfAdminTitle:'Portfolio Admin Panel',
          structPfFront:['Home (big name and specialty, 3 to 6 best works shown right on the first screen)','Work index (every project with filters per work type)','Case study per project (challenge, process, and measurable results per project)','About (profile, skills, tools, and experience)','Contact (message form, email, and social media links)'],
          structPfAdmin:['Project list (add, edit, reorder, and archive projects)','Case studies (write case studies and result numbers per project)','About page (profile, photo, and skill list)','Incoming messages (messages from the contact form)','Settings (display profile, domain, and basic SEO)'],
          diKicker:'Digital Invitation Website Collection', diTitle:'20 Digital Invitation Website designs, finished & tested',
          diLead:'The digital invitation category is complete as well: 20 designs with different niches and visual styles, from Javanese traditional weddings to baby showers. Click any card to open its full details, the invitation page structure, the invitation admin panel, and style variants.',
          diNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          diCount:'20 designs finished', diViewAll:'View all 20 designs', diFirstNiche:'General Wedding Invitation',
          diFrontTitle:'Invitation Pages', diAdminTitle:'Invitation Admin Panel',
          structDiFront:['Hero (the celebrating names and the event date, with a countdown)','Essential block (event time, full address, dress code, and a map button)','Event schedule (the rundown per session from start to finish)','Profiles and story (profiles of the hosts and their story, when available)','Photo gallery (the best photos to share with guests)','Travel and stay (routes, parking, and nearby stay recommendations)','RSVP (attendance confirmation with a clear deadline)','Guest wishes (wishes and prayers from guests)','Digital envelope (send a gift in crypto or as the event directs)','FAQ (questions guests ask most often)'],
          structDiAdmin:['Guest list (add guests, guest groups, and a personal link per guest)','Incoming RSVPs (attendance confirmations and plus one counts)','Wishes (moderate wishes and prayers from guests)','Event settings (date, venue, dress code, and RSVP deadline)'],
          dbKicker:'Dashboard Website Collection', dbTitle:'20 Dashboard Website designs, finished & tested',
          dbLead:'The dashboard category is now complete too: 20 designs with different niches and visual styles, from sales analytics to SaaS metrics. Click any card to open its full details, the app shell structure, data and charts, settings, auth pages, and style variants.',
          dbNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          dbCount:'20 designs finished', dbViewAll:'View all 20 designs', dbFirstNiche:'General Dashboard & Web App',
          dbFirstAlt:'A monitor showing an analytics dashboard with charts and KPI cards on a desk',
          dbShellTitle:'App Shell & Modules', dbDataTitle:'Data, KPIs & Charts', dbSystemTitle:'Settings & Activity', dbAuthTitle:'Auth & Status Pages',
          structDbShell:['App shell: a collapsible navigation sidebar and a topbar with global search, a create button, notifications, and a profile menu','Panel home: a summary of the main modules for the design niche, all reachable from the sidebar','Complete module navigation per niche with icons, labels, and data count badges','Consistent breadcrumbs and page titles on every screen','Dark and light modes across the whole panel, following the chosen style variant'],
          structDbData:['KPI tiles: the headline number, an up or down trend percentage, and a 7 day sparkline','Main charts: line, bar, and donut charts with a date range picker and period comparison','Supporting charts per module: funnels, target vs actual, and hourly activity','Data tables: search, per column filters, sorting, row count options, and pagination','Colored status badges in tables and lists (active, pending, done, failed, archived)','Live indicators: a real time status dot and a last updated timestamp label','Report exports to CSV and PDF from every data page'],
          structDbSystem:['Tabbed settings: profile and workspace, team and roles, notifications, security, integrations, and billing','User management and access rights per role (admin, manager, staff, viewer)','Activity log: a history of every user action with time, actor, and action type filters','Display settings: panel theme, table density, and interface language'],
          structDbAuth:['Login (email and password, a remember me option, a forgot password link)','Register (new account signup and team invitation acceptance)','Forgot password (an email form and a password reset page)','Status pages: 404 not found, 403 no access, and a general error page'],
          blKicker:'Blog Website Collection', blTitle:'20 Blog Website designs, finished & tested',
          blLead:'The blog category completes the collection: 20 designs with different niches and visual styles, from tech blogs to history blogs. Click any card to open its full details, the reader side structure, the blog admin panel, and style variants.',
          blNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          blCount:'20 designs finished', blViewAll:'View all 20 designs', blFirstNiche:'General Blog & Online Magazine', ssCount:'20 designs finished', ssViewAll:'View all 20 designs', tvCount:'20 designs finished', tvViewAll:'View all 20 designs',
          blFrontTitle:'Reader Side', blAdminTitle:'Blog Admin Panel',
          structBlFront:['Home: the blog topic promise, a large featured article, and the latest article list','Category pages: every article per category with covers, excerpts, and pagination','Article pages: a comfortable reading column, an automatic table of contents, author info, related articles, and share buttons','Author pages: the author profile, specialty, and all of their articles','Archives and tags: monthly article archives and a page per tag','Search: article search with live suggestions as you type','Newsletter signup: subscribe forms on the home page, the article sidebar, and the end of articles','About: the blog story, the editorial promise, and writer team profiles','Contact: a message form, the editorial address, and social media links'],
          structBlAdmin:['Write and edit articles: a block editor, drafts, publish scheduling, previews, and per article SEO settings','Categories and tags: add, edit, and count articles per category and tag','Comments and moderation: approve, reply, hide, and mark as spam','Newsletter subscribers: the subscriber list, subscription status, and CSV export','Reading statistics: most popular articles, traffic sources, and daily reader trends','Blog settings: title, logo, navigation menu, static pages, and basic SEO'],
          ssKicker:'SaaS Website Collection', ssTitle:'20 SaaS Website designs, finished & tested',
          ssLead:'The SaaS and startup category holds 20 complete multi page SaaS website designs, not one page landing pages: feature pages, pricing, documentation, a blog, and a dashboard preview. Click any card to open its full details, its structure down to the standalone admin panel, and its style variants.',
          ssNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          ssFirstNiche:'Data Analytics SaaS',
          heroLine:'Ready to use website design digital files, 16 categories, 320 designs.',
          cardSub:'20 pages, HTML files + assets, Tested',
          modalTestiTitle:'Client testimonials',
          modalTestiNote:'Real client testimonial videos will appear here as soon as we receive them. We never show fabricated testimonials.',
          modalFaq:[{q:'How do I pay?', a:'Payment is by crypto only. Save your transaction hash, the hash is matched while your order is processed, then the file is sent with your package once payment is confirmed. Automatic on-chain verification is not active yet.'},{q:'What do I receive?', a:'One main folder with the complete coding files (HTML, CSS, JS), an image and icon assets folder, a short installation guide, and a usage license file.'},{q:'Can I use the files for client projects?', a:'Yes. One license covers one buyer and may be used for personal and commercial projects, including client projects, with no project limit.'}],
          ssPagesTitle:'Public Site Pages', ssDashTitle:'User Dashboard Preview', ssPanelTitle:'Standalone Admin Panel',
          structSsPages:['Product home: the core promise, customer logos, and a free trial call to action','Feature pages: one page per module with screenshots and benefits','Pricing page: monthly and annual plans, a comparison table, and billing FAQ','Solution pages: pages per user segment and per industry','Documentation: a quick start guide, feature guides, and API reference','Product blog: feature announcements, education articles, and case studies','Signup and login pages: registration, email verification, and team invitations','Security page: privacy policy, compliance, and service status','Contact and demo: a scheduled demo form and sales support'],
          structSsDash:['Overview: headline metric cards per product niche and trend charts','Core module: the main product workspace per niche, such as a pipeline, task board, or ticket queue','Data and reports: data tables, filters, and exports to CSV and PDF','Collaboration: comments, member mentions, and an activity history','Notifications: an in app notification center and email digests','Integrations: a connected app list and API keys','Workspace settings: team profile, member roles, and subscription billing'],
          structSsPanel:['Operator dashboard: total customers, subscription revenue, and active users','Customer management: business account list, active plans, and payment status','Plan and pricing management: features per plan, prices, and trial periods','Crypto billing: invoices, hash verification status, and renewal reminders','Internal user management: admins, support, and limited roles','Activity and audit log: a history of important platform changes','Platform settings: system email, status pages, and announcements'],
          tvKicker:'Travel Website Collection', tvTitle:'20 Travel Website designs, finished & tested',
          tvLead:'The travel and hotel category holds 20 designs with different niches and visual styles, from general travel agencies to flight and train ticket agents. Click any card to open its full details, the traveler side structure, the customer area, the standalone admin panel, and its style variants.',
          tvNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          tvFirstNiche:'General Travel Agency',
          tvFrontTitle:'Traveler Side', tvCustTitle:'Customer Area', tvPanelTitle:'Standalone Admin Panel',
          structTvFront:['Home: destination search, featured packages, and best seasons','Package catalog: every package and unit per category with photos and starting prices','Package and unit detail: itinerary or facilities, gallery, terms, and availability','Search and filters: destination, date, duration, budget, and trip type','Booking: participant data, add on choices, and crypto payment','Confirmation and e-ticket: booking code, voucher, and meeting point instructions','Testimonials and gallery: guest stories and real trip photos','Travel blog: destination guides and travel tips','Contact and branches: office address, service hours, and a message form'],
          structTvCust:['My orders: the booking list and payment status','E-tickets and vouchers: download and show at departure','Reschedule and cancellation: a request form and its process status','Trip history: completed trips and submitted reviews','Customer profile: personal data, travel documents, and emergency contacts'],
          structTvPanel:['Operator dashboard: bookings today, revenue, and filled occupancy or quotas','Package and unit management: prices, photos, facilities, and availability','Schedule management: departures, fleets, rooms, and quotas per date','Booking management: confirmation, crypto payments, reschedules, and cancellations','Partner and guide management: drivers, guides, instructors, and task assignments','Customer management: guest data, trip history, and incoming messages','Reports: sales per package, busiest seasons, and booking sources','Site settings: promos, static pages, and crypto payment methods'],
          edKicker:'Course Website Collection', edTitle:'20 Course Website designs, finished & tested',
          edLead:'The education and online course category holds 20 complete course website designs, not blogs: a course catalog, instructor pages, pricing, and an enrollment flow through payment. Click any card to open its full details, its structure down to the standalone admin panel, and its style variants.',
          edNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          edCount:'20 designs finished', edViewAll:'View all 20 designs', edFirstNiche:'English Language Course',
          edCatalogTitle:'Course Catalog and Pages', edTeacherTitle:'Instructors and Enrollment', edPanelTitle:'Standalone Admin Panel',
          structEdCatalog:['Home: the learning outcome promise, featured courses, and course search','Course catalog: every class per category with level, duration, and price','Course detail: a syllabus per session, prerequisites, and learning outcomes','Category pages: classes per topic, such as languages, coding, or design','Class schedules: live sessions, recorded classes, and cohort calendars','Alumni testimonials and results: graduate stories and work portfolios'],
          structEdTeacher:['Instructor pages: profiles, expertise, experience, and classes taught','Pricing page: per class prices, bundle packages, and cohort promos','Enrollment flow: pick a class, fill in data, choose a schedule, pay in crypto','Confirmation and class access: schedules, online class links, and starter materials','Prospective student FAQ: requirements, refunds, certificates, and how learning works'],
          structEdPanel:['Operator dashboard: active students, new enrollments, and course revenue','Course management: materials, syllabus, prices, and schedules per class','Instructor management: profiles, teaching schedules, and per session fees','Enrollment management: crypto payment confirmation, reschedules, and cancellations','Student management: learning progress, attendance, and certificates','Reports: best selling courses, completion rates, and enrollment sources','Site settings: promos, static pages, and crypto payment methods'],
          nwKicker:'News Website Collection', nwTitle:'20 News Website designs, finished & tested',
          nwLead:'The news and magazine category holds 20 multi section news portal designs, not personal blogs: top stories, a breaking news ticker, ad slots, and many sections. Click any card to open its full details, its structure down to the standalone editorial panel, and its style variants.',
          nwNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          nwCount:'20 designs finished', nwViewAll:'View all 20 designs', nwFirstNiche:'General News Portal',
          nwHeadTitle:'Top Stories and Ticker', nwSectionTitle:'Sections, Columns, and Ads', nwPanelTitle:'Standalone Editorial Panel',
          structNwHead:['Top story: the single biggest story with a large photo in the lead position','Breaking news ticker: a running text strip for the latest news and live coverage','Editor highlights: editor picks and the most popular stories today','Latest news index: a chronological list of every story per publish hour'],
          structNwSection:['Sections and columns: a page per channel with its own channel top story','Story pages: headline, summary, photos and video, author info, and related stories','Ad slots: header, sidebar, inside articles, and dedicated sponsor pages','Author and topic pages: journalist profiles and all of their writing per topic','Newsletter and notifications: a daily news subscription form','About the newsroom: the media profile, cyber media guidelines, and ad info'],
          structNwPanel:['Editorial dashboard: stories published today, traffic, and stories awaiting publish','Write and edit stories: an article editor, lead photos, tags, and publish scheduling','Channel and column management: add channels, menu order, and special pages','Comment moderation: approve, hide, and mark as spam','Ad management: positions, run periods, and advertiser materials','Journalist and role management: reporters, editors, and media admins','Reading statistics: most popular stories, traffic sources, and trends per channel','Portal settings: logo, menu, static pages, and basic SEO'],
          agKicker:'Agency Website Collection', agTitle:'20 Agency Website designs, finished & tested',
          agLead:'The creative and digital agency category holds 20 service agency website designs, not generic corporate company profiles: case studies, a service list, and clear pricing plans for every service niche. Click any card to open its full details, its structure down to the standalone admin panel, and its style variants.',
          agNote:'All sixteen categories have now reached 20 designs: marketplace, company profile, landing page, fashion store, restaurant, clinic, property, portfolio, digital invitation, dashboard, blog, SaaS and startup, travel and hotel, education and online courses, news and magazines, and creative and digital agencies. The ARSIP KREATIF mockup library collection is complete: 320 designs, 20 designs per category.',
          agCount:'20 designs finished', agViewAll:'View all 20 designs', agFirstNiche:'Digital Marketing Agency',
          agCaseTitle:'Case Studies and Services', agPackTitle:'Pricing Plans and Briefs', agPanelTitle:'Standalone Admin Panel',
          structAgCase:['Agency home: the client result promise, client logos, and headline achievement numbers','Service list: one page per service with work scope and promised outcomes','Case studies: a project list per industry with challenges, process, and measured results','Case study detail: project gallery, client testimonials, and before and after numbers','Team profiles: leaders and specialists per division with their expertise','Insights blog: strategy and trend articles for prospective clients'],
          structAgPack:['Pricing plans: service package tiers with contents, duration, and clear starting prices','Project brief form: needs, budget, deadline, and prospective client contact','Consultation flow: pick a call schedule, receive a summary, and follow up the proposal','Proposal page: proposal documents and client approval status','Prospective client FAQ: how engagements work, revisions, crypto payment, and file ownership','Contact and location: studio address, service hours, and communication channels'],
          structAgPanel:['Agency dashboard: incoming briefs, running projects, and active proposal value','Case study management: add projects, galleries, results, and client testimonials','Service and plan management: package contents, prices, and display order','Brief and lead management: follow up status, notes, and CSV export','Team management: member profiles, divisions, and career pages','Blog management: write articles, categories, and publish schedules','Site settings: logo, menu, static pages, and basic SEO'],
          lpFlowTitle:'Page Section Order', lpPanelTitle:'Editor & Analytics Panel',
          structLpFlow:['Navigation bar (logo, menu, CTA button)','Hero (headline, subheadline, CTA, product visual)','Logo bar (row of partner & media logos)','Problem section (the pain visitors feel)','Solution showcase (the solution & key features with visuals)','Social proof (result numbers, user quotes, ratings)','How it works (how it works in 3 steps)','Pricing preview (packages & sample prices)','FAQ (accordion)','Final CTA & footer'],
          structLpPanel:['Page editor (change copy, images & prices without code)','A/B testing (hero & CTA variants, winner picked from data)','Per-section conversion analytics','Manage incoming leads (list, status, CSV export)','Domain & publishing settings'],
          mpBuyerTitle:'Buyer Side', mpSellerTitle:'Seller Panel', mpAdminTitle:'Admin Panel',
          structBuyer:['Marketplace home','Category pages','Search results & filters','Seller storefront page','Product detail (photo gallery, variants, reviews)','Shopping cart','One-page checkout','Order confirmation & tracking','Buyer account & order history','Reviews & ratings','Help center & returns'],
          structSeller:['Seller dashboard','Products & stock','Incoming orders & shipping','Earnings & payouts','Buyer messages','Store settings'],
          structAdmin:['Seller & product moderation','User management','Category management','Commissions & service fees','Orders & payments','Disputes & refunds','Content & campaigns','Analytics & reports'],
          demoTitle:'Demo video: testing against our own test website',
          demoLead:'The slot below is reserved for a demo video showing the security-line files used against the ARSIP KREATIF own test website, a site we built specifically to be tested, not a site belonging to anyone else. The video will be added once its recording is finished.',
          demoSlot:'Demo Video: Our Own Test Website', demoSoon:'Coming soon, awaiting the genuine demo recording',
          detailStructure:'Complete structure inside the file',
          priceKicker:'Website File Packages', priceTitle:'Everything sold here is a file',
          priceLead:'There are no services in this studio, what you buy is always a complete digital file, ready to install: the design files, code, assets, and its guide. Pay in crypto, save your transaction hash, and the file is sent with your package once payment is confirmed. Prices below are sample prices for guidance; the final figure is always confirmed in writing before you pay.',
          fromLabel:'Starting from', samplePrice:'Sample price', pickBtn:'Select',
          cryptoNote:'Payment is crypto only. On-chain verification is not active yet.',
          tiers:[
            { name:'File Package: Landing Page', for:'A single-category file for promoting a product or a campaign with one clear goal.', amount:'$20', pick:'File Package: Landing Page', btn:'Choose This File Package',
              feats:['Complete 1-page file: the screens + everything in them','Ready-to-edit copywriting structure, swap in your text & brand','WhatsApp button & lead form already wired in the file','Step-by-step installation guide file included','Use license for 1 brand / project'] },
            { name:'File Package: Business Website', for:'Business-category files: company profiles, online stores, restaurants, clinics, property, and similar.', amount:'$35', pick:'File Package: Business Website', btn:'Choose This File Package', featured:true,
              feats:['Files for up to 10 pages + a product catalog','Ready-to-install admin panel file included','Crypto payment & WhatsApp integration already in the file','Setup guide file for SEO, maps & analytics','Every style version of the chosen category included'] },
            { name:'File Package: Marketplace & Systems', for:'Multi-vendor marketplace, dashboard, and web app files with complete flows.', amount:'$50', pick:'File Package: Marketplace & Systems', btn:'Choose This File Package',
              feats:['Complete architecture & feature files per category','Seller accounts, commissions & sales report modules inside the file','Complete admin dashboard file','Written installation & usage documentation inside the package','Commercial license for your client projects'] }
          ],
          addonsTitle:'Add-on Products: Files & Kits',
          addonsLead:'These are digital files too, finishing touches so your brand looks complete, bought separately or bundled with a file package.',
          addons:[
            { name:'Logo & Branding Package', desc:'Main logo + variants, color palette, typography, and a brand usage guide in one kit file.', price:'$20' },
            { name:'Social Media Templates', desc:'30 ready-to-edit feed & story templates in your brand style, consistent without a daily designer.', price:'$10' },
            { name:'SEO Kit (Guide & Checklist File)', desc:'A guide file covering keyword research, page structure, meta tags, sitemap, and a Google Search Console registration checklist, you work through it yourself, step by step.', price:'$20' },
            { name:'Maintenance Kit (Checklist & Guide File)', desc:'A checklist + guide file for backups, security updates, and speed checks so you can maintain your site yourself every month.', price:'$15' }
          ],
          dpKicker:'Digital Products: Raw Files', dpTitle:'Buy once, use across many projects',
          dpLead:'Complete source files with a commercial-use license for your projects and your clients. Delivered as a tidy archive with an installation guide.',
          dpItems:[
            { img:__I[0], alt:'Ultrawide monitor showing a video editing timeline in a studio',
              cat:'For AI Agents & Editors', name:'Agent Pack: Video Editing', pick:'Agent Pack: Video Editing', price:'$25', btn:'Request Details',
              desc:'A working-file pack so your AI agent or editor produces vertical videos at studio standard, without trial and error.',
              feats:['Subtitle presets in the measured safe zone (TikTok 660 px · Shorts 672 px from the bottom)','Framing rule: the speaker stays centered, following whoever is speaking in the audio','0–3 second hook structure + keyword highlight pattern','Opening thumbnail template for every video','Title, hashtag, and file-naming guide for affiliate content'] },
            { img:__I[1], alt:'Modern office building seen from below, illustrating the company profile category',
              cat:'For Developers & Freelancers', name:'Website Raw-File Bundle', pick:'Website Raw-File Bundle (16 categories)', price:'$50', btn:'Request Details',
              desc:'The entire design catalog in one bundle, a professional starting point for your next client project.',
              feats:['16 design categories, each in several style versions','Clean, responsive code that is easy to rebrand','Image assets & customization guide per category','Commercial license for client projects','Minor version updates for 6 months'] }
          ],
          navAffiliate:'Affiliates', navPublish:'App Publishing', navBrand:'Brand Kit',
          affKicker:'Affiliate Program', affTitle:'Promote our files, earn crypto commissions',
          affLead:'The affiliate program is still coming soon and is not running yet, affiliate registration is not open. The plan works like TikTok Shop and Tokopedia affiliates: you share links and videos featuring our files, and every purchase through your link earns you a commission. Commissions are planned to be paid in crypto (USDC/USDT) to your wallet once the program is live. Every product is a digital file, so there is no stock and no shipping to handle.',
          affSteps:[
            { t:'Register & get your unique link', d:'Affiliate registration is not open yet. Once the program is live, you fill in the order form and choose "Affiliate Program" to receive a unique referral link that marks every sale as yours.' },
            { t:'Make videos & share', d:'Promote through vertical videos in TikTok / Tokopedia Play style, stories, or regular posts. Sample material and the 0–3 second hook guide are in the Agent Pack: Video Editing.' },
            { t:'Your buyer pays', d:'Buyers from your link pay in crypto as usual. Referral attribution is planned to last 30 days from the first click.' },
            { t:'Commission paid in crypto', d:'Once the program is live and the buyer payment is confirmed, your commission is recorded and paid in USDC/USDT to your wallet address.' }
          ],
          affTierTitle:'Planned commission per category (sample rates)',
          affTiers:[
            { name:'Affiliate: Website Files', for:'Commission from website file packages & templates sold through your link.', amount:'10%', pick:'Affiliate Program: Website Files', btn:'Coming Soon',
              feats:['Applies to all website file packages','30-day click attribution','Per-link click & sales reports','Crypto payout in USDC / USDT'] },
            { name:'Affiliate: Digital Products', for:'Commission from agent packs, raw-file bundles, and add-on kits.', amount:'15%', pick:'Affiliate Program: Digital Products', btn:'Coming Soon', featured:true,
              feats:['Applies to agent packs & bundles','30-day click attribution','Ready-to-use sample video material','Crypto payout in USDC / USDT'] },
            { name:'Affiliate: Security Line', for:'Commission from Arsip Kreatif Security line files (separate license).', amount:'20%', pick:'Affiliate Program: Security Line', btn:'Coming Soon',
              feats:['Highest rate for specialist products','30-day click attribution','Legitimate, authorized promotion only','Crypto payout in USDC / USDT'] }
          ],
          affVideoTitle:'Product & affiliate videos',
          affVideoLead:'A vertical video feed like TikTok and Tokopedia Play: each video showcases one file with its product tag. The slots below are reserved for genuine videos, our demo videos and the first affiliate videos will appear here; we never post fabricated videos.',
          affVideos:[
            { plat:'TikTok', title:'60-second tour: inside the Multi-Vendor Marketplace file', tag:'File: Multi-Vendor Marketplace', dur:'0:60' },
            { plat:'Tokopedia Play', title:'Digital unboxing: Agent Pack: Video Editing', tag:'Agent Pack: Video Editing', dur:'0:45' },
            { plat:'TikTok', title:'First affiliate: how I promote the UX/UI files', tag:'Affiliate Program', dur:'0:30' },
            { plat:'Reels', title:'Before–after: the Premium Landing Page mockup', tag:'File: Premium Landing Page', dur:'0:35' }
          ],
          affSoon:'Coming soon, awaiting genuine videos',
          affNote:'Note: the affiliate program is still coming soon and is not running yet. Genuine videos are embedded as video files or official TikTok/YouTube embeds once available. Commission figures are sample rates for the planned program and are confirmed in writing once affiliate registration opens and is processed.',
          affJoin:'Coming Soon',
          pubKicker:'Deployment & Publishing Notes', pubTitle:'From a website to an app on the Play Store & App Store',
          pubLead:'This panel is a static site, so the fastest route to the app stores is to wrap it as a PWA and then publish it as an app. The step-by-step notes are below, do them after the site is live (see the Installation Guide).',
          pubSteps:[
            { t:'1. Turn it into a PWA', d:'Add a manifest.webmanifest file (app name, 192px & 512px icons, theme color) and a simple service worker so the site can be installed from the browser ("Add to Home Screen") and still opens on a poor connection. This site is already responsive and on HTTPS, the two main requirements are met.' },
            { t:'2. Test PWA readiness', d:'Run a Lighthouse audit in Chrome DevTools (the PWA category must pass) or enter your site URL at pwabuilder.com, its score and downloadable packages show what is still missing.' },
            { t:'3. Publish to Google Play (the TWA route)', d:'Create a Google Play Console account (one-time US$25 registration fee). Generate the Android package with the Bubblewrap CLI or PWABuilder from your site manifest, the format is a Trusted Web Activity (TWA), so the app shows your site full-screen with no address bar. Upload the .aab file, fill in the listing (title, description, screenshots), then submit for review.' },
            { t:'4. Link site & app (Digital Asset Links)', d:'For the TWA to display full-screen, place a .well-known/assetlinks.json file on your site containing the SHA-256 fingerprint of your app signing key. Without it the app still works, but shows the browser address bar.' },
            { t:'5. Publish to the App Store (the wrapper route)', d:'Apple does not accept TWAs; wrap the PWA with Capacitor or the PWABuilder iOS package, then build & sign it via Xcode. This needs an Apple Developer account (US$99 per year) and submission through App Store Connect. Mind Apple Guideline 4.2: an app that merely mirrors a website can be rejected, add app value such as push notifications, offline mode, or quick account access to pass review.' },
            { t:'6. Pass the store reviews', d:'Prepare a privacy policy URL, a contact address, and a test account for reviewers. Google Play usually reviews new apps within a few days; the App Store typically takes 1–3 days per submission. Fixes requested by reviewers are simply uploaded as a new version, the site itself does not need to change.' },
            { t:'7. Update without re-releasing', d:'Because the app wraps the same site, content, price, and catalog changes only need a site redeploy, the app on user phones immediately shows the newest version with no store update. A re-release is only needed when the icon, name, or wrapper configuration changes.' }
          ],
          pubCostTitle:'Costs & preparation (honest summary)',
          pubCosts:[
            'Google Play Console: US$25 one-time for the lifetime of the account, the cheapest and fastest route for Android.',
            'Apple Developer Program: US$99 per year, mandatory for the App Store, and you need a Mac/Xcode or a cloud build service to sign the app.',
            'Store fees are paid with an international credit/debit card; if your Indonesian bank card is declined, a virtual card (VCC) from a third-party provider is the alternative. Our own site and product fees stay crypto-first regardless.',
            'There is no store fee for the pure PWA route ("Add to Home Screen"), use it while the Play Store / App Store process runs.',
            'An active domain & HTTPS are required for every route above; both are already covered in the Installation Guide.'
          ],
          payPrimary:'Primary · Most Efficient',
          bkKicker:'Brand Kit & Licensing', bkTitle:'The logo, colors, fonts, and usage rules',
          bkLead:'This kit sums up the ARSIP KREATIF identity and its license terms, written plainly. Buyers can read exactly what the kit includes, what rights they get from the files they buy, and what rights stay with the store owner.',
          bkLogoTitle:'The ARSIP KREATIF logo',
          bkLogoNote:'The logo mark stays the same, only the name changed from the previous one. The light version is used on dark backgrounds, the dark version on light backgrounds.',
          bkPalTitle:'Color palette',
          bkColors:[{n:'Ink',h:'#171410'},{n:'Brass',h:'#9A7B34'},{n:'Soft Brass',h:'#C9AE6E'},{n:'Paper',h:'#FAF8F3'},{n:'Charcoal',h:'#14110B'}],
          bkFontNote:'Fonts: Marcellus for headings, Manrope for body text, and Cormorant Garamond italic for occasional word accents.',
          bkKitTitle:'What the brand kit contains',
          bkKit:['Logo mark and wordmark files (SVG and PNG, light and dark versions)','The full color palette with hex codes','The fonts used for headings and body text','Logo usage rules, also written on this page','Product card and header templates for the store look'],
          bkRulesTitle:'Logo usage rules',
          bkRules:['Keep clear space around the logo, at least the height of the letter A in the wordmark.','Do not change the logo colors, proportions, or layout.','Do not place the logo on busy backgrounds or heavily patterned photos.','Do not add shadows, gradients, or other effects to the logo.','Use the light version on dark backgrounds and the dark version on light backgrounds.'],
          bkLogoLicTitle:'Logo & brand license',
          bkLogoLic:['The ARSIP KREATIF logo and name belong to the store owner.','File buyers receive no rights whatsoever over this logo and brand. Only the product files are bought.','The logo may not be resold, shared, or claimed as your own.','The logo may not be used to imitate this store or to build a lookalike store.','The logo shown inside mockups is only a sample look. Buyers must replace it with their own brand.'],
          bkFileLicTitle:'Product file license',
          bkFileLic:['One license covers one buyer.','Files may be used for personal and commercial projects, including client projects, with no project limit.','Files may not be resold as files, shared for free, or uploaded to file-sharing sites.','Files may not be claimed as your own work.','Security line files are only for testing systems you own or that have given written permission.','Breaking the license means access is revoked and no refund is given.'],
          bkDraftNote:'Honest note: this brand is not final yet. The website domain has not been bought, so the name and logo may still change once the official domain is secured. The license terms above apply to the brand shown on this page.',
          payKicker:'Payment', payTitle:'Checkout: pay in crypto',
          payLead:'Payments in this store are crypto only (USDC, USDT, ETH, BNB on EVM networks). Transfer to the receiving wallet address, then save your transaction hash and send it with your order. On-chain verification is not active on this page yet, so your hash is matched while your order is processed and the file is sent with your package once payment is confirmed. Google sign-in, the Privy wallet, and EVM wallet sign-in are still coming soon and cannot be used yet.',
          payCoinsNote:'EVM networks: Ethereum · BNB Chain · Base · Polygon',
          payMethodsTitle:'Payment method',
          payActive:'Active, crypto payment', paySoon:'Coming soon',
          payMethods:[
            { n:'Crypto: USDC · USDT · ETH · BNB', d:'The only payment method in this store. Transfer to the receiving wallet address, then save your tx hash so it can be matched while your order is processed. Automatic on-chain verification is not active on this page yet.', live:true }
          ],
          qaStrip:'<strong>Every file is tested before it is sold.</strong> Its screens are checked one by one, links & buttons are tried, the layout is checked on phone and desktop, and the package contents are matched against their listed contents. A file that has not passed testing is not shown as available.',
          paySteps:[
            { t:'1. Order a file', d:'Choose a file from the catalog, then build your order in the Order a File form. Google sign-in, the Privy wallet, and EVM wallet sign-in are still coming soon and are not active on this page yet.' },
            { t:'2. Pick a file', d:'Choose a file from the catalog and receive its final total breakdown in crypto. No hidden fees.' },
            { t:'3. Pay in crypto', d:'Send exactly the total to the receiving wallet address shown beside these steps, from your own EVM wallet.' },
            { t:'4. Save your transaction hash', d:'After your transfer, save your transaction hash (tx hash) and send it with your order. Automatic on-chain verification is not active yet, so the hash is matched while your order is processed, never unlocked automatically by this page.' },
            { t:'5. File sent with your package', d:'Once your payment is confirmed, the file you bought is sent with your order package. Direct download from this page is not available yet.' }
          ],
          payWalletLabel:'Receiving wallet address (EVM)',
          payWalletPlaceholder:'0x0000…0000, the real address is set by the site owner during installation (Guide step 6)',
          payCopy:'Copy Address', payCopied:'Address copied.', payCopyFail:'Auto-copy failed, please copy the address manually.',
          payWalletNotSet:'Address not set yet, the site owner fills in walletAddress in the CONFIG block during installation.',
          payWalletNote:'Always match this address against the one stated in your order confirmation message. Transfers sent to the wrong network cannot be reversed.',
          verifyTitle:'Already paid? Save your transaction hash',
          verifyLead:'After your transfer, copy the transaction hash (tx hash) from your wallet or explorer and keep it safe. On-chain verification is not active on this page yet, so the button below only checks the hash format and never unlocks anything. Your hash is matched while your order is processed, then the file is sent with your package once payment is confirmed.',
          verifyPh:'Paste your tx hash here, e.g. 0x…',
          verifyBtn:'Check Hash Format',
          verifyNote:'This panel only checks the hash format on your device. On-chain verification (amount, destination address, and network) is not active yet because the indexer and backend are not connected. File access stays locked until the verification backend is connected, see Installation Guide steps 5 to 6.',
          verifyEmpty:'Paste your transaction hash first, a hash starts with 0x and is 66 characters long.',
          verifyInvalid:'Invalid hash format. An EVM transaction hash must start with 0x followed by 64 hexadecimal characters. Check your copy again, never guess a hash.',
          verifyChecking:'Checking the hash format…',
          verifyOk:'Valid hash format. On-chain verification is not active yet, so this hash does not unlock anything. Save your hash and send it with your order: the hash is matched while your order is processed, then the file is sent with your package once payment is confirmed.',
          verifyPending:'Valid hash format. On-chain verification is not active yet, so this hash does not unlock anything. Save your hash and send it with your order: the hash is matched while your order is processed, then the file is sent with your package once payment is confirmed.',
          verifyProdLabel:'Purchased product',
          notHosting:'<strong>What you are buying is a digital file.</strong> A file only, not a hosting service and not a custom website build. You buy the design file, the file is sent with your package once your payment is confirmed, and you install it yourself. Hosting and your domain stay fully yours and under your control; setup steps & deployment recommendations are in the Installation Guide.',
          accessKicker:'My Access', accessTitle:'Your purchased files, locked until verification is live',
          accessLead:'This section lists your order files. Sign-in and on-chain verification are not active yet, so every file stays locked on this page. Once your payment is confirmed, your file is sent with your order package, not downloaded from this page.',
          accessNote:'The list above is display only. File access stays locked until the verification backend is connected during a full installation. A paid file is sent with your package once payment is confirmed.',
          accessLocked:'Locked, on-chain verification is not active yet',
          accessOpen:'Locked, waiting for the verification backend',
          accessItems:[
            { name:'Website Raw Files', desc:'Source-code archive and assets for the category you bought. The file is sent with your package once payment is confirmed.' },
            { name:'Website Design Mockup', desc:'The full-resolution mockup file of the design (style version) you ordered, sent with your order package.' },
            { name:'Digital Products & License', desc:'Agent packs, bundles, and the commercial-use license for what you bought, sent with your order package.' }
          ],
          secKicker:'Arsip Kreatif Security: Separate Line', secTitle:'Security files for vulnerability hunters',
          secLead:'The security line stands alone, with pricing and licensing separate from the studio products. Just like the studio line, what is sold here is digital files, web application security audit tooling for legitimate use: official bug bounty programs, authorized pentests, and defensive research. No consultation or mentoring services.',
          secItems:[
            { name:'Skill Pack: Web Auditing', desc:'A set of agent skill files for API, authorization, business-logic, and injection audits, reviewed and corrected against best-practice references.', price:'$125', pick:'Security Line: Web Audit Skill Pack' },
            { name:'Playbook & Report Templates', desc:'A structured hunting methodology, per-class vulnerability checklists, and report templates ready to pass bounty program triage.', price:'$125', pick:'Security Line: Playbook & Report Templates' },
            { name:'PoC & Evidence File Pack', desc:'Evidence-note templates, screenshot & log formats, and a findings archive folder structure so your submissions stay tidy and re-checkable.', price:'$125', pick:'Security Line: PoC & Evidence File Pack' }
          ],
          secNote:'License note: security-line materials are only for testing systems you own or that have given you written permission. Prices in this line cannot be combined with studio-line promotions.',
          testiTitle:'Client video testimonials',
          testiLead:'We keep a dedicated space for genuine video testimonials from security-line clients. The slots below will be filled as soon as we receive the first videos, we never display fabricated testimonials.',
          testiSlot:'Video Testimonial', testiSoon:'Coming soon, awaiting genuine client videos',
          secPickBtn:'Choose This File',
          procKicker:'How It Works', procTitle:'From picking a file to the file in your hands',
          procSteps:[
            { t:'Pick a File', d:'Browse the catalog, open the details, and check the package contents, the screens, style versions, and everything you get inside the file, transparent before you buy.' },
            { t:'Pay', d:'Build your order in the Order a File form, then pay the total in crypto to the receiving wallet address. Sign-in is still coming soon and is not required.' },
            { t:'Save Your Hash', d:'Save your transaction hash and send it with your order. Automatic on-chain verification is not active yet, so the hash is matched while your order is processed.' },
            { t:'Receive & Install Yourself', d:'Once your payment is confirmed, your file is sent with your order package. Install it yourself following the Installation Guide, the file is entirely yours.' }
          ],
          guideKicker:'Installation Guide', guideTitle:'A ready-made panel: deploy it yourself, hassle-free',
          guideLead:'This site is designed as a finished panel that is ready to install for clients. Follow the steps below from start to launch; no step requires contacting us.',
          guideSteps:[
            { t:'Prepare the site files', d:'The site package consists of the index.html file and the assets folder. Never separate them, every image is read from the assets folder via relative paths, so the folder structure must stay intact.' },
            { t:'Deploy to Vercel (top recommendation)', d:'Open vercel.com, sign up free, choose Add New → Project, then upload the site folder (drag & drop) or connect your Git repository, and click Deploy. In under a minute the site is live with HTTPS enabled and a global CDN, free at small scale, and every file change automatically publishes the newest version.' },
            { t:'Other deployment options', d:'Netlify and Cloudflare Pages work the same way: drag the site folder into the dashboard and you are done. For your own hosting (cPanel / VPS), upload index.html and the assets folder into the public_html directory via File Manager or FTP, then make sure HTTPS is active in your hosting panel.' },
            { t:'Connect your own domain', d:'In Vercel: Settings → Domains → enter your domain, then add the DNS records shown (A / CNAME) at your domain provider. Wait for propagation (usually minutes to a few hours); the HTTPS certificate is issued automatically. Similar steps apply on Netlify and Cloudflare Pages.' },
            { t:'Enable Google sign-in → automatic wallet (Privy)', d:'Sign up at privy.io and create a new app. In the Privy dashboard: (1) enable Google as the primary login method, (2) under Embedded Wallets enable "Create wallets automatically for users who do not have one" so every client who signs in with Google instantly gets a wallet without noticing, (3) also enable external Wallet (EVM) login as the alternative path, and (4) add your site domain to the allowed-domains list. Copy the App ID and paste it into the privyAppId variable in the CONFIG block at the top of the index.html script. For automatic hash verification, connect your indexer/backend service (e.g. an explorer webhook or RPC node) that reads the tx hash, checks the amount + destination address + network, then marks the product access as open on the client Privy account. Until this step is complete, the sign-in buttons only show a preview notice and the verification box only checks hash format without unlocking anything.' },
            { t:'Set the payment wallet address', d:'In the same CONFIG block, fill walletAddress with your own EVM wallet address (0x… format). The address automatically appears in the Payment section and powers the Copy Address button. Test with a small transfer first, and never place a private key or seed phrase in any site file.' },
            { t:'Optional later: a payment gateway (cards, bank, e-wallets)', d:'This store runs on crypto only, so this step is not required. If you later want to add credit cards, Indonesian bank transfers, DANA, GoPay, OVO, or QRIS, sign up for a payment gateway (Midtrans or Xendit) under your own name, complete the business verification, then connect it through your backend/indexer, gateway API keys NEVER go into this static site file; they live on the backend server, and the gateway payment notification (webhook) is what marks file access as open, exactly like hash verification for crypto. Test the whole flow in sandbox mode before going live.' },
            { t:'Replace sample prices & sample photos', d:'Every figure marked "sample price" is a placeholder, replace it with your own pricing in the catalog and package data in the script. Sample photos in the assets folder can be replaced with your own product photos using the same file names.' },
            { t:'Add genuine video testimonials', d:'Once you receive your first client testimonial video, replace the "Coming soon" slot in the security line with the real video file (a video element) or your player embed. Never install fabricated testimonials, one genuine video is far more convincing than three fake ones.' },
            { t:'Pre-launch checklist for clients', d:'Make sure: HTTPS is active, Privy sign-in has been tested with a real Google account and a real wallet, the payment wallet address is correct, final prices are in place, and 2FA is enabled on your Vercel, Privy, and domain registrar accounts.' }
          ],
          hardTitle:'This panel security: reviewed & self-tested',
          hardItems:[
            'No server & no database: this panel is static, so no user data is stored anywhere or can leak from our side.',
            'All form input is assembled only on the visitor device (in tab memory) and rendered as plain text, never as HTML, so scripts cannot be injected through it (XSS-safe).',
            'A Content-Security-Policy header restricts script, style, and image sources to our own domain and Google Fonts only, and the page may only be framed by its own domain.',
            'No trackers, third-party analytics, or external scripts besides fonts, the attack surface is kept as small as possible.',
            'We tested this panel ourselves with common attack patterns (form injection, link manipulation, and basic XSS payloads) before handover.',
            'The login credential (Privy App ID) is public by design but restricted per domain in the Privy dashboard, private keys never exist in site files.'
          ],
          faqKicker:'Frequently Asked', faqTitle:'Before you order',
          faq:[
            { q:'What exactly am I buying here?', a:'A digital file, that is all. You are buying the UX/UI design file (the complete mockup screens and everything in them), the code files, the assets, and its installation guide. This is not a hosting service, not a custom website build, and there is no server we provide for you. You buy the design file, the file is sent with your package once your payment is confirmed from its transaction hash, and you install it yourself following the Installation Guide.' },
            { q:'How do I pay? Does it have to be crypto?', a:'Yes, payments in this store are crypto only (USDC, USDT, ETH, BNB on EVM networks). Transfer to the receiving wallet address, then save your transaction hash and send it with your order. Automatic on-chain verification is not active yet, so the hash is matched while your order is processed and the file is sent with your package once payment is confirmed. The flow is always the same: pick a file, pay, send the hash, receive the file with your package.' },
            { q:'Are the files tested before they are sold?', a:'Yes. Every file is tested before it is sold: the screens are checked one by one, links and buttons are tried, the layout is checked on phone and desktop widths, and the package contents are checked against the listed contents. A file that has not passed testing is not listed as available.' },
            { q:'I do not have a crypto wallet. How do I sign in and pay?', a:'For now you do not need to sign in at all. Google sign-in with an automatic Privy wallet and EVM wallet sign-in are still coming soon and are not active on this page yet. Build your order in the Order a File form, pay in crypto from your own wallet to the receiving wallet address, then send its transaction hash with your order so it can be matched while your order is processed.' },
            { q:'Does ARSIP KREATIF provide hosting like Hostinger?', a:'No. We are not a hosting provider and we do not rent out servers. What we provide is website files, design mockups, and digital assets under your branding, the files become entirely yours. Hosting and your domain are managed by you, under your own name; setup steps and deployment recommendations (Vercel, Netlify, Cloudflare Pages, or your own hosting) are fully covered in the Installation Guide, so you are never locked in to us.' },
            { q:'Are the prices on this page final?', a:'Not yet. Every figure on this page is a sample price to give you a range. The final price is always confirmed in writing before you pay, no surprise costs afterwards.' },
            { q:'How many design versions can I choose from?', a:'Every category in the catalog has several style versions (for example classic light, elegant dark, or bold contrast). You pick one version as the base, then colors and typography are adapted to your brand.' },
            { q:'Do I receive the source files?', a:'Yes, the source file is the product itself. Every purchase is a complete digital file (source code + assets + guide) that becomes yours after your payment is verified, including the marketplace and system file packages.' },
            { q:'I want to install this panel for my own clients. What needs configuring?', a:'Follow the Installation Guide on this page: deploy (we recommend Vercel), connect a domain, enable Privy sign-in, enter your payment wallet address, and replace the sample prices. All settings are centralized in the CONFIG block at the top of the file, no need to contact us for each installation.' },
            { q:'Why is the security line priced separately?', a:'The security line contains professional tooling for audits and bug bounties, with different licensing and dedicated guidance, so it is managed and priced separately from the studio products.' },
            { q:'How does the affiliate program work?', a:'The affiliate program is still coming soon and is not running yet, affiliate registration is not open. The plan works like TikTok Shop / Tokopedia affiliates: register, receive a unique referral link, then promote our files, most effectively through vertical videos with product tags. Every purchase from your link within the 30-day attribution window earns a commission (sample rates: 10% website files, 15% digital products, 20% security line) that is planned to be paid in USDC/USDT crypto to your wallet once the program is live and the buyer payment is confirmed.' },
            { q:'Can this store become an app on the Play Store / App Store?', a:'Yes. This panel is a static site turned into a PWA, then published to Google Play as a Trusted Web Activity (Bubblewrap/PWABuilder; one-time US$25 Play Console fee) and to the App Store via a Capacitor wrapper (Apple Developer US$99/year). The full steps are in the Deployment & Publishing Notes section on this page. Because the app wraps the same site, content updates only need a site redeploy, no store re-release.' },
            { q:'How do I place an order?', a:'Fill in the order form below, copy the order summary, and send it to us through the channel we provide when you contact the studio. We reply with the payment total and clear checkout steps. Once you have paid, send its transaction hash with your order, and once the payment is confirmed, your file is sent with your order package. There is no production process and no service queue.' }
          ],
          ctKicker:'Order a File', ctTitle:'Build your file order in a minute',
          ctLead:'Fill in this order form, then copy the order summary and send it to us. Remember: what you are ordering is a digital file, not a service and not hosting. Once your crypto payment is confirmed, your file is sent with your order package.',
          fName:'Name / business name', fNamePh:'e.g. Berkah Jaya Store',
          fContact:'Reachable contact', fContactPh:'WhatsApp number or email',
          fNeed:'I am interested in',
          fBudget:'Estimated budget',
          budgetOpts:['Not sure yet, please recommend','Under $25','$25–$50','$50–$125','Above $125'],
          fMsg:'Tell us what you need', fMsgPh:'e.g. I need an online store for fashion products, around 50 products, crypto payments…',
          fSubmit:'Build My Order',
          outTitle:'Order Summary', outEmpty:'Your order summary will appear here after you fill in the form…',
          copyBtn:'Copy Order',
          ctHint:'Paste this order summary into your WhatsApp message or email to the studio. We reply within 1 business day at the latest, with the payment total and the verification steps.',
          optSelect:'Choose a file…', optOther:'Other / not sure yet, please recommend',
          templatePrefix:'File: ', servicePrefix:'File Package: ',
          briefHead:'FILE ORDER: ARSIP KREATIF',
          bName:'Name / business', bContact:'Contact', bNeed:'Need', bBudget:'Budget', bDetail:'Details',
          bEmpty:'(not filled in)',
          briefClosing:'Please send the final total for this file. I understand I am buying a digital file and will install it myself. Thank you.',
          copyOkMsg:'Order summary copied, just paste it into WhatsApp or email.',
          copyFailMsg:'Auto-copy failed; long-press the order text to copy it manually.',
          needFirstMsg:'Build your order first with the "Build My Order" button.',
          footDesc:'A digital file store: website file packages for every category, raw files for developers and AI agents, and a separate security file line for audits and bug bounties. We sell files only, no services, no hosting.',
          footRights:'© 2026 ARSIP KREATIF. Prices on this page are sample prices; final prices are confirmed during consultation.',
          authTitle:'Sign in to ARSIP KREATIF',
          authLead:'Sign-in is still coming soon and is not active on this page yet. The plan: signing in with Google will create a crypto wallet for you through Privy behind the scenes, with no extension to install and no seed phrase. For now, order files through the Order a File form without signing in.',
          authGoogle:'Sign in with Google via Privy (coming soon)', authWallet:'Connect an EVM wallet (coming soon)',
          authAltNote:'The EVM route is also still coming soon. Once sign-in is live, you can connect your wallet, pay as usual, then send the transaction hash so it can be matched while your order is processed.',
          authNoteDemo:'Preview mode: sign-in activates once the site owner connects Privy credentials (App ID) during installation, see the Installation Guide, step 5. Nothing is sent anywhere from this button yet.',
          authNoteReady:'Privy is configured (App ID detected), but the Privy SDK integration is not finished, so sign-in stays inactive until the panel installation is complete, see the Installation Guide, step 5.',
          badge:'Sample Design', fileBadge:'DIGITAL FILE', qaBadge:'TESTED', detailBtn:'View Details', svCta:'Get Started', svNav:['Home','Products','About','Contact'],
          dashAria:'Illustration of a web application dashboard',
          dashK1:'Orders', dashK2:'Revenue', dashK3:'Active users',
          detailCatSuffix:' · Sample Design', detailVersions:'Choose a style version',
          detailIncludes:'Template package contents', detailPriceLabel:'Template from · sample price',
          orderBtn:'Order This Version', orderPrefix:'Order: ',
          wpLabel:'Background', themeLight:'Light', themeDark:'Dark',
          wpDefault:'Studio default', wpKrem:'Sand cream', wpSage:'Sage', wpLangit:'Sky blue', wpMawar:'Soft blush'
        }
      };

      var PRODS = {
        id: [
          { id:'marketplace', name:'Marketplace Multi-Vendor', cat:'commerce', catLabel:'Commerce',
            url:'contoh.arsipkreatif/marketplace', img:__I[2], alt:'Flat lay aneka produk fashion, elektronik, dan aksesori sebagai ilustrasi marketplace',
            desc:'Toko banyak penjual dalam satu atap: etalase, keranjang, checkout, dan komisi otomatis.',
            price:'$50',
            includes:['Halaman penjual & dashboard vendor','Keranjang, checkout, & ongkir otomatis','Sistem komisi & penarikan saldo','Panel admin + laporan penjualan'],
            versions:[
              {n:'Terang Klasik', c:['#FFFFFF','#9A7B34','#171410'], note:'Latar putih bersih, aksen kuningan, terasa tepercaya untuk pembeli baru.'},
              {n:'Gelap Elegan', c:['#14110B','#C9AE6E','#EFE8D8'], note:'Nuansa premium untuk produk bernilai tinggi dan brand yang ingin tampil eksklusif.'},
              {n:'Berani Kontras', c:['#F4F1EA','#D8542E','#1D3A2A'], note:'Warna promo yang mencolok untuk flash sale dan campaign musiman.'}]},
          { id:'fashion', name:'Toko Online Fashion', cat:'commerce', catLabel:'Commerce',
            url:'contoh.arsipkreatif/boutique', img:__I[3], alt:'Rak pakaian bernuansa netral di butik minimalis sebagai ilustrasi toko fashion',
            desc:'Etalase fashion dengan filter ukuran & warna, lookbook, dan checkout cepat via WhatsApp.',
            price:'$35',
            includes:['Katalog dengan varian ukuran & warna','Halaman lookbook / koleksi musiman','Checkout WhatsApp & pembayaran crypto','Kode promo & flash sale'],
            versions:[
              {n:'Netral Hangat', c:['#F7F3EC','#8A6D4A','#2B2620'], note:'Palet tanah yang tenang, cocok untuk brand modest & butik lokal.'},
              {n:'Monokrom Tajam', c:['#FFFFFF','#111111','#8C8C8C'], note:'Hitam-putih tegas ala brand streetwear dan label desainer.'},
              {n:'Pastel Lembut', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Lembut dan feminin untuk brand hijab, skincare, dan aksesori.'}]},
          { id:'company', name:'Company Profile Korporat', cat:'bisnis', catLabel:'Bisnis',
            url:'contoh.arsipkreatif/company', img:__I[1], alt:'Gedung kaca modern dilihat dari bawah sebagai ilustrasi company profile',
            desc:'Profil perusahaan yang meyakinkan calon klien dan mitra: layanan, portofolio, dan tim.',
            price:'$30',
            includes:['Profil, layanan, & portofolio proyek','Halaman tim & testimoni klien','Formulir penawaran (RFQ)','Dwi-bahasa (ID/EN) siap ditambahkan'],
            versions:[
              {n:'Korporat Biru Baja', c:['#F5F7FA','#33566E','#16232C'], note:'Formal dan stabil untuk konstruksi, logistik, dan manufaktur.'},
              {n:'Arsitektur Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Gaya galeri arsitektur untuk firma desain dan konsultan.'},
              {n:'Hijau Institusi', c:['#F4F7F3','#2F5D3A','#1C2A1F'], note:'Kesan resmi dan bertumbuh untuk yayasan & institusi.'}]},
          { id:'landing', name:'Landing Page Premium', cat:'bisnis', catLabel:'Bisnis',
            url:'contoh.arsipkreatif/landing', img:__I[4], alt:'Laptop menampilkan landing page gelap elegan di meja kerja',
            desc:'Satu halaman yang fokus mengubah pengunjung menjadi pembeli atau leads.',
            price:'$25',
            includes:['Struktur copywriting AIDA siap isi','Formulir leads + tombol WhatsApp melayang','Kecepatan muat dioptimasi','Pelacakan konversi (pixel & analitik)'],
            versions:[
              {n:'Gelap Premium', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Tampilan mewah untuk produk premium dan jasa high-ticket.'},
              {n:'Terang Bersih', c:['#FFFFFF','#2F6B45','#171410'], note:'Cerah dan langsung ke poin untuk produk massal & FMCG.'},
              {n:'Gradasi Berani', c:['#FFF6EC','#D8542E','#7A2E1D'], note:'Energi campaign untuk launching dan event terbatas.'}]},
          { id:'dashboard', name:'Dashboard & Aplikasi Web', cat:'bisnis', catLabel:'Bisnis',
            url:'contoh.arsipkreatif/dashboard', img:null, alt:'',
            desc:'Panel admin dan aplikasi internal: data ringkas, grafik, dan manajemen pengguna.',
            price:'$40',
            includes:['Ringkasan KPI & grafik penjualan','Manajemen pengguna & hak akses','Ekspor laporan (CSV/PDF)','Mode gelap & terang'],
            versions:[
              {n:'Profesional Netral', c:['#F3EFE6','#9A7B34','#171410'], note:'Rapi dan netral untuk tim operasional harian.'},
              {n:'Gelap Fokus', c:['#16130D','#C9AE6E','#EFE8D8'], note:'Kontras tinggi untuk ruang kontrol dan monitoring.'}]},
          { id:'resto', name:'Restoran & Kuliner', cat:'layanan', catLabel:'Layanan & Booking',
            url:'contoh.arsipkreatif/resto', img:__I[5], alt:'Interior restoran modern dengan pencahayaan hangat sebagai ilustrasi website kuliner',
            desc:'Menu digital yang menggugah, reservasi meja, dan pemesanan antar dalam satu situs.',
            price:'$30',
            includes:['Menu digital dengan foto & kategori','Reservasi meja via formulir/WhatsApp','Pesan antar & ambil di tempat','Peta lokasi + jam operasional'],
            versions:[
              {n:'Hangat Kayu', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Suasana rumahan untuk kafe dan resto keluarga.'},
              {n:'Fine Dining Gelap', c:['#14100B','#C9AE6E','#EFE8D8'], note:'Elegan dan tenang untuk restoran premium.'},
              {n:'Segar Ceria', c:['#FFFFFF','#D8542E','#2F6B45'], note:'Cerah untuk brand kuliner cepat saji & minuman.'}]},
          { id:'klinik', name:'Klinik & Kesehatan', cat:'layanan', catLabel:'Layanan & Booking',
            url:'contoh.arsipkreatif/klinik', img:__I[6], alt:'Ruang resepsionis klinik modern yang terang dan minimalis',
            desc:'Profil klinik dengan jadwal dokter, booking kunjungan, dan edukasi pasien.',
            price:'$30',
            includes:['Profil & jadwal praktik dokter','Booking kunjungan online','Halaman layanan & tarif transparan','Artikel edukasi kesehatan'],
            versions:[
              {n:'Bersih Klinis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih dan hijau toska, bersih, tenang, tepercaya.'},
              {n:'Hangat Keluarga', c:['#FBF7F0','#B07B4F','#33261B'], note:'Ramah untuk klinik ibu-anak dan praktik keluarga.'}]},
          { id:'properti', name:'Properti & Real Estate', cat:'bisnis', catLabel:'Bisnis',
            url:'contoh.arsipkreatif/properti', img:__I[7], alt:'Rumah modern mewah saat senja sebagai ilustrasi website properti',
            desc:'Listing properti dengan pencarian, galeri besar, dan simulasi KPR sederhana.',
            price:'$35',
            includes:['Pencarian & filter listing','Galeri foto + denah per unit','Simulasi cicilan sederhana','Tombol survei lokasi via WhatsApp'],
            versions:[
              {n:'Senja Premium', c:['#171410','#C9AE6E','#EFE8D8'], note:'Foto besar sinematik untuk properti kelas atas.'},
              {n:'Terang Modern', c:['#FFFFFF','#2F6B45','#22301F'], note:'Segar dan informatif untuk agen & developer perumahan.'}]},
          { id:'portofolio', name:'Portofolio Kreatif', cat:'kreatif', catLabel:'Kreatif & Konten',
            url:'contoh.arsipkreatif/portofolio', img:__I[8], alt:'Fotografer meninjau hasil foto di meja kerja studio sebagai ilustrasi portofolio',
            desc:'Galeri karya yang menjual jasa Anda: fotografer, desainer, videografer, dan kreator.',
            price:'$25',
            includes:['Galeri karya dengan kategori','Halaman paket & daftar harga jasa','Formulir booking tanggal','Tautan portofolio sosial media'],
            versions:[
              {n:'Galeri Gelap', c:['#12100C','#EFE8D8','#9A7B34'], note:'Foto jadi bintang utama, latar gelap, teks minimal.'},
              {n:'Editorial Terang', c:['#FAF8F3','#171410','#9A7B34'], note:'Gaya majalah dengan tipografi besar.'}]},
          { id:'wedding', name:'Undangan Digital & Wedding', cat:'kreatif', catLabel:'Kreatif & Konten',
            url:'contoh.arsipkreatif/undangan', img:__I[9], alt:'Set undangan pernikahan elegan dengan bunga sebagai ilustrasi undangan digital',
            desc:'Undangan online dengan amplop digital, RSVP, galeri, dan hitung mundur acara.',
            price:'$20',
            includes:['Amplop digital & nama tamu personal','RSVP + buku tamu online','Galeri foto & hitung mundur','Musik latar & peta lokasi'],
            versions:[
              {n:'Klasik Emas', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Ornamen emas untuk resepsi adat dan ballroom.'},
              {n:'Botanikal Lembut', c:['#F7F6EF','#7A8B5A','#2E3325'], note:'Daun dan bunga untuk garden party & rustic.'},
              {n:'Minimal Modern', c:['#FFFFFF','#171410','#B9B2A4'], note:'Bersih tanpa ornamen untuk pasangan modern.'}]},
          { id:'blog', name:'Blog & Majalah Online', cat:'kreatif', catLabel:'Kreatif & Konten',
            url:'contoh.arsipkreatif/majalah', img:__I[10], alt:'Majalah terbuka di samping secangkir kopi sebagai ilustrasi blog dan majalah online',
            desc:'Publikasi konten dengan kategori rapi, pencarian, dan langganan newsletter.',
            price:'$25',
            includes:['Beranda majalah + artikel unggulan','Kategori, tag, & pencarian artikel','Formulir langganan newsletter','Mode baca nyaman (gelap/terang)'],
            versions:[
              {n:'Editorial Klasik', c:['#FAF8F3','#171410','#9A7B34'], note:'Tipografi serif ala koran dan majalah cetak.'},
              {n:'Kontemporer', c:['#FFFFFF','#D8542E','#171410'], note:'Berani dan cepat untuk media anak muda.'}]},
          { id:'saas', name:'Website SaaS & Startup', cat:'bisnis', catLabel:'Bisnis',
            url:'contoh.arsipkreatif/saas', img:__I[11], alt:'Laptop menampilkan dashboard analitik data sebagai ilustrasi kategori SaaS dan startup',
            desc:'Situs SaaS lengkap multi halaman untuk 20 niche produk digital: fitur, harga, dokumentasi, blog, dan preview dashboard.',
            price:'$50',
            includes:['Halaman fitur, harga, dokumentasi, dan blog','Preview dashboard pengguna per niche','Panel admin mandiri untuk operator platform','20 niche: analitik, CRM, AI, sampai POS restoran'],
            versions:[
              {n:'Analitik Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap teknis khas produk SaaS modern.'},
              {n:'Korporat Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang profesional untuk SaaS B2B.'}]},
          { id:'travel', name:'Travel & Hotel', cat:'layanan', catLabel:'Layanan & Booking',
            url:'contoh.arsipkreatif/travel', img:__I[12], alt:'Foto udara kepulauan tropis berair toska sebagai ilustrasi kategori travel dan hotel',
            desc:'Website booking wisata dan penginapan untuk 20 niche: agen travel, hotel, villa, tour, sampai agen tiket.',
            price:'$40',
            includes:['Katalog paket dan unit dengan galeri foto','Booking online dan pembayaran crypto','Area pelanggan: e-tiket dan ubah jadwal','Panel admin mandiri untuk operator'],
            versions:[
              {n:'Jelajah Cerah', c:['#FFF6EC','#E4572E','#264653'], note:'Cerah bersemangat khas biro perjalanan.'},
              {n:'Tropis Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar tropis untuk wisata alam dan pulau.'}]},
          { id:'education', name:'Website Kursus Online', cat:'layanan', catLabel:'Layanan & Booking',
            url:'contoh.arsipkreatif/kursus', img:__I[13], alt:'Perempuan belajar bahasa Inggris online sebagai ilustrasi kategori education dan kursus online',
            desc:'Situs kursus lengkap untuk 20 niche: katalog kursus, halaman instruktur, harga, dan alur daftar sampai pembayaran.',
            price:'$40',
            includes:['Katalog kursus per kategori dan level','Halaman instruktur dan jadwal kelas','Alur pendaftaran dan pembayaran crypto','Panel admin mandiri untuk operator kursus'],
            versions:[
              {n:'Kelas Cerah', c:['#FFF6EC','#2456A6','#12233C'], note:'Biru cerah yang memotivasi untuk pelajar semua usia.'},
              {n:'Kelas Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik berwibawa untuk lembaga kursus yang sudah mapan.'}]},
          { id:'news', name:'Website Berita & Majalah', cat:'kreatif', catLabel:'Kreatif & Konten',
            url:'contoh.arsipkreatif/berita', img:__I[14], alt:'Pembawa berita di meja siaran studio sebagai ilustrasi kategori berita dan majalah',
            desc:'Portal berita multi seksi untuk 20 niche: berita utama, ticker breaking news, ruang iklan, dan panel redaksi.',
            price:'$50',
            includes:['Berita utama dan ticker breaking news','Banyak seksi dan rubrik per kanal','Ruang iklan header, sidebar, dan dalam artikel','Panel redaksi mandiri untuk tim media'],
            versions:[
              {n:'Kabar Merah', c:['#FFFFFF','#C0392B','#171410'], note:'Merah khas portal berita cepat dan tegas.'},
              {n:'Kabar Biru', c:['#F5F7FA','#1F4E79','#101E33'], note:'Biru tepercaya untuk portal berita arus utama.'}]},
          { id:'agency', name:'Website Agensi Kreatif & Digital', cat:'bisnis', catLabel:'Bisnis',
            url:'contoh.arsipkreatif/agensi', img:__I[15], alt:'Tim agensi digital berdiskusi di kantor modern sebagai ilustrasi kategori agensi kreatif dan digital',
            desc:'Situs agensi jasa untuk 20 niche: studi kasus, daftar layanan, paket harga, dan formulir brief proyek.',
            price:'$50',
            includes:['Studi kasus proyek dengan hasil terukur','Daftar layanan dan paket harga per niche','Formulir brief proyek dan jadwal konsultasi','Panel admin mandiri untuk tim agensi'],
            versions:[
              {n:'Studio Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Berani kontras khas agensi kreatif yang percaya diri.'},
              {n:'Studio Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi profesional untuk agensi jasa B2B.'}]}
        ],
        en: [
          { id:'marketplace', name:'Multi-Vendor Marketplace', cat:'commerce', catLabel:'Commerce',
            url:'sample.arsipkreatif/marketplace', img:__I[2], alt:'Flat lay of fashion products, electronics, and accessories illustrating a marketplace',
            desc:'Many sellers under one roof: storefronts, cart, checkout, and automatic commissions.',
            price:'$50',
            includes:['Seller pages & vendor dashboard','Cart, checkout & automatic shipping rates','Commission system & balance withdrawals','Admin panel + sales reports'],
            versions:[
              {n:'Classic Light', c:['#FFFFFF','#9A7B34','#171410'], note:'Clean white background with brass accents, trustworthy for first-time buyers.'},
              {n:'Elegant Dark', c:['#14110B','#C9AE6E','#EFE8D8'], note:'A premium feel for high-value products and brands that want an exclusive look.'},
              {n:'Bold Contrast', c:['#F4F1EA','#D8542E','#1D3A2A'], note:'Eye-catching promo colors for flash sales and seasonal campaigns.'}]},
          { id:'fashion', name:'Online Fashion Store', cat:'commerce', catLabel:'Commerce',
            url:'sample.arsipkreatif/boutique', img:__I[3], alt:'Neutral-toned clothing rack in a minimalist boutique, illustrating a fashion store',
            desc:'A fashion storefront with size & color filters, a lookbook, and fast WhatsApp checkout.',
            price:'$35',
            includes:['Catalog with size & color variants','Seasonal lookbook / collection pages','WhatsApp checkout & crypto payments','Promo codes & flash sales'],
            versions:[
              {n:'Warm Neutral', c:['#F7F3EC','#8A6D4A','#2B2620'], note:'A calm earth palette, great for modest brands & local boutiques.'},
              {n:'Sharp Monochrome', c:['#FFFFFF','#111111','#8C8C8C'], note:'Bold black-and-white, streetwear and designer-label style.'},
              {n:'Soft Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft and feminine for hijab, skincare, and accessory brands.'}]},
          { id:'company', name:'Corporate Company Profile', cat:'bisnis', catLabel:'Business',
            url:'sample.arsipkreatif/company', img:__I[1], alt:'Modern glass building seen from below, illustrating a company profile',
            desc:'A company profile that convinces prospective clients and partners: services, portfolio, and team.',
            price:'$30',
            includes:['Profile, services & project portfolio','Team page & client testimonials','Quotation request form (RFQ)','Bilingual (ID/EN) ready to add'],
            versions:[
              {n:'Steel Blue Corporate', c:['#F5F7FA','#33566E','#16232C'], note:'Formal and stable for construction, logistics, and manufacturing.'},
              {n:'Mono Architecture', c:['#FAFAF8','#171410','#9A7B34'], note:'An architecture-gallery style for design firms and consultants.'},
              {n:'Institution Green', c:['#F4F7F3','#2F5D3A','#1C2A1F'], note:'An official, growing feel for foundations & institutions.'}]},
          { id:'landing', name:'Premium Landing Page', cat:'bisnis', catLabel:'Business',
            url:'sample.arsipkreatif/landing', img:__I[4], alt:'Laptop showing an elegant dark landing page on a desk',
            desc:'One page focused on turning visitors into buyers or leads.',
            price:'$25',
            includes:['Ready-to-fill AIDA copywriting structure','Lead form + floating WhatsApp button','Optimized load speed','Conversion tracking (pixel & analytics)'],
            versions:[
              {n:'Premium Dark', c:['#12100C','#C9AE6E','#EFE8D8'], note:'A luxurious look for premium products and high-ticket services.'},
              {n:'Clean Light', c:['#FFFFFF','#2F6B45','#171410'], note:'Bright and to the point for mass-market products & FMCG.'},
              {n:'Bold Gradient', c:['#FFF6EC','#D8542E','#7A2E1D'], note:'Campaign energy for launches and limited events.'}]},
          { id:'dashboard', name:'Dashboard & Web App', cat:'bisnis', catLabel:'Business',
            url:'sample.arsipkreatif/dashboard', img:null, alt:'',
            desc:'Admin panels and internal apps: compact data, charts, and user management.',
            price:'$40',
            includes:['KPI summary & sales charts','User & access-rights management','Report export (CSV/PDF)','Dark & light modes'],
            versions:[
              {n:'Neutral Professional', c:['#F3EFE6','#9A7B34','#171410'], note:'Tidy and neutral for daily operations teams.'},
              {n:'Focus Dark', c:['#16130D','#C9AE6E','#EFE8D8'], note:'High contrast for control rooms and monitoring.'}]},
          { id:'resto', name:'Restaurant & Culinary', cat:'layanan', catLabel:'Services & Booking',
            url:'sample.arsipkreatif/resto', img:__I[5], alt:'Modern restaurant interior with warm lighting, illustrating a culinary website',
            desc:'An appetizing digital menu, table reservations, and delivery ordering in one site.',
            price:'$30',
            includes:['Digital menu with photos & categories','Table reservations via form/WhatsApp','Delivery & takeaway ordering','Location map + opening hours'],
            versions:[
              {n:'Warm Wood', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'A homey atmosphere for cafes and family restaurants.'},
              {n:'Fine Dining Dark', c:['#14100B','#C9AE6E','#EFE8D8'], note:'Elegant and calm for premium restaurants.'},
              {n:'Fresh & Cheerful', c:['#FFFFFF','#D8542E','#2F6B45'], note:'Bright for fast-food & beverage brands.'}]},
          { id:'klinik', name:'Clinic & Healthcare', cat:'layanan', catLabel:'Services & Booking',
            url:'sample.arsipkreatif/klinik', img:__I[6], alt:'Bright, minimalist modern clinic reception area',
            desc:'A clinic profile with doctor schedules, visit booking, and patient education.',
            price:'$30',
            includes:['Doctor profiles & practice schedules','Online visit booking','Transparent services & price pages','Health education articles'],
            versions:[
              {n:'Clinical Clean', c:['#FFFFFF','#2E7D74','#17322E'], note:'White and teal, clean, calm, trustworthy.'},
              {n:'Family Warm', c:['#FBF7F0','#B07B4F','#33261B'], note:'Friendly for mother-and-child clinics and family practices.'}]},
          { id:'properti', name:'Property & Real Estate', cat:'bisnis', catLabel:'Business',
            url:'sample.arsipkreatif/properti', img:__I[7], alt:'Luxurious modern house at dusk, illustrating a property website',
            desc:'Property listings with search, large galleries, and a simple mortgage simulator.',
            price:'$35',
            includes:['Listing search & filters','Photo gallery + floor plan per unit','Simple installment simulator','WhatsApp site-visit button'],
            versions:[
              {n:'Premium Dusk', c:['#171410','#C9AE6E','#EFE8D8'], note:'Cinematic large photos for high-end properties.'},
              {n:'Modern Light', c:['#FFFFFF','#2F6B45','#22301F'], note:'Fresh and informative for agents & housing developers.'}]},
          { id:'portofolio', name:'Creative Portfolio', cat:'kreatif', catLabel:'Creative & Content',
            url:'sample.arsipkreatif/portfolio', img:__I[8], alt:'Photographer reviewing photos at a studio desk, illustrating a portfolio',
            desc:'A work gallery that sells your services: photographers, designers, videographers, and creators.',
            price:'$25',
            includes:['Categorized work gallery','Service packages & price list page','Date booking form','Social media portfolio links'],
            versions:[
              {n:'Dark Gallery', c:['#12100C','#EFE8D8','#9A7B34'], note:'Photos take center stage, dark background, minimal text.'},
              {n:'Light Editorial', c:['#FAF8F3','#171410','#9A7B34'], note:'Magazine style with large typography.'}]},
          { id:'wedding', name:'Digital Invitation & Wedding', cat:'kreatif', catLabel:'Creative & Content',
            url:'sample.arsipkreatif/invitation', img:__I[9], alt:'Elegant wedding invitation set with flowers, illustrating digital invitations',
            desc:'An online invitation with a digital envelope, RSVP, gallery, and event countdown.',
            price:'$20',
            includes:['Digital envelope & personalized guest names','RSVP + online guest book','Photo gallery & countdown','Background music & location map'],
            versions:[
              {n:'Classic Gold', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Gold ornaments for traditional and ballroom receptions.'},
              {n:'Soft Botanical', c:['#F7F6EF','#7A8B5A','#2E3325'], note:'Leaves and flowers for garden parties & rustic themes.'},
              {n:'Modern Minimal', c:['#FFFFFF','#171410','#B9B2A4'], note:'Clean, ornament-free, for modern couples.'}]},
          { id:'blog', name:'Blog & Online Magazine', cat:'kreatif', catLabel:'Creative & Content',
            url:'sample.arsipkreatif/magazine', img:__I[10], alt:'Open magazine next to a cup of coffee, illustrating blogs and online magazines',
            desc:'Content publishing with tidy categories, search, and a newsletter signup.',
            price:'$25',
            includes:['Magazine homepage + featured articles','Categories, tags & article search','Newsletter signup form','Comfortable reading mode (dark/light)'],
            versions:[
              {n:'Classic Editorial', c:['#FAF8F3','#171410','#9A7B34'], note:'Serif typography like newspapers and print magazines.'},
              {n:'Contemporary', c:['#FFFFFF','#D8542E','#171410'], note:'Bold and fast for youth media.'}]},
          { id:'saas', name:'SaaS & Startup Website', cat:'bisnis', catLabel:'Business',
            url:'sample.arsipkreatif/saas', img:__I[11], alt:'A laptop showing a data analytics dashboard, illustrating the SaaS and startup category',
            desc:'Complete multi page SaaS websites for 20 digital product niches: features, pricing, documentation, a blog, and a dashboard preview.',
            price:'$50',
            includes:['Feature, pricing, documentation, and blog pages','A user dashboard preview per niche','A standalone admin panel for platform operators','20 niches: analytics, CRM, AI, up to restaurant POS'],
            versions:[
              {n:'Dark Analytics', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Technical dark in modern SaaS product style.'},
              {n:'Light Corporate', c:['#FFFFFF','#2456A6','#16283F'], note:'Light and professional for B2B SaaS.'}]},
          { id:'travel', name:'Travel & Hotel', cat:'layanan', catLabel:'Services & Booking',
            url:'sample.arsipkreatif/travel', img:__I[12], alt:'An aerial photo of a tropical archipelago with turquoise water, illustrating the travel and hotel category',
            desc:'Tour and lodging booking websites for 20 niches: travel agencies, hotels, villas, tours, up to ticket agents.',
            price:'$40',
            includes:['Package and unit catalogs with photo galleries','Online booking and crypto payment','Customer area: e-tickets and rescheduling','A standalone admin panel for operators'],
            versions:[
              {n:'Bright Explore', c:['#FFF6EC','#E4572E','#264653'], note:'Bright and spirited in travel bureau style.'},
              {n:'Fresh Tropical', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh tropical for nature and island tours.'}]},
          { id:'education', name:'Online Course Website', cat:'layanan', catLabel:'Services & Booking',
            url:'sample.arsipkreatif/courses', img:__I[13], alt:'A woman learning English online, illustrating the education and online course category',
            desc:'Complete course websites for 20 niches: a course catalog, instructor pages, pricing, and an enrollment flow through payment.',
            price:'$40',
            includes:['A course catalog per category and level','Instructor pages and class schedules','An enrollment flow and crypto payment','A standalone admin panel for course operators'],
            versions:[
              {n:'Bright Class', c:['#FFF6EC','#2456A6','#12233C'], note:'Bright motivating blue for learners of all ages.'},
              {n:'Classic Class', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic and established for long running course institutes.'}]},
          { id:'news', name:'News & Magazine Website', cat:'kreatif', catLabel:'Creative & Content',
            url:'sample.arsipkreatif/news', img:__I[14], alt:'A news anchor at a studio broadcast desk, illustrating the news and magazine category',
            desc:'Multi section news portals for 20 niches: top stories, a breaking news ticker, ad slots, and an editorial panel.',
            price:'$50',
            includes:['Top stories and a breaking news ticker','Many sections and columns per channel','Ad slots in the header, sidebar, and inside articles','A standalone editorial panel for media teams'],
            versions:[
              {n:'Red Headline', c:['#FFFFFF','#C0392B','#171410'], note:'Signature red for a fast and assertive news portal.'},
              {n:'Blue Headline', c:['#F5F7FA','#1F4E79','#101E33'], note:'Trustworthy blue for a mainstream news portal.'}]},
          { id:'agency', name:'Creative & Digital Agency Website', cat:'bisnis', catLabel:'Business',
            url:'sample.arsipkreatif/agency', img:__I[15], alt:'A digital agency team discussing work in a modern office, illustrating the creative and digital agency category',
            desc:'Service agency websites for 20 niches: case studies, a service list, pricing plans, and a project brief form.',
            price:'$50',
            includes:['Project case studies with measured results','A service list and pricing plans per niche','A project brief form and consultation scheduling','A standalone admin panel for agency teams'],
            versions:[
              {n:'Bold Studio', c:['#17181C','#E4572E','#FFF1E6'], note:'Bold contrast in confident creative agency style.'},
              {n:'Tidy Studio', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy and professional for B2B service agencies.'}]}
        ]
      };

      var STRUCTURE = {
        id: {
          marketplace:['Halaman depan / beranda marketplace','Halaman kategori & pencarian produk','Halaman detail produk (galeri foto, varian, ulasan)','Keranjang belanja','Checkout & pilihan pembayaran','Akun pembeli & riwayat pesanan','Halaman toko penjual','Panel seller (kelola produk, pesanan masuk, saldo & penarikan)','Panel admin mandiri (komisi, kelola pengguna, laporan penjualan)','Halaman promo & flash sale'],
          fashion:['Beranda toko (hero koleksi terbaru, kategori unggulan, produk pilihan)','Halaman kategori (wanita, pria, anak, sepatu, aksesori)','Listing produk dengan filter ukuran, warna, harga, dan bahan','Detail produk (galeri foto, pilihan ukuran dan warna, panduan ukuran, ulasan)','Lookbook dan koleksi musiman','Keranjang belanja','Checkout singkat (boleh checkout tamu, pembayaran crypto)','Konfirmasi pesanan dan pelacakan pengiriman','Akun pembeli dan riwayat pesanan','Panel admin: dashboard penjualan (omzet, pesanan hari ini, produk terlaris)','Panel admin: pesanan (daftar, status, pengiriman, pengembalian)','Panel admin: produk dan stok (varian ukuran dan warna, stok per gudang)','Panel admin: pelanggan (data pembeli, riwayat belanja, grup pelanggan)','Panel admin: kupon dan promo (kode diskon, flash sale, gratis ongkir)','Panel admin: laporan (penjualan, produk, pelanggan, ekspor CSV)','Panel admin: pengaturan toko (profil, pembayaran crypto, ongkir, pajak)'],
          company:['Halaman depan / beranda','Tentang perusahaan','Layanan','Portofolio proyek','Tim','Testimoni klien','Blog / berita','Kontak & formulir penawaran (RFQ)','Panel admin mandiri (halaman, portofolio, pesan masuk)'],
          landing:['Halaman depan lengkap (hero sampai CTA penutup)','Seksi fitur / keunggulan','Seksi testimoni','Seksi harga','FAQ (akordeon)','Formulir leads','Panel admin mandiri (leads masuk & pengaturan konten)'],
          dashboard:['Login & manajemen sesi','Ringkasan KPI','Grafik penjualan / aktivitas','Tabel data (cari, filter, urutkan)','Manajemen pengguna & hak akses','Ekspor laporan (CSV/PDF)','Pengaturan aplikasi','Panel ini adalah panel admin mandiri itu sendiri, struktur lengkapnya memang panel'],
          resto:['Beranda (hero, jam buka, alamat, tombol booking meja)','Menu teks per seksi (pembuka, utama, penutup, minuman, paket)','Booking dan pemesanan (reservasi meja, pesan antar, ambil di tempat)','Tentang chef dan dapur (profil chef, cerita dapur, bahan lokal)','Private dining dan event (paket acara, kapasitas ruangan, permintaan khusus)','Galeri (interior, hidangan, suasana)','Kontak (peta, jam operasional, telepon, formulir)','Panel admin: POS kasir (pesanan dine in, pembayaran crypto, struk)','Panel admin: pesanan (dapur, antar, ambil di tempat, status real time)','Panel admin: reservasi dan kalender (booking meja, daftar tunggu, acara)','Panel admin: meja (denah ruangan, status meja, gabung meja)','Panel admin: menu dan kategori (harga, foto, ketersediaan, paket)','Panel admin: dapur (antrean masak, stok bahan kritis, waktu saji)','Panel admin: pelanggan (riwayat kunjungan, preferensi, program loyalitas)','Panel admin: staf (jadwal shift, peran kasir, dapur, pelayan)','Panel admin: inventaris (stok bahan, pemasok, opname)','Panel admin: pembayaran (metode crypto, rekonsiliasi, pengembalian)','Panel admin: laporan (penjualan, menu terlaris, jam ramai)','Panel admin: kupon (kode promo, voucher, diskon member)','Panel admin: pengaturan restoran (profil, jam buka, pajak, layanan)'],
          klinik:['Halaman depan / beranda','Profil klinik','Layanan & tarif','Profil & jadwal dokter','Booking kunjungan','Artikel edukasi','Panel admin mandiri (jadwal, booking, artikel)'],
          properti:['Halaman depan / beranda','Pencarian & filter listing','Halaman detail properti (galeri & denah)','Simulasi cicilan','Halaman agen','Panel admin mandiri (listing, leads, agen)'],
          portofolio:['Halaman depan / beranda','Galeri karya per kategori','Halaman detail karya','Paket & daftar harga','Booking tanggal','Tentang & kontak','Panel admin mandiri (galeri, paket, booking)'],
          wedding:['Sampul & amplop digital (nama tamu personal)','Profil mempelai','Hitung mundur & detail acara','Galeri foto','RSVP & buku tamu','Amplop digital','Peta lokasi','Panel admin mandiri (tamu, RSVP, buku tamu)'],
          blog:['Halaman depan majalah','Halaman artikel','Kategori & tag','Pencarian artikel','Halaman penulis','Langganan newsletter','Panel admin mandiri (artikel, kategori, pelanggan newsletter)'],
          saas:['Beranda produk dan halaman fitur per modul','Halaman harga dan perbandingan paket','Dokumentasi dan referensi API','Blog produk dan pusat bantuan','Preview dashboard pengguna (metrik, modul inti, laporan)','Panel admin mandiri (pelanggan, paket, penagihan crypto)'],
          travel:['Beranda dan pencarian destinasi','Katalog paket dan unit per kategori','Detail paket (itinerary, galeri, ketersediaan)','Booking dan pembayaran crypto','Area pelanggan (e-tiket, ubah jadwal, riwayat perjalanan)','Panel admin mandiri (booking, jadwal, mitra, laporan)'],
          agency:['Beranda agensi (janji hasil, logo klien, angka capaian)','Daftar layanan per niche jasa','Studi kasus (tantangan, proses, hasil terukur)','Paket harga & tingkatan layanan','Formulir brief proyek & jadwal konsultasi','Panel admin mandiri (studi kasus, layanan, brief masuk)']
        },
        en: {
          marketplace:['Marketplace front page / home','Category & product search pages','Product detail page (photo gallery, variants, reviews)','Shopping cart','Checkout & payment options','Buyer account & order history','Seller storefront page','Seller panel (manage products, incoming orders, balance & withdrawals)','Standalone admin panel (commissions, user management, sales reports)','Promo & flash sale pages'],
          fashion:['Store home (new collection hero, featured categories, picked products)','Category pages (women, men, kids, shoes, accessories)','Product listing with size, color, price, and fabric filters','Product detail (photo gallery, size and color options, size guide, reviews)','Lookbook and seasonal collections','Shopping cart','Short checkout (guest checkout allowed, crypto payment)','Order confirmation and delivery tracking','Buyer account and order history','Admin panel: sales dashboard (revenue, today orders, best sellers)','Admin panel: orders (list, status, shipping, returns)','Admin panel: products and stock (size and color variants, stock per warehouse)','Admin panel: customers (buyer data, purchase history, customer groups)','Admin panel: coupons and promos (discount codes, flash sales, free shipping)','Admin panel: reports (sales, products, customers, CSV export)','Admin panel: store settings (profile, crypto payments, shipping, tax)'],
          company:['Front page / home','About the company','Services','Project portfolio','Team','Client testimonials','Blog / news','Contact & quotation request form (RFQ)','Standalone admin panel (pages, portfolio, incoming messages)'],
          landing:['Complete front page (hero to closing CTA)','Features / advantages section','Testimonials section','Pricing section','FAQ (accordion)','Lead form','Standalone admin panel (incoming leads & content settings)'],
          dashboard:['Login & session management','KPI summary','Sales / activity charts','Data tables (search, filter, sort)','User & access-rights management','Report export (CSV/PDF)','App settings','This product is the standalone admin panel itself, its complete structure is the panel'],
          resto:['Home (hero, opening hours, address, book a table button)','Text menu per section (starters, mains, desserts, drinks, packages)','Booking and ordering (table reservations, delivery, takeaway)','About the chef and kitchen (chef profile, kitchen story, local ingredients)','Private dining and events (event packages, room capacity, special requests)','Gallery (interior, dishes, atmosphere)','Contact (map, opening hours, phone, form)','Admin panel: POS cashier (dine-in orders, crypto payments, receipts)','Admin panel: orders (kitchen, delivery, takeaway, real-time status)','Admin panel: reservations and calendar (table bookings, waiting list, events)','Admin panel: tables (floor plan, table status, merged tables)','Admin panel: menu and categories (prices, photos, availability, packages)','Admin panel: kitchen (cooking queue, critical ingredient stock, serving times)','Admin panel: customers (visit history, preferences, loyalty program)','Admin panel: staff (shift schedules, cashier, kitchen, and server roles)','Admin panel: inventory (ingredient stock, suppliers, stocktaking)','Admin panel: payments (crypto methods, reconciliation, refunds)','Admin panel: reports (sales, best-selling menus, peak hours)','Admin panel: coupons (promo codes, vouchers, member discounts)','Admin panel: restaurant settings (profile, opening hours, tax, services)'],
          klinik:['Front page / home','Clinic profile','Services & prices','Doctor profiles & schedules','Visit booking','Education articles','Standalone admin panel (schedules, bookings, articles)'],
          properti:['Front page / home','Listing search & filters','Property detail page (gallery & floor plan)','Installment simulator','Agent pages','Standalone admin panel (listings, leads, agents)'],
          portofolio:['Front page / home','Categorized work gallery','Work detail pages','Packages & price list','Date booking','About & contact','Standalone admin panel (gallery, packages, bookings)'],
          wedding:['Cover & digital envelope (personalized guest names)','Couple profile','Countdown & event details','Photo gallery','RSVP & guest book','Digital envelope (gifts)','Location map','Standalone admin panel (guests, RSVP, guest book)'],
          blog:['Magazine front page','Article pages','Categories & tags','Article search','Author pages','Newsletter signup','Standalone admin panel (articles, categories, newsletter subscribers)'],
          saas:['Product home and feature pages per module','Pricing page and plan comparison','Documentation and API reference','Product blog and help center','User dashboard preview (metrics, core module, reports)','Standalone admin panel (customers, plans, crypto billing)'],
          travel:['Home and destination search','Package and unit catalog per category','Package detail (itinerary, gallery, availability)','Booking and crypto payment','Customer area (e-tickets, rescheduling, trip history)','Standalone admin panel (bookings, schedules, partners, reports)'],
          agency:['Agency home (result promise, client logos, achievement numbers)','Service list per service niche','Case studies (challenge, process, measured results)','Pricing plans & service tiers','Project brief form & consultation scheduling','Standalone admin panel (case studies, services, incoming briefs)']
        }
      };

      /* ---------- Koleksi Website Company Profile: 19 desain baru (desain no. 1 = produk company di katalog) ---------- */
      var CPDESIGNS = {
        id: [
          { id:'konsultapro', name:'KonsultaPro', niche:'Konsultan Bisnis Korporat', url:'contoh.arsipkreatif/konsultapro', img:__I[16],
            alt:'Tim konsultan bisnis berdiskusi mengelilingi laptop di kantor yang terang',
            desc:'Profil firma konsultan manajemen dengan halaman praktik per bidang, profil partner, dan studi kasus transformasi klien yang rapi.',
            price:'$40',
            includes:['Halaman praktik: strategi, operasi, keuangan, SDM','Profil partner & konsultan senior','Studi kasus dengan hasil terukur per industri','Formulir inquiry konsultasi awal'],
            versions:[
              {n:'Biru Baja Korporat', c:['#F5F7FA','#33566E','#16232C'], note:'Formal dan stabil, cocok untuk klien korporat dan BUMN.'},
              {n:'Arang Konsultan', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Gelap elegan untuk firma konsultan butik kelas premium.'},
              {n:'Putih Analitis', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Bersih dan berbasis data untuk konsultan riset dan analitik.'}]},
          { id:'lexrekan', name:'Lex & Rekan', niche:'Firma Hukum', url:'contoh.arsipkreatif/lexrekan', img:__I[17],
            alt:'Ruang kantor firma hukum dengan meja kayu dan rak dokumen hukum',
            desc:'Profil firma hukum yang berwibawa: bidang praktik per halaman, profil advokat, dan jalur konsultasi yang jelas dan rahasia.',
            price:'$45',
            includes:['Bidang praktik: korporat, litigasi, properti, keluarga','Profil advokat & rekam kualifikasi','Artikel wawasan hukum berkala','Formulir konsultasi dengan catatan kerahasiaan'],
            versions:[
              {n:'Mahoni Klasik', c:['#FAF6EE','#6E3B1F','#2A1A10'], note:'Kayu gelap dan serif klasik, berwibawa seperti ruang sidang.'},
              {n:'Hitam Wibawa', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Hitam dan emas untuk firma hukum korporat papan atas.'},
              {n:'Abu Perak Modern', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern dan ringkas untuk firma hukum generasi baru.'}]},
          { id:'studionara', name:'Studio Nara', niche:'Agensi Kreatif', url:'contoh.arsipkreatif/studionara', img:__I[18],
            alt:'Tim agensi kreatif bekerja bersama di studio dengan papan ide',
            desc:'Profil agensi kreatif dan branding dengan portofolio studi kasus visual, daftar layanan kreatif, dan profil tim yang penuh karakter.',
            price:'$35',
            includes:['Studi kasus branding dengan galeri proses','Layanan: identitas, kampanye, konten, digital','Profil tim kreatif per divisi','Formulir brief proyek untuk klien baru'],
            versions:[
              {n:'Playful Berani', c:['#FFF6EC','#D8542E','#264653'], note:'Warna berani dan tipografi besar untuk agensi yang ekspresif.'},
              {n:'Studio Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Monokrom galeri agar karya klien yang jadi bintang.'},
              {n:'Pastel Kreatif', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Lembut dan ramah untuk agensi konten dan media sosial.'}]},
          { id:'novatek', name:'NovaTek Labs', niche:'Startup Teknologi', url:'contoh.arsipkreatif/novatek', img:__I[19],
            alt:'Tim startup teknologi bekerja dengan laptop di kantor modern',
            desc:'Profil startup teknologi dengan halaman produk, kisah pertumbuhan, halaman karier, dan materi untuk investor dan mitra.',
            price:'$40',
            includes:['Halaman produk & solusi per segmen','Halaman karier & budaya kerja','Ruang berita & pengumuman produk','Formulir kemitraan dan demo produk'],
            versions:[
              {n:'Tekno Terang', c:['#FFFFFF','#2456A6','#101E33'], note:'Terang dan cepat, khas startup SaaS yang sedang tumbuh.'},
              {n:'Gelap Futuristik', c:['#0E1116','#37C978','#E8F5EC'], note:'Gelap dengan aksen terang untuk produk teknologi mutakhir.'},
              {n:'Gradasi Segar', c:['#F2F8FF','#2F9E6E','#17352A'], note:'Segar dan optimistis untuk startup tahap awal.'}]},
          { id:'bangunprima', name:'BangunPrima', niche:'Konstruksi & Kontraktor', url:'contoh.arsipkreatif/bangunprima', img:__I[20],
            alt:'Proyek konstruksi gedung dengan crane dan pekerja berhelm',
            desc:'Profil kontraktor dan perusahaan konstruksi dengan portofolio proyek per sektor, sertifikasi, dan rekam keselamatan kerja.',
            price:'$40',
            includes:['Portofolio proyek: gedung, infrastruktur, industri','Halaman sertifikasi & standar keselamatan','Profil alat berat & kapasitas kerja','Formulir permintaan penawaran proyek'],
            versions:[
              {n:'Baja Konstruksi', c:['#EFF1F3','#33566E','#16232C'], note:'Abu baja yang kokoh untuk kontraktor umum dan infrastruktur.'},
              {n:'Oranye Lapangan', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Aksen oranye keselamatan untuk kontraktor aktif di lapangan.'},
              {n:'Biru Institusi', c:['#F5F7FA','#2456A6','#12233C'], note:'Resmi dan rapi untuk tender pemerintah dan BUMN.'}]},
          { id:'aruslog', name:'ArusLog', niche:'Logistik & Rantai Pasok', url:'contoh.arsipkreatif/aruslog', img:__I[21],
            alt:'Gudang logistik modern dengan rak tinggi dan forklift',
            desc:'Profil perusahaan logistik dengan layanan pengiriman per halaman, jangkauan wilayah, dan halaman lacak kiriman untuk pelanggan.',
            price:'$40',
            includes:['Layanan: darat, laut, udara, pergudangan','Peta jangkauan & daftar cabang','Halaman lacak kiriman terhubung API','Formulir penawaran kontrak logistik'],
            versions:[
              {n:'Biru Armada', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru tepercaya untuk armada dan jaringan nasional.'},
              {n:'Oranye Ekspedisi', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Energik untuk ekspedisi ritel dan e-commerce.'},
              {n:'Abu Gudang', c:['#F2F2F0','#3C4147','#17191C'], note:'Netral industrial untuk pergudangan dan distribusi B2B.'}]},
          { id:'danacapital', name:'DanaCapital', niche:'Keuangan & Investasi', url:'contoh.arsipkreatif/danacapital', img:__I[22],
            alt:'Gedung pencakar langit distrik keuangan dilihat dari bawah',
            desc:'Profil perusahaan keuangan dan investasi dengan halaman produk finansial, profil manajemen, dan laporan berkala untuk investor.',
            price:'$45',
            includes:['Produk: investasi, wealth, pembiayaan korporat','Profil direksi & komite investasi','Ruang laporan & keterbukaan informasi','Formulir konsultasi keuangan privat'],
            versions:[
              {n:'Emas Finansial', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik dan mapan untuk bank investasi dan manajer aset.'},
              {n:'Biru Lembaga', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal untuk lembaga keuangan dan asuransi jiwa.'},
              {n:'Hijau Tumbuh', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Segar untuk fintech dan platform investasi ritel.'}]},
          { id:'medikagroup', name:'MedikaGroup', niche:'Grup Layanan Kesehatan', url:'contoh.arsipkreatif/medikagroup', img:__I[23],
            alt:'Fasilitas layanan kesehatan modern dengan tenaga medis profesional',
            desc:'Profil grup rumah sakit dan klinik dengan direktori fasilitas, layanan unggulan per rumah sakit, dan profil dokter spesialis.',
            price:'$45',
            includes:['Direktori rumah sakit & klinik per kota','Pusat unggulan: jantung, ibu anak, ortopedi','Profil dokter spesialis per fasilitas','Halaman karier medis & kemitraan asuransi'],
            versions:[
              {n:'Bersih Klinis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih dan toska, bersih dan menenangkan untuk pasien.'},
              {n:'Biru Medis', c:['#EFF6FB','#2456A6','#12233C'], note:'Profesional untuk grup rumah sakit besar.'},
              {n:'Hangat Keluarga', c:['#FBF7F0','#B07B4F','#33261B'], note:'Ramah untuk klinik keluarga dan layanan ibu anak.'}]},
          { id:'cendekia', name:'Cendekia Nusantara', niche:'Yayasan Pendidikan', url:'contoh.arsipkreatif/cendekia', img:__I[24],
            alt:'Gedung kampus dengan halaman hijau dan mahasiswa berjalan',
            desc:'Profil yayasan pendidikan dan kampus dengan program studi per halaman, profil pengajar, dan informasi penerimaan peserta didik.',
            price:'$35',
            includes:['Program & jenjang pendidikan per halaman','Profil pengajar & tenaga kependidikan','Halaman beasiswa & bantuan biaya','Formulir pendaftaran & info penerimaan'],
            versions:[
              {n:'Hijau Kampus', c:['#F4F7F3','#2F5D3A','#1C2A1F'], note:'Resmi dan bertumbuh untuk universitas dan yayasan besar.'},
              {n:'Biru Akademik', c:['#F5F7FA','#2456A6','#16283F'], note:'Akademik klasik untuk sekolah dan institut.'},
              {n:'Cerah Muda', c:['#FFFFFF','#E08A2E','#3A2A16'], note:'Ceria untuk sekolah anak dan lembaga kursus.'}]},
          { id:'pedulibersama', name:'Peduli Bersama', niche:'Yayasan Sosial', url:'contoh.arsipkreatif/pedulibersama', img:__I[25],
            alt:'Relawan yayasan sosial membagikan bantuan kepada warga',
            desc:'Profil yayasan sosial dan kemanusiaan dengan program per bidang, laporan kegiatan, dan jalur donasi serta relawan yang transparan.',
            price:'$35',
            includes:['Program: pangan, kesehatan, bencana, anak','Laporan kegiatan & dokumentasi lapangan','Halaman donasi & kemitraan CSR','Pendaftaran relawan per program'],
            versions:[
              {n:'Hangat Kemanusiaan', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Hangat dan dekat untuk yayasan bantuan langsung.'},
              {n:'Hijau Komunitas', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Segar untuk program lingkungan dan pemberdayaan desa.'},
              {n:'Biru Amanah', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Tenang dan tepercaya untuk lembaga zakat dan wakaf.'}]},
          { id:'indofabrik', name:'IndoFabrik', niche:'Manufaktur Industri', url:'contoh.arsipkreatif/indofabrik', img:__I[26],
            alt:'Lini produksi pabrik manufaktur dengan mesin dan pekerja',
            desc:'Profil perusahaan manufaktur dengan lini produk industri per kategori, kapasitas pabrik, sertifikasi mutu, dan profil ekspor.',
            price:'$40',
            includes:['Katalog lini produk industri per kategori','Profil pabrik & kapasitas produksi','Sertifikasi mutu & standar industri','Formulir inquiry distributor & ekspor'],
            versions:[
              {n:'Baja Industri', c:['#EFF1F3','#33566E','#16232C'], note:'Kokoh dan teknis untuk manufaktur berat dan komponen.'},
              {n:'Biru Presisi', c:['#EEF3FA','#2456A6','#101E33'], note:'Presisi untuk elektronik dan komponen otomotif.'},
              {n:'Abu Bersih', c:['#F7F7F5','#5B6770','#1C2124'], note:'Bersih dan modern untuk manufaktur FMCG dan kemasan.'}]},
          { id:'hitungpasti', name:'HitungPasti', niche:'Kantor Akuntan Publik', url:'contoh.arsipkreatif/hitungpasti', img:__I[27],
            alt:'Akuntan bekerja dengan kalkulator dan dokumen keuangan di meja kantor',
            desc:'Profil kantor akuntan dan konsultan pajak dengan layanan audit, pajak, dan pembukuan per halaman, plus profil partner.',
            price:'$40',
            includes:['Layanan: audit, pajak, pembukuan, advisory','Profil partner & tim konsultan','Artikel wawasan pajak & regulasi terbaru','Formulir konsultasi & permintaan proposal'],
            versions:[
              {n:'Biru Akuntan', c:['#F5F7FA','#2456A6','#16283F'], note:'Rapi dan tepercaya untuk KAP dan konsultan pajak.'},
              {n:'Krem Profesional', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Hangat dan personal untuk kantor akuntan keluarga bisnis.'},
              {n:'Hijau Finansial', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Segar untuk konsultan keuangan UMKM dan startup.'}]},
          { id:'ruangbentuk', name:'RuangBentuk', niche:'Studio Arsitektur', url:'contoh.arsipkreatif/ruangbentuk', img:__I[28],
            alt:'Studio arsitektur dengan maket bangunan dan meja gambar',
            desc:'Profil studio arsitektur bergaya galeri: portofolio proyek per tipe bangunan, profil prinsipal, dan daftar penghargaan studio.',
            price:'$40',
            includes:['Portofolio: hunian, komersial, publik, interior','Profil prinsipal & tim arsitek','Halaman proses desain per tahap','Formulir konsultasi proyek baru'],
            versions:[
              {n:'Galeri Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Minimal seperti galeri, foto proyek jadi pusat perhatian.'},
              {n:'Beton Hangat', c:['#F4F1EC','#8A6D4A','#2B2620'], note:'Tekstur hangat untuk studio hunian dan resort.'},
              {n:'Hitam Studio', c:['#12100C','#EFE8D8','#9A7B34'], note:'Dramatis untuk studio arsitektur kontemporer.'}]},
          { id:'suryaenergi', name:'SuryaEnergi', niche:'Energi Terbarukan', url:'contoh.arsipkreatif/suryaenergi', img:__I[29],
            alt:'Panel surya dan turbin angin di lahan terbuka saat senja',
            desc:'Profil perusahaan energi terbarukan dengan portofolio pembangkit, layanan EPC, dan halaman keberlanjutan untuk mitra dan investor.',
            price:'$45',
            includes:['Portofolio proyek surya, angin, dan hidro','Layanan EPC & operasi pemeliharaan','Halaman keberlanjutan & dampak karbon','Formulir kemitraan lahan & investasi'],
            versions:[
              {n:'Surya Cerah', c:['#FFF7E8','#C99327','#3A2C12'], note:'Kuning surya yang optimistis untuk perusahaan panel surya.'},
              {n:'Hijau Energi', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hijau untuk perusahaan energi bersih dan konsultan ESG.'},
              {n:'Biru Langit', c:['#ECF1F6','#2456A6','#12233C'], note:'Teknis dan luas untuk operator pembangkit skala besar.'}]},
          { id:'rasanusantara', name:'RasaNusantara', niche:'Produsen Makanan', url:'contoh.arsipkreatif/rasanusantara', img:__I[30],
            alt:'Lini produksi makanan kemasan di pabrik yang bersih',
            desc:'Profil produsen makanan dan minuman dengan katalog brand per kategori, profil pabrik dan sertifikasi pangan, serta halaman distributor.',
            price:'$40',
            includes:['Katalog brand & produk per kategori','Profil pabrik & sertifikasi BPOM dan halal','Halaman distributor & kemitraan ritel','Profil ekspor & pasar internasional'],
            versions:[
              {n:'Segar Alami', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Alami untuk produsen makanan sehat dan organik.'},
              {n:'Hangat Dapur', c:['#FFF7E8','#B4552D','#33231C'], note:'Hangat untuk brand bumbu, sambal, dan makanan tradisional.'},
              {n:'Bersih Modern', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih untuk produsen makanan kemasan modern.'}]},
          { id:'siarmedia', name:'SiarMedia', niche:'Perusahaan Media', url:'contoh.arsipkreatif/siarmedia', img:__I[31],
            alt:'Ruang produksi media dengan kamera dan layar monitor studio',
            desc:'Profil perusahaan media dan rumah produksi dengan daftar kanal dan program, profil redaksi, dan halaman iklan untuk pengiklan.',
            price:'$40',
            includes:['Daftar kanal, program, & jadwal tayang','Profil redaksi & rumah produksi','Halaman media kit & tarif iklan','Arsip rilis pers & pengumuman perusahaan'],
            versions:[
              {n:'Berita Cepat', c:['#FFFFFF','#D8542E','#171410'], note:'Kontras cepat khas portal berita dan media digital.'},
              {n:'Studio Gelap', c:['#14120E','#EFE8D8','#9A7B34'], note:'Gelap sinematik untuk rumah produksi film dan video.'},
              {n:'Majalah Klasik', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Serif klasik untuk penerbit majalah dan media cetak.'}]},
          { id:'amanlindung', name:'AmanLindung', niche:'Asuransi', url:'contoh.arsipkreatif/amanlindung', img:__I[32],
            alt:'Agen asuransi menjelaskan polis kepada klien di kantor',
            desc:'Profil perusahaan asuransi dengan produk perlindungan per halaman, panduan klaim yang jelas, dan jaringan kantor cabang.',
            price:'$40',
            includes:['Produk: jiwa, kesehatan, kendaraan, properti','Panduan & formulir klaim bertahap','Direktori cabang & mitra rumah sakit','Halaman karier agen & kemitraan broker'],
            versions:[
              {n:'Biru Perlindungan', c:['#EFF4FB','#2456A6','#12233C'], note:'Tenang dan aman untuk asuransi umum dan jiwa.'},
              {n:'Hijau Sejahtera', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Segar untuk asuransi syariah dan kesehatan.'},
              {n:'Emas Terpercaya', c:['#FAF6EE','#9A7B34','#171410'], note:'Mapan untuk perusahaan asuransi berusia panjang.'}]},
          { id:'talentahr', name:'TalentaHR', niche:'Agensi HR & Rekrutmen', url:'contoh.arsipkreatif/talentahr', img:__I[33],
            alt:'Sesi wawancara kerja antara perekrut dan kandidat di kantor',
            desc:'Profil agensi HR dan rekrutmen dengan layanan per halaman, papan lowongan klien, dan halaman sumber daya untuk kandidat.',
            price:'$35',
            includes:['Layanan: rekrutmen, outsourcing, pelatihan, payroll','Papan lowongan dari perusahaan klien','Profil konsultan per industri','Formulir brief kebutuhan SDM untuk perusahaan'],
            versions:[
              {n:'Biru Talenta', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Profesional untuk agensi rekrutmen eksekutif.'},
              {n:'Segar Kandidat', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Ramah untuk platform rekrutmen generasi muda.'},
              {n:'Krem Konsultan', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Personal untuk konsultan HR butik dan pelatihan.'}]},
          { id:'jelajahwisata', name:'JelajahWisata', niche:'Operator Wisata', url:'contoh.arsipkreatif/jelajahwisata', img:__I[34],
            alt:'Rombongan wisata menikmati pemandangan alam di destinasi wisata',
            desc:'Profil operator wisata dan travel dengan katalog paket tur per destinasi, profil pemandu, dan halaman kemitraan hotel dan maskapai.',
            price:'$40',
            includes:['Katalog paket tur per destinasi & durasi','Profil pemandu & armada wisata','Halaman tur korporat & MICE','Formulir permintaan tur privat & grup'],
            versions:[
              {n:'Tropis Cerah', c:['#FFF7E8','#E08A2E','#274156'], note:'Cerah tropis untuk operator tur pantai dan pulau.'},
              {n:'Alam Hijau', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Segar untuk ekowisata dan tur petualangan.'},
              {n:'Senja Premium', c:['#171410','#C9AE6E','#EFE8D8'], note:'Premium untuk tur privat dan bulan madu.'}]}
        ],
        en: [
          { id:'konsultapro', name:'KonsultaPro', niche:'Corporate Business Consulting', url:'sample.arsipkreatif/konsultapro', img:__I[16],
            alt:'Business consulting team discussing around a laptop in a bright office',
            desc:'A management consulting firm profile with practice pages per field, partner profiles, and tidy client transformation case studies.',
            price:'$40',
            includes:['Practice pages: strategy, operations, finance, HR','Senior partner & consultant profiles','Case studies with measured results per industry','Initial consultation inquiry form'],
            versions:[
              {n:'Corporate Steel Blue', c:['#F5F7FA','#33566E','#16232C'], note:'Formal and stable, right for corporate and state-owned clients.'},
              {n:'Consultant Charcoal', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Elegant dark for premium boutique consulting firms.'},
              {n:'Analytical White', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Clean and data-driven for research and analytics consultants.'}]},
          { id:'lexrekan', name:'Lex & Partners', niche:'Law Firm', url:'sample.arsipkreatif/lexrekan', img:__I[17],
            alt:'Law firm office room with a wooden desk and legal document shelves',
            desc:'An authoritative law firm profile: practice areas one page each, advocate profiles, and a clear, confidential consultation path.',
            price:'$45',
            includes:['Practice areas: corporate, litigation, property, family','Advocate profiles & qualification records','Regular legal insight articles','Consultation form with a confidentiality note'],
            versions:[
              {n:'Classic Mahogany', c:['#FAF6EE','#6E3B1F','#2A1A10'], note:'Dark wood and classic serif, as authoritative as a courtroom.'},
              {n:'Commanding Black', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Black and gold for top-tier corporate law firms.'},
              {n:'Modern Silver Grey', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern and compact for a new generation of law firms.'}]},
          { id:'studionara', name:'Studio Nara', niche:'Creative Agency', url:'sample.arsipkreatif/studionara', img:__I[18],
            alt:'Creative agency team working together in a studio with an idea board',
            desc:'A creative and branding agency profile with visual case study portfolios, a creative services list, and a characterful team profile.',
            price:'$35',
            includes:['Branding case studies with process galleries','Services: identity, campaigns, content, digital','Creative team profiles per division','Project brief form for new clients'],
            versions:[
              {n:'Bold Playful', c:['#FFF6EC','#D8542E','#264653'], note:'Bold colors and big typography for an expressive agency.'},
              {n:'Studio Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Gallery monochrome so client work takes the stage.'},
              {n:'Creative Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft and friendly for content and social media agencies.'}]},
          { id:'novatek', name:'NovaTek Labs', niche:'Technology Startup', url:'sample.arsipkreatif/novatek', img:__I[19],
            alt:'Tech startup team working on laptops in a modern office',
            desc:'A technology startup profile with product pages, a growth story, a careers page, and materials for investors and partners.',
            price:'$40',
            includes:['Product & solution pages per segment','Careers page & work culture','Newsroom & product announcements','Partnership and product demo form'],
            versions:[
              {n:'Bright Tech', c:['#FFFFFF','#2456A6','#101E33'], note:'Bright and fast, typical of a growing SaaS startup.'},
              {n:'Futuristic Dark', c:['#0E1116','#37C978','#E8F5EC'], note:'Dark with bright accents for cutting-edge tech products.'},
              {n:'Fresh Gradient', c:['#F2F8FF','#2F9E6E','#17352A'], note:'Fresh and optimistic for early-stage startups.'}]},
          { id:'bangunprima', name:'BangunPrima', niche:'Construction & Contracting', url:'sample.arsipkreatif/bangunprima', img:__I[20],
            alt:'Building construction project with cranes and helmeted workers',
            desc:'A contractor and construction company profile with project portfolios per sector, certifications, and a workplace safety record.',
            price:'$40',
            includes:['Project portfolio: buildings, infrastructure, industrial','Certifications & safety standards page','Heavy equipment & work capacity profile','Project quotation request form'],
            versions:[
              {n:'Construction Steel', c:['#EFF1F3','#33566E','#16232C'], note:'Sturdy steel grey for general and infrastructure contractors.'},
              {n:'Field Orange', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Safety orange accents for contractors active on site.'},
              {n:'Institution Blue', c:['#F5F7FA','#2456A6','#12233C'], note:'Formal and tidy for government and state tenders.'}]},
          { id:'aruslog', name:'ArusLog', niche:'Logistics & Supply Chain', url:'sample.arsipkreatif/aruslog', img:__I[21],
            alt:'Modern logistics warehouse with tall racks and a forklift',
            desc:'A logistics company profile with shipping services one page each, coverage areas, and a shipment tracking page for customers.',
            price:'$40',
            includes:['Services: land, sea, air, warehousing','Coverage map & branch list','API-connected shipment tracking page','Logistics contract quotation form'],
            versions:[
              {n:'Fleet Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Trustworthy blue for fleets and national networks.'},
              {n:'Expedition Orange', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Energetic for retail and e-commerce couriers.'},
              {n:'Warehouse Grey', c:['#F2F2F0','#3C4147','#17191C'], note:'Industrial neutral for warehousing and B2B distribution.'}]},
          { id:'danacapital', name:'DanaCapital', niche:'Finance & Investment', url:'sample.arsipkreatif/danacapital', img:__I[22],
            alt:'Skyscrapers in a financial district seen from below',
            desc:'A finance and investment company profile with financial product pages, management profiles, and periodic investor reports.',
            price:'$45',
            includes:['Products: investment, wealth, corporate financing','Board & investment committee profiles','Reports room & information disclosure','Private financial consultation form'],
            versions:[
              {n:'Financial Gold', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic and established for investment banks and asset managers.'},
              {n:'Institution Blue', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal for financial institutions and life insurers.'},
              {n:'Growth Green', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Fresh for fintech and retail investment platforms.'}]},
          { id:'medikagroup', name:'MedikaGroup', niche:'Healthcare Group', url:'sample.arsipkreatif/medikagroup', img:__I[23],
            alt:'Modern healthcare facility with professional medical staff',
            desc:'A hospital and clinic group profile with a facility directory, flagship services per hospital, and specialist doctor profiles.',
            price:'$45',
            includes:['Hospital & clinic directory per city','Centers of excellence: cardiac, mother & child, orthopedics','Specialist profiles per facility','Medical careers & insurance partnership page'],
            versions:[
              {n:'Clinical Clean', c:['#FFFFFF','#2E7D74','#17322E'], note:'White and teal, clean and calming for patients.'},
              {n:'Medical Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Professional for large hospital groups.'},
              {n:'Family Warm', c:['#FBF7F0','#B07B4F','#33261B'], note:'Friendly for family clinics and mother & child services.'}]},
          { id:'cendekia', name:'Cendekia Nusantara', niche:'Education Foundation', url:'sample.arsipkreatif/cendekia', img:__I[24],
            alt:'Campus building with a green lawn and students walking',
            desc:'An education foundation and campus profile with study programs one page each, teacher profiles, and admissions information.',
            price:'$35',
            includes:['Programs & education levels, one page each','Teacher & education staff profiles','Scholarships & tuition aid page','Registration & admissions info form'],
            versions:[
              {n:'Campus Green', c:['#F4F7F3','#2F5D3A','#1C2A1F'], note:'Formal and growing for universities and large foundations.'},
              {n:'Academic Blue', c:['#F5F7FA','#2456A6','#16283F'], note:'Classic academic for schools and institutes.'},
              {n:'Bright Youth', c:['#FFFFFF','#E08A2E','#3A2A16'], note:'Cheerful for children schools and course centers.'}]},
          { id:'pedulibersama', name:'Peduli Bersama', niche:'Social Foundation', url:'sample.arsipkreatif/pedulibersama', img:__I[25],
            alt:'Social foundation volunteers handing aid to residents',
            desc:'A social and humanitarian foundation profile with programs per field, activity reports, and transparent donation and volunteer paths.',
            price:'$35',
            includes:['Programs: food, health, disaster relief, children','Activity reports & field documentation','Donation page & CSR partnerships','Volunteer registration per program'],
            versions:[
              {n:'Humanitarian Warm', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Warm and close for direct-aid foundations.'},
              {n:'Community Green', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Fresh for environment and village empowerment programs.'},
              {n:'Trust Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Calm and trustworthy for zakat and waqf institutions.'}]},
          { id:'indofabrik', name:'IndoFabrik', niche:'Industrial Manufacturing', url:'sample.arsipkreatif/indofabrik', img:__I[26],
            alt:'Factory manufacturing production line with machines and workers',
            desc:'A manufacturing company profile with industrial product lines per category, factory capacity, quality certifications, and an export profile.',
            price:'$40',
            includes:['Industrial product line catalog per category','Factory profile & production capacity','Quality certifications & industry standards','Distributor & export inquiry form'],
            versions:[
              {n:'Industrial Steel', c:['#EFF1F3','#33566E','#16232C'], note:'Sturdy and technical for heavy manufacturing and components.'},
              {n:'Precision Blue', c:['#EEF3FA','#2456A6','#101E33'], note:'Precision for electronics and automotive components.'},
              {n:'Clean Grey', c:['#F7F7F5','#5B6770','#1C2124'], note:'Clean and modern for FMCG and packaging manufacturing.'}]},
          { id:'hitungpasti', name:'HitungPasti', niche:'Public Accounting Firm', url:'sample.arsipkreatif/hitungpasti', img:__I[27],
            alt:'Accountant working with a calculator and financial documents at an office desk',
            desc:'An accounting and tax consulting firm profile with audit, tax, and bookkeeping services one page each, plus partner profiles.',
            price:'$40',
            includes:['Services: audit, tax, bookkeeping, advisory','Partner & consultant team profiles','Tax insight & latest regulation articles','Consultation & proposal request form'],
            versions:[
              {n:'Accountant Blue', c:['#F5F7FA','#2456A6','#16283F'], note:'Tidy and trustworthy for accounting firms and tax consultants.'},
              {n:'Professional Cream', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Warm and personal for family-business accounting offices.'},
              {n:'Financial Green', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Fresh for SME and startup finance consultants.'}]},
          { id:'ruangbentuk', name:'RuangBentuk', niche:'Architecture Studio', url:'sample.arsipkreatif/ruangbentuk', img:__I[28],
            alt:'Architecture studio with building models and a drawing table',
            desc:'A gallery-style architecture studio profile: project portfolios per building type, principal profiles, and a studio awards list.',
            price:'$40',
            includes:['Portfolio: residential, commercial, public, interiors','Principal & architect team profiles','Design process page per stage','New project consultation form'],
            versions:[
              {n:'Mono Gallery', c:['#FAFAF8','#171410','#9A7B34'], note:'Minimal like a gallery, project photos take center stage.'},
              {n:'Warm Concrete', c:['#F4F1EC','#8A6D4A','#2B2620'], note:'Warm textures for residential and resort studios.'},
              {n:'Studio Black', c:['#12100C','#EFE8D8','#9A7B34'], note:'Dramatic for contemporary architecture studios.'}]},
          { id:'suryaenergi', name:'SuryaEnergi', niche:'Renewable Energy Company', url:'sample.arsipkreatif/suryaenergi', img:__I[29],
            alt:'Solar panels and wind turbines on open land at dusk',
            desc:'A renewable energy company profile with a power plant portfolio, EPC services, and a sustainability page for partners and investors.',
            price:'$45',
            includes:['Solar, wind & hydro project portfolio','EPC services & maintenance operations','Sustainability & carbon impact page','Land partnership & investment form'],
            versions:[
              {n:'Bright Solar', c:['#FFF7E8','#C99327','#3A2C12'], note:'Optimistic solar yellow for solar panel companies.'},
              {n:'Energy Green', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Green for clean energy companies and ESG consultants.'},
              {n:'Sky Blue', c:['#ECF1F6','#2456A6','#12233C'], note:'Technical and expansive for large-scale plant operators.'}]},
          { id:'rasanusantara', name:'RasaNusantara', niche:'Food Producer', url:'sample.arsipkreatif/rasanusantara', img:__I[30],
            alt:'Packaged food production line in a clean factory',
            desc:'A food and beverage producer profile with a brand catalog per category, factory and food safety certifications, and a distributor page.',
            price:'$40',
            includes:['Brand & product catalog per category','Factory profile & food safety and halal certifications','Distributor & retail partnership page','Export & international market profile'],
            versions:[
              {n:'Natural Fresh', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Natural for healthy and organic food producers.'},
              {n:'Kitchen Warm', c:['#FFF7E8','#B4552D','#33231C'], note:'Warm for spice, chili sauce, and traditional food brands.'},
              {n:'Modern Clean', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean for modern packaged food producers.'}]},
          { id:'siarmedia', name:'SiarMedia', niche:'Media Company', url:'sample.arsipkreatif/siarmedia', img:__I[31],
            alt:'Media production room with cameras and studio monitor screens',
            desc:'A media company and production house profile with channel and program lists, editorial profiles, and an advertising page for advertisers.',
            price:'$40',
            includes:['Channel, program & broadcast schedule lists','Editorial & production house profiles','Media kit & advertising rates page','Press release & company announcement archive'],
            versions:[
              {n:'Fast News', c:['#FFFFFF','#D8542E','#171410'], note:'Fast contrast typical of news portals and digital media.'},
              {n:'Dark Studio', c:['#14120E','#EFE8D8','#9A7B34'], note:'Cinematic dark for film and video production houses.'},
              {n:'Classic Magazine', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Classic serif for magazine publishers and print media.'}]},
          { id:'amanlindung', name:'AmanLindung', niche:'Insurance Company', url:'sample.arsipkreatif/amanlindung', img:__I[32],
            alt:'Insurance agent explaining a policy to a client at an office',
            desc:'An insurance company profile with protection products one page each, a clear claims guide, and a branch office network.',
            price:'$40',
            includes:['Products: life, health, vehicle, property','Step-by-step claims guide & form','Branch directory & hospital partners','Agent careers & broker partnership page'],
            versions:[
              {n:'Protection Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Calm and safe for general and life insurance.'},
              {n:'Prosperity Green', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Fresh for sharia and health insurance.'},
              {n:'Trusted Gold', c:['#FAF6EE','#9A7B34','#171410'], note:'Established for long-running insurance companies.'}]},
          { id:'talentahr', name:'TalentaHR', niche:'HR & Recruitment Agency', url:'sample.arsipkreatif/talentahr', img:__I[33],
            alt:'Job interview session between a recruiter and a candidate at an office',
            desc:'An HR and recruitment agency profile with services one page each, a client job board, and a resource page for candidates.',
            price:'$35',
            includes:['Services: recruitment, outsourcing, training, payroll','Job board from client companies','Consultant profiles per industry','HR needs brief form for companies'],
            versions:[
              {n:'Talent Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Professional for executive recruitment agencies.'},
              {n:'Candidate Fresh', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Friendly for youth-focused recruitment platforms.'},
              {n:'Consultant Cream', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Personal for boutique HR consultants and training.'}]},
          { id:'jelajahwisata', name:'JelajahWisata', niche:'Tour Operator', url:'sample.arsipkreatif/jelajahwisata', img:__I[34],
            alt:'Tour group enjoying natural scenery at a travel destination',
            desc:'A tour operator and travel profile with tour package catalogs per destination, guide profiles, and hotel and airline partnership pages.',
            price:'$40',
            includes:['Tour package catalog per destination & duration','Guide & tour fleet profiles','Corporate tours & MICE page','Private & group tour request form'],
            versions:[
              {n:'Bright Tropical', c:['#FFF7E8','#E08A2E','#274156'], note:'Bright tropical for beach and island tour operators.'},
              {n:'Nature Green', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Fresh for ecotourism and adventure tours.'},
              {n:'Premium Dusk', c:['#171410','#C9AE6E','#EFE8D8'], note:'Premium for private tours and honeymoons.'}]}
        ]
      };

      /* ---------- Koleksi Website Landing Page: 19 desain baru (desain no. 1 = produk landing di katalog) ---------- */
      var LPDESIGNS = {
        id: [
          { id:'metrikdash', name:'MetrikDash', niche:'SaaS Analitik', url:'contoh.arsipkreatif/metrikdash', img:__I[35],
            alt:'Laptop menampilkan dashboard analitik dengan grafik data',
            desc:'Landing page SaaS analitik dengan hero berisi cuplikan dashboard, seksi problem data berantakan, dan showcase fitur laporan real time.',
            price:'$35',
            includes:['Hero dengan visual dashboard produk','Showcase fitur: laporan, segmen, ekspor','Blok harga 3 paket + uji coba gratis','Formulir demo & lead magnet laporan'],
            versions:[
              {n:'Biru Data', c:['#FFFFFF','#2456A6','#101E33'], note:'Bersih dan berbasis data untuk SaaS B2B arus utama.'},
              {n:'Gelap Analitik', c:['#0E1116','#37C978','#E8F5EC'], note:'Gelap fokus untuk tim data dan produk teknis.'},
              {n:'Putih Ringan', c:['#F7F9FC','#2F9E6E','#17352A'], note:'Ringan dan ramah untuk analitik UMKM.'}]},
          { id:'relasicrm', name:'RelasiCRM', niche:'SaaS CRM', url:'contoh.arsipkreatif/relasicrm', img:__I[36],
            alt:'Tim sales bekerja bersama di kantor modern dengan laptop',
            desc:'Landing page SaaS CRM untuk tim sales: problem pipeline tercecer, showcase pipeline visual, dan social proof dari tim penjualan.',
            price:'$35',
            includes:['Hero dengan mockup pipeline penjualan','Showcase: pipeline, pengingat follow up, laporan tim','Blok harga per kursi pengguna','Formulir booking demo untuk tim sales'],
            versions:[
              {n:'Biru Sales', c:['#EFF4FB','#2456A6','#12233C'], note:'Profesional untuk CRM B2B dan tim sales lapangan.'},
              {n:'Oranye Tumbuh', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Energik untuk CRM startup dan UMKM.'},
              {n:'Hijau Relasi', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Tenang untuk CRM berbasis layanan pelanggan.'}]},
          { id:'fitgerak', name:'FitGerak', niche:'Aplikasi Fitness', url:'contoh.arsipkreatif/fitgerak', img:__I[37],
            alt:'Orang berlatih di gym sambil memegang smartphone',
            desc:'Landing page aplikasi fitness dengan hero berisi mockup aplikasi di ponsel, showcase program latihan, dan CTA unduh di dua toko aplikasi.',
            price:'$30',
            includes:['Hero dengan mockup aplikasi & tombol unduh','Showcase program latihan & pelacak progres','Seksi pelatih & paket langganan','FAQ kebugaran dan keamanan latihan'],
            versions:[
              {n:'Energi Oranye', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Kontras energik untuk aplikasi latihan arus utama.'},
              {n:'Hitam Atletik', c:['#101214','#D8DEE3','#37C978'], note:'Gelap atletik untuk program latihan serius.'},
              {n:'Mint Sehat', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Segar untuk aplikasi yoga dan kebugaran ringan.'}]},
          { id:'sakupintar', name:'SakuPintar', niche:'Aplikasi Keuangan', url:'contoh.arsipkreatif/sakupintar', img:__I[38],
            alt:'Tangan memegang smartphone dengan aplikasi keuangan',
            desc:'Landing page aplikasi keuangan pribadi: problem catatan keuangan manual, showcase anggaran otomatis, dan penekanan keamanan data.',
            price:'$35',
            includes:['Hero dengan mockup aplikasi keuangan','Showcase: anggaran, tabungan otomatis, laporan','Seksi keamanan & enkripsi data','CTA unduh + daftar tunggu fitur baru'],
            versions:[
              {n:'Hijau Uang', c:['#EAF7F0','#2F6B45','#1E3319'], note:'Tenang dan tepercaya untuk aplikasi keuangan harian.'},
              {n:'Biru Fintech', c:['#EFF4FB','#2456A6','#12233C'], note:'Modern untuk dompet digital dan bank digital.'},
              {n:'Krem Ramah', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Ramah untuk aplikasi keuangan keluarga dan pemula.'}]},
          { id:'otakcerdas', name:'OtakCerdas AI', niche:'Tool AI', url:'contoh.arsipkreatif/otakcerdas', img:__I[39],
            alt:'Visual jaringan digital abstrak mewakili kecerdasan buatan',
            desc:'Landing page tool AI untuk menulis dan merangkum dokumen, dengan demo interaktif di hero, showcase contoh hasil, dan harga per kredit.',
            price:'$35',
            includes:['Hero dengan kotak demo AI langsung','Showcase contoh input dan hasil AI','Blok harga kredit & paket tim','FAQ akurasi, privasi, dan bahasa'],
            versions:[
              {n:'Gelap Neural', c:['#0E1116','#7A5AF5','#E8F5EC'], note:'Gelap futuristik untuk tool AI generatif.'},
              {n:'Putih Cerdas', c:['#FFFFFF','#2456A6','#101E33'], note:'Bersih dan profesional untuk AI perkantoran.'},
              {n:'Senja Kreatif', c:['#FFF6EC','#D8542E','#33231C'], note:'Hangat untuk AI khusus kreator konten.'}]},
          { id:'kelasonline', name:'KelasOnline', niche:'Platform Kursus', url:'contoh.arsipkreatif/kelasonline', img:__I[40],
            alt:'Peserta belajar kursus online lewat laptop di rumah',
            desc:'Landing page platform kursus online dengan katalog kelas unggulan, profil mentor, dan penawaran bundel belajar dengan harga contoh.',
            price:'$35',
            includes:['Hero dengan pencarian kelas','Showcase kategori & kelas unggulan','Profil mentor & kurikulum per kelas','Blok harga bundel + garansi kelas'],
            versions:[
              {n:'Biru Belajar', c:['#EFF4FB','#2456A6','#12233C'], note:'Akademik dan jelas untuk platform kursus profesional.'},
              {n:'Cerah Kreatif', c:['#FFF7E8','#E08A2E','#3A2A16'], note:'Ceria untuk kursus kreatif dan hobi.'},
              {n:'Hijau Tumbuh', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Motivatif untuk kursus karier dan sertifikasi.'}]},
          { id:'webinarku', name:'WebinarKu', niche:'Webinar & Kelas Live', url:'contoh.arsipkreatif/webinarku', img:__I[41],
            alt:'Pembicara webinar tampil di layar laptop peserta',
            desc:'Landing page pendaftaran webinar dan kelas live: hero berisi jadwal sesi, profil pembicara, dan formulir daftar dengan pengingat otomatis.',
            price:'$30',
            includes:['Hero dengan jadwal & hitung mundur sesi','Profil pembicara & agenda per sesi','Formulir pendaftaran + pengingat email','Seksi rekaman & materi untuk peserta'],
            versions:[
              {n:'Biru Panggung', c:['#EFF4FB','#2456A6','#12233C'], note:'Resmi untuk webinar bisnis dan korporat.'},
              {n:'Hangat Komunitas', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Ramah untuk kelas komunitas dan kreator.'},
              {n:'Gelap Fokus', c:['#14120E','#C9AE6E','#EFE8D8'], note:'Premium untuk masterclass berbayar.'}]},
          { id:'gawaibaru', name:'GawaiBaru X1', niche:'Peluncuran Gadget', url:'contoh.arsipkreatif/gawaibaru', img:__I[42],
            alt:'Panggung peluncuran produk gadget dengan siluet penonton',
            desc:'Landing page peluncuran gadget baru dengan hero produk layar penuh, showcase fitur unggulan satu per satu, dan formulir preorder.',
            price:'$40',
            includes:['Hero produk layar penuh & video teaser','Showcase fitur per layar gulir','Tabel spesifikasi & perbandingan varian','Formulir preorder + hitung mundur rilis'],
            versions:[
              {n:'Panggung Gelap', c:['#0B0B0E','#E8E8EC','#37C978'], note:'Sinematik seperti acara peluncuran flagship.'},
              {n:'Perak Terang', c:['#F5F6F7','#5B6770','#1C2124'], note:'Minimal terang untuk gadget kelas menengah.'},
              {n:'Oranye Berani', c:['#FFF6EC','#E4572E','#2B1D12'], note:'Berani untuk gadget gaming dan anak muda.'}]},
          { id:'konferensix', name:'KonferensiX', niche:'Konferensi & Event', url:'contoh.arsipkreatif/konferensix', img:__I[43],
            alt:'Suasana konferensi bisnis dengan panggung dan peserta',
            desc:'Landing page konferensi tahunan dengan daftar pembicara, agenda dua hari, dan blok harga tiket early bird sampai reguler.',
            price:'$35',
            includes:['Hero dengan tanggal, lokasi, & CTA tiket','Daftar pembicara & topik sesi','Agenda acara per hari dan ruangan','Blok harga tiket + formulir grup'],
            versions:[
              {n:'Biru Konferensi', c:['#EFF4FB','#2456A6','#12233C'], note:'Profesional untuk konferensi industri dan teknologi.'},
              {n:'Hitam Panggung', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Premium untuk summit eksekutif.'},
              {n:'Merah Komunitas', c:['#FFFFFF','#C2432F','#33202A'], note:'Hangat untuk konferensi komunitas dan kreator.'}]},
          { id:'beriberkah', name:'BeriBerkah', niche:'Donasi Nonprofit', url:'contoh.arsipkreatif/beriberkah', img:__I[44],
            alt:'Relawan menyiapkan paket bantuan untuk program donasi',
            desc:'Landing page kampanye donasi nonprofit dengan cerita penerima manfaat, target dana yang transparan, dan pilihan nominal donasi sekali klik.',
            price:'$30',
            includes:['Hero dengan cerita kampanye & foto lapangan','Bilah progres target dana real time','Pilihan nominal donasi & donasi rutin','Seksi laporan penyaluran & pembaruan'],
            versions:[
              {n:'Hangat Peduli', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Hangat dan dekat untuk kampanye bantuan langsung.'},
              {n:'Hijau Harapan', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Segar untuk kampanye lingkungan dan pangan.'},
              {n:'Biru Amanah', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Tenang untuk lembaga donasi berbasis kepercayaan.'}]},
          { id:'rumahimpian', name:'RumahImpian', niche:'Landing Properti', url:'contoh.arsipkreatif/rumahimpian', img:__I[45],
            alt:'Rumah modern dengan halaman rapi saat sore hari',
            desc:'Landing page satu proyek properti: hero foto hunian layar penuh, showcase tipe unit dan fasilitas, simulasi cicilan, dan formulir survei.',
            price:'$35',
            includes:['Hero foto hunian & harga mulai','Showcase tipe unit, denah, & fasilitas kawasan','Simulasi cicilan sederhana','Formulir jadwal survei lokasi'],
            versions:[
              {n:'Senja Premium', c:['#171410','#C9AE6E','#EFE8D8'], note:'Sinematik untuk perumahan kelas atas.'},
              {n:'Terang Modern', c:['#FFFFFF','#2F6B45','#22301F'], note:'Segar untuk perumahan keluarga muda.'},
              {n:'Biru Developer', c:['#EFF4FB','#2456A6','#12233C'], note:'Informatif untuk developer dan agen resmi.'}]},
          { id:'rasalezat', name:'RasaLezat', niche:'Promo Restoran', url:'contoh.arsipkreatif/rasalezat', img:__I[46],
            alt:'Hidangan restoran tertata di meja makan',
            desc:'Landing page promo restoran untuk satu kampanye: hero menu andalan, paket promo terbatas, dan tombol reservasi serta pesan antar.',
            price:'$30',
            includes:['Hero menu andalan & periode promo','Showcase paket promo & syarat singkat','Galeri menu favorit pelanggan','Tombol reservasi & pesan antar'],
            versions:[
              {n:'Hangat Kayu', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Rumahan untuk kafe dan resto keluarga.'},
              {n:'Fine Dining Gelap', c:['#14100B','#C9AE6E','#EFE8D8'], note:'Elegan untuk promo restoran premium.'},
              {n:'Segar Ceria', c:['#FFFFFF','#D8542E','#2F6B45'], note:'Cerah untuk promo kuliner cepat saji.'}]},
          { id:'kliniksehat', name:'KlinikSehat', niche:'Booking Klinik', url:'contoh.arsipkreatif/kliniksehat', img:__I[47],
            alt:'Dokter klinik memegang tablet saat konsultasi dengan pasien',
            desc:'Landing page booking klinik dengan hero berisi pilihan layanan, jadwal dokter minggu ini, dan formulir booking kunjungan yang singkat.',
            price:'$35',
            includes:['Hero dengan pilihan layanan & CTA booking','Showcase layanan unggulan & tarif mulai','Jadwal dokter & profil singkat','Formulir booking + pengingat kunjungan'],
            versions:[
              {n:'Bersih Klinis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih dan tenang untuk klinik umum dan gigi.'},
              {n:'Hangat Keluarga', c:['#FBF7F0','#B07B4F','#33261B'], note:'Ramah untuk klinik ibu anak dan keluarga.'},
              {n:'Biru Medis', c:['#EFF6FB','#2456A6','#12233C'], note:'Profesional untuk klinik spesialis dan rumah sakit kecil.'}]},
          { id:'bacaku', name:'BacaKu', niche:'Ebook & Penerbitan', url:'contoh.arsipkreatif/bacaku', img:__I[48],
            alt:'Pembaca membaca ebook di tablet sambil bersantai',
            desc:'Landing page penjualan satu ebook: hero berisi sampul buku 3D, daftar isi terbuka, profil penulis, dan harga luncur terbatas.',
            price:'$30',
            includes:['Hero sampul buku & ringkasan janji buku','Daftar isi lengkap per bab','Profil penulis & buku lainnya','Blok harga luncur + bonus bab contoh'],
            versions:[
              {n:'Kertas Klasik', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Klasik seperti toko buku untuk ebook nonfiksi.'},
              {n:'Biru Praktis', c:['#EFF4FB','#2456A6','#12233C'], note:'Praktis untuk ebook bisnis dan panduan kerja.'},
              {n:'Senja Santai', c:['#F7EFE3','#B07B4F','#33261B'], note:'Santai untuk ebook hobi dan pengembangan diri.'}]},
          { id:'masterkelas', name:'MasterKelas', niche:'Masterclass Online', url:'contoh.arsipkreatif/masterkelas', img:__I[49],
            alt:'Instruktur merekam kelas online dengan kamera dan laptop',
            desc:'Landing page satu masterclass premium: hero berisi trailer kelas, kurikulum per modul, profil instruktur, dan harga akses selamanya.',
            price:'$35',
            includes:['Hero trailer kelas & janji hasil belajar','Kurikulum lengkap per modul dan sesi','Profil instruktur & karya terbaiknya','Blok harga akses selamanya + cicilan'],
            versions:[
              {n:'Studio Gelap', c:['#14120E','#C9AE6E','#EFE8D8'], note:'Sinematik premium khas masterclass internasional.'},
              {n:'Terang Mentor', c:['#FFFFFF','#2456A6','#101E33'], note:'Jelas dan tepercaya untuk kelas profesional.'},
              {n:'Hangat Kreator', c:['#FFF7E8','#B4552D','#33231C'], note:'Personal untuk kelas kreator dan seniman.'}]},
          { id:'ruangkerja', name:'RuangKerja+', niche:'Coworking Space', url:'contoh.arsipkreatif/ruangkerja', img:__I[50],
            alt:'Ruang coworking terang dengan meja kerja bersama',
            desc:'Landing page coworking space dengan hero berisi foto ruang, showcase fasilitas dan tipe meja, serta harga harian sampai bulanan.',
            price:'$30',
            includes:['Hero foto ruang & CTA tur gratis','Showcase fasilitas: meja, ruang rapat, acara','Blok harga harian, mingguan, bulanan','Formulir booking tur & meja coba'],
            versions:[
              {n:'Skandinavia Terang', c:['#FAF8F3','#8A6D4A','#2B2620'], note:'Terang dan lapang untuk coworking profesional.'},
              {n:'Industri Kreatif', c:['#F2F2F0','#D8542E','#17191C'], note:'Mentah dan kreatif untuk komunitas startup.'},
              {n:'Hijau Fokus', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Tenang untuk pekerja jarak jauh dan penulis.'}]},
          { id:'amansiber', name:'AmanSiber', niche:'Aplikasi Keamanan', url:'contoh.arsipkreatif/amansiber', img:__I[51],
            alt:'Visual gembok digital mewakili keamanan siber',
            desc:'Landing page aplikasi keamanan dan VPN: problem ancaman harian, showcase perlindungan per perangkat, dan penekanan kebijakan tanpa log.',
            price:'$35',
            includes:['Hero dengan status perlindungan perangkat','Showcase fitur: VPN, anti phishing, pemindai','Seksi kebijakan privasi & tanpa log','Blok harga per perangkat + garansi'],
            versions:[
              {n:'Gelap Siber', c:['#0B0F16','#37C978','#E8F5EC'], note:'Gelap teknis untuk produk keamanan serius.'},
              {n:'Biru Pelindung', c:['#EFF4FB','#2456A6','#12233C'], note:'Tenang untuk keamanan keluarga dan UMKM.'},
              {n:'Putih Bersih', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih untuk aplikasi keamanan pemula.'}]},
          { id:'timhr', name:'TimHR', niche:'Software HR', url:'contoh.arsipkreatif/timhr', img:__I[52],
            alt:'Tim HR dan karyawan berdiskusi di ruang kantor',
            desc:'Landing page software HR untuk absensi dan payroll: problem administrasi manual, showcase modul per modul, dan harga per karyawan.',
            price:'$35',
            includes:['Hero dengan mockup dashboard HR','Showcase: absensi, cuti, payroll, rekrutmen','Seksi kepatuhan pajak & BPJS','Formulir demo untuk tim HR perusahaan'],
            versions:[
              {n:'Biru HR', c:['#EFF4FB','#2456A6','#12233C'], note:'Profesional untuk software HR B2B.'},
              {n:'Segar Karyawan', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Ramah untuk HR startup dan perusahaan tumbuh.'},
              {n:'Krem Konsultan', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Personal untuk HR perusahaan keluarga.'}]},
          { id:'pasarlaunch', name:'PasarLaunch', niche:'Peluncuran Marketplace', url:'contoh.arsipkreatif/pasarlaunch', img:__I[53],
            alt:'Belanja online lewat smartphone dengan paket belanja',
            desc:'Landing page peluncuran marketplace baru: hero berisi hitung mundur grand opening, keuntungan seller awal, dan formulir daftar seller dan pembeli.',
            price:'$35',
            includes:['Hero hitung mundur grand opening','Showcase keuntungan seller & pembeli awal','Seksi kategori unggulan saat luncur','Formulir daftar seller + daftar tunggu pembeli'],
            versions:[
              {n:'Festival Cerah', c:['#FFF7E8','#E4572E','#264653'], note:'Meriah seperti festival belanja untuk grand opening.'},
              {n:'Mint Segar', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Segar untuk marketplace kebutuhan harian.'},
              {n:'Gelap Premium', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Premium untuk marketplace kurasi dan niche.'}]}
        ],
        en: [
          { id:'metrikdash', name:'MetrikDash', niche:'Analytics SaaS', url:'sample.arsipkreatif/metrikdash', img:__I[35],
            alt:'Laptop showing an analytics dashboard with data charts',
            desc:'An analytics SaaS landing page with a dashboard preview in the hero, a messy-data problem section, and a real-time reporting feature showcase.',
            price:'$35',
            includes:['Hero with a product dashboard visual','Feature showcase: reports, segments, exports','3-tier pricing block + free trial','Demo form & report lead magnet'],
            versions:[
              {n:'Data Blue', c:['#FFFFFF','#2456A6','#101E33'], note:'Clean and data-driven for mainstream B2B SaaS.'},
              {n:'Analytics Dark', c:['#0E1116','#37C978','#E8F5EC'], note:'Focused dark for data teams and technical products.'},
              {n:'Light White', c:['#F7F9FC','#2F9E6E','#17352A'], note:'Light and friendly for small business analytics.'}]},
          { id:'relasicrm', name:'RelasiCRM', niche:'CRM SaaS', url:'sample.arsipkreatif/relasicrm', img:__I[36],
            alt:'Sales team working together in a modern office with laptops',
            desc:'A CRM SaaS landing page for sales teams: a scattered pipeline problem, a visual pipeline showcase, and social proof from sales teams.',
            price:'$35',
            includes:['Hero with a sales pipeline mockup','Showcase: pipeline, follow-up reminders, team reports','Per-seat pricing block','Demo booking form for sales teams'],
            versions:[
              {n:'Sales Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Professional for B2B CRM and field sales teams.'},
              {n:'Growth Orange', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Energetic for startup and SME CRM.'},
              {n:'Relation Green', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Calm for customer-service based CRM.'}]},
          { id:'fitgerak', name:'FitGerak', niche:'Fitness App', url:'sample.arsipkreatif/fitgerak', img:__I[37],
            alt:'Person training at a gym while holding a smartphone',
            desc:'A fitness app landing page with a phone app mockup in the hero, a workout program showcase, and download CTAs for both app stores.',
            price:'$30',
            includes:['Hero with app mockup & download buttons','Workout program & progress tracking showcase','Coaches section & subscription packages','Fitness and workout safety FAQ'],
            versions:[
              {n:'Energy Orange', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Energetic contrast for mainstream workout apps.'},
              {n:'Athletic Black', c:['#101214','#D8DEE3','#37C978'], note:'Athletic dark for serious training programs.'},
              {n:'Healthy Mint', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Fresh for yoga and light fitness apps.'}]},
          { id:'sakupintar', name:'SakuPintar', niche:'Finance App', url:'sample.arsipkreatif/sakupintar', img:__I[38],
            alt:'Hand holding a smartphone with a finance app',
            desc:'A personal finance app landing page: a manual money-tracking problem, an automatic budgeting showcase, and a strong data security emphasis.',
            price:'$35',
            includes:['Hero with a finance app mockup','Showcase: budgets, automatic savings, reports','Data security & encryption section','Download CTA + new feature waitlist'],
            versions:[
              {n:'Money Green', c:['#EAF7F0','#2F6B45','#1E3319'], note:'Calm and trustworthy for daily finance apps.'},
              {n:'Fintech Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Modern for digital wallets and digital banks.'},
              {n:'Friendly Cream', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Friendly for family and beginner finance apps.'}]},
          { id:'otakcerdas', name:'OtakCerdas AI', niche:'AI Tool', url:'sample.arsipkreatif/otakcerdas', img:__I[39],
            alt:'Abstract digital network visual representing artificial intelligence',
            desc:'An AI tool landing page for writing and summarizing documents, with a live demo box in the hero, sample output showcase, and per-credit pricing.',
            price:'$35',
            includes:['Hero with a live AI demo box','Input and AI output sample showcase','Credit pricing block & team packages','Accuracy, privacy, and language FAQ'],
            versions:[
              {n:'Neural Dark', c:['#0E1116','#7A5AF5','#E8F5EC'], note:'Futuristic dark for generative AI tools.'},
              {n:'Smart White', c:['#FFFFFF','#2456A6','#101E33'], note:'Clean and professional for office AI.'},
              {n:'Creative Dusk', c:['#FFF6EC','#D8542E','#33231C'], note:'Warm for AI made for content creators.'}]},
          { id:'kelasonline', name:'KelasOnline', niche:'Course Platform', url:'sample.arsipkreatif/kelasonline', img:__I[40],
            alt:'Learner taking an online course on a laptop at home',
            desc:'An online course platform landing page with featured classes, mentor profiles, and a learning bundle offer at sample prices.',
            price:'$35',
            includes:['Hero with class search','Category & featured class showcase','Mentor profiles & curriculum per class','Bundle pricing block + class guarantee'],
            versions:[
              {n:'Learning Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Academic and clear for professional course platforms.'},
              {n:'Creative Bright', c:['#FFF7E8','#E08A2E','#3A2A16'], note:'Cheerful for creative and hobby courses.'},
              {n:'Growth Green', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Motivating for career and certification courses.'}]},
          { id:'webinarku', name:'WebinarKu', niche:'Webinar & Live Classes', url:'sample.arsipkreatif/webinarku', img:__I[41],
            alt:'Webinar speaker appearing on a participant laptop screen',
            desc:'A webinar and live class registration landing page: a session schedule in the hero, speaker profiles, and a signup form with automatic reminders.',
            price:'$30',
            includes:['Hero with session schedule & countdown','Speaker profiles & agenda per session','Signup form + email reminders','Recordings & materials section for attendees'],
            versions:[
              {n:'Stage Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Formal for business and corporate webinars.'},
              {n:'Community Warm', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Friendly for community and creator classes.'},
              {n:'Focus Dark', c:['#14120E','#C9AE6E','#EFE8D8'], note:'Premium for paid masterclasses.'}]},
          { id:'gawaibaru', name:'GawaiBaru X1', niche:'Gadget Launch', url:'sample.arsipkreatif/gawaibaru', img:__I[42],
            alt:'Gadget product launch stage with an audience silhouette',
            desc:'A new gadget launch landing page with a full-screen product hero, one-by-one flagship feature showcases, and a preorder form.',
            price:'$40',
            includes:['Full-screen product hero & teaser video','Feature showcase per scroll screen','Spec table & variant comparison','Preorder form + release countdown'],
            versions:[
              {n:'Dark Stage', c:['#0B0B0E','#E8E8EC','#37C978'], note:'Cinematic like a flagship launch event.'},
              {n:'Bright Silver', c:['#F5F6F7','#5B6770','#1C2124'], note:'Bright minimal for mid-range gadgets.'},
              {n:'Bold Orange', c:['#FFF6EC','#E4572E','#2B1D12'], note:'Bold for gaming and youth gadgets.'}]},
          { id:'konferensix', name:'KonferensiX', niche:'Conference & Event', url:'sample.arsipkreatif/konferensix', img:__I[43],
            alt:'Business conference atmosphere with a stage and attendees',
            desc:'An annual conference landing page with a speaker lineup, a two-day agenda, and ticket pricing from early bird to regular.',
            price:'$35',
            includes:['Hero with date, location & ticket CTA','Speaker lineup & session topics','Agenda per day and room','Ticket pricing block + group form'],
            versions:[
              {n:'Conference Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Professional for industry and technology conferences.'},
              {n:'Stage Black', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Premium for executive summits.'},
              {n:'Community Red', c:['#FFFFFF','#C2432F','#33202A'], note:'Warm for community and creator conferences.'}]},
          { id:'beriberkah', name:'BeriBerkah', niche:'Nonprofit Donations', url:'sample.arsipkreatif/beriberkah', img:__I[44],
            alt:'Volunteers preparing aid packages for a donation program',
            desc:'A nonprofit donation campaign landing page with beneficiary stories, a transparent funding target, and one-click donation amounts.',
            price:'$30',
            includes:['Hero with campaign story & field photos','Real-time funding target progress bar','Donation amount choices & recurring giving','Distribution reports & updates section'],
            versions:[
              {n:'Caring Warm', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Warm and close for direct-aid campaigns.'},
              {n:'Hope Green', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Fresh for environment and food campaigns.'},
              {n:'Trust Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Calm for trust-based donation institutions.'}]},
          { id:'rumahimpian', name:'RumahImpian', niche:'Property Landing', url:'sample.arsipkreatif/rumahimpian', img:__I[45],
            alt:'Modern house with a tidy yard in the late afternoon',
            desc:'A single property project landing page: a full-screen home photo hero, unit type and facility showcase, an installment simulator, and a visit form.',
            price:'$35',
            includes:['Home photo hero & starting price','Unit types, floor plans & area facilities showcase','Simple installment simulator','Site visit scheduling form'],
            versions:[
              {n:'Premium Dusk', c:['#171410','#C9AE6E','#EFE8D8'], note:'Cinematic for high-end housing.'},
              {n:'Modern Light', c:['#FFFFFF','#2F6B45','#22301F'], note:'Fresh for young family housing.'},
              {n:'Developer Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Informative for developers and official agents.'}]},
          { id:'rasalezat', name:'RasaLezat', niche:'Restaurant Promo', url:'sample.arsipkreatif/rasalezat', img:__I[46],
            alt:'Restaurant dishes arranged on a dining table',
            desc:'A restaurant promo landing page for one campaign: a signature menu hero, limited promo packages, and reservation and delivery buttons.',
            price:'$30',
            includes:['Signature menu hero & promo period','Promo package showcase & short terms','Customer favorite menu gallery','Reservation & delivery order buttons'],
            versions:[
              {n:'Warm Wood', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Homey for cafes and family restaurants.'},
              {n:'Fine Dining Dark', c:['#14100B','#C9AE6E','#EFE8D8'], note:'Elegant for premium restaurant promos.'},
              {n:'Fresh & Cheerful', c:['#FFFFFF','#D8542E','#2F6B45'], note:'Bright for fast-food promos.'}]},
          { id:'kliniksehat', name:'KlinikSehat', niche:'Clinic Booking', url:'sample.arsipkreatif/kliniksehat', img:__I[47],
            alt:'Clinic doctor holding a tablet during a patient consultation',
            desc:'A clinic booking landing page with a service picker in the hero, this week doctor schedules, and a short visit booking form.',
            price:'$35',
            includes:['Hero with service picker & booking CTA','Flagship services & starting prices showcase','Doctor schedules & short profiles','Booking form + visit reminders'],
            versions:[
              {n:'Clinical Clean', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean and calm for general and dental clinics.'},
              {n:'Family Warm', c:['#FBF7F0','#B07B4F','#33261B'], note:'Friendly for mother & child and family clinics.'},
              {n:'Medical Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Professional for specialist clinics and small hospitals.'}]},
          { id:'bacaku', name:'BacaKu', niche:'Ebook & Publishing', url:'sample.arsipkreatif/bacaku', img:__I[48],
            alt:'Reader reading an ebook on a tablet while relaxing',
            desc:'A single ebook sales landing page: a 3D book cover in the hero, a fully open table of contents, an author profile, and a limited launch price.',
            price:'$30',
            includes:['Book cover hero & the book promise summary','Complete table of contents per chapter','Author profile & other books','Launch price block + sample chapter bonus'],
            versions:[
              {n:'Classic Paper', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Classic like a bookstore for nonfiction ebooks.'},
              {n:'Practical Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Practical for business ebooks and work guides.'},
              {n:'Relaxed Dusk', c:['#F7EFE3','#B07B4F','#33261B'], note:'Relaxed for hobby and self-development ebooks.'}]},
          { id:'masterkelas', name:'MasterKelas', niche:'Online Masterclass', url:'sample.arsipkreatif/masterkelas', img:__I[49],
            alt:'Instructor recording an online class with a camera and laptop',
            desc:'A single premium masterclass landing page: a class trailer in the hero, a curriculum per module, an instructor profile, and lifetime access pricing.',
            price:'$35',
            includes:['Class trailer hero & learning outcome promise','Complete curriculum per module and session','Instructor profile & best works','Lifetime access price block + installments'],
            versions:[
              {n:'Dark Studio', c:['#14120E','#C9AE6E','#EFE8D8'], note:'Premium cinematic, like international masterclasses.'},
              {n:'Mentor Light', c:['#FFFFFF','#2456A6','#101E33'], note:'Clear and trustworthy for professional classes.'},
              {n:'Creator Warm', c:['#FFF7E8','#B4552D','#33231C'], note:'Personal for creator and artist classes.'}]},
          { id:'ruangkerja', name:'RuangKerja+', niche:'Coworking Space', url:'sample.arsipkreatif/ruangkerja', img:__I[50],
            alt:'Bright coworking space with shared work desks',
            desc:'A coworking space landing page with a space photo hero, facility and desk type showcase, and daily to monthly pricing.',
            price:'$30',
            includes:['Space photo hero & free tour CTA','Facility showcase: desks, meeting rooms, events','Daily, weekly, monthly pricing block','Tour & trial desk booking form'],
            versions:[
              {n:'Bright Scandinavian', c:['#FAF8F3','#8A6D4A','#2B2620'], note:'Bright and airy for professional coworking.'},
              {n:'Creative Industrial', c:['#F2F2F0','#D8542E','#17191C'], note:'Raw and creative for startup communities.'},
              {n:'Focus Green', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Calm for remote workers and writers.'}]},
          { id:'amansiber', name:'AmanSiber', niche:'Security App', url:'sample.arsipkreatif/amansiber', img:__I[51],
            alt:'Digital padlock visual representing cybersecurity',
            desc:'A security and VPN app landing page: a daily threat problem, per-device protection showcase, and a strong no-log policy emphasis.',
            price:'$35',
            includes:['Hero with device protection status','Feature showcase: VPN, anti-phishing, scanner','Privacy & no-log policy section','Per-device pricing block + guarantee'],
            versions:[
              {n:'Cyber Dark', c:['#0B0F16','#37C978','#E8F5EC'], note:'Technical dark for serious security products.'},
              {n:'Guardian Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Calm for family and SME security.'},
              {n:'Clean White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean for beginner security apps.'}]},
          { id:'timhr', name:'TimHR', niche:'HR Software', url:'sample.arsipkreatif/timhr', img:__I[52],
            alt:'HR team and employees discussing in an office room',
            desc:'An HR software landing page for attendance and payroll: a manual administration problem, a module-by-module showcase, and per-employee pricing.',
            price:'$35',
            includes:['Hero with an HR dashboard mockup','Showcase: attendance, leave, payroll, recruitment','Tax & social security compliance section','Demo form for company HR teams'],
            versions:[
              {n:'HR Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Professional for B2B HR software.'},
              {n:'Employee Fresh', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Friendly for startup and growing company HR.'},
              {n:'Consultant Cream', c:['#FAF6EE','#8A6D4A','#2B2620'], note:'Personal for family company HR.'}]},
          { id:'pasarlaunch', name:'PasarLaunch', niche:'Marketplace Launch', url:'sample.arsipkreatif/pasarlaunch', img:__I[53],
            alt:'Online shopping via smartphone with shopping packages',
            desc:'A new marketplace launch landing page: a grand opening countdown in the hero, early seller benefits, and signup forms for sellers and buyers.',
            price:'$35',
            includes:['Grand opening countdown hero','Early seller & buyer benefit showcase','Featured launch category section','Seller signup + buyer waitlist forms'],
            versions:[
              {n:'Bright Festival', c:['#FFF7E8','#E4572E','#264653'], note:'Festive like a shopping festival for a grand opening.'},
              {n:'Fresh Mint', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Fresh for a daily-needs marketplace.'},
              {n:'Premium Dark', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Premium for curated and niche marketplaces.'}]}
        ]
      };

      /* ---------- Koleksi Website Marketplace: 19 desain baru (desain no. 1 = produk marketplace di katalog) ---------- */
      /* Koleksi Website Fashion: 19 desain baru (desain no. 1 = produk fashion di katalog) */
      var FSDESIGNS = {
        id: [
          { id:'anggunayu', name:'Anggun Ayu', niche:'Fashion Wanita Elegan', url:'contoh.arsipkreatif/anggunayu', img:__I[54],
            alt:'Gaun malam elegan terpajang pada manekin di butik mewah',
            desc:'Toko fashion wanita dengan gaun dan busana elegan, etalase bernuansa butik mewah, dan detail produk yang menonjolkan bahan serta potongan.',
            price:'$35',
            includes:['Katalog gaun & busana pesta per acara','Panduan ukuran & tabel bahan','Lookbook editorial musiman','Panel admin toko lengkap'],
            versions:[
              {n:'Emas Krem', c:['#FAF5EA','#9A7B34','#241C10'], note:'Krem dan emas yang anggun untuk butik gaun premium.'},
              {n:'Hitam Panggung', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap dramatis untuk koleksi malam dan gala.'},
              {n:'Rose Lembut', c:['#FBF1EC','#C08A7E','#43302A'], note:'Sentuhan rose yang feminin untuk koleksi siang.'}]},
          { id:'ruangriuh', name:'Ruang Riuh', niche:'Streetwear Pria', url:'contoh.arsipkreatif/ruangriuh', img:__I[55],
            alt:'Rak hoodie dan sweatshirt warna warni di toko streetwear',
            desc:'Toko streetwear pria dengan hoodie, kaus grafis, dan drop koleksi terbatas, tampil berani dengan grid produk padat ala katalog distro.',
            price:'$35',
            includes:['Drop koleksi & hitung mundur rilis','Filter ukuran, warna, & label lokal','Halaman kolaborasi & edisi terbatas','Panel admin toko lengkap'],
            versions:[
              {n:'Aspal Neon', c:['#101216','#37C978','#E8F5EC'], note:'Gelap aspal dengan aksen hijau terang ala toko skate.'},
              {n:'Beton Abu', c:['#F2F2F0','#5B6770','#17191C'], note:'Abu beton netral untuk label streetwear minimalis.'},
              {n:'Oranye Blok', c:['#FFFFFF','#E4572E','#1D2733'], note:'Blok warna oranye yang mencolok untuk campaign drop.'}]},
          { id:'safamodest', name:'Safa Modest', niche:'Busana Muslim', url:'contoh.arsipkreatif/safamodest', img:__I[56],
            alt:'Sekelompok model berhijab mengenakan busana muslim pastel',
            desc:'Toko busana muslim untuk hijab, gamis, dan abaya dengan palet lembut, filter bahan yang detail, dan koleksi khusus hari raya.',
            price:'$35',
            includes:['Filter bahan, warna, & ukuran','Koleksi hari raya & umrah','Panduan styling hijab per produk','Panel admin toko lengkap'],
            versions:[
              {n:'Pastel Lembut', c:['#FBF4EE','#C49A8A','#46352D'], note:'Pastel lembut yang tenang untuk brand modest harian.'},
              {n:'Sage Tenang', c:['#F2F5EE','#7A8B5A','#2C3324'], note:'Hijau sage alami untuk koleksi yang ramah lingkungan.'},
              {n:'Krem Emas', c:['#FAF6EC','#9A7B34','#2A2118'], note:'Sentuhan emas untuk koleksi premium dan hari raya.'}]},
          { id:'ceriakids', name:'Ceria Kids', niche:'Pakaian Anak', url:'contoh.arsipkreatif/ceriakids', img:__I[57],
            alt:'Anak anak berpose ceria mengenakan pakaian warna warni',
            desc:'Toko pakaian anak yang ceria dengan kategori per usia, tabel ukuran mengikuti tumbuh kembang, dan paket bundel untuk kakak adik.',
            price:'$35',
            includes:['Kategori per usia & tinggi badan','Tabel ukuran tumbuh anak','Bundel kakak adik & set hadiah','Panel admin toko lengkap'],
            versions:[
              {n:'Pelangi Ceria', c:['#FFF9EC','#E4572E','#274156'], note:'Warna pelangi cerah yang playful untuk anak aktif.'},
              {n:'Pastel Bayi', c:['#FBF3F5','#C98AA5','#4A3540'], note:'Pastel lembut untuk bayi dan balita.'},
              {n:'Biru Petualang', c:['#EFF5FB','#2B5EA7','#1B2A3F'], note:'Biru segar untuk koleksi anak yang gemar bermain di luar.'}]},
          { id:'langkahkicks', name:'LangkahKicks', niche:'Sepatu Sneaker', url:'contoh.arsipkreatif/langkahkicks', img:__I[58],
            alt:'Dinding pajang penuh sepatu sneaker warna warni di toko sepatu',
            desc:'Toko sneaker dengan katalog per seri, filter ukuran kaki yang presisi, dan halaman rilis terbatas untuk para kolektor.',
            price:'$40',
            includes:['Filter ukuran kaki & lebar sepatu','Halaman rilis terbatas & antrean','Panduan perawatan sepatu','Panel admin toko lengkap'],
            versions:[
              {n:'Galeri Putih', c:['#FFFFFF','#171410','#D8542E'], note:'Putih galeri dengan aksen oranye untuk rilis baru.'},
              {n:'Hitam Lapangan', c:['#101216','#E8E8E8','#37C978'], note:'Gelap sporty untuk sneaker lari dan basket.'},
              {n:'Retro Krem', c:['#F7EFE3','#B07B4F','#33261B'], note:'Nuansa retro untuk koleksi klasik dan vintage.'}]},
          { id:'kalaleather', name:'Kala Leather', niche:'Tas Kulit', url:'contoh.arsipkreatif/kalaleather', img:__I[59],
            alt:'Deretan tas kulit terpajang rapi di rak toko',
            desc:'Toko tas kulit dengan detail jahitan dan jenis kulit per produk, etalase hangat ala workshop, dan opsi ukir nama pembeli.',
            price:'$40',
            includes:['Detail jenis kulit & perawatan','Opsi ukir nama & monogram','Galeri proses pembuatan','Panel admin toko lengkap'],
            versions:[
              {n:'Kulit Tan', c:['#FAF3E8','#A9743F','#2E2015'], note:'Cokelat tan hangat ala workshop kulit klasik.'},
              {n:'Hitam Butik', c:['#141210','#C9AE6E','#EFE8D8'], note:'Hitam elegan untuk tas kerja dan acara formal.'},
              {n:'Krem Natural', c:['#FBF8F1','#8A6D4A','#33291D'], note:'Krem natural yang ringan untuk koleksi harian.'}]},
          { id:'detikemas', name:'Detik Emas', niche:'Jam Tangan', url:'contoh.arsipkreatif/detikemas', img:__I[60],
            alt:'Koleksi jam tangan mewah tertata dalam kotak pajang beludru',
            desc:'Toko jam tangan dengan katalog per mekanisme dan material, sertifikat keaslian per produk, dan etalase gelap premium.',
            price:'$40',
            includes:['Filter mekanisme, material, & diameter','Sertifikat keaslian per produk','Panduan perawatan & servis','Panel admin toko lengkap'],
            versions:[
              {n:'Beludru Malam', c:['#10131A','#9AA3AD','#E8ECF2'], note:'Biru malam dan perak untuk jam mewah klasik.'},
              {n:'Emas Klasik', c:['#17130B','#C9AE6E','#EFE8D8'], note:'Hitam dan emas untuk kolektor dan hadiah korporat.'},
              {n:'Putih Minimal', c:['#FAFAF8','#5B6770','#1C2124'], note:'Terang minimal untuk jam fashion modern.'}]},
          { id:'gerakaktif', name:'GerakAktif', niche:'Pakaian Olahraga', url:'contoh.arsipkreatif/gerakaktif', img:__I[61],
            alt:'Model mengenakan set pakaian olahraga warna biru muda',
            desc:'Toko pakaian olahraga untuk lari, gym, dan yoga dengan filter per aktivitas, bahan cepat kering, dan panduan ukuran kompresi.',
            price:'$35',
            includes:['Filter per aktivitas & intensitas','Detail bahan & teknologi kain','Panduan ukuran kompresi','Panel admin toko lengkap'],
            versions:[
              {n:'Energi Volt', c:['#F4F8EC','#7AB648','#1E2A16'], note:'Hijau volt energik untuk brand lari dan outdoor.'},
              {n:'Abu Gym', c:['#F2F3F4','#5B6770','#14181B'], note:'Abu netral yang fokus untuk perlengkapan gym.'},
              {n:'Langit Yoga', c:['#EFF6FA','#6E97B8','#22384A'], note:'Biru langit tenang untuk yoga dan pilates.'}]},
          { id:'denimkala', name:'DenimKala', niche:'Denim dan Jeans', url:'contoh.arsipkreatif/denimkala', img:__I[62],
            alt:'Deretan celana jeans berbagai warna gantung di rak toko denim',
            desc:'Toko khusus denim dengan panduan fit per potongan, filter warna pudar, dan halaman raw denim untuk penggemar jeans.',
            price:'$35',
            includes:['Panduan fit: skinny, regular, loose','Filter wash & warna denim','Halaman raw denim & perawatan','Panel admin toko lengkap'],
            versions:[
              {n:'Indigo Klasik', c:['#EFF3F7','#33566E','#16232C'], note:'Biru indigo klasik untuk toko denim sejati.'},
              {n:'Hitam Pudar', c:['#1B1D20','#9AA3AD','#EDF0F2'], note:'Monokrom pudar untuk denim gaya jalanan.'},
              {n:'Pasir Workwear', c:['#F7F1E5','#A9743F','#33241A'], note:'Nuansa workwear untuk denim kasar dan jaket.'}]},
          { id:'batikarunika', name:'Batik Arunika', niche:'Batik Modern', url:'contoh.arsipkreatif/batikarunika', img:__I[63],
            alt:'Model mengenakan busana batik modern bernuansa hangat',
            desc:'Toko batik modern dengan kemeja dan dress bermotif kontemporer, cerita asal motif per produk, dan koleksi kantor serta acara resmi.',
            price:'$35',
            includes:['Cerita motif & asal daerah','Filter per acara: kantor, resmi, santai','Panduan perawatan kain batik','Panel admin toko lengkap'],
            versions:[
              {n:'Mega Mendung', c:['#EEF4F8','#2B5EA7','#17304F'], note:'Biru mega mendung yang sejuk untuk koleksi kantor.'},
              {n:'Tanah Sogan', c:['#FAF4E8','#8A5A2B','#2B1D12'], note:'Cokelat sogan klasik untuk batik premium.'},
              {n:'Senja Cerah', c:['#FFF6EC','#D8542E','#5C2A18'], note:'Aksen senja cerah untuk batik anak muda.'}]},
          { id:'lemarilama', name:'Lemari Lama', niche:'Vintage dan Thrift', url:'contoh.arsipkreatif/lemarilama', img:__I[64],
            alt:'Interior toko pakaian vintage dengan rak baju pilihan',
            desc:'Toko thrift dan vintage dengan barang satu per satu, label kondisi yang jujur, dan halaman perburuan mingguan untuk kolektor.',
            price:'$35',
            includes:['Label kondisi & cacat jujur per item','Stok unik satu item satu foto','Halaman drop mingguan','Panel admin toko lengkap'],
            versions:[
              {n:'Retro Hangat', c:['#F7EFE3','#B07B4F','#33261B'], note:'Nuansa retro hangat untuk toko barang lawas.'},
              {n:'Kertas Koran', c:['#FAF8F2','#171410','#9A7B34'], note:'Gaya editorial koran untuk kurasi vintage pilihan.'},
              {n:'Hijau Botol', c:['#EFF4EE','#2F5D3A','#1C2A1F'], note:'Hijau botol klasik untuk denim dan jaket kulit bekas.'}]},
          { id:'rapikantor', name:'RapiKantor', niche:'Pakaian Kerja Formal', url:'contoh.arsipkreatif/rapikantor', img:__I[65],
            alt:'Pria mengenakan setelan jas formal warna biru dongker',
            desc:'Toko pakaian kerja formal dengan setelan, kemeja, dan blazer, dilengkapi panduan padu padan dan layanan ukur untuk setelan kantor.',
            price:'$40',
            includes:['Panduan padu padan setelan','Filter per dress code kantor','Layanan ukur & jahit ulang','Panel admin toko lengkap'],
            versions:[
              {n:'Dongker Korporat', c:['#F2F5F9','#2B4A6B','#131F2E'], note:'Biru dongker stabil untuk profesional dan korporat.'},
              {n:'Abu Eksekutif', c:['#F4F4F2','#5B6770','#1C2124'], note:'Abu netral yang tegas untuk eksekutif muda.'},
              {n:'Krem Konsultan', c:['#FAF6EE','#8A6D4A','#2B2118'], note:'Krem hangat untuk konsultan dan pekerja kreatif formal.'}]},
          { id:'ombakswim', name:'Ombak Swim', niche:'Swimwear dan Pakaian Pantai', url:'contoh.arsipkreatif/ombakswim', img:__I[66],
            alt:'Model mengenakan bikini kuning di pantai berpasir',
            desc:'Toko swimwear dan pakaian pantai dengan panduan ukuran yang akurat, filter per aktivitas air, dan koleksi resort yang lengkap.',
            price:'$35',
            includes:['Panduan ukuran & bahan anti UV','Filter per aktivitas: renang, surfing, resort','Set pantai: topi, kacamata, tas','Panel admin toko lengkap'],
            versions:[
              {n:'Tropis Cerah', c:['#FFF8EA','#E08A2E','#14532D'], note:'Hangat tropis untuk brand liburan dan resort.'},
              {n:'Biru Ombak', c:['#EFF7FB','#2B7EA7','#14384A'], note:'Biru laut segar untuk koleksi renang sport.'},
              {n:'Pasir Senja', c:['#FBF3E7','#C98A7D','#4A322A'], note:'Lembut senja untuk koleksi pantai feminin.'}]},
          { id:'saljuatelier', name:'Salju Atelier', niche:'Pakaian Musim Dingin', url:'contoh.arsipkreatif/saljuatelier', img:__I[67],
            alt:'Koleksi mantel dan jaket musim dingin tertata dalam grid produk',
            desc:'Toko pakaian musim dingin dengan mantel, jaket tebal, dan lapisan termal, dilengkapi panduan suhu per produk untuk para traveler.',
            price:'$40',
            includes:['Panduan suhu & ketebalan per produk','Paket traveler: mantel, termal, sarung tangan','Filter bahan wol, down, & sintetis','Panel admin toko lengkap'],
            versions:[
              {n:'Putih Salju', c:['#FAFBFC','#7E97A8','#22303C'], note:'Putih bersih dan biru es untuk koleksi premium.'},
              {n:'Karamel Hangat', c:['#FAF3EA','#B07B4F','#33241A'], note:'Karamel hangat untuk mantel wol klasik.'},
              {n:'Hitam Alpen', c:['#121417','#C8CDD2','#3E4A55'], note:'Gelap kokoh untuk jaket outdoor dan ski.'}]},
          { id:'kilaupermata', name:'Kilau Permata', niche:'Aksesori dan Perhiasan', url:'contoh.arsipkreatif/kilaupermata', img:__I[68],
            alt:'Kalung emas terpajang pada bust pajang di toko perhiasan',
            desc:'Toko perhiasan dan aksesori dengan detail kadar dan batu per produk, etalase mewah, dan layanan bungkus hadiah premium.',
            price:'$40',
            includes:['Detail kadar emas & jenis batu','Sertifikat & garansi per produk','Opsi bungkus hadiah premium','Panel admin toko lengkap'],
            versions:[
              {n:'Emas Klasik', c:['#FBF7EC','#9A7B34','#241B0E'], note:'Emas klasik yang mewah untuk toko perhiasan tradisional.'},
              {n:'Mutiara Putih', c:['#FAFAF7','#B9B2A4','#33302A'], note:'Putih mutiara minimal untuk perhiasan modern.'},
              {n:'Rose Modern', c:['#FBF1EC','#C08A7E','#43302A'], note:'Rose gold lembut untuk aksesori anak muda.'}]},
          { id:'terangoptik', name:'Terang Optik', niche:'Kacamata', url:'contoh.arsipkreatif/terangoptik', img:__I[69],
            alt:'Dinding pajang berisi puluhan kacamata hitam tertata rapi',
            desc:'Toko kacamata dengan panduan bentuk wajah, filter lensa dan frame, serta detail ukuran frame yang lengkap per produk.',
            price:'$35',
            includes:['Panduan frame per bentuk wajah','Filter lensa: UV, blue light, minus','Detail ukuran frame lengkap','Panel admin toko lengkap'],
            versions:[
              {n:'Optik Putih', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih klinis untuk optik dan kacamata medis.'},
              {n:'Hitam Gaya', c:['#121212','#E8E8E8','#8C8C8C'], note:'Monokrom tegas untuk kacamata fashion.'},
              {n:'Kayu Hangat', c:['#FAF4EA','#A9743F','#2E2015'], note:'Hangat natural untuk frame kayu dan handmade.'}]},
          { id:'linenlaras', name:'Linen Laras', niche:'Pakaian Linen', url:'contoh.arsipkreatif/linenlaras', img:__I[70],
            alt:'Kemeja linen dan kain alami tertata dalam palet tanah lembut',
            desc:'Toko pakaian linen yang sejuk dengan palet tanah, detail serat kain per produk, dan koleksi resort serta harian yang ringan.',
            price:'$35',
            includes:['Detail serat & gramasi kain','Panduan perawatan linen','Koleksi resort & harian','Panel admin toko lengkap'],
            versions:[
              {n:'Tanah Alami', c:['#FAF6EE','#A08B62','#33291B'], note:'Palet tanah alami untuk brand slow fashion.'},
              {n:'Putih Pantai', c:['#FFFFFF','#7E97A8','#22303C'], note:'Putih dan biru pucat untuk koleksi resort.'},
              {n:'Sage Lembut', c:['#F2F5EE','#7A8B5A','#2C3324'], note:'Sage tenang untuk pakaian harian premium.'}]},
          { id:'nyamancurve', name:'Nyaman Curve', niche:'Pakaian Plus Size', url:'contoh.arsipkreatif/nyamancurve', img:__I[71],
            alt:'Tiga model plus size mengenakan busana kasual penuh percaya diri',
            desc:'Toko pakaian plus size dengan rentang ukuran luas, foto model beragam tubuh, dan panduan potongan yang menonjolkan kenyamanan.',
            price:'$35',
            includes:['Rentang ukuran sampai 6XL','Panduan potongan per bentuk tubuh','Foto model beragam ukuran','Panel admin toko lengkap'],
            versions:[
              {n:'Berani Cerah', c:['#FFF6EC','#D8542E','#402E1B'], note:'Warna berani yang percaya diri untuk koleksi kasual.'},
              {n:'Lembut Feminin', c:['#FBF2EE','#C08A7E','#46302A'], note:'Lembut dan feminin untuk dress dan blouse.'},
              {n:'Netral Nyaman', c:['#F6F3EC','#8A6D4A','#2B2620'], note:'Netral hangat untuk pakaian kerja dan harian.'}]},
          { id:'seragampro', name:'SeragamPro', niche:'Seragam dan Pakaian Kerja', url:'contoh.arsipkreatif/seragampro', img:__I[72],
            alt:'Aneka seragam kerja dan pakaian profesi tertata dalam satu pajangan',
            desc:'Toko seragam untuk kantor, sekolah, medis, dan industri dengan pemesanan massal, bordir logo, dan tabel ukuran per instansi.',
            price:'$35',
            includes:['Pemesanan massal & bordir logo','Tabel ukuran per instansi','Katalog per profesi & industri','Panel admin toko lengkap'],
            versions:[
              {n:'Biru Instansi', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Biru resmi untuk instansi dan perusahaan besar.'},
              {n:'Abu Industri', c:['#F2F3F4','#5B6770','#1C2124'], note:'Abu kokoh untuk pabrik dan lapangan.'},
              {n:'Hijau Medis', c:['#EFF7F3','#2E7D74','#17322E'], note:'Hijau toska bersih untuk medis dan klinik.'}]}
        ],
        en: [
          { id:'anggunayu', name:'Anggun Ayu', niche:'Elegant Women Fashion', url:'sample.arsipkreatif/anggunayu', img:__I[54],
            alt:'Elegant evening gowns displayed on mannequins in a luxury boutique',
            desc:'A women fashion store with elegant dresses and gowns, a luxury boutique storefront feel, and product details that highlight fabric and cut.',
            price:'$35',
            includes:['Gown & party wear catalog per occasion','Size guide & fabric table','Seasonal editorial lookbook','Complete store admin panel'],
            versions:[
              {n:'Cream Gold', c:['#FAF5EA','#9A7B34','#241C10'], note:'Graceful cream and gold for premium gown boutiques.'},
              {n:'Stage Black', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Dramatic dark for evening and gala collections.'},
              {n:'Soft Rose', c:['#FBF1EC','#C08A7E','#43302A'], note:'A feminine rose touch for daytime collections.'}]},
          { id:'ruangriuh', name:'Ruang Riuh', niche:'Men Streetwear', url:'sample.arsipkreatif/ruangriuh', img:__I[55],
            alt:'A rack of colorful hoodies and sweatshirts in a streetwear store',
            desc:'A men streetwear store with hoodies, graphic tees, and limited collection drops, shown boldly with a dense distro style product grid.',
            price:'$35',
            includes:['Collection drops & release countdown','Size, color & local label filters','Collaboration & limited edition pages','Complete store admin panel'],
            versions:[
              {n:'Neon Asphalt', c:['#101216','#37C978','#E8F5EC'], note:'Dark asphalt with bright green accents, skate shop style.'},
              {n:'Concrete Gray', c:['#F2F2F0','#5B6770','#17191C'], note:'Neutral concrete gray for minimalist streetwear labels.'},
              {n:'Block Orange', c:['#FFFFFF','#E4572E','#1D2733'], note:'Striking orange color blocks for drop campaigns.'}]},
          { id:'safamodest', name:'Safa Modest', niche:'Muslim Fashion', url:'sample.arsipkreatif/safamodest', img:__I[56],
            alt:'A group of hijab models wearing pastel muslim fashion',
            desc:'A muslim fashion store for hijabs, dresses, and abayas with a soft palette, detailed fabric filters, and special festive collections.',
            price:'$35',
            includes:['Fabric, color & size filters','Festive & umrah collections','Hijab styling guide per product','Complete store admin panel'],
            versions:[
              {n:'Soft Pastel', c:['#FBF4EE','#C49A8A','#46352D'], note:'Calm soft pastels for everyday modest brands.'},
              {n:'Calm Sage', c:['#F2F5EE','#7A8B5A','#2C3324'], note:'Natural sage green for eco friendly collections.'},
              {n:'Cream Gold', c:['#FAF6EC','#9A7B34','#2A2118'], note:'A gold touch for premium and festive collections.'}]},
          { id:'ceriakids', name:'Ceria Kids', niche:'Kids Clothing', url:'sample.arsipkreatif/ceriakids', img:__I[57],
            alt:'Cheerful children posing in colorful clothing',
            desc:'A cheerful kids clothing store with categories by age, a growth friendly size table, and bundle packages for siblings.',
            price:'$35',
            includes:['Categories by age & height','Kids growth size table','Sibling bundles & gift sets','Complete store admin panel'],
            versions:[
              {n:'Cheerful Rainbow', c:['#FFF9EC','#E4572E','#274156'], note:'Bright rainbow colors, playful for active kids.'},
              {n:'Baby Pastel', c:['#FBF3F5','#C98AA5','#4A3540'], note:'Soft pastels for babies and toddlers.'},
              {n:'Adventure Blue', c:['#EFF5FB','#2B5EA7','#1B2A3F'], note:'Fresh blue for kids who love playing outdoors.'}]},
          { id:'langkahkicks', name:'LangkahKicks', niche:'Sneaker Shoes', url:'sample.arsipkreatif/langkahkicks', img:__I[58],
            alt:'A display wall full of colorful sneakers in a shoe store',
            desc:'A sneaker store with a catalog per series, precise foot size filters, and limited release pages for collectors.',
            price:'$40',
            includes:['Foot size & shoe width filters','Limited release & queue pages','Shoe care guide','Complete store admin panel'],
            versions:[
              {n:'White Gallery', c:['#FFFFFF','#171410','#D8542E'], note:'Gallery white with orange accents for new releases.'},
              {n:'Court Black', c:['#101216','#E8E8E8','#37C978'], note:'Sporty dark for running and basketball sneakers.'},
              {n:'Retro Cream', c:['#F7EFE3','#B07B4F','#33261B'], note:'A retro mood for classic and vintage collections.'}]},
          { id:'kalaleather', name:'Kala Leather', niche:'Leather Bags', url:'sample.arsipkreatif/kalaleather', img:__I[59],
            alt:'Rows of leather bags displayed neatly on store shelves',
            desc:'A leather bag store with stitching and leather type details per product, a warm workshop style storefront, and a name engraving option.',
            price:'$40',
            includes:['Leather type & care details','Name engraving & monogram option','Making process gallery','Complete store admin panel'],
            versions:[
              {n:'Tan Leather', c:['#FAF3E8','#A9743F','#2E2015'], note:'Warm tan brown, classic leather workshop style.'},
              {n:'Boutique Black', c:['#141210','#C9AE6E','#EFE8D8'], note:'Elegant black for work bags and formal events.'},
              {n:'Natural Cream', c:['#FBF8F1','#8A6D4A','#33291D'], note:'Light natural cream for everyday collections.'}]},
          { id:'detikemas', name:'Detik Emas', niche:'Wrist Watches', url:'sample.arsipkreatif/detikemas', img:__I[60],
            alt:'A collection of luxury watches arranged in a velvet display box',
            desc:'A watch store with a catalog by movement and material, an authenticity certificate per product, and a premium dark storefront.',
            price:'$40',
            includes:['Movement, material & diameter filters','Authenticity certificate per product','Care & servicing guide','Complete store admin panel'],
            versions:[
              {n:'Night Velvet', c:['#10131A','#9AA3AD','#E8ECF2'], note:'Night blue and silver for classic luxury watches.'},
              {n:'Classic Gold', c:['#17130B','#C9AE6E','#EFE8D8'], note:'Black and gold for collectors and corporate gifts.'},
              {n:'Minimal White', c:['#FAFAF8','#5B6770','#1C2124'], note:'Bright minimal for modern fashion watches.'}]},
          { id:'gerakaktif', name:'GerakAktif', niche:'Sportswear', url:'sample.arsipkreatif/gerakaktif', img:__I[61],
            alt:'A model wearing a light blue sportswear set',
            desc:'A sportswear store for running, gym, and yoga with filters per activity, quick dry fabrics, and a compression size guide.',
            price:'$35',
            includes:['Filters per activity & intensity','Fabric & fabric technology details','Compression size guide','Complete store admin panel'],
            versions:[
              {n:'Volt Energy', c:['#F4F8EC','#7AB648','#1E2A16'], note:'Energetic volt green for running and outdoor brands.'},
              {n:'Gym Gray', c:['#F2F3F4','#5B6770','#14181B'], note:'Focused neutral gray for gym gear.'},
              {n:'Yoga Sky', c:['#EFF6FA','#6E97B8','#22384A'], note:'Calm sky blue for yoga and pilates.'}]},
          { id:'denimkala', name:'DenimKala', niche:'Denim and Jeans', url:'sample.arsipkreatif/denimkala', img:__I[62],
            alt:'Rows of jeans in various colors hanging on a denim store rack',
            desc:'A denim only store with a fit guide per cut, faded color filters, and a raw denim page for jeans enthusiasts.',
            price:'$35',
            includes:['Fit guide: skinny, regular, loose','Wash & denim color filters','Raw denim & care page','Complete store admin panel'],
            versions:[
              {n:'Classic Indigo', c:['#EFF3F7','#33566E','#16232C'], note:'Classic indigo blue for true denim stores.'},
              {n:'Faded Black', c:['#1B1D20','#9AA3AD','#EDF0F2'], note:'Faded monochrome for street style denim.'},
              {n:'Workwear Sand', c:['#F7F1E5','#A9743F','#33241A'], note:'A workwear mood for rugged denim and jackets.'}]},
          { id:'batikarunika', name:'Batik Arunika', niche:'Modern Batik', url:'sample.arsipkreatif/batikarunika', img:__I[63],
            alt:'Models wearing warm toned modern batik clothing',
            desc:'A modern batik store with contemporary patterned shirts and dresses, a motif origin story per product, and office plus formal collections.',
            price:'$35',
            includes:['Motif story & region of origin','Filters per occasion: office, formal, casual','Batik fabric care guide','Complete store admin panel'],
            versions:[
              {n:'Mega Mendung', c:['#EEF4F8','#2B5EA7','#17304F'], note:'Cool mega mendung blue for office collections.'},
              {n:'Sogan Earth', c:['#FAF4E8','#8A5A2B','#2B1D12'], note:'Classic sogan brown for premium batik.'},
              {n:'Bright Dusk', c:['#FFF6EC','#D8542E','#5C2A18'], note:'Bright dusk accents for young batik wearers.'}]},
          { id:'lemarilama', name:'Lemari Lama', niche:'Vintage and Thrift', url:'sample.arsipkreatif/lemarilama', img:__I[64],
            alt:'Interior of a vintage clothing store with racks of picked garments',
            desc:'A thrift and vintage store with one of a kind items, honest condition labels, and a weekly hunting page for collectors.',
            price:'$35',
            includes:['Honest condition & flaw labels per item','Unique stock, one item one photo','Weekly drop page','Complete store admin panel'],
            versions:[
              {n:'Warm Retro', c:['#F7EFE3','#B07B4F','#33261B'], note:'A warm retro mood for old goods stores.'},
              {n:'Newspaper', c:['#FAF8F2','#171410','#9A7B34'], note:'A newspaper editorial style for picked vintage curation.'},
              {n:'Bottle Green', c:['#EFF4EE','#2F5D3A','#1C2A1F'], note:'Classic bottle green for pre loved denim and leather jackets.'}]},
          { id:'rapikantor', name:'RapiKantor', niche:'Formal Workwear', url:'sample.arsipkreatif/rapikantor', img:__I[65],
            alt:'A man wearing a navy formal suit set',
            desc:'A formal workwear store with suits, shirts, and blazers, complete with a mix and match guide and a measuring service for office suits.',
            price:'$40',
            includes:['Suit mix & match guide','Filters per office dress code','Measuring & tailoring service','Complete store admin panel'],
            versions:[
              {n:'Corporate Navy', c:['#F2F5F9','#2B4A6B','#131F2E'], note:'Stable navy blue for professionals and corporations.'},
              {n:'Executive Gray', c:['#F4F4F2','#5B6770','#1C2124'], note:'Firm neutral gray for young executives.'},
              {n:'Consultant Cream', c:['#FAF6EE','#8A6D4A','#2B2118'], note:'Warm cream for consultants and formal creative workers.'}]},
          { id:'ombakswim', name:'Ombak Swim', niche:'Swimwear and Beachwear', url:'sample.arsipkreatif/ombakswim', img:__I[66],
            alt:'A model wearing a yellow bikini on a sandy beach',
            desc:'A swimwear and beachwear store with an accurate size guide, filters per water activity, and a complete resort collection.',
            price:'$35',
            includes:['Size guide & UV fabric details','Filters per activity: swimming, surfing, resort','Beach sets: hats, sunglasses, bags','Complete store admin panel'],
            versions:[
              {n:'Bright Tropical', c:['#FFF8EA','#E08A2E','#14532D'], note:'Warm tropical for holiday and resort brands.'},
              {n:'Wave Blue', c:['#EFF7FB','#2B7EA7','#14384A'], note:'Fresh sea blue for sport swimming collections.'},
              {n:'Dusk Sand', c:['#FBF3E7','#C98A7D','#4A322A'], note:'Soft dusk for feminine beach collections.'}]},
          { id:'saljuatelier', name:'Salju Atelier', niche:'Winter Clothing', url:'sample.arsipkreatif/saljuatelier', img:__I[67],
            alt:'A collection of winter coats and jackets arranged in a product grid',
            desc:'A winter clothing store with coats, thick jackets, and thermal layers, complete with a temperature guide per product for travelers.',
            price:'$40',
            includes:['Temperature & thickness guide per product','Traveler sets: coat, thermal, gloves','Fabric filters: wool, down & synthetic','Complete store admin panel'],
            versions:[
              {n:'Snow White', c:['#FAFBFC','#7E97A8','#22303C'], note:'Clean white and ice blue for premium collections.'},
              {n:'Warm Caramel', c:['#FAF3EA','#B07B4F','#33241A'], note:'Warm caramel for classic wool coats.'},
              {n:'Alpine Black', c:['#121417','#C8CDD2','#3E4A55'], note:'Sturdy dark for outdoor and ski jackets.'}]},
          { id:'kilaupermata', name:'Kilau Permata', niche:'Accessories and Jewelry', url:'sample.arsipkreatif/kilaupermata', img:__I[68],
            alt:'Gold necklaces displayed on bust stands in a jewelry store',
            desc:'A jewelry and accessories store with karat and gemstone details per product, a luxurious storefront, and a premium gift wrapping service.',
            price:'$40',
            includes:['Gold karat & gemstone details','Certificate & warranty per product','Premium gift wrapping option','Complete store admin panel'],
            versions:[
              {n:'Classic Gold', c:['#FBF7EC','#9A7B34','#241B0E'], note:'Luxurious classic gold for traditional jewelry stores.'},
              {n:'Pearl White', c:['#FAFAF7','#B9B2A4','#33302A'], note:'Minimal pearl white for modern jewelry.'},
              {n:'Modern Rose', c:['#FBF1EC','#C08A7E','#43302A'], note:'Soft rose gold for young accessory buyers.'}]},
          { id:'terangoptik', name:'Terang Optik', niche:'Eyewear', url:'sample.arsipkreatif/terangoptik', img:__I[69],
            alt:'A display wall of dozens of neatly arranged sunglasses',
            desc:'An eyewear store with a face shape guide, lens and frame filters, and complete frame measurement details per product.',
            price:'$35',
            includes:['Frame guide per face shape','Lens filters: UV, blue light, prescription','Complete frame size details','Complete store admin panel'],
            versions:[
              {n:'Optical White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clinically clean for optical and medical eyewear.'},
              {n:'Style Black', c:['#121212','#E8E8E8','#8C8C8C'], note:'Firm monochrome for fashion eyewear.'},
              {n:'Warm Wood', c:['#FAF4EA','#A9743F','#2E2015'], note:'Natural warm for wooden and handmade frames.'}]},
          { id:'linenlaras', name:'Linen Laras', niche:'Linen Clothing', url:'sample.arsipkreatif/linenlaras', img:__I[70],
            alt:'Linen shirts and natural fabrics arranged in a soft earth palette',
            desc:'A breathable linen clothing store with an earth palette, fabric fiber details per product, and light resort plus daily collections.',
            price:'$35',
            includes:['Fiber & fabric weight details','Linen care guide','Resort & daily collections','Complete store admin panel'],
            versions:[
              {n:'Natural Earth', c:['#FAF6EE','#A08B62','#33291B'], note:'A natural earth palette for slow fashion brands.'},
              {n:'Beach White', c:['#FFFFFF','#7E97A8','#22303C'], note:'White and pale blue for resort collections.'},
              {n:'Soft Sage', c:['#F2F5EE','#7A8B5A','#2C3324'], note:'Calm sage for premium daily wear.'}]},
          { id:'nyamancurve', name:'Nyaman Curve', niche:'Plus Size Clothing', url:'sample.arsipkreatif/nyamancurve', img:__I[71],
            alt:'Three plus size models wearing casual outfits with confidence',
            desc:'A plus size clothing store with a wide size range, photos of models with diverse bodies, and a cut guide that highlights comfort.',
            price:'$35',
            includes:['Size range up to 6XL','Cut guide per body shape','Photos of models in diverse sizes','Complete store admin panel'],
            versions:[
              {n:'Bold Bright', c:['#FFF6EC','#D8542E','#402E1B'], note:'Confident bold colors for casual collections.'},
              {n:'Soft Feminine', c:['#FBF2EE','#C08A7E','#46302A'], note:'Soft and feminine for dresses and blouses.'},
              {n:'Comfy Neutral', c:['#F6F3EC','#8A6D4A','#2B2620'], note:'Warm neutrals for work and daily wear.'}]},
          { id:'seragampro', name:'SeragamPro', niche:'Uniforms and Workwear', url:'sample.arsipkreatif/seragampro', img:__I[72],
            alt:'Various work uniforms and professional clothing in one display',
            desc:'A uniform store for offices, schools, medical, and industry with bulk ordering, logo embroidery, and size tables per institution.',
            price:'$35',
            includes:['Bulk ordering & logo embroidery','Size tables per institution','Catalog per profession & industry','Complete store admin panel'],
            versions:[
              {n:'Institution Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Official blue for institutions and large companies.'},
              {n:'Industry Gray', c:['#F2F3F4','#5B6770','#1C2124'], note:'Sturdy gray for factories and field work.'},
              {n:'Medical Green', c:['#EFF7F3','#2E7D74','#17322E'], note:'Clean teal green for medical and clinics.'}]}
        ]
      };

      /* Koleksi Website Restoran: 19 desain baru (desain no. 1 = produk resto di katalog) */
      var RTDESIGNS = {
        id: [
          { id:'mejatuan', name:'Meja Tuan', niche:'Fine Dining', url:'contoh.arsipkreatif/mejatuan', img:__I[73],
            alt:'Hidangan fine dining tertata artistik di atas piring putih',
            desc:'Restoran fine dining dengan menu degustasi per musim, profil chef utama, dan booking meja terbatas per sesi makan malam.',
            price:'$35',
            includes:['Menu degustasi per musim','Booking per sesi & daftar tunggu','Profil chef & dapur terbuka','Panel admin restoran lengkap'],
            versions:[
              {n:'Marmer Hitam', c:['#100E0A','#C9AE6E','#EFE8D8'], note:'Hitam marmer dan emas untuk makan malam eksklusif.'},
              {n:'Putih Galeri', c:['#FAFAF7','#8C8578','#1D1A15'], note:'Putih galeri yang tenang untuk plating artistik.'},
              {n:'Anggur Dalam', c:['#1D0F12','#B03A4B','#F3E3E0'], note:'Merah anggur dramatis untuk sesi malam romantis.'}]},
          { id:'kopisenja', name:'Kopi Senja', niche:'Warung Kopi dan Kafe', url:'contoh.arsipkreatif/kopisenja', img:__I[74],
            alt:'Interior warung kopi hangat dengan meja kayu dan lampu gantung',
            desc:'Warung kopi dan kafe dengan menu kopi per metode seduh, biji lokal per daerah asal, dan pemesanan ambil di konter untuk pekerja.',
            price:'$25',
            includes:['Menu kopi per metode seduh','Profil biji & daerah asal','Pesan ambil di konter','Panel admin restoran lengkap'],
            versions:[
              {n:'Kayu Senja', c:['#FBF4E8','#8A5A2B','#2B1D12'], note:'Kayu hangat untuk kafe rumahan dan warkop modern.'},
              {n:'Beton Kopi', c:['#F2F2F0','#5B4A38','#1D1712'], note:'Beton dan kayu untuk kafe industrial anak muda.'},
              {n:'Hijau Kedai', c:['#F1F6EE','#4C7A45','#1E3319'], note:'Hijau segar untuk kafe dengan taman dan area luar.'}]},
          { id:'kuahramen', name:'Kuah Ramen', niche:'Ramen Jepang', url:'contoh.arsipkreatif/kuahramen', img:__I[75],
            alt:'Semangkuk ramen mengepul dengan kuah kaya dan topping lengkap',
            desc:'Kedai ramen dengan pilihan kuah per tingkat kekentalan, level pedas bertingkat, dan konter cepat ala kedai Jepang.',
            price:'$30',
            includes:['Pilihan kuah & level pedas','Tambahan topping per item','Konter cepat & antrean digital','Panel admin restoran lengkap'],
            versions:[
              {n:'Merah Kuah', c:['#FBF3EC','#C0392B','#2A1408'], note:'Merah hangat untuk kedai ramen yang menggugah selera.'},
              {n:'Hitam Konter', c:['#141210','#E8E2D4','#8A6D4A'], note:'Gelap ala izakaya untuk konter malam.'},
              {n:'Putih Bersih', c:['#FFFFFF','#33566E','#1D2733'], note:'Terang bersih untuk ramen keluarga dan mal.'}]},
          { id:'sushihana', name:'Sushi Hana', niche:'Sushi dan Jepang', url:'contoh.arsipkreatif/sushihana', img:__I[76],
            alt:'Piring berisi aneka sushi dan sashimi tertata rapi',
            desc:'Restoran sushi dengan konter chef, menu omakase per musim, dan daftar ikan segar harian yang diperbarui tiap pagi.',
            price:'$35',
            includes:['Menu omakase & konter chef','Daftar ikan segar harian','Booking konter & ruang tatami','Panel admin restoran lengkap'],
            versions:[
              {n:'Kayu Hinoki', c:['#FAF6EE','#A9743F','#241A10'], note:'Kayu terang tenang ala konter sushi tradisional.'},
              {n:'Hitam Omakase', c:['#101216','#C9AE6E','#EFE8D8'], note:'Gelap premium untuk omakase eksklusif.'},
              {n:'Biru Laut', c:['#EFF6FA','#2B6E8F','#14303F'], note:'Biru laut segar untuk sushi kasual keluarga.'}]},
          { id:'barasteak', name:'Bara Steakhouse', niche:'Steakhouse', url:'contoh.arsipkreatif/barasteak', img:__I[77],
            alt:'Steak panggang tersaji di piring dengan saus dan pendamping',
            desc:'Steakhouse dengan pilihan potongan dan tingkat kematangan terpandu, info dry aged per produk, dan daftar saus serta pendamping lengkap.',
            price:'$35',
            includes:['Panduan potongan & kematangan','Info dry aged per produk','Paket sharing & keluarga','Panel admin restoran lengkap'],
            versions:[
              {n:'Bara Arang', c:['#171008','#D08A3E','#F3E4CE'], note:'Arang dan api untuk steakhouse klasik.'},
              {n:'Kulit Gelap', c:['#14100C','#9A7B34','#EFE8D8'], note:'Gelap maskulin untuk steak premium dan lounge.'},
              {n:'Putih Modern', c:['#FAFAF8','#8C3B2E','#241512'], note:'Terang modern untuk steak kasual di mal.'}]},
          { id:'daunsegar', name:'Daun Segar', niche:'Vegan dan Sehat', url:'contoh.arsipkreatif/daunsegar', img:__I[78],
            alt:'Meja penuh mangkuk salad dan hidangan nabati warna warni',
            desc:'Restoran vegan dengan menu nabati per kandungan nutrisi, bahan lokal musiman, dan paket langganan makan sehat mingguan.',
            price:'$30',
            includes:['Info nutrisi per menu','Bahan lokal & musiman','Langganan makan sehat','Panel admin restoran lengkap'],
            versions:[
              {n:'Daun Segar', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Hijau daun segar untuk brand sehat dan alami.'},
              {n:'Tanah Organik', c:['#FAF5EA','#A9743F','#33241A'], note:'Hangat organik untuk kafe vegan rumahan.'},
              {n:'Putih Bersih', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih terang untuk salad bar modern.'}]},
          { id:'samudrarasa', name:'Samudra Rasa', niche:'Seafood', url:'contoh.arsipkreatif/samudrarasa', img:__I[79],
            alt:'Hidangan seafood bakar tersaji dengan saus dan jeruk nipis',
            desc:'Restoran seafood dengan tangkapan harian per jenis, pilihan cara masak per pesanan, dan meja besar untuk makan bersama keluarga.',
            price:'$35',
            includes:['Daftar tangkapan harian','Pilihan cara masak per item','Paket meja besar keluarga','Panel admin restoran lengkap'],
            versions:[
              {n:'Biru Pelabuhan', c:['#EFF6FA','#2B6E8F','#12303F'], note:'Biru laut untuk resto seafood tepi pantai.'},
              {n:'Kayu Nelayan', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Kayu hangat ala warung nelayan modern.'},
              {n:'Putih Kapal', c:['#FFFFFF','#C0392B','#1D2733'], note:'Putih bersih dengan aksen merah untuk seafood mal.'}]},
          { id:'tumpukburger', name:'Tumpuk Burger', niche:'Burger dan Grill', url:'contoh.arsipkreatif/tumpukburger', img:__I[80],
            alt:'Burger gourmet dengan keju leleh dan kentang goreng',
            desc:'Kedai burger dengan rakitan burger per lapis, pilihan patty dan saus, plus menu combo untuk anak muda dan keluarga.',
            price:'$25',
            includes:['Rakit burger per lapis','Pilihan patty, keju, & saus','Menu combo & paket berdua','Panel admin restoran lengkap'],
            versions:[
              {n:'Diner Retro', c:['#FFF6EC','#D8542E','#274156'], note:'Gaya diner retro yang ceria dan klasik.'},
              {n:'Hitam Grill', c:['#12100C','#E08A2E','#F3E4CE'], note:'Gelap berasap untuk burger grill premium.'},
              {n:'Kuning Ceria', c:['#FFFBEA','#E3A008','#3A2A08'], note:'Kuning cerah untuk kedai cepat anak muda.'}]},
          { id:'fornopizza', name:'Forno Pizza', niche:'Pizza Italia', url:'contoh.arsipkreatif/fornopizza', img:__I[81],
            alt:'Pizza dipanggang di dalam oven bata berbahan bakar kayu',
            desc:'Restoran pizza Italia dengan oven kayu, pilihan adonan dan topping per bahan, serta menu pasta dan antipasti pendamping.',
            price:'$30',
            includes:['Pilihan adonan & ukuran','Topping per bahan segar','Menu pasta & antipasti','Panel admin restoran lengkap'],
            versions:[
              {n:'Bata Forno', c:['#FBF2E8','#B4552D','#2E1A10'], note:'Terakota oven bata untuk pizzeria tradisional.'},
              {n:'Hitam Trattoria', c:['#16120E','#C9AE6E','#EFE8D8'], note:'Gelap hangat ala trattoria keluarga Italia.'},
              {n:'Putih Napoli', c:['#FFFFFF','#C0392B','#1E4634'], note:'Putih dengan aksen merah dan hijau khas Italia.'}]},
          { id:'rotipagi', name:'Roti Pagi', niche:'Bakery dan Kafe', url:'contoh.arsipkreatif/rotipagi', img:__I[82],
            alt:'Etalase bakery penuh roti dan pastry segar',
            desc:'Bakery dan kafe dengan jadwal panggang harian, pre order roti utuh, dan menu brunch ringan untuk pagi sampai sore.',
            price:'$25',
            includes:['Jadwal panggang harian','Pre order roti & kue utuh','Menu brunch & kopi pendamping','Panel admin restoran lengkap'],
            versions:[
              {n:'Mentega Hangat', c:['#FBF5E9','#C08A3E','#33220F'], note:'Hangat mentega untuk bakery rumahan.'},
              {n:'Putih Patisserie', c:['#FFFFFF','#B98A9A','#3A2A30'], note:'Putih elegan ala patisserie Prancis.'},
              {n:'Kayu Pagi', c:['#FAF3EA','#8A5A2B','#2B1D12'], note:'Kayu pagi yang ramah untuk kafe lingkungan.'}]},
          { id:'rendangminang', name:'Rendang Minang', niche:'Restoran Padang', url:'contoh.arsipkreatif/rendangminang', img:__I[83],
            alt:'Nasi padang dengan rendang dan lauk lengkap di atas daun pisang',
            desc:'Restoran padang dengan etalase lauk bertingkat, pilihan paket per orang, dan layanan rantang untuk kantor dan acara.',
            price:'$30',
            includes:['Daftar lauk per kategori','Paket per orang & rantang kantor','Info level pedas per lauk','Panel admin restoran lengkap'],
            versions:[
              {n:'Merah Rendang', c:['#FBF3EA','#B03A2E','#2E1508'], note:'Merah cabe hangat untuk rumah makan padang klasik.'},
              {n:'Kayu Minang', c:['#FAF4E8','#8A5A2B','#241708'], note:'Kayu dan ukiran untuk resto padang premium.'},
              {n:'Putih Cepat', c:['#FFFFFF','#C0392B','#274156'], note:'Terang cepat untuk padang ekspres di mal.'}]},
          { id:'saungsunda', name:'Saung Sunda', niche:'Restoran Sunda', url:'contoh.arsipkreatif/saungsunda', img:__I[84],
            alt:'Nasi liwet sunda dengan ayam goreng, sambal, dan lalapan',
            desc:'Restoran sunda dengan nasi liwet per paket, saung lesehan untuk keluarga, dan daftar sambal serta lalapan segar harian.',
            price:'$30',
            includes:['Paket liwet per jumlah tamu','Booking saung & lesehan','Daftar sambal & lalapan harian','Panel admin restoran lengkap'],
            versions:[
              {n:'Bambu Saung', c:['#F5F8EE','#6E8B4E','#243014'], note:'Hijau bambu alami untuk saung dan lesehan.'},
              {n:'Kayu Kampung', c:['#FAF3E8','#A9743F','#2E2015'], note:'Kayu kampung hangat untuk resto keluarga.'},
              {n:'Putih Kebun', c:['#FBFCF7','#4C7A45','#1E3319'], note:'Terang segar untuk resto sunda modern.'}]},
          { id:'rodarasa', name:'Roda Rasa', niche:'Food Truck', url:'contoh.arsipkreatif/rodarasa', img:__I[85],
            alt:'Food truck biru melayani pembeli di malam hari dengan lampu terang',
            desc:'Food truck dengan peta lokasi harian, jadwal parkir per titik, dan pemesanan ambil cepat tanpa antre panjang.',
            price:'$25',
            includes:['Peta & jadwal lokasi harian','Pesan dulu ambil kemudian','Menu ringkas per titik parkir','Panel admin restoran lengkap'],
            versions:[
              {n:'Neon Malam', c:['#10131C','#37B6C9','#F2E9D8'], note:'Neon malam untuk truck di kawasan nongkrong.'},
              {n:'Retro Jalanan', c:['#FFF6EC','#D8542E','#274156'], note:'Retro ceria ala truck klasik.'},
              {n:'Putih Festival', c:['#FFFFFF','#E3A008','#263238'], note:'Terang festival untuk event dan bazar.'}]},
          { id:'mejakeluarga', name:'Meja Keluarga', niche:'Restoran Keluarga', url:'contoh.arsipkreatif/mejakeluarga', img:__I[86],
            alt:'Keluarga besar makan bersama di meja restoran yang hangat',
            desc:'Restoran keluarga dengan menu anak, paket sharing per meja, dan area bermain kecil yang terlihat dari meja makan.',
            price:'$30',
            includes:['Menu anak & kursi bayi','Paket sharing per meja','Booking acara keluarga','Panel admin restoran lengkap'],
            versions:[
              {n:'Hangat Rumah', c:['#FBF5EA','#B07B4F','#33241A'], note:'Hangat rumahan untuk makan keluarga besar.'},
              {n:'Ceria Anak', c:['#FFF9EC','#E4572E','#274156'], note:'Ceria ramah anak untuk akhir pekan keluarga.'},
              {n:'Kayu Klasik', c:['#FAF4E8','#8A5A2B','#2B1D12'], note:'Kayu klasik untuk resto keluarga lintas generasi.'}]},
          { id:'langitrooftop', name:'Langit Rooftop', niche:'Restoran Rooftop', url:'contoh.arsipkreatif/langitrooftop', img:__I[87],
            alt:'Pemandangan kota senja dari restoran rooftop di gedung tinggi',
            desc:'Restoran rooftop dengan booking per zona pemandangan, menu senja dan malam yang berbeda, serta paket acara privat di lantai atas.',
            price:'$35',
            includes:['Booking per zona & meja tepi','Menu senja & malam terpisah','Paket privat lantai atas','Panel admin restoran lengkap'],
            versions:[
              {n:'Senja Kota', c:['#1B1626','#C98A5E','#EFE3D8'], note:'Ungu senja dan tembaga untuk suasana malam kota.'},
              {n:'Hitam Lounge', c:['#101014','#C9AE6E','#EFE8D8'], note:'Gelap lounge premium untuk rooftop eksklusif.'},
              {n:'Putih Teras', c:['#FAFAF7','#7E97A8','#22303C'], note:'Teras terang untuk brunch di ketinggian.'}]},
          { id:'manises', name:'Manis Es', niche:'Dessert dan Es Krim', url:'contoh.arsipkreatif/manises', img:__I[88],
            alt:'Deretan scoop es krim warna warni dalam etalase kedai',
            desc:'Kedai dessert dan es krim dengan rasa musiman per bulan, topping bar per selera, dan paket ulang tahun untuk anak.',
            price:'$25',
            includes:['Daftar rasa & rasa musiman','Topping bar per item','Paket ulang tahun & acara','Panel admin restoran lengkap'],
            versions:[
              {n:'Pastel Manis', c:['#FBF2F5','#D98CA6','#4A2E38'], note:'Pastel manis untuk kedai es krim anak muda.'},
              {n:'Krem Klasik', c:['#FBF7EC','#B07B4F','#33241A'], note:'Krem klasik ala kedai es krim tempo dulu.'},
              {n:'Cerah Pop', c:['#FFFFFF','#E4572E','#7A2E5C'], note:'Warna pop cerah untuk dessert bar mal.'}]},
          { id:'cepatsajiku', name:'CepatSajiKu', niche:'Restoran Cepat Saji', url:'contoh.arsipkreatif/cepatsajiku', img:__I[89],
            alt:'Paket ayam goreng dan kentang dalam nampan di restoran cepat saji',
            desc:'Restoran cepat saji dengan menu combo bernomor, antrean pesanan digital, dan pemesanan ambil cepat untuk jam sibuk.',
            price:'$25',
            includes:['Menu combo bernomor','Antrean & nomor pesanan digital','Paket hemat per jam sibuk','Panel admin restoran lengkap'],
            versions:[
              {n:'Merah Cepat', c:['#FFF5F0','#D23B2E','#33231C'], note:'Merah cepat klasik untuk brand ayam goreng.'},
              {n:'Kuning Hemat', c:['#FFFBEA','#E3A008','#3A2A08'], note:'Kuning cerah untuk paket hemat keluarga.'},
              {n:'Abu Drive', c:['#F2F3F4','#5B6770','#14181B'], note:'Abu modern untuk drive thru dan mal.'}]},
          { id:'kateringlaras', name:'Katering Laras', niche:'Katering dan Event', url:'contoh.arsipkreatif/kateringlaras', img:__I[90],
            alt:'Meja prasmanan katering penuh hidangan untuk acara',
            desc:'Layanan katering dengan paket per jumlah tamu, pilihan menu per tema acara, dan formulir survei lokasi serta jadwal antar.',
            price:'$30',
            includes:['Paket per jumlah tamu','Menu per tema acara','Formulir survei & jadwal antar','Panel admin restoran lengkap'],
            versions:[
              {n:'Putih Acara', c:['#FAFAF7','#9A7B34','#241C10'], note:'Putih elegan untuk pernikahan dan acara resmi.'},
              {n:'Kayu Rumahan', c:['#FAF3EA','#8A5A2B','#2B1D12'], note:'Kayu hangat untuk katering rumahan dan arisan.'},
              {n:'Sage Modern', c:['#F2F5EE','#7A8B5A','#2C3324'], note:'Sage modern untuk acara kantor dan komunitas.'}]},
          { id:'santaphotel', name:'Santap Hotel', niche:'Restoran Hotel', url:'contoh.arsipkreatif/santaphotel', img:__I[91],
            alt:'Ruang makan restoran hotel yang luas dan elegan',
            desc:'Restoran hotel dengan menu sarapan prasmanan, santap sepanjang hari, dan layanan kamar yang terhubung ke dapur yang sama.',
            price:'$35',
            includes:['Menu sarapan & sepanjang hari','Layanan kamar terhubung dapur','Booking meja tamu & umum','Panel admin restoran lengkap'],
            versions:[
              {n:'Emas Lobi', c:['#17130B','#C9AE6E','#EFE8D8'], note:'Emas lobi hotel untuk restoran bintang lima.'},
              {n:'Putih Resort', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih tropis untuk restoran resort dan pantai.'},
              {n:'Kayu Bisnis', c:['#FAF4EA','#8A5A2B','#241708'], note:'Kayu tenang untuk hotel bisnis di pusat kota.'}]}
        ],
        en: [
          { id:'mejatuan', name:'Meja Tuan', niche:'Fine Dining', url:'sample.arsipkreatif/mejatuan', img:__I[73],
            alt:'A fine dining dish plated artistically on a white plate',
            desc:'A fine dining restaurant with a seasonal tasting menu, a head chef profile, and limited table bookings per dinner session.',
            price:'$35',
            includes:['Seasonal tasting menu','Bookings per session & waiting list','Chef profile & open kitchen','Complete restaurant admin panel'],
            versions:[
              {n:'Black Marble', c:['#100E0A','#C9AE6E','#EFE8D8'], note:'Black marble and gold for exclusive dinners.'},
              {n:'Gallery White', c:['#FAFAF7','#8C8578','#1D1A15'], note:'Calm gallery white for artistic plating.'},
              {n:'Deep Wine', c:['#1D0F12','#B03A4B','#F3E3E0'], note:'Dramatic wine red for romantic night sessions.'}]},
          { id:'kopisenja', name:'Kopi Senja', niche:'Coffee Shop and Cafe', url:'sample.arsipkreatif/kopisenja', img:__I[74],
            alt:'A warm coffee shop interior with wooden tables and hanging lamps',
            desc:'A coffee shop and cafe with a menu per brewing method, local beans per origin region, and counter pickup ordering for workers.',
            price:'$25',
            includes:['Coffee menu per brewing method','Bean profiles & origin regions','Counter pickup ordering','Complete restaurant admin panel'],
            versions:[
              {n:'Dusk Wood', c:['#FBF4E8','#8A5A2B','#2B1D12'], note:'Warm wood for homey cafes and modern coffee stalls.'},
              {n:'Coffee Concrete', c:['#F2F2F0','#5B4A38','#1D1712'], note:'Concrete and wood for industrial youth cafes.'},
              {n:'Shop Green', c:['#F1F6EE','#4C7A45','#1E3319'], note:'Fresh green for cafes with a garden and outdoor area.'}]},
          { id:'kuahramen', name:'Kuah Ramen', niche:'Japanese Ramen', url:'sample.arsipkreatif/kuahramen', img:__I[75],
            alt:'A steaming bowl of ramen with rich broth and complete toppings',
            desc:'A ramen shop with broth choices per richness level, tiered spice levels, and a fast counter in Japanese shop style.',
            price:'$30',
            includes:['Broth choices & spice levels','Extra toppings per item','Fast counter & digital queue','Complete restaurant admin panel'],
            versions:[
              {n:'Broth Red', c:['#FBF3EC','#C0392B','#2A1408'], note:'Warm red for an appetizing ramen shop.'},
              {n:'Counter Black', c:['#141210','#E8E2D4','#8A6D4A'], note:'Izakaya style dark for night counters.'},
              {n:'Clean White', c:['#FFFFFF','#33566E','#1D2733'], note:'Bright clean for family and mall ramen.'}]},
          { id:'sushihana', name:'Sushi Hana', niche:'Sushi and Japanese', url:'sample.arsipkreatif/sushihana', img:__I[76],
            alt:'A plate of assorted sushi and sashimi arranged neatly',
            desc:'A sushi restaurant with a chef counter, a seasonal omakase menu, and a daily fresh fish list updated every morning.',
            price:'$35',
            includes:['Omakase menu & chef counter','Daily fresh fish list','Counter & tatami room bookings','Complete restaurant admin panel'],
            versions:[
              {n:'Hinoki Wood', c:['#FAF6EE','#A9743F','#241A10'], note:'Calm light wood, traditional sushi counter style.'},
              {n:'Omakase Black', c:['#101216','#C9AE6E','#EFE8D8'], note:'Premium dark for exclusive omakase.'},
              {n:'Sea Blue', c:['#EFF6FA','#2B6E8F','#14303F'], note:'Fresh sea blue for casual family sushi.'}]},
          { id:'barasteak', name:'Bara Steakhouse', niche:'Steakhouse', url:'sample.arsipkreatif/barasteak', img:__I[77],
            alt:'A grilled steak served on a plate with sauce and sides',
            desc:'A steakhouse with guided cut and doneness choices, dry aged info per product, and a complete list of sauces and sides.',
            price:'$35',
            includes:['Cut & doneness guide','Dry aged info per product','Sharing & family packages','Complete restaurant admin panel'],
            versions:[
              {n:'Charcoal Ember', c:['#171008','#D08A3E','#F3E4CE'], note:'Charcoal and fire for a classic steakhouse.'},
              {n:'Dark Leather', c:['#14100C','#9A7B34','#EFE8D8'], note:'Masculine dark for premium steak and lounges.'},
              {n:'Modern White', c:['#FAFAF8','#8C3B2E','#241512'], note:'Bright modern for casual mall steak.'}]},
          { id:'daunsegar', name:'Daun Segar', niche:'Vegan and Healthy', url:'sample.arsipkreatif/daunsegar', img:__I[78],
            alt:'A table full of colorful salad bowls and plant based dishes',
            desc:'A vegan restaurant with plant based menus per nutrition content, seasonal local ingredients, and weekly healthy meal subscriptions.',
            price:'$30',
            includes:['Nutrition info per menu','Local & seasonal ingredients','Healthy meal subscriptions','Complete restaurant admin panel'],
            versions:[
              {n:'Fresh Leaf', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Fresh leaf green for healthy natural brands.'},
              {n:'Organic Earth', c:['#FAF5EA','#A9743F','#33241A'], note:'Warm organic for homey vegan cafes.'},
              {n:'Clean White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bright clean for modern salad bars.'}]},
          { id:'samudrarasa', name:'Samudra Rasa', niche:'Seafood', url:'sample.arsipkreatif/samudrarasa', img:__I[79],
            alt:'A grilled seafood dish served with sauce and lime',
            desc:'A seafood restaurant with a daily catch list per type, cooking style choices per order, and large tables for family dining.',
            price:'$35',
            includes:['Daily catch list','Cooking style choices per item','Large family table packages','Complete restaurant admin panel'],
            versions:[
              {n:'Harbor Blue', c:['#EFF6FA','#2B6E8F','#12303F'], note:'Sea blue for beachside seafood restaurants.'},
              {n:'Fisherman Wood', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Warm wood, modern fisherman stall style.'},
              {n:'Ship White', c:['#FFFFFF','#C0392B','#1D2733'], note:'Clean white with red accents for mall seafood.'}]},
          { id:'tumpukburger', name:'Tumpuk Burger', niche:'Burger and Grill', url:'sample.arsipkreatif/tumpukburger', img:__I[80],
            alt:'A gourmet burger with melted cheese and french fries',
            desc:'A burger shop with build your own burgers per layer, patty and sauce choices, plus combo menus for young people and families.',
            price:'$25',
            includes:['Build burgers per layer','Patty, cheese & sauce choices','Combo menus & packages for two','Complete restaurant admin panel'],
            versions:[
              {n:'Retro Diner', c:['#FFF6EC','#D8542E','#274156'], note:'A cheerful classic retro diner style.'},
              {n:'Grill Black', c:['#12100C','#E08A2E','#F3E4CE'], note:'Smoky dark for premium grill burgers.'},
              {n:'Cheerful Yellow', c:['#FFFBEA','#E3A008','#3A2A08'], note:'Bright yellow for fast youth burger shops.'}]},
          { id:'fornopizza', name:'Forno Pizza', niche:'Italian Pizza', url:'sample.arsipkreatif/fornopizza', img:__I[81],
            alt:'Pizza baking inside a wood fired brick oven',
            desc:'An Italian pizza restaurant with a wood fired oven, dough and topping choices per ingredient, plus pasta and antipasti menus.',
            price:'$30',
            includes:['Dough & size choices','Toppings per fresh ingredient','Pasta & antipasti menus','Complete restaurant admin panel'],
            versions:[
              {n:'Forno Brick', c:['#FBF2E8','#B4552D','#2E1A10'], note:'Brick oven terracotta for traditional pizzerias.'},
              {n:'Trattoria Black', c:['#16120E','#C9AE6E','#EFE8D8'], note:'Warm dark, Italian family trattoria style.'},
              {n:'Napoli White', c:['#FFFFFF','#C0392B','#1E4634'], note:'White with red and green Italian accents.'}]},
          { id:'rotipagi', name:'Roti Pagi', niche:'Bakery and Cafe', url:'sample.arsipkreatif/rotipagi', img:__I[82],
            alt:'A bakery display case full of fresh bread and pastries',
            desc:'A bakery and cafe with a daily baking schedule, whole bread pre orders, and a light brunch menu from morning to afternoon.',
            price:'$25',
            includes:['Daily baking schedule','Whole bread & cake pre orders','Brunch menu & coffee pairings','Complete restaurant admin panel'],
            versions:[
              {n:'Warm Butter', c:['#FBF5E9','#C08A3E','#33220F'], note:'Warm butter for homey bakeries.'},
              {n:'Patisserie White', c:['#FFFFFF','#B98A9A','#3A2A30'], note:'Elegant white, French patisserie style.'},
              {n:'Morning Wood', c:['#FAF3EA','#8A5A2B','#2B1D12'], note:'Friendly morning wood for neighborhood cafes.'}]},
          { id:'rendangminang', name:'Rendang Minang', niche:'Padang Restaurant', url:'sample.arsipkreatif/rendangminang', img:__I[83],
            alt:'Nasi padang with rendang and complete sides on a banana leaf',
            desc:'A padang restaurant with a tiered side dish display, package choices per person, and a meal box service for offices and events.',
            price:'$30',
            includes:['Side dish list per category','Per person packages & office meal boxes','Spice level info per dish','Complete restaurant admin panel'],
            versions:[
              {n:'Rendang Red', c:['#FBF3EA','#B03A2E','#2E1508'], note:'Warm chili red for classic padang houses.'},
              {n:'Minang Wood', c:['#FAF4E8','#8A5A2B','#241708'], note:'Wood and carvings for premium padang restaurants.'},
              {n:'Fast White', c:['#FFFFFF','#C0392B','#274156'], note:'Bright fast for express padang in malls.'}]},
          { id:'saungsunda', name:'Saung Sunda', niche:'Sundanese Restaurant', url:'sample.arsipkreatif/saungsunda', img:__I[84],
            alt:'Sundanese nasi liwet with fried chicken, sambal, and fresh vegetables',
            desc:'A sundanese restaurant with nasi liwet packages, floor seating huts for families, and a daily list of sambals and fresh vegetables.',
            price:'$30',
            includes:['Liwet packages per guest count','Hut & floor seating bookings','Daily sambal & vegetable list','Complete restaurant admin panel'],
            versions:[
              {n:'Bamboo Hut', c:['#F5F8EE','#6E8B4E','#243014'], note:'Natural bamboo green for huts and floor seating.'},
              {n:'Village Wood', c:['#FAF3E8','#A9743F','#2E2015'], note:'Warm village wood for family restaurants.'},
              {n:'Garden White', c:['#FBFCF7','#4C7A45','#1E3319'], note:'Bright fresh for modern sundanese restaurants.'}]},
          { id:'rodarasa', name:'Roda Rasa', niche:'Food Truck', url:'sample.arsipkreatif/rodarasa', img:__I[85],
            alt:'A blue food truck serving customers at night under bright lights',
            desc:'A food truck with a daily location map, a parking schedule per spot, and quick pickup ordering without long queues.',
            price:'$25',
            includes:['Daily location map & schedule','Order ahead, pick up later','Compact menu per parking spot','Complete restaurant admin panel'],
            versions:[
              {n:'Night Neon', c:['#10131C','#37B6C9','#F2E9D8'], note:'Night neon for trucks in hangout areas.'},
              {n:'Street Retro', c:['#FFF6EC','#D8542E','#274156'], note:'Cheerful retro, classic truck style.'},
              {n:'Festival White', c:['#FFFFFF','#E3A008','#263238'], note:'Bright festival for events and bazaars.'}]},
          { id:'mejakeluarga', name:'Meja Keluarga', niche:'Family Restaurant', url:'sample.arsipkreatif/mejakeluarga', img:__I[86],
            alt:'A large family dining together at a warm restaurant table',
            desc:'A family restaurant with a kids menu, sharing packages per table, and a small play area visible from the dining tables.',
            price:'$30',
            includes:['Kids menu & baby chairs','Sharing packages per table','Family event bookings','Complete restaurant admin panel'],
            versions:[
              {n:'Homey Warm', c:['#FBF5EA','#B07B4F','#33241A'], note:'Homey warm for large family meals.'},
              {n:'Kids Cheerful', c:['#FFF9EC','#E4572E','#274156'], note:'Kid friendly cheerful for family weekends.'},
              {n:'Classic Wood', c:['#FAF4E8','#8A5A2B','#2B1D12'], note:'Classic wood for multi generation family restaurants.'}]},
          { id:'langitrooftop', name:'Langit Rooftop', niche:'Rooftop Restaurant', url:'sample.arsipkreatif/langitrooftop', img:__I[87],
            alt:'A dusk city view from a rooftop restaurant in a tall building',
            desc:'A rooftop restaurant with bookings per view zone, different dusk and night menus, plus private event packages on the top floor.',
            price:'$35',
            includes:['Bookings per zone & edge tables','Separate dusk & night menus','Top floor private packages','Complete restaurant admin panel'],
            versions:[
              {n:'City Dusk', c:['#1B1626','#C98A5E','#EFE3D8'], note:'Dusk purple and copper for city night moods.'},
              {n:'Lounge Black', c:['#101014','#C9AE6E','#EFE8D8'], note:'Premium lounge dark for exclusive rooftops.'},
              {n:'Terrace White', c:['#FAFAF7','#7E97A8','#22303C'], note:'Bright terrace for brunch at height.'}]},
          { id:'manises', name:'Manis Es', niche:'Dessert and Ice Cream', url:'sample.arsipkreatif/manises', img:__I[88],
            alt:'Rows of colorful ice cream scoops in a shop display case',
            desc:'A dessert and ice cream shop with monthly seasonal flavors, a topping bar per taste, and birthday packages for kids.',
            price:'$25',
            includes:['Flavor list & seasonal flavors','Topping bar per item','Birthday & event packages','Complete restaurant admin panel'],
            versions:[
              {n:'Sweet Pastel', c:['#FBF2F5','#D98CA6','#4A2E38'], note:'Sweet pastels for youth ice cream shops.'},
              {n:'Classic Cream', c:['#FBF7EC','#B07B4F','#33241A'], note:'Classic cream, old school ice cream shop style.'},
              {n:'Pop Bright', c:['#FFFFFF','#E4572E','#7A2E5C'], note:'Bright pop colors for mall dessert bars.'}]},
          { id:'cepatsajiku', name:'CepatSajiKu', niche:'Fast Food Restaurant', url:'sample.arsipkreatif/cepatsajiku', img:__I[89],
            alt:'A fried chicken and fries set on a tray in a fast food restaurant',
            desc:'A fast food restaurant with numbered combo menus, a digital order queue, and quick pickup ordering for busy hours.',
            price:'$25',
            includes:['Numbered combo menus','Digital queue & order numbers','Busy hour saver packages','Complete restaurant admin panel'],
            versions:[
              {n:'Fast Red', c:['#FFF5F0','#D23B2E','#33231C'], note:'Classic fast red for fried chicken brands.'},
              {n:'Saver Yellow', c:['#FFFBEA','#E3A008','#3A2A08'], note:'Bright yellow for family saver packages.'},
              {n:'Drive Gray', c:['#F2F3F4','#5B6770','#14181B'], note:'Modern gray for drive thru and malls.'}]},
          { id:'kateringlaras', name:'Katering Laras', niche:'Catering and Events', url:'sample.arsipkreatif/kateringlaras', img:__I[90],
            alt:'A catering buffet table full of dishes for an event',
            desc:'A catering service with packages per guest count, menu choices per event theme, and a location survey plus delivery schedule form.',
            price:'$30',
            includes:['Packages per guest count','Menus per event theme','Survey & delivery schedule form','Complete restaurant admin panel'],
            versions:[
              {n:'Event White', c:['#FAFAF7','#9A7B34','#241C10'], note:'Elegant white for weddings and formal events.'},
              {n:'Homey Wood', c:['#FAF3EA','#8A5A2B','#2B1D12'], note:'Warm wood for home catering and gatherings.'},
              {n:'Modern Sage', c:['#F2F5EE','#7A8B5A','#2C3324'], note:'Modern sage for office and community events.'}]},
          { id:'santaphotel', name:'Santap Hotel', niche:'Hotel Restaurant', url:'sample.arsipkreatif/santaphotel', img:__I[91],
            alt:'A spacious and elegant hotel restaurant dining room',
            desc:'A hotel restaurant with a buffet breakfast menu, all day dining, and room service connected to the same kitchen.',
            price:'$35',
            includes:['Breakfast & all day dining menus','Room service connected to the kitchen','Table bookings for guests & public','Complete restaurant admin panel'],
            versions:[
              {n:'Lobby Gold', c:['#17130B','#C9AE6E','#EFE8D8'], note:'Hotel lobby gold for five star restaurants.'},
              {n:'Resort White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Tropical white for resort and beach restaurants.'},
              {n:'Business Wood', c:['#FAF4EA','#8A5A2B','#241708'], note:'Calm wood for business hotels downtown.'}]}
        ]
      };

      var CLDESIGNS = {
        id: [
          { id:'sehatumum', name:'Sehat Umum', niche:'Klinik Umum', url:'contoh.arsipkreatif/sehatumum', img:__I[92],
            alt:'Dokter klinik umum berkonsultasi dengan pasien di ruang periksa',
            desc:'Klinik umum dengan pendaftaran kunjungan per poli, jadwal dokter harian, dan info antrean yang jelas untuk pasien baru maupun lama.',
            price:'$30',
            includes:['Pendaftaran per poli & dokter','Jadwal praktik harian','Info antrean & alur kunjungan','Panel admin klinik lengkap'],
            versions:[
              {n:'Bersih Klinis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih dan hijau toska yang bersih untuk klinik umum modern.'},
              {n:'Biru Medis', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru profesional untuk klinik dengan banyak poli.'},
              {n:'Hangat Keluarga', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat ramah untuk klinik keluarga di lingkungan warga.'}]},
          { id:'gigiputih', name:'Gigi Putih', niche:'Klinik Gigi', url:'contoh.arsipkreatif/gigiputih', img:__I[93],
            alt:'Ruang perawatan klinik gigi modern dengan kursi dental',
            desc:'Klinik gigi dengan daftar perawatan per tindakan, galeri hasil perawatan dengan izin pasien, dan booking kursi dental per jam praktik.',
            price:'$30',
            includes:['Daftar perawatan & tarif gigi','Booking kursi per jam','Galeri hasil perawatan','Panel admin klinik lengkap'],
            versions:[
              {n:'Putih Dental', c:['#FFFFFF','#3E8E9E','#17323A'], note:'Putih segar dengan aksen toska untuk klinik gigi.'},
              {n:'Mint Segar', c:['#EFF8F2','#2F9E6E','#17352A'], note:'Hijau mint lembut untuk klinik gigi anak dan keluarga.'},
              {n:'Abu Elegan', c:['#F4F4F2','#5B6770','#1D2226'], note:'Abu elegan untuk klinik gigi premium di pusat kota.'}]},
          { id:'kilauklinik', name:'Kilau Klinik', niche:'Klinik Kecantikan', url:'contoh.arsipkreatif/kilauklinik', img:__I[94],
            alt:'Perawatan wajah di klinik kecantikan dengan terapis profesional',
            desc:'Klinik kecantikan dengan katalog treatment per masalah kulit, profil dokter estetika, dan paket perawatan berkala untuk member.',
            price:'$35',
            includes:['Katalog treatment per masalah kulit','Profil dokter estetika','Paket member berkala','Panel admin klinik lengkap'],
            versions:[
              {n:'Rose Lembut', c:['#FBF1F0','#C48A94','#38262B'], note:'Merah muda lembut untuk klinik kecantikan yang feminin.'},
              {n:'Emas Glamor', c:['#171310','#C9AE6E','#EFE8D8'], note:'Hitam dan emas untuk klinik estetika premium.'},
              {n:'Putih Sage', c:['#FFFFFF','#8FAE9B','#22302A'], note:'Putih bersih dengan hijau sage untuk klinik natural.'}]},
          { id:'ceriaanak', name:'Ceria Anak', niche:'Klinik Anak', url:'contoh.arsipkreatif/ceriaanak', img:__I[95],
            alt:'Dokter anak memeriksa anak kecil di klinik yang ramah anak',
            desc:'Klinik anak dengan jadwal imunisasi per usia, profil dokter anak yang ramah, dan info ruang tunggu bermain untuk keluarga.',
            price:'$30',
            includes:['Jadwal imunisasi per usia','Profil dokter anak','Info tumbuh kembang anak','Panel admin klinik lengkap'],
            versions:[
              {n:'Ceria Pastel', c:['#FFF7EA','#E39A4E','#4A3220'], note:'Pastel ceria untuk klinik anak yang menyenangkan.'},
              {n:'Biru Lembut', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Biru lembut yang menenangkan untuk anak dan orang tua.'},
              {n:'Hijau Bermain', c:['#F0F8EC','#6FA84F','#26381A'], note:'Hijau segar untuk klinik anak bernuansa alam.'}]},
          { id:'terangmata', name:'Terang Mata', niche:'Klinik Mata', url:'contoh.arsipkreatif/terangmata', img:__I[96],
            alt:'Pemeriksaan mata dengan alat phoropter di klinik mata',
            desc:'Klinik mata dengan layanan periksa refraksi, info operasi katarak, dan pilihan frame kacamata yang terhubung ke optik klinik.',
            price:'$30',
            includes:['Periksa refraksi & visus','Info katarak & tindakan laser','Katalog frame optik','Panel admin klinik lengkap'],
            versions:[
              {n:'Biru Optik', c:['#EFF6FA','#2B6E8F','#14303F'], note:'Biru optik yang jernih untuk klinik mata.'},
              {n:'Putih Jernih', c:['#FFFFFF','#33566E','#1D2733'], note:'Putih jernih dengan teks besar yang ramah lansia.'},
              {n:'Abu Fokus', c:['#F2F2F0','#3E4A54','#161B20'], note:'Abu fokus untuk pusat mata dan optik modern.'}]},
          { id:'kulitsehat', name:'Kulit Sehat', niche:'Klinik Kulit dan Dermatologi', url:'contoh.arsipkreatif/kulitsehat', img:__I[97],
            alt:'Dokter kulit memeriksa kulit pasien di klinik dermatologi',
            desc:'Klinik kulit dengan konsultasi dermatologi, daftar tindakan laser dan peeling, serta panduan perawatan kulit per jenis kulit.',
            price:'$30',
            includes:['Konsultasi dermatologi','Tindakan laser & peeling','Panduan per jenis kulit','Panel admin klinik lengkap'],
            versions:[
              {n:'Krem Kulit', c:['#FAF3EC','#B98A5E','#33241A'], note:'Krem hangat untuk klinik kulit yang personal.'},
              {n:'Putih Derma', c:['#FFFFFF','#7A9B8E','#22302A'], note:'Putih bersih untuk dermatologi medis.'},
              {n:'Rose Derma', c:['#FBF1F0','#B76E79','#38262B'], note:'Rose lembut untuk klinik kulit dan kecantikan medis.'}]},
          { id:'pulihfisio', name:'Pulih Fisio', niche:'Klinik Fisioterapi', url:'contoh.arsipkreatif/pulihfisio', img:__I[98],
            alt:'Fisioterapis mendampingi pasien lansia berlatih gerak',
            desc:'Klinik fisioterapi dengan program pemulihan per kondisi, jadwal sesi terapi bertahap, dan laporan progres pasien per paket sesi.',
            price:'$30',
            includes:['Program per kondisi pasien','Jadwal sesi bertahap','Laporan progres per paket','Panel admin klinik lengkap'],
            versions:[
              {n:'Hijau Pulih', c:['#F0F7EE','#4C8A45','#1E3319'], note:'Hijau pulih yang menenangkan untuk terapi gerak.'},
              {n:'Biru Gerak', c:['#EFF6FB','#2F6FB2','#16324A'], note:'Biru aktif untuk klinik fisio dan olahraga.'},
              {n:'Putih Terapi', c:['#FFFFFF','#8A6D4A','#2B2118'], note:'Putih hangat untuk pusat rehabilitasi medik.'}]},
          { id:'sahabathewan', name:'Sahabat Hewan', niche:'Klinik Hewan', url:'contoh.arsipkreatif/sahabathewan', img:__I[99],
            alt:'Dokter hewan memeriksa anjing di klinik hewan',
            desc:'Klinik hewan dengan layanan periksa, vaksin, dan grooming, plus profil dokter hewan dan info rawat inap untuk hewan peliharaan.',
            price:'$30',
            includes:['Periksa, vaksin, & grooming','Profil dokter hewan','Info rawat inap hewan','Panel admin klinik lengkap'],
            versions:[
              {n:'Mint Ceria', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Segar dan bersih untuk klinik hewan dan grooming.'},
              {n:'Oranye Main', c:['#FFF4E8','#D88A3E','#3A2612'], note:'Oranye ceria untuk klinik hewan yang playful.'},
              {n:'Biru Tenang', c:['#EFF6FB','#3E7CB1','#17334A'], note:'Biru tenang untuk rumah sakit hewan 24 jam.'}]},
          { id:'tenangjiwa', name:'Tenang Jiwa', niche:'Klinik Psikologi', url:'contoh.arsipkreatif/tenangjiwa', img:__I[100],
            alt:'Sesi konseling psikolog dengan klien di ruang yang tenang',
            desc:'Klinik psikologi dengan pilihan konseling per topik, profil psikolog berlisensi, dan booking sesi yang menjaga privasi klien sepenuhnya.',
            price:'$30',
            includes:['Konseling per topik','Profil psikolog berlisensi','Booking sesi privat','Panel admin klinik lengkap'],
            versions:[
              {n:'Sage Tenang', c:['#F2F5EF','#7A9B7E','#26332A'], note:'Hijau sage yang tenang untuk ruang konseling.'},
              {n:'Biru Kabut', c:['#EEF3F6','#6E8CA8','#223140'], note:'Biru kabut lembut untuk klinik psikologi dewasa.'},
              {n:'Krem Hangat', c:['#FAF5EC','#B09268','#33291C'], note:'Krem hangat untuk biro psikologi keluarga.'}]},
          { id:'medikakecil', name:'Medika Kecil', niche:'Rumah Sakit Kecil', url:'contoh.arsipkreatif/medikakecil', img:__I[101],
            alt:'Gedung rumah sakit kecil modern tampak dari depan',
            desc:'Rumah sakit kecil dengan direktori poli spesialis, info IGD 24 jam, daftar kamar rawat inap, dan jadwal dokter per departemen.',
            price:'$35',
            includes:['Direktori poli spesialis','Info IGD 24 jam','Daftar kamar rawat inap','Panel admin klinik lengkap'],
            versions:[
              {n:'Biru Medis', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru profesional untuk rumah sakit daerah.'},
              {n:'Putih Bersih', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih bersih untuk rumah sakit swasta modern.'},
              {n:'Abu Kokoh', c:['#F2F2F0','#4A5560','#1B2126'], note:'Abu kokoh untuk rumah sakit dengan banyak departemen.'}]},
          { id:'bundabayi', name:'Bunda Bayi', niche:'Klinik Ibu dan Bayi', url:'contoh.arsipkreatif/bundabayi', img:__I[102],
            alt:'Ibu memeriksakan bayi ke bidan di klinik ibu dan bayi',
            desc:'Klinik ibu dan bayi dengan jadwal kontrol kehamilan, kelas senam hamil, info persalinan, dan jadwal imunisasi bayi dalam satu tempat.',
            price:'$30',
            includes:['Kontrol kehamilan per trimester','Kelas senam & menyusui','Info paket persalinan','Panel admin klinik lengkap'],
            versions:[
              {n:'Rose Ibu', c:['#FBF2F0','#C48A94','#38262B'], note:'Rose lembut untuk klinik ibu yang hangat.'},
              {n:'Krem Susu', c:['#FBF7EE','#C2A878','#3A2E1C'], note:'Krem susu yang lembut untuk klinik bersalin.'},
              {n:'Mint Bayi', c:['#EFF8F2','#5FA88A','#1E332A'], note:'Mint segar untuk klinik ibu anak modern.'}]},
          { id:'tulangkuat', name:'Tulang Kuat', niche:'Klinik Ortopedi', url:'contoh.arsipkreatif/tulangkuat', img:__I[103],
            alt:'Dokter ortopedi memeriksa hasil rontgen lutut pasien',
            desc:'Klinik ortopedi dengan layanan cedera olahraga, info operasi sendi, dan program rehabilitasi tulang yang terhubung ke fisioterapi.',
            price:'$35',
            includes:['Layanan cedera & sendi','Info tindakan operasi','Program rehabilitasi tulang','Panel admin klinik lengkap'],
            versions:[
              {n:'Abu Baja', c:['#F2F3F4','#54626E','#1B2229'], note:'Abu baja yang kokoh untuk klinik tulang.'},
              {n:'Biru Sport', c:['#EFF5FB','#2B6CB0','#17344E'], note:'Biru sport untuk klinik cedera olahraga.'},
              {n:'Putih Orto', c:['#FFFFFF','#8A5A2B','#2B1D12'], note:'Putih dengan aksen kayu untuk klinik ortopedi keluarga.'}]},
          { id:'jantungprima', name:'Jantung Prima', niche:'Klinik Jantung', url:'contoh.arsipkreatif/jantungprima', img:__I[104],
            alt:'Pemeriksaan jantung dengan alat EKG di klinik kardiologi',
            desc:'Klinik jantung dengan layanan EKG, treadmill, dan ekokardiografi, plus program pemantauan tekanan darah dan kolesterol berkala.',
            price:'$35',
            includes:['EKG, treadmill, & ekokardiografi','Program pantau tekanan darah','Profil dokter kardiologi','Panel admin klinik lengkap'],
            versions:[
              {n:'Merah Jantung', c:['#FBF1EF','#B03A2E','#331511'], note:'Merah tegas untuk klinik jantung yang sigap.'},
              {n:'Biru Kardio', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru medis untuk pusat jantung terpadu.'},
              {n:'Putih Prima', c:['#FFFFFF','#7A4A56','#2E1D21'], note:'Putih dengan aksen marun untuk klinik jantung premium.'}]},
          { id:'dengarjelas', name:'Dengar Jelas', niche:'Klinik THT', url:'contoh.arsipkreatif/dengarjelas', img:__I[105],
            alt:'Pemeriksaan telinga pasien di klinik THT',
            desc:'Klinik THT dengan layanan periksa telinga, hidung, dan tenggorokan, tes pendengaran, serta info tindakan amandel untuk anak dan dewasa.',
            price:'$30',
            includes:['Periksa THT lengkap','Tes pendengaran audiometri','Info tindakan amandel','Panel admin klinik lengkap'],
            versions:[
              {n:'Biru Dengar', c:['#EFF6FA','#3E7CB1','#17334A'], note:'Biru jernih untuk klinik THT modern.'},
              {n:'Putih Bersih', c:['#FFFFFF','#5B8C7A','#1E332A'], note:'Putih bersih untuk klinik THT keluarga.'},
              {n:'Krem Hangat', c:['#FAF4EA','#B09268','#33291C'], note:'Krem hangat untuk klinik THT anak dan dewasa.'}]},
          { id:'jarumsehat', name:'Jarum Sehat', niche:'Klinik Akupunktur', url:'contoh.arsipkreatif/jarumsehat', img:__I[106],
            alt:'Terapi akupunktur pada punggung pasien di ruang terapi',
            desc:'Klinik akupunktur dengan daftar terapi per keluhan, profil terapis bersertifikat, dan paket sesi terapi tradisional yang terjadwal rapi.',
            price:'$30',
            includes:['Terapi per keluhan','Profil terapis bersertifikat','Paket sesi terapi','Panel admin klinik lengkap'],
            versions:[
              {n:'Bambu Tenang', c:['#F5F7EE','#71864C','#28331A'], note:'Hijau bambu untuk klinik terapi tradisional.'},
              {n:'Krem Timur', c:['#FAF4E8','#A9743F','#2E2015'], note:'Krem hangat bernuansa timur untuk akupunktur.'},
              {n:'Putih Zen', c:['#FAFAF7','#6E7B6A','#23281F'], note:'Putih zen minimal untuk studio akupunktur modern.'}]},
          { id:'giziseimbang', name:'Gizi Seimbang', niche:'Klinik Diet dan Nutrisi', url:'contoh.arsipkreatif/giziseimbang', img:__I[107],
            alt:'Konsultasi gizi dengan ahli diet dan makanan sehat di meja',
            desc:'Klinik diet dan nutrisi dengan program penurunan berat badan terpantau, konsultasi ahli gizi, dan rencana menu mingguan per pasien.',
            price:'$30',
            includes:['Program diet terpantau','Konsultasi ahli gizi','Rencana menu mingguan','Panel admin klinik lengkap'],
            versions:[
              {n:'Hijau Gizi', c:['#F0F8EC','#4C9A3F','#1E3319'], note:'Hijau segar untuk klinik nutrisi dan diet.'},
              {n:'Oranye Segar', c:['#FFF6EC','#D87C2E','#3A2410'], note:'Oranye segar untuk program diet yang energik.'},
              {n:'Putih Ringan', c:['#FFFFFF','#7A9B8E','#22302A'], note:'Putih ringan untuk klinik gizi modern.'}]},
          { id:'khitanceria', name:'Khitan Ceria', niche:'Klinik Khitan Anak', url:'contoh.arsipkreatif/khitanceria', img:__I[108],
            alt:'Anak tertawa saat diperiksa dokter anak yang ramah',
            desc:'Klinik khitan anak dengan pilihan metode khitan modern, info persiapan dan perawatan luka, serta paket khitan massal untuk komunitas.',
            price:'$30',
            includes:['Pilihan metode khitan','Panduan persiapan & perawatan','Paket khitan massal','Panel admin klinik lengkap'],
            versions:[
              {n:'Biru Ceria', c:['#EFF6FB','#3E8EDE','#17334A'], note:'Biru ceria yang menenangkan anak dan orang tua.'},
              {n:'Hijau Ramah', c:['#F0F8EC','#5FA84F','#22381A'], note:'Hijau ramah untuk rumah khitan keluarga.'},
              {n:'Oranye Berani', c:['#FFF4E8','#E08A2E','#3A2612'], note:'Oranye berani untuk klinik khitan anak modern.'}]},
          { id:'rawatrumah', name:'Rawat Rumah', niche:'Klinik Home Care', url:'contoh.arsipkreatif/rawatrumah', img:__I[109],
            alt:'Perawat home care mengunjungi pasien lansia di rumah',
            desc:'Layanan home care dengan kunjungan perawat dan dokter ke rumah, paket perawatan lansia, dan laporan kunjungan yang diterima keluarga.',
            price:'$30',
            includes:['Kunjungan perawat & dokter','Paket perawatan lansia','Laporan kunjungan keluarga','Panel admin klinik lengkap'],
            versions:[
              {n:'Hangat Rumah', c:['#FBF6EE','#B07B4F','#33261B'], note:'Hangat rumahan untuk layanan kunjungan rumah.'},
              {n:'Biru Peduli', c:['#EFF6FB','#4A7FB5','#1B324A'], note:'Biru peduli untuk home care profesional.'},
              {n:'Hijau Rawat', c:['#F0F7EE','#5B8C5A','#22331F'], note:'Hijau rawat untuk perawatan pasca rawat inap.'}]},
          { id:'telesehat', name:'TeleSehat', niche:'Klinik Telemedicine', url:'contoh.arsipkreatif/telesehat', img:__I[110],
            alt:'Pasien berkonsultasi dengan dokter lewat panggilan video di laptop',
            desc:'Klinik telemedicine dengan konsultasi video terjadwal, resep digital, dan rujukan otomatis ke klinik fisik bila butuh pemeriksaan langsung.',
            price:'$30',
            includes:['Konsultasi video terjadwal','Resep digital & rujukan','Riwayat konsultasi pasien','Panel admin klinik lengkap'],
            versions:[
              {n:'Biru Digital', c:['#EEF4FB','#2F6FDE','#14273F'], note:'Biru digital untuk platform konsultasi online.'},
              {n:'Toska Layar', c:['#EFF8F6','#2E8C7D','#17322E'], note:'Toska layar untuk aplikasi klinik digital.'},
              {n:'Gelap Fokus', c:['#12161C','#4EA8A0','#E8F0EE'], note:'Gelap fokus untuk konsultasi video malam hari.'}]}
        ],
        en: [
          { id:'sehatumum', name:'Sehat Umum', niche:'General Clinic', url:'sample.arsipkreatif/sehatumum', img:__I[92],
            alt:'A general clinic doctor consulting with a patient in an exam room',
            desc:'A general clinic with visit registration per department, daily doctor schedules, and clear queue information for new and returning patients.',
            price:'$30',
            includes:['Registration per department & doctor','Daily practice schedules','Queue info & visit flow','Complete clinic admin panel'],
            versions:[
              {n:'Clinical Clean', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean white and teal for a modern general clinic.'},
              {n:'Medical Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Professional blue for clinics with many departments.'},
              {n:'Family Warm', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm and friendly for neighborhood family clinics.'}]},
          { id:'gigiputih', name:'Gigi Putih', niche:'Dental Clinic', url:'sample.arsipkreatif/gigiputih', img:__I[93],
            alt:'A modern dental clinic treatment room with a dental chair',
            desc:'A dental clinic with a treatment list per procedure, a treatment result gallery with patient consent, and dental chair booking per practice hour.',
            price:'$30',
            includes:['Dental treatments & price list','Chair booking per hour','Treatment result gallery','Complete clinic admin panel'],
            versions:[
              {n:'Dental White', c:['#FFFFFF','#3E8E9E','#17323A'], note:'Fresh white with a teal accent for dental clinics.'},
              {n:'Fresh Mint', c:['#EFF8F2','#2F9E6E','#17352A'], note:'Soft mint green for children and family dental clinics.'},
              {n:'Elegant Gray', c:['#F4F4F2','#5B6770','#1D2226'], note:'Elegant gray for a premium downtown dental clinic.'}]},
          { id:'kilauklinik', name:'Kilau Klinik', niche:'Beauty Clinic', url:'sample.arsipkreatif/kilauklinik', img:__I[94],
            alt:'A facial treatment at a beauty clinic with a professional therapist',
            desc:'A beauty clinic with a treatment catalog per skin concern, aesthetic doctor profiles, and periodic treatment packages for members.',
            price:'$35',
            includes:['Treatment catalog per skin concern','Aesthetic doctor profiles','Periodic member packages','Complete clinic admin panel'],
            versions:[
              {n:'Soft Rose', c:['#FBF1F0','#C48A94','#38262B'], note:'Soft pink for a feminine beauty clinic.'},
              {n:'Glam Gold', c:['#171310','#C9AE6E','#EFE8D8'], note:'Black and gold for a premium aesthetic clinic.'},
              {n:'Sage White', c:['#FFFFFF','#8FAE9B','#22302A'], note:'Clean white with sage green for a natural clinic.'}]},
          { id:'ceriaanak', name:'Ceria Anak', niche:'Children Clinic', url:'sample.arsipkreatif/ceriaanak', img:__I[95],
            alt:'A pediatrician examining a young child in a child friendly clinic',
            desc:'A children clinic with immunization schedules per age, friendly pediatrician profiles, and play waiting room information for families.',
            price:'$30',
            includes:['Immunization schedule per age','Pediatrician profiles','Child growth information','Complete clinic admin panel'],
            versions:[
              {n:'Cheerful Pastel', c:['#FFF7EA','#E39A4E','#4A3220'], note:'Cheerful pastels for a fun children clinic.'},
              {n:'Soft Blue', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Calming soft blue for children and parents.'},
              {n:'Play Green', c:['#F0F8EC','#6FA84F','#26381A'], note:'Fresh green for a nature themed children clinic.'}]},
          { id:'terangmata', name:'Terang Mata', niche:'Eye Clinic', url:'sample.arsipkreatif/terangmata', img:__I[96],
            alt:'An eye examination with a phoropter at an eye clinic',
            desc:'An eye clinic with refraction exam services, cataract surgery information, and eyeglass frame choices connected to the clinic optical shop.',
            price:'$30',
            includes:['Refraction & visual acuity exams','Cataract & laser information','Optical frame catalog','Complete clinic admin panel'],
            versions:[
              {n:'Optical Blue', c:['#EFF6FA','#2B6E8F','#14303F'], note:'Clear optical blue for an eye clinic.'},
              {n:'Clear White', c:['#FFFFFF','#33566E','#1D2733'], note:'Clear white with large text that is friendly for seniors.'},
              {n:'Focus Gray', c:['#F2F2F0','#3E4A54','#161B20'], note:'Focus gray for a modern eye center and optical shop.'}]},
          { id:'kulitsehat', name:'Kulit Sehat', niche:'Skin and Dermatology Clinic', url:'sample.arsipkreatif/kulitsehat', img:__I[97],
            alt:'A dermatologist examining a patient skin at a dermatology clinic',
            desc:'A skin clinic with dermatology consultations, a list of laser and peeling procedures, and skin care guidance per skin type.',
            price:'$30',
            includes:['Dermatology consultations','Laser & peeling procedures','Guidance per skin type','Complete clinic admin panel'],
            versions:[
              {n:'Skin Cream', c:['#FAF3EC','#B98A5E','#33241A'], note:'Warm cream for a personal skin clinic.'},
              {n:'Derma White', c:['#FFFFFF','#7A9B8E','#22302A'], note:'Clean white for medical dermatology.'},
              {n:'Derma Rose', c:['#FBF1F0','#B76E79','#38262B'], note:'Soft rose for skin and medical beauty clinics.'}]},
          { id:'pulihfisio', name:'Pulih Fisio', niche:'Physiotherapy Clinic', url:'sample.arsipkreatif/pulihfisio', img:__I[98],
            alt:'A physiotherapist guiding an elderly patient through movement exercises',
            desc:'A physiotherapy clinic with recovery programs per condition, gradual therapy session schedules, and patient progress reports per session package.',
            price:'$30',
            includes:['Programs per patient condition','Gradual session schedules','Progress reports per package','Complete clinic admin panel'],
            versions:[
              {n:'Recovery Green', c:['#F0F7EE','#4C8A45','#1E3319'], note:'Calming recovery green for movement therapy.'},
              {n:'Motion Blue', c:['#EFF6FB','#2F6FB2','#16324A'], note:'Active blue for physio and sports clinics.'},
              {n:'Therapy White', c:['#FFFFFF','#8A6D4A','#2B2118'], note:'Warm white for a medical rehabilitation center.'}]},
          { id:'sahabathewan', name:'Sahabat Hewan', niche:'Veterinary Clinic', url:'sample.arsipkreatif/sahabathewan', img:__I[99],
            alt:'A veterinarian examining a dog at a veterinary clinic',
            desc:'A veterinary clinic with checkups, vaccines, and grooming services, plus veterinarian profiles and inpatient care information for pets.',
            price:'$30',
            includes:['Checkups, vaccines, & grooming','Veterinarian profiles','Pet inpatient information','Complete clinic admin panel'],
            versions:[
              {n:'Cheerful Mint', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Fresh and clean for vet clinics and grooming.'},
              {n:'Play Orange', c:['#FFF4E8','#D88A3E','#3A2612'], note:'Cheerful orange for a playful vet clinic.'},
              {n:'Calm Blue', c:['#EFF6FB','#3E7CB1','#17334A'], note:'Calm blue for a 24 hour animal hospital.'}]},
          { id:'tenangjiwa', name:'Tenang Jiwa', niche:'Psychology Clinic', url:'sample.arsipkreatif/tenangjiwa', img:__I[100],
            alt:'A psychologist counseling session with a client in a calm room',
            desc:'A psychology clinic with counseling choices per topic, licensed psychologist profiles, and session booking that fully protects client privacy.',
            price:'$30',
            includes:['Counseling per topic','Licensed psychologist profiles','Private session booking','Complete clinic admin panel'],
            versions:[
              {n:'Calm Sage', c:['#F2F5EF','#7A9B7E','#26332A'], note:'Calm sage green for a counseling room.'},
              {n:'Mist Blue', c:['#EEF3F6','#6E8CA8','#223140'], note:'Soft mist blue for an adult psychology clinic.'},
              {n:'Warm Cream', c:['#FAF5EC','#B09268','#33291C'], note:'Warm cream for a family psychology bureau.'}]},
          { id:'medikakecil', name:'Medika Kecil', niche:'Small Hospital', url:'sample.arsipkreatif/medikakecil', img:__I[101],
            alt:'A modern small hospital building seen from the front',
            desc:'A small hospital with a specialist department directory, 24 hour emergency information, inpatient room listings, and doctor schedules per department.',
            price:'$35',
            includes:['Specialist department directory','24 hour emergency information','Inpatient room listings','Complete clinic admin panel'],
            versions:[
              {n:'Medical Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Professional blue for a regional hospital.'},
              {n:'Clean White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean white for a modern private hospital.'},
              {n:'Solid Gray', c:['#F2F2F0','#4A5560','#1B2126'], note:'Solid gray for a hospital with many departments.'}]},
          { id:'bundabayi', name:'Bunda Bayi', niche:'Mother and Baby Clinic', url:'sample.arsipkreatif/bundabayi', img:__I[102],
            alt:'A mother having her baby checked by a midwife at a mother and baby clinic',
            desc:'A mother and baby clinic with pregnancy check schedules, pregnancy exercise classes, delivery information, and baby immunization schedules in one place.',
            price:'$30',
            includes:['Pregnancy checks per trimester','Exercise & breastfeeding classes','Delivery package information','Complete clinic admin panel'],
            versions:[
              {n:'Mother Rose', c:['#FBF2F0','#C48A94','#38262B'], note:'Soft rose for a warm mother clinic.'},
              {n:'Milk Cream', c:['#FBF7EE','#C2A878','#3A2E1C'], note:'Soft milk cream for a maternity clinic.'},
              {n:'Baby Mint', c:['#EFF8F2','#5FA88A','#1E332A'], note:'Fresh mint for a modern mother and child clinic.'}]},
          { id:'tulangkuat', name:'Tulang Kuat', niche:'Orthopedic Clinic', url:'sample.arsipkreatif/tulangkuat', img:__I[103],
            alt:'An orthopedic doctor reviewing a patient knee x-ray',
            desc:'An orthopedic clinic with sports injury services, joint surgery information, and bone rehabilitation programs connected to physiotherapy.',
            price:'$35',
            includes:['Injury & joint services','Surgery procedure information','Bone rehabilitation programs','Complete clinic admin panel'],
            versions:[
              {n:'Steel Gray', c:['#F2F3F4','#54626E','#1B2229'], note:'Solid steel gray for a bone clinic.'},
              {n:'Sport Blue', c:['#EFF5FB','#2B6CB0','#17344E'], note:'Sport blue for a sports injury clinic.'},
              {n:'Ortho White', c:['#FFFFFF','#8A5A2B','#2B1D12'], note:'White with a wood accent for a family orthopedic clinic.'}]},
          { id:'jantungprima', name:'Jantung Prima', niche:'Cardiology Clinic', url:'sample.arsipkreatif/jantungprima', img:__I[104],
            alt:'A heart examination with an ECG device at a cardiology clinic',
            desc:'A cardiology clinic with ECG, treadmill, and echocardiography services, plus regular blood pressure and cholesterol monitoring programs.',
            price:'$35',
            includes:['ECG, treadmill, & echocardiography','Blood pressure monitoring program','Cardiologist profiles','Complete clinic admin panel'],
            versions:[
              {n:'Heart Red', c:['#FBF1EF','#B03A2E','#331511'], note:'Firm red for a responsive heart clinic.'},
              {n:'Cardio Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Medical blue for an integrated heart center.'},
              {n:'Prima White', c:['#FFFFFF','#7A4A56','#2E1D21'], note:'White with a maroon accent for a premium heart clinic.'}]},
          { id:'dengarjelas', name:'Dengar Jelas', niche:'ENT Clinic', url:'sample.arsipkreatif/dengarjelas', img:__I[105],
            alt:'An ear examination of a patient at an ENT clinic',
            desc:'An ENT clinic with ear, nose, and throat examinations, hearing tests, and tonsil procedure information for children and adults.',
            price:'$30',
            includes:['Complete ENT examinations','Audiometry hearing tests','Tonsil procedure information','Complete clinic admin panel'],
            versions:[
              {n:'Hearing Blue', c:['#EFF6FA','#3E7CB1','#17334A'], note:'Clear blue for a modern ENT clinic.'},
              {n:'Clean White', c:['#FFFFFF','#5B8C7A','#1E332A'], note:'Clean white for a family ENT clinic.'},
              {n:'Warm Cream', c:['#FAF4EA','#B09268','#33291C'], note:'Warm cream for a children and adult ENT clinic.'}]},
          { id:'jarumsehat', name:'Jarum Sehat', niche:'Acupuncture Clinic', url:'sample.arsipkreatif/jarumsehat', img:__I[106],
            alt:'Acupuncture therapy on a patient back in a therapy room',
            desc:'An acupuncture clinic with a therapy list per complaint, certified therapist profiles, and neatly scheduled traditional therapy session packages.',
            price:'$30',
            includes:['Therapy per complaint','Certified therapist profiles','Therapy session packages','Complete clinic admin panel'],
            versions:[
              {n:'Calm Bamboo', c:['#F5F7EE','#71864C','#28331A'], note:'Bamboo green for a traditional therapy clinic.'},
              {n:'Eastern Cream', c:['#FAF4E8','#A9743F','#2E2015'], note:'Warm eastern toned cream for acupuncture.'},
              {n:'Zen White', c:['#FAFAF7','#6E7B6A','#23281F'], note:'Minimal zen white for a modern acupuncture studio.'}]},
          { id:'giziseimbang', name:'Gizi Seimbang', niche:'Diet and Nutrition Clinic', url:'sample.arsipkreatif/giziseimbang', img:__I[107],
            alt:'A nutrition consultation with a dietitian and healthy food on the table',
            desc:'A diet and nutrition clinic with monitored weight loss programs, dietitian consultations, and weekly meal plans per patient.',
            price:'$30',
            includes:['Monitored diet programs','Dietitian consultations','Weekly meal plans','Complete clinic admin panel'],
            versions:[
              {n:'Nutrition Green', c:['#F0F8EC','#4C9A3F','#1E3319'], note:'Fresh green for a nutrition and diet clinic.'},
              {n:'Fresh Orange', c:['#FFF6EC','#D87C2E','#3A2410'], note:'Energetic fresh orange for a diet program.'},
              {n:'Light White', c:['#FFFFFF','#7A9B8E','#22302A'], note:'Light white for a modern nutrition clinic.'}]},
          { id:'khitanceria', name:'Khitan Ceria', niche:'Children Circumcision Clinic', url:'sample.arsipkreatif/khitanceria', img:__I[108],
            alt:'A child laughing while being examined by a friendly pediatrician',
            desc:'A children circumcision clinic with modern method choices, preparation and wound care information, and mass circumcision packages for communities.',
            price:'$30',
            includes:['Circumcision method choices','Preparation & care guidance','Mass circumcision packages','Complete clinic admin panel'],
            versions:[
              {n:'Cheerful Blue', c:['#EFF6FB','#3E8EDE','#17334A'], note:'Cheerful blue that calms children and parents.'},
              {n:'Friendly Green', c:['#F0F8EC','#5FA84F','#22381A'], note:'Friendly green for a family circumcision house.'},
              {n:'Brave Orange', c:['#FFF4E8','#E08A2E','#3A2612'], note:'Brave orange for a modern children circumcision clinic.'}]},
          { id:'rawatrumah', name:'Rawat Rumah', niche:'Home Care Clinic', url:'sample.arsipkreatif/rawatrumah', img:__I[109],
            alt:'A home care nurse visiting an elderly patient at home',
            desc:'A home care service with nurse and doctor home visits, elderly care packages, and visit reports received by the family.',
            price:'$30',
            includes:['Nurse & doctor home visits','Elderly care packages','Family visit reports','Complete clinic admin panel'],
            versions:[
              {n:'Home Warm', c:['#FBF6EE','#B07B4F','#33261B'], note:'Homey warmth for home visit services.'},
              {n:'Care Blue', c:['#EFF6FB','#4A7FB5','#1B324A'], note:'Caring blue for professional home care.'},
              {n:'Care Green', c:['#F0F7EE','#5B8C5A','#22331F'], note:'Care green for post hospital discharge care.'}]},
          { id:'telesehat', name:'TeleSehat', niche:'Telemedicine Clinic', url:'sample.arsipkreatif/telesehat', img:__I[110],
            alt:'A patient consulting a doctor over a video call on a laptop',
            desc:'A telemedicine clinic with scheduled video consultations, digital prescriptions, and automatic referrals to a physical clinic when an in person exam is needed.',
            price:'$30',
            includes:['Scheduled video consultations','Digital prescriptions & referrals','Patient consultation history','Complete clinic admin panel'],
            versions:[
              {n:'Digital Blue', c:['#EEF4FB','#2F6FDE','#14273F'], note:'Digital blue for an online consultation platform.'},
              {n:'Screen Teal', c:['#EFF8F6','#2E8C7D','#17322E'], note:'Screen teal for a digital clinic app.'},
              {n:'Focus Dark', c:['#12161C','#4EA8A0','#E8F0EE'], note:'Focus dark for night time video consultations.'}]}
        ]
      };
      var PRDESIGNS = {
        id: [
          { id:'agenpro', name:'Agen Pro', niche:'Agen Properti Umum', url:'contoh.arsipkreatif/agenpro', img:__I[111],
            alt:'Agen properti menyerahkan kunci rumah kepada pasangan pembeli',
            desc:'Portal agen properti umum dengan listing beli dan sewa per kota, profil agen terverifikasi, dan formulir survei yang langsung masuk ke agen.',
            price:'$30',
            includes:['Listing beli & sewa per kota','Profil agen terverifikasi','Formulir survei per listing','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Biru Agen', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru tepercaya untuk portal agen multi kota.'},
              {n:'Hijau Listing', c:['#F0F7EE','#2F7A45','#1E331F'], note:'Hijau segar untuk agen perumahan rakyat.'},
              {n:'Abu Portal', c:['#F2F2F0','#4A5560','#1B2126'], note:'Abu netral untuk portal properti besar.'}]},
          { id:'langitlux', name:'Langit Lux', niche:'Apartemen Mewah', url:'contoh.arsipkreatif/langitlux', img:__I[112],
            alt:'Ruang tamu apartemen mewah dengan pemandangan kota',
            desc:'Galeri apartemen mewah dengan tur unit per tipe, daftar fasilitas menara, dan simulasi cicilan untuk unit premium di pusat kota.',
            price:'$35',
            includes:['Tur unit per tipe','Fasilitas menara lengkap','Simulasi cicilan premium','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Emas Menara', c:['#14110C','#C9AE6E','#EFE8D8'], note:'Hitam dan emas untuk apartemen kelas atas.'},
              {n:'Putih Marmer', c:['#FAFAF8','#8C8578','#1D1A15'], note:'Putih marmer untuk apartemen modern minimal.'},
              {n:'Biru Langit', c:['#EEF4FA','#3E6E9E','#1B3049'], note:'Biru langit untuk apartemen dengan view kota.'}]},
          { id:'rumahrakyat', name:'Rumah Rakyat', niche:'Rumah Subsidi', url:'contoh.arsipkreatif/rumahrakyat', img:__I[113],
            alt:'Rumah sederhana satu lantai dengan halaman rumput hijau',
            desc:'Katalog rumah subsidi dengan syarat pengajuan yang jelas, simulasi cicilan ringan, dan daftar lokasi perumahan subsidi per kabupaten.',
            price:'$25',
            includes:['Syarat pengajuan subsidi','Simulasi cicilan ringan','Lokasi per kabupaten','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Hijau Rakyat', c:['#F0F8EC','#4C9A3F','#1E3319'], note:'Hijau ramah untuk perumahan subsidi keluarga muda.'},
              {n:'Biru Ringan', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Biru ringan yang informatif untuk pembeli pertama.'},
              {n:'Krem Hangat', c:['#FBF5E9','#C08A3E','#33220F'], note:'Krem hangat untuk developer rumah subsidi lokal.'}]},
          { id:'villabali', name:'Villa Bali', niche:'Villa Bali', url:'contoh.arsipkreatif/villabali', img:__I[114],
            alt:'Villa tropis di Bali dengan kolam renang pribadi',
            desc:'Koleksi villa Bali untuk dijual dan disewa jangka panjang, lengkap dengan galeri kolam pribadi, info pengelolaan villa, dan kalender ketersediaan.',
            price:'$35',
            includes:['Galeri villa & kolam pribadi','Info pengelolaan villa','Kalender ketersediaan sewa','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Tropis Kayu', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Kayu tropis untuk villa bernuansa Bali asli.'},
              {n:'Putih Resort', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih resort untuk villa modern dekat pantai.'},
              {n:'Hijau Sawah', c:['#F2F7EC','#5B8447','#24351A'], note:'Hijau sawah untuk villa di Ubud dan sekitarnya.'}]},
          { id:'niagaproperti', name:'Niaga Properti', niche:'Properti Komersial', url:'contoh.arsipkreatif/niagaproperti', img:__I[115],
            alt:'Deretan ruko dan toko komersial di jalan utama kota',
            desc:'Listing properti komersial: ruko, toko, dan ruang usaha di jalan utama, dengan info arus pengunjung dan potensi sewa per lokasi.',
            price:'$35',
            includes:['Listing ruko & ruang usaha','Info potensi sewa per lokasi','Filter per arus jalan utama','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Abu Niaga', c:['#F2F2F0','#3E4A54','#161B20'], note:'Abu tegas untuk properti usaha dan ruko.'},
              {n:'Biru Bisnis', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru bisnis untuk kawasan komersial kota.'},
              {n:'Merah Ruko', c:['#FBF1EF','#B03A2E','#331511'], note:'Merah berani untuk ruko di jalan protokol.'}]},
          { id:'kavlingtanah', name:'Kavling Tanah', niche:'Tanah Kavling', url:'contoh.arsipkreatif/kavlingtanah', img:__I[116],
            alt:'Lahan tanah kavling hijau yang siap dibangun',
            desc:'Penjualan tanah kavling dengan peta blok per lokasi, status sertifikat per kavling, dan skema cicilan tanah tanpa bangunan.',
            price:'$30',
            includes:['Peta blok per lokasi','Status sertifikat per kavling','Skema cicilan tanah','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Hijau Lahan', c:['#F0F8EC','#55883F','#22381A'], note:'Hijau lahan untuk kavling siap bangun.'},
              {n:'Tanah Liat', c:['#FAF3EA','#A9743F','#33241A'], note:'Hangat tanah untuk kavling perumahan baru.'},
              {n:'Biru Peta', c:['#EFF6FB','#3E7CB1','#17334A'], note:'Biru peta untuk portal tanah multi lokasi.'}]},
          { id:'sewasinggah', name:'Sewa Singgah', niche:'Properti Sewa Harian', url:'contoh.arsipkreatif/sewasinggah', img:__I[117],
            alt:'Kamar apartemen sewa harian yang rapi untuk tamu menginap',
            desc:'Platform sewa harian apartemen dan rumah dengan kalender ketersediaan, harga per malam yang transparan, dan panduan check in mandiri.',
            price:'$30',
            includes:['Kalender ketersediaan unit','Harga per malam transparan','Panduan check in mandiri','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Krem Singgah', c:['#FBF5E9','#C08A3E','#33220F'], note:'Krem hangat untuk sewa harian yang homey.'},
              {n:'Biru Tamu', c:['#EFF6FB','#3E8EDE','#17334A'], note:'Biru segar untuk apartemen sewa wisatawan.'},
              {n:'Abu Urban', c:['#F2F2F0','#5B6770','#1D2226'], note:'Abu urban untuk sewa harian pekerja kota.'}]},
          { id:'kondotinggi', name:'Kondo Tinggi', niche:'Kondominium', url:'contoh.arsipkreatif/kondotinggi', img:__I[118],
            alt:'Menara kondominium tinggi dengan kolam renang di podium',
            desc:'Penjualan kondominium dengan denah per tipe unit, info biaya layanan bulanan, dan galeri fasilitas podium serta sky lounge.',
            price:'$35',
            includes:['Denah per tipe unit','Info biaya layanan bulanan','Galeri fasilitas podium','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Perak Menara', c:['#F4F4F2','#7A8699','#1D2733'], note:'Perak modern untuk kondominium pusat bisnis.'},
              {n:'Emas Sky', c:['#171410','#C9AE6E','#EFE8D8'], note:'Emas gelap untuk kondo premium di segitiga emas.'},
              {n:'Putih Tinggi', c:['#FFFFFF','#33566E','#1D2733'], note:'Putih bersih untuk kondo keluarga dekat kampus.'}]},
          { id:'townhaus', name:'Town Haus', niche:'Townhouse', url:'contoh.arsipkreatif/townhaus', img:__I[119],
            alt:'Deretan townhouse dua lantai di jalan perumahan yang rapi',
            desc:'Katalog townhouse dalam kota dengan denah dua dan tiga lantai, info keamanan satu gerbang, dan perbandingan unit per blok.',
            price:'$35',
            includes:['Denah dua & tiga lantai','Info keamanan satu gerbang','Perbandingan unit per blok','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Bata Klasik', c:['#FAF2EA','#A85B3A','#2E1C12'], note:'Bata klasik untuk townhouse bergaya kolonial modern.'},
              {n:'Abu Kota', c:['#F2F2F0','#4A5560','#1B2126'], note:'Abu kota untuk townhouse pekerja profesional.'},
              {n:'Putih Deret', c:['#FAFAF8','#8A6D4A','#241C12'], note:'Putih deret untuk townhouse keluarga muda.'}]},
          { id:'berkahproperti', name:'Berkah Properti', niche:'Properti Syariah', url:'contoh.arsipkreatif/berkahproperti', img:__I[120],
            alt:'Jalan lingkungan perumahan dengan masjid berkubah hijau di ujung jalan',
            desc:'Properti syariah dengan skema tanpa riba yang dijelaskan terbuka, daftar perumahan dekat masjid, dan akad yang transparan per tahap.',
            price:'$30',
            includes:['Skema tanpa riba terbuka','Perumahan dekat masjid','Tahapan akad transparan','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Hijau Berkah', c:['#F0F7EE','#3E7A45','#1E331F'], note:'Hijau berkah untuk perumahan islami.'},
              {n:'Krem Masjid', c:['#FBF6EC','#B09268','#33291C'], note:'Krem hangat untuk komunitas muslim keluarga.'},
              {n:'Putih Syariah', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih bersih untuk developer properti syariah.'}]},
          { id:'lelangproperti', name:'Lelang Properti', niche:'Properti Lelang', url:'contoh.arsipkreatif/lelangproperti', img:__I[121],
            alt:'Palu lelang dan miniatur rumah kayu sebagai simbol lelang properti',
            desc:'Katalog properti lelang dengan jadwal lelang per aset, nilai limit yang jelas, dan panduan mengikuti lelang untuk pembeli pemula.',
            price:'$30',
            includes:['Jadwal lelang per aset','Nilai limit transparan','Panduan lelang pemula','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Kayu Palu', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Kayu palu untuk portal lelang yang tepercaya.'},
              {n:'Biru Limit', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru tegas untuk lelang aset bank dan negara.'},
              {n:'Abu Lelang', c:['#F2F2F0','#54626E','#1B2229'], note:'Abu netral untuk katalog lelang multi kota.'}]},
          { id:'investaproperti', name:'Investa Properti', niche:'Properti Investasi', url:'contoh.arsipkreatif/investaproperti', img:__I[122],
            alt:'Gedung apartemen kota sebagai aset investasi properti',
            desc:'Portal properti investasi dengan estimasi imbal hasil sewa per aset, tren harga per kawasan, dan perbandingan aset untuk portofolio.',
            price:'$35',
            includes:['Estimasi imbal hasil sewa','Tren harga per kawasan','Perbandingan aset portofolio','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Gelap Modal', c:['#12161C','#C9AE6E','#EFE8D8'], note:'Gelap premium untuk investor properti serius.'},
              {n:'Biru Data', c:['#EEF4FB','#2F6FDE','#14273F'], note:'Biru data untuk portal investasi berbasis angka.'},
              {n:'Putih Analis', c:['#FAFAF8','#3E7A5E','#1E332A'], note:'Putih analis untuk laporan investasi yang rapi.'}]},
          { id:'clusterasri', name:'Cluster Asri', niche:'Perumahan Cluster', url:'contoh.arsipkreatif/clusterasri', img:__I[123],
            alt:'Tampak atas perumahan cluster dengan jalan lingkungan yang rapi',
            desc:'Penjualan perumahan cluster dengan denah kawasan satu gerbang, tipe rumah per blok, dan info fasilitas bersama seperti taman dan musala.',
            price:'$35',
            includes:['Denah kawasan satu gerbang','Tipe rumah per blok','Fasilitas bersama cluster','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Hijau Asri', c:['#F0F8EC','#4C8A45','#1E3319'], note:'Hijau asri untuk cluster keluarga di pinggir kota.'},
              {n:'Krem Cluster', c:['#FBF5E9','#B98A4E','#33241A'], note:'Krem hangat untuk cluster menengah yang ramah.'},
              {n:'Abu Gerbang', c:['#F2F2F0','#5B6770','#1D2226'], note:'Abu modern untuk cluster dekat akses tol.'}]},
          { id:'kantorpro', name:'Kantor Pro', niche:'Properti Kantor', url:'contoh.arsipkreatif/kantorpro', img:__I[124],
            alt:'Ruang kantor modern dengan meja kerja dan pemandangan kota',
            desc:'Listing ruang kantor dan gedung perkantoran dengan kapasitas per lantai, info parkir dan lift, serta skema sewa jangka panjang untuk perusahaan.',
            price:'$35',
            includes:['Kapasitas per lantai','Info parkir & lift gedung','Skema sewa perusahaan','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Biru Korporat', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru korporat untuk gedung kantor grade A.'},
              {n:'Abu Kaca', c:['#F2F3F4','#54626E','#1B2229'], note:'Abu kaca untuk kantor di kawasan bisnis.'},
              {n:'Putih Kerja', c:['#FFFFFF','#8A6D4A','#241C12'], note:'Putih terang untuk kantor startup dan agensi.'}]},
          { id:'gudangpro', name:'Gudang Pro', niche:'Gudang Industri', url:'contoh.arsipkreatif/gudangpro', img:__I[125],
            alt:'Interior gudang industri luas dengan rak penyimpanan tinggi',
            desc:'Listing gudang dan kawasan industri dengan spesifikasi lantai dan loading dock, akses truk kontainer, dan skema sewa per meter persegi.',
            price:'$35',
            includes:['Spesifikasi lantai & dock','Akses truk kontainer','Skema sewa per meter','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Baja Gudang', c:['#F2F3F4','#54626E','#1B2229'], note:'Baja kokoh untuk gudang logistik besar.'},
              {n:'Oranye Industri', c:['#FFF4E8','#D87C2E','#3A2410'], note:'Oranye industri untuk kawasan pabrik dan distribusi.'},
              {n:'Biru Logistik', c:['#EFF6FB','#2F6FB2','#16324A'], note:'Biru logistik untuk gudang dekat pelabuhan.'}]},
          { id:'resorttepi', name:'Resort Tepi', niche:'Properti Resort', url:'contoh.arsipkreatif/resorttepi', img:__I[126],
            alt:'Resort tepi pantai dengan kolam renang dan villa penginapan',
            desc:'Penjualan unit resort dan kondotel dengan skema bagi hasil pengelolaan, laporan okupansi per musim, dan galeri fasilitas wisata lengkap.',
            price:'$35',
            includes:['Skema bagi hasil pengelolaan','Laporan okupansi per musim','Galeri fasilitas wisata','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Pasir Pantai', c:['#FBF4E6','#C2A878','#3A2E1C'], note:'Pasir pantai untuk resort keluarga di tepi laut.'},
              {n:'Toska Resort', c:['#EFF8F6','#2E8C7D','#17322E'], note:'Toska resort untuk kondotel dekat kawasan wisata.'},
              {n:'Senja Resort', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Senja hangat untuk resort premium di perbukitan.'}]},
          { id:'rumahputih', name:'Rumah Putih', niche:'Rumah Minimalis', url:'contoh.arsipkreatif/rumahputih', img:__I[127],
            alt:'Rumah minimalis putih modern dengan garis arsitektur bersih',
            desc:'Katalog rumah minimalis dengan denah ruang terbuka, pilihan fasad per tipe, dan estimasi biaya bangun untuk lahan milik sendiri.',
            price:'$30',
            includes:['Denah ruang terbuka','Pilihan fasad per tipe','Estimasi biaya bangun','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Putih Murni', c:['#FFFFFF','#9A948A','#1D1A15'], note:'Putih murni untuk rumah minimalis sejati.'},
              {n:'Abu Garis', c:['#F4F4F2','#5B6770','#1D2226'], note:'Abu garis tegas untuk rumah minimalis urban.'},
              {n:'Kayu Putih', c:['#FAF6EE','#A9743F','#2E2015'], note:'Putih dan kayu untuk rumah minimalis hangat.'}]},
          { id:'hijautinggal', name:'Hijau Tinggal', niche:'Properti Green Living', url:'contoh.arsipkreatif/hijautinggal', img:__I[128],
            alt:'Rumah ramah lingkungan dengan panel surya di atap dan taman hijau',
            desc:'Perumahan green living dengan fitur panel surya, taman komunal, dan pengelolaan sampah terpadu yang dijelaskan per cluster.',
            price:'$35',
            includes:['Fitur panel surya & hemat energi','Taman komunal per cluster','Pengelolaan sampah terpadu','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Daun Segar', c:['#F0F8EC','#4C9A3F','#1E3319'], note:'Daun segar untuk perumahan ramah lingkungan.'},
              {n:'Tanah Organik', c:['#FAF5EA','#A9743F','#33241A'], note:'Tanah organik untuk eco village dan kebun komunitas.'},
              {n:'Putih Surya', c:['#FFFFFF','#C29A3B','#2E2410'], note:'Putih surya untuk rumah hemat energi modern.'}]},
          { id:'kosbareng', name:'Kos Bareng', niche:'Properti Co Living', url:'contoh.arsipkreatif/kosbareng', img:__I[129],
            alt:'Ruang bersama co living dengan anak muda berkumpul santai',
            desc:'Platform co living dan kos eksklusif dengan tur kamar per tipe, daftar fasilitas bersama, dan booking kamar per bulan untuk pekerja muda.',
            price:'$30',
            includes:['Tur kamar per tipe','Fasilitas bersama lengkap','Booking kamar per bulan','Panel mandiri 4 peran lengkap'],
            versions:[
              {n:'Krem Bareng', c:['#FBF5E9','#C08A3E','#33220F'], note:'Krem hangat untuk kos eksklusif yang homey.'},
              {n:'Biru Muda', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Biru muda untuk co living pekerja kota.'},
              {n:'Abu Komunal', c:['#F2F2F0','#7A8699','#1D2733'], note:'Abu komunal untuk co living dekat kampus.'}]}
        ],
        en: [
          { id:'agenpro', name:'Agen Pro', niche:'General Property Agent', url:'sample.arsipkreatif/agenpro', img:__I[111],
            alt:'A property agent handing house keys to a buying couple',
            desc:'A general property agent portal with buy and rent listings per city, verified agent profiles, and viewing forms that go straight to the agent.',
            price:'$30',
            includes:['Buy & rent listings per city','Verified agent profiles','Viewing form per listing','Complete 4 role standalone panel'],
            versions:[
              {n:'Agent Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Trustworthy blue for a multi city agent portal.'},
              {n:'Listing Green', c:['#F0F7EE','#2F7A45','#1E331F'], note:'Fresh green for affordable housing agents.'},
              {n:'Portal Gray', c:['#F2F2F0','#4A5560','#1B2126'], note:'Neutral gray for a large property portal.'}]},
          { id:'langitlux', name:'Langit Lux', niche:'Luxury Apartment', url:'sample.arsipkreatif/langitlux', img:__I[112],
            alt:'A luxury apartment living room with a city view',
            desc:'A luxury apartment gallery with unit tours per type, a tower facility list, and an installment simulation for premium downtown units.',
            price:'$35',
            includes:['Unit tours per type','Complete tower facilities','Premium installment simulation','Complete 4 role standalone panel'],
            versions:[
              {n:'Tower Gold', c:['#14110C','#C9AE6E','#EFE8D8'], note:'Black and gold for high end apartments.'},
              {n:'Marble White', c:['#FAFAF8','#8C8578','#1D1A15'], note:'Marble white for minimal modern apartments.'},
              {n:'Sky Blue', c:['#EEF4FA','#3E6E9E','#1B3049'], note:'Sky blue for apartments with a city view.'}]},
          { id:'rumahrakyat', name:'Rumah Rakyat', niche:'Subsidized Housing', url:'sample.arsipkreatif/rumahrakyat', img:__I[113],
            alt:'A simple one story house with a green lawn',
            desc:'A subsidized housing catalog with clear application requirements, a light installment simulation, and subsidized housing locations per regency.',
            price:'$25',
            includes:['Subsidy application requirements','Light installment simulation','Locations per regency','Complete 4 role standalone panel'],
            versions:[
              {n:'People Green', c:['#F0F8EC','#4C9A3F','#1E3319'], note:'Friendly green for young family subsidized housing.'},
              {n:'Light Blue', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Informative light blue for first time buyers.'},
              {n:'Warm Cream', c:['#FBF5E9','#C08A3E','#33220F'], note:'Warm cream for a local subsidized housing developer.'}]},
          { id:'villabali', name:'Villa Bali', niche:'Bali Villa', url:'sample.arsipkreatif/villabali', img:__I[114],
            alt:'A tropical villa in Bali with a private pool',
            desc:'A Bali villa collection for sale and long term rent, complete with a private pool gallery, villa management information, and an availability calendar.',
            price:'$35',
            includes:['Villa & private pool gallery','Villa management information','Rental availability calendar','Complete 4 role standalone panel'],
            versions:[
              {n:'Tropical Wood', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Tropical wood for an authentic Bali villa feel.'},
              {n:'Resort White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Resort white for a modern villa near the beach.'},
              {n:'Ricefield Green', c:['#F2F7EC','#5B8447','#24351A'], note:'Ricefield green for villas in and around Ubud.'}]},
          { id:'niagaproperti', name:'Niaga Properti', niche:'Commercial Property', url:'sample.arsipkreatif/niagaproperti', img:__I[115],
            alt:'A row of commercial shop houses on a main city street',
            desc:'Commercial property listings: shop houses, stores, and business spaces on main streets, with visitor traffic and rental potential info per location.',
            price:'$35',
            includes:['Shop house & business space listings','Rental potential info per location','Filter by main street traffic','Complete 4 role standalone panel'],
            versions:[
              {n:'Trade Gray', c:['#F2F2F0','#3E4A54','#161B20'], note:'Firm gray for business property and shop houses.'},
              {n:'Business Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Business blue for city commercial districts.'},
              {n:'Shophouse Red', c:['#FBF1EF','#B03A2E','#331511'], note:'Bold red for shop houses on protocol streets.'}]},
          { id:'kavlingtanah', name:'Kavling Tanah', niche:'Land Plots', url:'sample.arsipkreatif/kavlingtanah', img:__I[116],
            alt:'A green land plot ready to be built on',
            desc:'Land plot sales with a block map per location, certificate status per plot, and a land installment scheme without a building.',
            price:'$30',
            includes:['Block map per location','Certificate status per plot','Land installment scheme','Complete 4 role standalone panel'],
            versions:[
              {n:'Land Green', c:['#F0F8EC','#55883F','#22381A'], note:'Land green for ready to build plots.'},
              {n:'Clay Earth', c:['#FAF3EA','#A9743F','#33241A'], note:'Warm earth tones for new housing plots.'},
              {n:'Map Blue', c:['#EFF6FB','#3E7CB1','#17334A'], note:'Map blue for a multi location land portal.'}]},
          { id:'sewasinggah', name:'Sewa Singgah', niche:'Daily Rental Property', url:'sample.arsipkreatif/sewasinggah', img:__I[117],
            alt:'A tidy daily rental apartment room for staying guests',
            desc:'A daily rental platform for apartments and houses with an availability calendar, transparent nightly prices, and a self check in guide.',
            price:'$30',
            includes:['Unit availability calendar','Transparent nightly prices','Self check in guide','Complete 4 role standalone panel'],
            versions:[
              {n:'Stay Cream', c:['#FBF5E9','#C08A3E','#33220F'], note:'Warm cream for a homey daily rental.'},
              {n:'Guest Blue', c:['#EFF6FB','#3E8EDE','#17334A'], note:'Fresh blue for tourist rental apartments.'},
              {n:'Urban Gray', c:['#F2F2F0','#5B6770','#1D2226'], note:'Urban gray for city worker daily rentals.'}]},
          { id:'kondotinggi', name:'Kondo Tinggi', niche:'Condominium', url:'sample.arsipkreatif/kondotinggi', img:__I[118],
            alt:'Tall condominium towers with a pool on the podium',
            desc:'Condominium sales with floor plans per unit type, monthly service charge information, and a podium and sky lounge facility gallery.',
            price:'$35',
            includes:['Floor plans per unit type','Monthly service charge info','Podium facility gallery','Complete 4 role standalone panel'],
            versions:[
              {n:'Tower Silver', c:['#F4F4F2','#7A8699','#1D2733'], note:'Modern silver for a business district condominium.'},
              {n:'Sky Gold', c:['#171410','#C9AE6E','#EFE8D8'], note:'Dark gold for a premium condo in the golden triangle.'},
              {n:'High White', c:['#FFFFFF','#33566E','#1D2733'], note:'Clean white for a family condo near campus.'}]},
          { id:'townhaus', name:'Town Haus', niche:'Townhouse', url:'sample.arsipkreatif/townhaus', img:__I[119],
            alt:'A row of two story townhouses on a tidy residential street',
            desc:'An inner city townhouse catalog with two and three story floor plans, one gate security information, and unit comparisons per block.',
            price:'$35',
            includes:['Two & three story floor plans','One gate security information','Unit comparison per block','Complete 4 role standalone panel'],
            versions:[
              {n:'Classic Brick', c:['#FAF2EA','#A85B3A','#2E1C12'], note:'Classic brick for a modern colonial style townhouse.'},
              {n:'City Gray', c:['#F2F2F0','#4A5560','#1B2126'], note:'City gray for professional worker townhouses.'},
              {n:'Row White', c:['#FAFAF8','#8A6D4A','#241C12'], note:'Row white for young family townhouses.'}]},
          { id:'berkahproperti', name:'Berkah Properti', niche:'Sharia Property', url:'sample.arsipkreatif/berkahproperti', img:__I[120],
            alt:'A residential street with a green domed mosque at the end of the road',
            desc:'Sharia property with an openly explained interest free scheme, a list of housing near mosques, and a transparent contract process per stage.',
            price:'$30',
            includes:['Open interest free scheme','Housing near mosques','Transparent contract stages','Complete 4 role standalone panel'],
            versions:[
              {n:'Blessing Green', c:['#F0F7EE','#3E7A45','#1E331F'], note:'Blessing green for Islamic housing.'},
              {n:'Mosque Cream', c:['#FBF6EC','#B09268','#33291C'], note:'Warm cream for a Muslim family community.'},
              {n:'Sharia White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean white for a sharia property developer.'}]},
          { id:'lelangproperti', name:'Lelang Properti', niche:'Auction Property', url:'sample.arsipkreatif/lelangproperti', img:__I[121],
            alt:'An auction gavel and wooden house miniatures symbolizing property auctions',
            desc:'An auction property catalog with an auction schedule per asset, clear limit values, and a guide to joining auctions for first time buyers.',
            price:'$30',
            includes:['Auction schedule per asset','Transparent limit values','Beginner auction guide','Complete 4 role standalone panel'],
            versions:[
              {n:'Gavel Wood', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Gavel wood for a trustworthy auction portal.'},
              {n:'Limit Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Firm blue for bank and state asset auctions.'},
              {n:'Auction Gray', c:['#F2F2F0','#54626E','#1B2229'], note:'Neutral gray for a multi city auction catalog.'}]},
          { id:'investaproperti', name:'Investa Properti', niche:'Investment Property', url:'sample.arsipkreatif/investaproperti', img:__I[122],
            alt:'City apartment buildings as property investment assets',
            desc:'An investment property portal with rental yield estimates per asset, price trends per area, and asset comparisons for a portfolio.',
            price:'$35',
            includes:['Rental yield estimates','Price trends per area','Portfolio asset comparison','Complete 4 role standalone panel'],
            versions:[
              {n:'Capital Dark', c:['#12161C','#C9AE6E','#EFE8D8'], note:'Premium dark for serious property investors.'},
              {n:'Data Blue', c:['#EEF4FB','#2F6FDE','#14273F'], note:'Data blue for a numbers based investment portal.'},
              {n:'Analyst White', c:['#FAFAF8','#3E7A5E','#1E332A'], note:'Analyst white for tidy investment reports.'}]},
          { id:'clusterasri', name:'Cluster Asri', niche:'Cluster Housing', url:'sample.arsipkreatif/clusterasri', img:__I[123],
            alt:'An aerial view of a cluster housing estate with tidy neighborhood streets',
            desc:'Cluster housing sales with a one gate estate plan, house types per block, and shared facility information such as parks and a prayer room.',
            price:'$35',
            includes:['One gate estate plan','House types per block','Cluster shared facilities','Complete 4 role standalone panel'],
            versions:[
              {n:'Lush Green', c:['#F0F8EC','#4C8A45','#1E3319'], note:'Lush green for a family cluster on the city edge.'},
              {n:'Cluster Cream', c:['#FBF5E9','#B98A4E','#33241A'], note:'Warm cream for a friendly mid range cluster.'},
              {n:'Gate Gray', c:['#F2F2F0','#5B6770','#1D2226'], note:'Modern gray for a cluster near toll access.'}]},
          { id:'kantorpro', name:'Kantor Pro', niche:'Office Property', url:'sample.arsipkreatif/kantorpro', img:__I[124],
            alt:'A modern office space with work desks and a city view',
            desc:'Office space and office building listings with capacity per floor, parking and elevator information, and long term lease schemes for companies.',
            price:'$35',
            includes:['Capacity per floor','Building parking & elevator info','Corporate lease schemes','Complete 4 role standalone panel'],
            versions:[
              {n:'Corporate Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Corporate blue for a grade A office tower.'},
              {n:'Glass Gray', c:['#F2F3F4','#54626E','#1B2229'], note:'Glass gray for offices in the business district.'},
              {n:'Work White', c:['#FFFFFF','#8A6D4A','#241C12'], note:'Bright white for startup and agency offices.'}]},
          { id:'gudangpro', name:'Gudang Pro', niche:'Industrial Warehouse', url:'sample.arsipkreatif/gudangpro', img:__I[125],
            alt:'A spacious industrial warehouse interior with tall storage racks',
            desc:'Warehouse and industrial estate listings with floor and loading dock specifications, container truck access, and lease schemes per square meter.',
            price:'$35',
            includes:['Floor & dock specifications','Container truck access','Lease scheme per square meter','Complete 4 role standalone panel'],
            versions:[
              {n:'Warehouse Steel', c:['#F2F3F4','#54626E','#1B2229'], note:'Solid steel for large logistics warehouses.'},
              {n:'Industry Orange', c:['#FFF4E8','#D87C2E','#3A2410'], note:'Industry orange for factory and distribution estates.'},
              {n:'Logistics Blue', c:['#EFF6FB','#2F6FB2','#16324A'], note:'Logistics blue for warehouses near the port.'}]},
          { id:'resorttepi', name:'Resort Tepi', niche:'Resort Property', url:'sample.arsipkreatif/resorttepi', img:__I[126],
            alt:'A beachfront resort with a swimming pool and lodging villas',
            desc:'Resort unit and condotel sales with a management revenue sharing scheme, occupancy reports per season, and a complete tourism facility gallery.',
            price:'$35',
            includes:['Management revenue sharing scheme','Occupancy reports per season','Tourism facility gallery','Complete 4 role standalone panel'],
            versions:[
              {n:'Beach Sand', c:['#FBF4E6','#C2A878','#3A2E1C'], note:'Beach sand for a family resort by the sea.'},
              {n:'Resort Teal', c:['#EFF8F6','#2E8C7D','#17322E'], note:'Resort teal for a condotel near a tourism area.'},
              {n:'Resort Dusk', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Warm dusk for a premium hillside resort.'}]},
          { id:'rumahputih', name:'Rumah Putih', niche:'Minimalist House', url:'sample.arsipkreatif/rumahputih', img:__I[127],
            alt:'A modern white minimalist house with clean architectural lines',
            desc:'A minimalist house catalog with open plan layouts, facade choices per type, and build cost estimates for your own land.',
            price:'$30',
            includes:['Open plan layouts','Facade choices per type','Build cost estimates','Complete 4 role standalone panel'],
            versions:[
              {n:'Pure White', c:['#FFFFFF','#9A948A','#1D1A15'], note:'Pure white for a true minimalist house.'},
              {n:'Line Gray', c:['#F4F4F2','#5B6770','#1D2226'], note:'Firm line gray for an urban minimalist house.'},
              {n:'White Wood', c:['#FAF6EE','#A9743F','#2E2015'], note:'White and wood for a warm minimalist house.'}]},
          { id:'hijautinggal', name:'Hijau Tinggal', niche:'Green Living Property', url:'sample.arsipkreatif/hijautinggal', img:__I[128],
            alt:'An eco friendly house with solar panels on the roof and a green garden',
            desc:'Green living housing with solar panel features, communal gardens, and integrated waste management explained per cluster.',
            price:'$35',
            includes:['Solar panel & energy saving features','Communal gardens per cluster','Integrated waste management','Complete 4 role standalone panel'],
            versions:[
              {n:'Fresh Leaf', c:['#F0F8EC','#4C9A3F','#1E3319'], note:'Fresh leaf for eco friendly housing.'},
              {n:'Organic Earth', c:['#FAF5EA','#A9743F','#33241A'], note:'Organic earth for an eco village and community garden.'},
              {n:'Solar White', c:['#FFFFFF','#C29A3B','#2E2410'], note:'Solar white for a modern energy saving house.'}]},
          { id:'kosbareng', name:'Kos Bareng', niche:'Co Living Property', url:'sample.arsipkreatif/kosbareng', img:__I[129],
            alt:'A co living common room with young people relaxing together',
            desc:'A co living and premium boarding platform with room tours per type, a shared facility list, and monthly room booking for young workers.',
            price:'$30',
            includes:['Room tours per type','Complete shared facilities','Monthly room booking','Complete 4 role standalone panel'],
            versions:[
              {n:'Together Cream', c:['#FBF5E9','#C08A3E','#33220F'], note:'Warm cream for a homey premium boarding house.'},
              {n:'Young Blue', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Young blue for city worker co living.'},
              {n:'Communal Gray', c:['#F2F2F0','#7A8699','#1D2733'], note:'Communal gray for co living near campus.'}]}
        ]
      };
      var PFDESIGNS = {
        id: [
          { id:'lensabara', name:'Lensa Bara', niche:'Fotografer Pernikahan', url:'contoh.arsipkreatif/lensabara', img:__I[130],
            alt:'Fotografer memegang kamera berlensa besar di studio foto dengan lampu studio',
            desc:'Portofolio fotografer dengan galeri besar per genre, seri foto unggulan di layar pertama, dan halaman paket pemotretan untuk klien.',
            price:'$25',
            includes:['Galeri per genre foto','Seri foto unggulan','Paket pemotretan & tarif','Panel admin portofolio lengkap'],
            versions:[
              {n:'Galeri Gelap', c:['#12100C','#EFE8D8','#9A7B34'], note:'Latar gelap agar foto jadi pusat perhatian.'},
              {n:'Putih Studio', c:['#FFFFFF','#171410','#8C8578'], note:'Putih bersih seperti studio foto profesional.'},
              {n:'Film Hangat', c:['#F7EFE3','#B07B4F','#33261B'], note:'Nada hangat seperti film analog untuk foto editorial.'}]},
          { id:'grafitama', name:'Grafitama', niche:'Desainer Grafis dan Branding', url:'contoh.arsipkreatif/grafitama', img:__I[131],
            alt:'Desainer grafis bekerja di meja studio dengan monitor berisi desain identitas brand',
            desc:'Portofolio desainer grafis dengan studi kasus logo dan identitas brand, proses sketsa sampai final, dan daftar klien yang pernah ditangani.',
            price:'$25',
            includes:['Studi kasus identitas brand','Proses logo per proyek','Daftar klien & brand','Panel admin portofolio lengkap'],
            versions:[
              {n:'Berani Warna', c:['#FFF6EC','#D8542E','#402E1B'], note:'Warna berani untuk desainer yang playful.'},
              {n:'Mono Swiss', c:['#FAFAF8','#171410','#9A7B34'], note:'Grid monokrom rapi ala desain Swiss.'},
              {n:'Pastel Studio', c:['#FBF1EC','#C08A7E','#43302A'], note:'Pastel lembut untuk brand lifestyle dan kecantikan.'}]},
          { id:'warnawarna', name:'Warna Warna', niche:'Ilustrator', url:'contoh.arsipkreatif/warnawarna', img:__I[132],
            alt:'Ilustrator menggambar di tablet digital dengan warna warna cerah',
            desc:'Portofolio ilustrator dengan galeri karya warna penuh, halaman komisi ilustrasi custom, dan proses sketsa sampai pewarnaan per karya.',
            price:'$25',
            includes:['Galeri karya per gaya','Komisi ilustrasi custom','Proses sketsa per karya','Panel admin portofolio lengkap'],
            versions:[
              {n:'Pop Cerah', c:['#FFF6EC','#E4572E','#2B2118'], note:'Cerah dan pop untuk ilustrasi anak dan editorial.'},
              {n:'Kertas Krem', c:['#FBF8F1','#8A6D4A','#33291D'], note:'Nuansa kertas untuk ilustrasi buku dan cetakan.'},
              {n:'Malam Neon', c:['#14101E','#7A5CDE','#EFE8D8'], note:'Gelap neon untuk ilustrasi game dan fantasi.'}]},
          { id:'rekamgerak', name:'Rekam Gerak', niche:'Videografer', url:'contoh.arsipkreatif/rekamgerak', img:__I[133],
            alt:'Videografer memegang kamera sinema di gimbal saat syuting video musik',
            desc:'Portofolio videografer dengan showreel di layar pertama, galeri proyek video per kategori, dan paket produksi untuk brand dan acara.',
            price:'$25',
            includes:['Showreel video utama','Proyek per kategori video','Paket produksi & tarif','Panel admin portofolio lengkap'],
            versions:[
              {n:'Sinema Gelap', c:['#101216','#C9AE6E','#EFE8D8'], note:'Gelap sinematik untuk videografer film dan iklan.'},
              {n:'Terang Dokumenter', c:['#FAFAF7','#2E7D74','#17322E'], note:'Terang jujur untuk video dokumenter dan profil.'},
              {n:'Senja Musik', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Senja hangat untuk video musik dan konser.'}]},
          { id:'ruangbentuk', name:'Ruang Bentuk', niche:'Arsitek', url:'contoh.arsipkreatif/ruangbentuk', img:__I[134],
            alt:'Arsitek meninjau gambar denah di samping maket rumah modern',
            desc:'Portofolio arsitek dengan galeri proyek per tipe bangunan, denah dan maket per proyek, dan daftar penghargaan serta publikasi studio.',
            price:'$25',
            includes:['Proyek per tipe bangunan','Denah & maket per proyek','Penghargaan & publikasi','Panel admin portofolio lengkap'],
            versions:[
              {n:'Galeri Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Minimal seperti galeri, foto proyek jadi pusat perhatian.'},
              {n:'Beton Abu', c:['#F2F2F0','#54626E','#1B2229'], note:'Abu beton untuk arsitektur industrial dan komersial.'},
              {n:'Kayu Tropis', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Kayu tropis untuk rumah tinggal dan resort.'}]},
          { id:'katapena', name:'Kata Pena', niche:'Penulis dan Novelis', url:'contoh.arsipkreatif/katapena', img:__I[135],
            alt:'Penulis mengetik naskah bab pertama di laptop dengan buku dan kopi di meja',
            desc:'Portofolio penulis dengan daftar buku dan naskah, kutipan bab pembuka per karya, dan halaman jasa menulis untuk penerbit dan brand.',
            price:'$25',
            includes:['Daftar buku & naskah','Kutipan bab per karya','Jasa menulis & tarif','Panel admin portofolio lengkap'],
            versions:[
              {n:'Kertas Klasik', c:['#FAF8F3','#171410','#9A7B34'], note:'Serif klasik seperti halaman novel cetak.'},
              {n:'Tinta Malam', c:['#171410','#EFE8D8','#8C8578'], note:'Gelap tenang untuk penulis fiksi dan puisi.'},
              {n:'Pagi Cerah', c:['#FFFFFF','#2F6B45','#22301F'], note:'Terang segar untuk penulis nonfiksi dan esai.'}]},
          { id:'nadapanggung', name:'Nada Panggung', niche:'Musisi', url:'contoh.arsipkreatif/nadapanggung', img:__I[136],
            alt:'Musisi memainkan gitar akustik di panggung dengan sorotan lampu',
            desc:'Portofolio musisi dengan daftar lagu dan album, jadwal tampil, galeri foto panggung, dan halaman booking untuk acara dan kafe.',
            price:'$25',
            includes:['Daftar lagu & album','Jadwal tampil','Galeri foto panggung','Panel admin portofolio lengkap'],
            versions:[
              {n:'Panggung Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap panggung dengan aksen emas untuk musisi live.'},
              {n:'Akustik Hangat', c:['#F7EFE3','#B07B4F','#33261B'], note:'Hangat kayu untuk musisi akustik dan folk.'},
              {n:'Studio Putih', c:['#FFFFFF','#33566E','#1D2733'], note:'Putih bersih untuk musisi rekaman dan produser.'}]},
          { id:'kodekarya', name:'Kode Karya', niche:'Developer Web', url:'contoh.arsipkreatif/kodekarya', img:__I[137],
            alt:'Developer web menulis kode di depan monitor besar',
            desc:'Portofolio developer web dengan daftar proyek aplikasi, teknologi yang dipakai per proyek, dan hasil terukur seperti waktu muat dan pengguna.',
            price:'$25',
            includes:['Proyek aplikasi web','Teknologi per proyek','Hasil terukur per proyek','Panel admin portofolio lengkap'],
            versions:[
              {n:'Terminal Gelap', c:['#0E141B','#3ECF8E','#D7E3EA'], note:'Gelap terminal untuk developer yang teknis.'},
              {n:'Dokumen Terang', c:['#FFFFFF','#2456A6','#12233C'], note:'Terang rapi seperti dokumentasi produk.'},
              {n:'Satu Warna', c:['#F4F4F2','#171410','#5B6770'], note:'Monokrom tegas untuk developer independen.'}]},
          { id:'antarmuka', name:'Antarmuka', niche:'Desainer UI UX', url:'contoh.arsipkreatif/antarmuka', img:__I[138],
            alt:'Desainer UI UX menggambar wireframe aplikasi di kertas dengan catatan tempel',
            desc:'Portofolio desainer UI UX dengan studi kasus riset pengguna, alur wireframe sampai prototipe, dan hasil uji kegunaan per proyek aplikasi.',
            price:'$25',
            includes:['Studi kasus riset pengguna','Wireframe & prototipe','Hasil uji kegunaan','Panel admin portofolio lengkap'],
            versions:[
              {n:'Sistem Rapi', c:['#F7F8FA','#33566E','#1D2733'], note:'Rapi berbasis sistem desain untuk produk digital.'},
              {n:'Riset Kertas', c:['#FBF8F1','#C08A3E','#33291D'], note:'Nuansa kertas riset untuk studi kasus yang bercerita.'},
              {n:'Produk Gelap', c:['#14181D','#5B8DD9','#E8EEF4'], note:'Gelap modern untuk desainer produk SaaS.'}]},
          { id:'gerakbingkai', name:'Gerak Bingkai', niche:'Motion Designer', url:'contoh.arsipkreatif/gerakbingkai', img:__I[139],
            alt:'Motion designer mengedit video di stasiun kerja dua monitor',
            desc:'Portofolio motion designer dengan galeri animasi dan video pendek, breakdown proses per proyek, dan daftar klien brand dan agensi.',
            price:'$25',
            includes:['Galeri animasi pendek','Breakdown proses proyek','Daftar klien brand','Panel admin portofolio lengkap'],
            versions:[
              {n:'Timeline Gelap', c:['#12141A','#D8542E','#EFE8D8'], note:'Gelap seperti ruang edit untuk motion dan VFX.'},
              {n:'Warna Berani', c:['#FFF6EC','#7A5CDE','#241C3A'], note:'Berani warna untuk motion media sosial.'},
              {n:'Studio Abu', c:['#F2F2F0','#4A5560','#1B2126'], note:'Abu netral untuk motion korporat dan iklan TV.'}]},
          { id:'rancangbusana', name:'Rancang Busana', niche:'Fashion Designer', url:'contoh.arsipkreatif/rancangbusana', img:__I[140],
            alt:'Fashion designer membuat sketsa gaun di meja studio dengan manekin berpakaian',
            desc:'Portofolio fashion designer dengan koleksi per musim, sketsa rancangan dan pilihan kain, dan galeri peragaan busana per koleksi.',
            price:'$25',
            includes:['Koleksi per musim','Sketsa & pilihan kain','Galeri peragaan busana','Panel admin portofolio lengkap'],
            versions:[
              {n:'Atelier Krem', c:['#FAF6EE','#9A7B34','#171410'], note:'Krem atelier untuk busana couture dan pengantin.'},
              {n:'Runway Hitam', c:['#12100C','#EFE8D8','#8C8578'], note:'Hitam runway untuk koleksi malam dan gala.'},
              {n:'Pastel Musim', c:['#FBF1EC','#C08A7E','#43302A'], note:'Pastel lembut untuk koleksi musim semi.'}]},
          { id:'tataruang', name:'Tata Ruang', niche:'Interior Designer', url:'contoh.arsipkreatif/tataruang', img:__I[141],
            alt:'Interior designer memilih contoh kain di showroom furnitur',
            desc:'Portofolio interior designer dengan galeri ruangan per proyek, foto sebelum dan sesudah renovasi, dan daftar layanan per tipe ruangan.',
            price:'$25',
            includes:['Galeri ruangan per proyek','Foto sebelum & sesudah','Layanan per tipe ruangan','Panel admin portofolio lengkap'],
            versions:[
              {n:'Skandi Terang', c:['#FFFFFF','#8A6D4A','#241C12'], note:'Terang Skandinavia untuk hunian keluarga.'},
              {n:'Kayu Hangat', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Kayu hangat untuk kafe dan ruang komersial.'},
              {n:'Batu Tenang', c:['#F4F4F2','#7E97A8','#22303C'], note:'Batu tenang untuk apartemen dan kantor modern.'}]},
          { id:'kanvasrupa', name:'Kanvas Rupa', niche:'Seniman Lukis', url:'contoh.arsipkreatif/kanvasrupa', img:__I[142],
            alt:'Seniman lukis melukis di kanvas besar dengan pisau palet di studio terang',
            desc:'Portofolio seniman lukis dengan galeri karya per seri, catatan kuratorial per lukisan, dan riwayat pameran tunggal dan bersama.',
            price:'$25',
            includes:['Galeri karya per seri','Catatan per lukisan','Riwayat pameran','Panel admin portofolio lengkap'],
            versions:[
              {n:'Galeri Putih', c:['#FFFFFF','#171410','#9A7B34'], note:'Putih galeri agar karya seni jadi pusat perhatian.'},
              {n:'Studio Tanah', c:['#FAF5EA','#A9743F','#33241A'], note:'Tanah hangat untuk lukisan ekspresif dan abstrak.'},
              {n:'Malam Pameran', c:['#171410','#C9AE6E','#EFE8D8'], note:'Gelap pameran untuk seri lukisan kontemporer.'}]},
          { id:'katajual', name:'Kata Jual', niche:'Copywriter', url:'contoh.arsipkreatif/katajual', img:__I[143],
            alt:'Copywriter menulis di buku catatan di samping laptop dan secangkir kopi',
            desc:'Portofolio copywriter dengan contoh naskah iklan per industri, hasil kampanye dalam angka, dan paket jasa penulisan untuk brand.',
            price:'$25',
            includes:['Contoh naskah per industri','Hasil kampanye terukur','Paket jasa penulisan','Panel admin portofolio lengkap'],
            versions:[
              {n:'Mesin Ketik', c:['#F7EFE3','#33261B','#B03A2E'], note:'Nuansa mesin ketik untuk copywriter iklan klasik.'},
              {n:'Berani Jual', c:['#FFF6EC','#D8542E','#402E1B'], note:'Kontras berani untuk copy halaman penjualan.'},
              {n:'Editorial Rapi', c:['#FAFAF8','#2456A6','#12233C'], note:'Rapi editorial untuk konten brand dan SEO.'}]},
          { id:'kreatorharian', name:'Kreator Harian', niche:'Content Creator', url:'contoh.arsipkreatif/kreatorharian', img:__I[144],
            alt:'Content creator merekam video review dengan kamera dan ring light',
            desc:'Portofolio content creator dengan statistik kanal, video terpopuler per platform, dan media kit untuk kerja sama brand.',
            price:'$25',
            includes:['Statistik kanal & platform','Video terpopuler','Media kit untuk brand','Panel admin portofolio lengkap'],
            versions:[
              {n:'Studio Ring', c:['#14181D','#E4572E','#EFE8D8'], note:'Gelap studio untuk kreator video dan live streaming.'},
              {n:'Cerah Harian', c:['#FFFFFF','#2E8C7D','#17322E'], note:'Cerah ringan untuk kreator vlog dan lifestyle.'},
              {n:'Warna Kanal', c:['#FFF6EC','#7A5CDE','#241C3A'], note:'Warna kanal yang playful untuk kreator hiburan.'}]},
          { id:'bingkaianimasi', name:'Bingkai Animasi', niche:'Animator', url:'contoh.arsipkreatif/bingkaianimasi', img:__I[145],
            alt:'Animator menggambar frame karakter animasi 2D di tablet dengan papan referensi',
            desc:'Portofolio animator dengan galeri karakter dan adegan, lembar model karakter per proyek, dan showreel animasi 2D dan 3D.',
            price:'$25',
            includes:['Galeri karakter & adegan','Lembar model karakter','Showreel animasi','Panel admin portofolio lengkap'],
            versions:[
              {n:'Meja Gambar', c:['#FBF5E9','#C08A3E','#33220F'], note:'Hangat meja gambar untuk animator 2D tradisional.'},
              {n:'Render Gelap', c:['#12161C','#5B8DD9','#E8EEF4'], note:'Gelap render untuk animator 3D dan game.'},
              {n:'Kartun Cerah', c:['#FFF6EC','#E4572E','#2B2118'], note:'Cerah kartun untuk animasi anak dan iklan.'}]},
          { id:'bentukproduk', name:'Bentuk Produk', niche:'Desainer Produk', url:'contoh.arsipkreatif/bentukproduk', img:__I[146],
            alt:'Desainer produk meninjau sketsa dan komponen prototipe di meja kerja',
            desc:'Portofolio desainer produk dengan sketsa konsep, prototipe fisik per produk, dan studi kasus dari ide sampai siap produksi.',
            price:'$25',
            includes:['Sketsa konsep produk','Prototipe per produk','Studi kasus produksi','Panel admin portofolio lengkap'],
            versions:[
              {n:'Bengkel Putih', c:['#FFFFFF','#54626E','#1B2229'], note:'Putih bengkel untuk desain industri yang presisi.'},
              {n:'Sketsa Kertas', c:['#FBF8F1','#8A6D4A','#33291D'], note:'Nuansa sketsa untuk proses konsep yang jujur.'},
              {n:'Logam Gelap', c:['#171A1E','#C9AE6E','#EFE8D8'], note:'Logam gelap untuk produk premium dan elektronik.'}]},
          { id:'posepanggung', name:'Pose Panggung', niche:'Model', url:'contoh.arsipkreatif/posepanggung', img:__I[147],
            alt:'Model berpose dalam pemotretan studio hitam putih',
            desc:'Portofolio model dengan buku foto per gaya, data ukuran dan pengalaman runway, dan daftar agensi serta klien fashion.',
            price:'$25',
            includes:['Buku foto per gaya','Data ukuran & pengalaman','Daftar agensi & klien','Panel admin portofolio lengkap'],
            versions:[
              {n:'Mono Editorial', c:['#F4F4F2','#171410','#5B6770'], note:'Monokrom editorial untuk model fashion majalah.'},
              {n:'Studio Warna', c:['#FFFFFF','#B03A2E','#331511'], note:'Warna studio untuk model komersial dan katalog.'},
              {n:'Malam Glamor', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Glamor malam untuk model acara dan kampanye mewah.'}]},
          { id:'studiokolektif', name:'Studio Kolektif', niche:'Studio Kreatif', url:'contoh.arsipkreatif/studiokolektif', img:__I[148],
            alt:'Tim studio kreatif berdiskusi mengelilingi laptop di kantor terbuka',
            desc:'Portofolio studio kreatif dengan karya gabungan per layanan, profil anggota tim per keahlian, dan studi kasus proyek klien studio.',
            price:'$25',
            includes:['Karya per layanan studio','Profil anggota tim','Studi kasus proyek klien','Panel admin portofolio lengkap'],
            versions:[
              {n:'Kolektif Cerah', c:['#FFFFFF','#D8542E','#171410'], note:'Cerah energik untuk studio muda multi disiplin.'},
              {n:'Studio Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Monokrom galeri agar karya klien yang jadi bintang.'},
              {n:'Kantor Hangat', c:['#FBF5E9','#B98A4E','#33241A'], note:'Hangat ramah untuk studio yang melayani UMKM.'}]}
        ],
        en: [
          { id:'lensabara', name:'Lensa Bara', niche:'Wedding Photographer', url:'sample.arsipkreatif/lensabara', img:__I[130],
            alt:'A photographer holding a large lens camera in a photo studio with studio lights',
            desc:'A photographer portfolio with large galleries per genre, a featured photo series on the first screen, and a photoshoot package page for clients.',
            price:'$25',
            includes:['Galleries per photo genre','Featured photo series','Photoshoot packages & rates','Complete portfolio admin panel'],
            versions:[
              {n:'Dark Gallery', c:['#12100C','#EFE8D8','#9A7B34'], note:'A dark background so photos take center stage.'},
              {n:'Studio White', c:['#FFFFFF','#171410','#8C8578'], note:'Clean white like a professional photo studio.'},
              {n:'Warm Film', c:['#F7EFE3','#B07B4F','#33261B'], note:'Warm analog film tones for editorial photos.'}]},
          { id:'grafitama', name:'Grafitama', niche:'Graphic and Branding Designer', url:'sample.arsipkreatif/grafitama', img:__I[131],
            alt:'A graphic designer working at a studio desk with a monitor showing brand identity design',
            desc:'A graphic designer portfolio with logo and brand identity case studies, the sketch to final process, and a list of clients served.',
            price:'$25',
            includes:['Brand identity case studies','Logo process per project','Client & brand list','Complete portfolio admin panel'],
            versions:[
              {n:'Bold Color', c:['#FFF6EC','#D8542E','#402E1B'], note:'Bold colors for a playful designer.'},
              {n:'Swiss Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'A tidy monochrome grid in Swiss design style.'},
              {n:'Studio Pastel', c:['#FBF1EC','#C08A7E','#43302A'], note:'Soft pastels for lifestyle and beauty brands.'}]},
          { id:'warnawarna', name:'Warna Warna', niche:'Illustrator', url:'sample.arsipkreatif/warnawarna', img:__I[132],
            alt:'An illustrator drawing on a digital tablet with bright colors',
            desc:'An illustrator portfolio with a full color work gallery, a custom illustration commission page, and the sketch to coloring process per piece.',
            price:'$25',
            includes:['Work gallery per style','Custom illustration commissions','Sketch process per piece','Complete portfolio admin panel'],
            versions:[
              {n:'Bright Pop', c:['#FFF6EC','#E4572E','#2B2118'], note:'Bright and pop for children and editorial illustration.'},
              {n:'Cream Paper', c:['#FBF8F1','#8A6D4A','#33291D'], note:'A paper feel for book and print illustration.'},
              {n:'Neon Night', c:['#14101E','#7A5CDE','#EFE8D8'], note:'Neon dark for game and fantasy illustration.'}]},
          { id:'rekamgerak', name:'Rekam Gerak', niche:'Videographer', url:'sample.arsipkreatif/rekamgerak', img:__I[133],
            alt:'A videographer holding a cinema camera on a gimbal during a music video shoot',
            desc:'A videographer portfolio with a showreel on the first screen, a video project gallery per category, and production packages for brands and events.',
            price:'$25',
            includes:['Main video showreel','Projects per video category','Production packages & rates','Complete portfolio admin panel'],
            versions:[
              {n:'Cinema Dark', c:['#101216','#C9AE6E','#EFE8D8'], note:'Cinematic dark for film and commercial videographers.'},
              {n:'Documentary Light', c:['#FAFAF7','#2E7D74','#17322E'], note:'Honest light for documentary and profile videos.'},
              {n:'Music Dusk', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Warm dusk for music videos and concerts.'}]},
          { id:'ruangbentuk', name:'Ruang Bentuk', niche:'Architect', url:'sample.arsipkreatif/ruangbentuk', img:__I[134],
            alt:'An architect reviewing floor plans next to a modern house model',
            desc:'An architect portfolio with a project gallery per building type, floor plans and models per project, and a list of studio awards and publications.',
            price:'$25',
            includes:['Projects per building type','Floor plans & models per project','Awards & publications','Complete portfolio admin panel'],
            versions:[
              {n:'Mono Gallery', c:['#FAFAF8','#171410','#9A7B34'], note:'Minimal like a gallery, project photos take center stage.'},
              {n:'Concrete Gray', c:['#F2F2F0','#54626E','#1B2229'], note:'Concrete gray for industrial and commercial architecture.'},
              {n:'Tropical Wood', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Tropical wood for homes and resorts.'}]},
          { id:'katapena', name:'Kata Pena', niche:'Writer and Novelist', url:'sample.arsipkreatif/katapena', img:__I[135],
            alt:'A writer typing a first chapter manuscript on a laptop with books and coffee on the desk',
            desc:'A writer portfolio with a list of books and manuscripts, opening chapter excerpts per work, and a writing services page for publishers and brands.',
            price:'$25',
            includes:['Book & manuscript list','Chapter excerpts per work','Writing services & rates','Complete portfolio admin panel'],
            versions:[
              {n:'Classic Paper', c:['#FAF8F3','#171410','#9A7B34'], note:'Classic serif like a printed novel page.'},
              {n:'Night Ink', c:['#171410','#EFE8D8','#8C8578'], note:'Calm dark for fiction writers and poets.'},
              {n:'Bright Morning', c:['#FFFFFF','#2F6B45','#22301F'], note:'Fresh light for nonfiction writers and essayists.'}]},
          { id:'nadapanggung', name:'Nada Panggung', niche:'Musician', url:'sample.arsipkreatif/nadapanggung', img:__I[136],
            alt:'A musician playing an acoustic guitar on stage under spotlights',
            desc:'A musician portfolio with a song and album list, a performance schedule, a stage photo gallery, and a booking page for events and cafes.',
            price:'$25',
            includes:['Song & album list','Performance schedule','Stage photo gallery','Complete portfolio admin panel'],
            versions:[
              {n:'Stage Dark', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Stage dark with gold accents for live musicians.'},
              {n:'Warm Acoustic', c:['#F7EFE3','#B07B4F','#33261B'], note:'Warm wood for acoustic and folk musicians.'},
              {n:'Studio White', c:['#FFFFFF','#33566E','#1D2733'], note:'Clean white for recording musicians and producers.'}]},
          { id:'kodekarya', name:'Kode Karya', niche:'Web Developer', url:'sample.arsipkreatif/kodekarya', img:__I[137],
            alt:'A web developer writing code in front of a large monitor',
            desc:'A web developer portfolio with an app project list, the technology used per project, and measurable results such as load time and users.',
            price:'$25',
            includes:['Web app projects','Technology per project','Measurable results per project','Complete portfolio admin panel'],
            versions:[
              {n:'Terminal Dark', c:['#0E141B','#3ECF8E','#D7E3EA'], note:'Terminal dark for a technical developer.'},
              {n:'Document Light', c:['#FFFFFF','#2456A6','#12233C'], note:'Tidy light like product documentation.'},
              {n:'Single Color', c:['#F4F4F2','#171410','#5B6770'], note:'Firm monochrome for an independent developer.'}]},
          { id:'antarmuka', name:'Antarmuka', niche:'UI UX Designer', url:'sample.arsipkreatif/antarmuka', img:__I[138],
            alt:'A UI UX designer sketching app wireframes on paper with sticky notes',
            desc:'A UI UX designer portfolio with user research case studies, the wireframe to prototype flow, and usability test results per app project.',
            price:'$25',
            includes:['User research case studies','Wireframes & prototypes','Usability test results','Complete portfolio admin panel'],
            versions:[
              {n:'Tidy System', c:['#F7F8FA','#33566E','#1D2733'], note:'Design system tidy for digital products.'},
              {n:'Research Paper', c:['#FBF8F1','#C08A3E','#33291D'], note:'A research paper feel for storytelling case studies.'},
              {n:'Product Dark', c:['#14181D','#5B8DD9','#E8EEF4'], note:'Modern dark for SaaS product designers.'}]},
          { id:'gerakbingkai', name:'Gerak Bingkai', niche:'Motion Designer', url:'sample.arsipkreatif/gerakbingkai', img:__I[139],
            alt:'A motion designer editing video at a dual monitor workstation',
            desc:'A motion designer portfolio with a gallery of animations and short videos, a process breakdown per project, and a list of brand and agency clients.',
            price:'$25',
            includes:['Short animation gallery','Project process breakdowns','Brand client list','Complete portfolio admin panel'],
            versions:[
              {n:'Timeline Dark', c:['#12141A','#D8542E','#EFE8D8'], note:'Dark like an editing room for motion and VFX.'},
              {n:'Bold Color', c:['#FFF6EC','#7A5CDE','#241C3A'], note:'Bold colors for social media motion.'},
              {n:'Studio Gray', c:['#F2F2F0','#4A5560','#1B2126'], note:'Neutral gray for corporate motion and TV ads.'}]},
          { id:'rancangbusana', name:'Rancang Busana', niche:'Fashion Designer', url:'sample.arsipkreatif/rancangbusana', img:__I[140],
            alt:'A fashion designer sketching a gown at a studio table with a dressed mannequin',
            desc:'A fashion designer portfolio with collections per season, design sketches and fabric choices, and a fashion show gallery per collection.',
            price:'$25',
            includes:['Collections per season','Sketches & fabric choices','Fashion show gallery','Complete portfolio admin panel'],
            versions:[
              {n:'Atelier Cream', c:['#FAF6EE','#9A7B34','#171410'], note:'Atelier cream for couture and bridal wear.'},
              {n:'Runway Black', c:['#12100C','#EFE8D8','#8C8578'], note:'Runway black for evening and gala collections.'},
              {n:'Season Pastel', c:['#FBF1EC','#C08A7E','#43302A'], note:'Soft pastels for spring collections.'}]},
          { id:'tataruang', name:'Tata Ruang', niche:'Interior Designer', url:'sample.arsipkreatif/tataruang', img:__I[141],
            alt:'An interior designer choosing fabric samples in a furniture showroom',
            desc:'An interior designer portfolio with a room gallery per project, before and after renovation photos, and a service list per room type.',
            price:'$25',
            includes:['Room gallery per project','Before & after photos','Services per room type','Complete portfolio admin panel'],
            versions:[
              {n:'Scandi Light', c:['#FFFFFF','#8A6D4A','#241C12'], note:'Scandinavian light for family homes.'},
              {n:'Warm Wood', c:['#FAF3E8','#8A5A2B','#2B1D12'], note:'Warm wood for cafes and commercial spaces.'},
              {n:'Calm Stone', c:['#F4F4F2','#7E97A8','#22303C'], note:'Calm stone for modern apartments and offices.'}]},
          { id:'kanvasrupa', name:'Kanvas Rupa', niche:'Painter Artist', url:'sample.arsipkreatif/kanvasrupa', img:__I[142],
            alt:'A painter painting on a large canvas with a palette knife in a bright studio',
            desc:'A painter portfolio with a work gallery per series, curatorial notes per painting, and a history of solo and group exhibitions.',
            price:'$25',
            includes:['Work gallery per series','Notes per painting','Exhibition history','Complete portfolio admin panel'],
            versions:[
              {n:'White Gallery', c:['#FFFFFF','#171410','#9A7B34'], note:'Gallery white so the artwork takes center stage.'},
              {n:'Earth Studio', c:['#FAF5EA','#A9743F','#33241A'], note:'Warm earth for expressive and abstract paintings.'},
              {n:'Exhibition Night', c:['#171410','#C9AE6E','#EFE8D8'], note:'Exhibition dark for contemporary painting series.'}]},
          { id:'katajual', name:'Kata Jual', niche:'Copywriter', url:'sample.arsipkreatif/katajual', img:__I[143],
            alt:'A copywriter writing in a notebook next to a laptop and a cup of coffee',
            desc:'A copywriter portfolio with ad copy samples per industry, campaign results in numbers, and writing service packages for brands.',
            price:'$25',
            includes:['Copy samples per industry','Measurable campaign results','Writing service packages','Complete portfolio admin panel'],
            versions:[
              {n:'Typewriter', c:['#F7EFE3','#33261B','#B03A2E'], note:'A typewriter feel for classic ad copywriters.'},
              {n:'Bold Selling', c:['#FFF6EC','#D8542E','#402E1B'], note:'Bold contrast for sales page copy.'},
              {n:'Tidy Editorial', c:['#FAFAF8','#2456A6','#12233C'], note:'Tidy editorial for brand content and SEO.'}]},
          { id:'kreatorharian', name:'Kreator Harian', niche:'Content Creator', url:'sample.arsipkreatif/kreatorharian', img:__I[144],
            alt:'A content creator recording a review video with a camera and ring light',
            desc:'A content creator portfolio with channel statistics, top videos per platform, and a media kit for brand partnerships.',
            price:'$25',
            includes:['Channel & platform statistics','Top videos','Media kit for brands','Complete portfolio admin panel'],
            versions:[
              {n:'Ring Studio', c:['#14181D','#E4572E','#EFE8D8'], note:'Studio dark for video creators and live streamers.'},
              {n:'Daily Bright', c:['#FFFFFF','#2E8C7D','#17322E'], note:'Light bright for vlog and lifestyle creators.'},
              {n:'Channel Color', c:['#FFF6EC','#7A5CDE','#241C3A'], note:'Playful channel colors for entertainment creators.'}]},
          { id:'bingkaianimasi', name:'Bingkai Animasi', niche:'Animator', url:'sample.arsipkreatif/bingkaianimasi', img:__I[145],
            alt:'An animator drawing 2D character animation frames on a tablet with a reference board',
            desc:'An animator portfolio with a character and scene gallery, character model sheets per project, and a 2D and 3D animation showreel.',
            price:'$25',
            includes:['Character & scene gallery','Character model sheets','Animation showreel','Complete portfolio admin panel'],
            versions:[
              {n:'Drawing Desk', c:['#FBF5E9','#C08A3E','#33220F'], note:'A warm drawing desk for traditional 2D animators.'},
              {n:'Render Dark', c:['#12161C','#5B8DD9','#E8EEF4'], note:'Render dark for 3D and game animators.'},
              {n:'Bright Cartoon', c:['#FFF6EC','#E4572E','#2B2118'], note:'Bright cartoon for kids animation and ads.'}]},
          { id:'bentukproduk', name:'Bentuk Produk', niche:'Product Designer', url:'sample.arsipkreatif/bentukproduk', img:__I[146],
            alt:'A product designer reviewing sketches and prototype components on a work table',
            desc:'A product designer portfolio with concept sketches, physical prototypes per product, and case studies from idea to production ready.',
            price:'$25',
            includes:['Product concept sketches','Prototypes per product','Production case studies','Complete portfolio admin panel'],
            versions:[
              {n:'Workshop White', c:['#FFFFFF','#54626E','#1B2229'], note:'Workshop white for precise industrial design.'},
              {n:'Sketch Paper', c:['#FBF8F1','#8A6D4A','#33291D'], note:'A sketch feel for an honest concept process.'},
              {n:'Dark Metal', c:['#171A1E','#C9AE6E','#EFE8D8'], note:'Dark metal for premium products and electronics.'}]},
          { id:'posepanggung', name:'Pose Panggung', niche:'Model', url:'sample.arsipkreatif/posepanggung', img:__I[147],
            alt:'A model posing in a black and white studio photoshoot',
            desc:'A model portfolio with a photo book per style, measurements and runway experience data, and a list of agencies and fashion clients.',
            price:'$25',
            includes:['Photo book per style','Measurements & experience','Agency & client list','Complete portfolio admin panel'],
            versions:[
              {n:'Editorial Mono', c:['#F4F4F2','#171410','#5B6770'], note:'Editorial monochrome for magazine fashion models.'},
              {n:'Studio Color', c:['#FFFFFF','#B03A2E','#331511'], note:'Studio color for commercial and catalog models.'},
              {n:'Glam Night', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Night glam for event models and luxury campaigns.'}]},
          { id:'studiokolektif', name:'Studio Kolektif', niche:'Creative Studio', url:'sample.arsipkreatif/studiokolektif', img:__I[148],
            alt:'A creative studio team discussing around a laptop in an open office',
            desc:'A creative studio portfolio with combined work per service, team member profiles per skill, and studio client project case studies.',
            price:'$25',
            includes:['Work per studio service','Team member profiles','Client project case studies','Complete portfolio admin panel'],
            versions:[
              {n:'Bright Collective', c:['#FFFFFF','#D8542E','#171410'], note:'Bright and energetic for a young multi discipline studio.'},
              {n:'Studio Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Gallery monochrome so client work takes the stage.'},
              {n:'Warm Office', c:['#FBF5E9','#B98A4E','#33241A'], note:'Warm and friendly for a studio serving small businesses.'}]}
        ]
      };
      var DIDESIGNS = {
        id: [
          { id:'jawaklasik', name:'Jawa Klasik', niche:'Pernikahan Adat Jawa', url:'contoh.arsipkreatif/jawaklasik', img:__I[149],
            alt:'Pasangan pengantin adat Jawa berbusana beludru merah dan emas bergandengan tangan',
            desc:'Undangan pernikahan adat Jawa dengan ornamen ukiran dan batik, susunan prosesi adat per tahap, dan galeri foto pengantin adat.',
            price:'$20',
            includes:['Susunan prosesi adat Jawa','Galeri foto pengantin adat','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Beludru Marun', c:['#2A1215','#C9AE6E','#F3E4CE'], note:'Marun beludru dan emas untuk adat Jawa klasik.'},
              {n:'Batik Krem', c:['#FBF6EC','#8A5A2B','#2B1D12'], note:'Krem batik yang hangat untuk acara keluarga besar.'},
              {n:'Keraton Hijau', c:['#F0F7EE','#2F5D3A','#1E331F'], note:'Hijau keraton untuk pernikahan adat yang sakral.'}]},
          { id:'putihminimal', name:'Putih Minimal', niche:'Pernikahan Modern Minimalis', url:'contoh.arsipkreatif/putihminimal', img:__I[150],
            alt:'Pasangan pengantin modern berbusana putih dalam suasana minimalis terang',
            desc:'Undangan pernikahan modern minimalis dengan tipografi bersih dan ruang putih lega, cocok untuk pasangan yang suka tampilan sederhana dan elegan.',
            price:'$20',
            includes:['Tipografi bersih minimal','Satu halaman ringkas','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Putih Murni', c:['#FFFFFF','#171410','#B9B2A4'], note:'Putih murni tanpa ornamen untuk pasangan modern.'},
              {n:'Abu Lembut', c:['#F4F4F2','#5B6770','#1D2226'], note:'Abu lembut untuk resepsi kecil yang intim.'},
              {n:'Garis Hitam', c:['#FAFAF8','#12100C','#9A7B34'], note:'Garis hitam tegas dengan sentuhan emas tipis.'}]},
          { id:'senjapantai', name:'Senja Pantai', niche:'Pernikahan Pantai', url:'contoh.arsipkreatif/senjapantai', img:__I[151],
            alt:'Pengantin berciuman di pantai saat matahari terbenam',
            desc:'Undangan pernikahan pantai dengan suasana senja tepi laut, info dress code santai, dan panduan arah ke venue pantai untuk tamu luar kota.',
            price:'$20',
            includes:['Info venue pantai & arah','Dress code santai','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Senja Emas', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Senja emas untuk upacara tepi laut sore hari.'},
              {n:'Biru Ombak', c:['#EFF7FB','#2B7EA7','#14384A'], note:'Biru ombak segar untuk pesta pantai siang hari.'},
              {n:'Pasir Putih', c:['#FBF4E6','#C2A878','#3A2E1C'], note:'Pasir putih lembut untuk pernikahan resor.'}]},
          { id:'tamanmekar', name:'Taman Mekar', niche:'Pernikahan Taman', url:'contoh.arsipkreatif/tamanmekar', img:__I[152],
            alt:'Upacara pernikahan di taman di bawah lengkungan bunga yang rimbun',
            desc:'Undangan pernikahan taman dengan dekorasi bunga dan dedaunan, denah area acara outdoor, dan info parkir serta titik kumpul tamu.',
            price:'$20',
            includes:['Denah area taman','Info parkir & titik kumpul','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Daun Segar', c:['#F2F7EC','#5B8447','#24351A'], note:'Daun segar untuk taman yang rimbun dan asri.'},
              {n:'Bunga Pastel', c:['#FBF1EC','#C08A7E','#43302A'], note:'Bunga pastel untuk garden party yang romantis.'},
              {n:'Putih Taman', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Putih taman yang bersih untuk acara pagi hari.'}]},
          { id:'ballroomemas', name:'Ballroom Emas', niche:'Pernikahan Mewah', url:'contoh.arsipkreatif/ballroomemas', img:__I[153],
            alt:'Ballroom pernikahan mewah dengan lampu gantung kristal dan meja panjang berkursi emas',
            desc:'Undangan pernikahan mewah di ballroom hotel dengan detail emas dan kristal, daftar hiburan malam resepsi, dan info valet serta dress code formal.',
            price:'$25',
            includes:['Detail resepsi ballroom','Dress code formal','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Emas Kristal', c:['#14110C','#C9AE6E','#EFE8D8'], note:'Emas kristal untuk ballroom hotel bintang lima.'},
              {n:'Marmer Putih', c:['#FAFAF8','#8C8578','#1D1A15'], note:'Marmer putih untuk resepsi mewah yang terang.'},
              {n:'Malam Gala', c:['#171410','#8C3A46','#F3E4CE'], note:'Malam gala burgundy untuk resepsi besar.'}]},
          { id:'akadberkah', name:'Akad Berkah', niche:'Pernikahan Islami', url:'contoh.arsipkreatif/akadberkah', img:__I[154],
            alt:'Pasangan pengantin muslim berpelukan di luar ruang dengan busana putih sopan',
            desc:'Undangan pernikahan islami dengan kutipan ayat dan doa, susunan akad dan walimah yang runtut, dan pengingat adab untuk tamu.',
            price:'$20',
            includes:['Susunan akad & walimah','Kutipan ayat & doa','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Putih Berkah', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih bersih dan toska untuk akad yang khidmat.'},
              {n:'Krem Doa', c:['#FBF6EC','#B09268','#33291C'], note:'Krem hangat untuk walimah keluarga besar.'},
              {n:'Hijau Zamrud', c:['#F0F7EE','#2F5D3A','#1E331F'], note:'Zamrud tenang untuk pernikahan islami modern.'}]},
          { id:'ulosbatak', name:'Ulos Batak', niche:'Pernikahan Batak', url:'contoh.arsipkreatif/ulosbatak', img:__I[155],
            alt:'Pasangan pengantin Batak berbusana ulos merah dan emas di depan dekorasi daun kering',
            desc:'Undangan pernikahan adat Batak dengan motif ulos merah emas, susunan acara adat dan pemberkatan, dan perkenalan kedua keluarga besar.',
            price:'$20',
            includes:['Susunan acara adat Batak','Perkenalan keluarga besar','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Ulos Merah', c:['#2A1215','#C0392B','#F3E4CE'], note:'Merah ulos yang berani untuk adat Batak Toba.'},
              {n:'Emas Adat', c:['#171410','#C9AE6E','#EFE8D8'], note:'Emas adat untuk resepsi Batak yang meriah.'},
              {n:'Tenun Krem', c:['#FBF5E9','#A85B3A','#2E1C12'], note:'Krem tenun untuk acara adat yang lebih santai.'}]},
          { id:'sigersunda', name:'Siger Sunda', niche:'Pernikahan Sunda', url:'contoh.arsipkreatif/sigersunda', img:__I[156],
            alt:'Pengantin wanita Sunda memakai siger emas dan busana putih berhias',
            desc:'Undangan pernikahan adat Sunda dengan siger dan melati, susunan sungkeman dan saweran, dan galeri foto pengantin adat Sunda.',
            price:'$20',
            includes:['Susunan adat Sunda','Galeri pengantin adat','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Siger Emas', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Emas siger klasik untuk pengantin Sunda.'},
              {n:'Melati Putih', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Putih melati yang anggun untuk akad pagi hari.'},
              {n:'Perak Anggun', c:['#F4F4F2','#7A8699','#1D2733'], note:'Perak anggun untuk adat Sunda modern.'}]},
          { id:'dewatabali', name:'Dewata Bali', niche:'Pernikahan Bali', url:'contoh.arsipkreatif/dewatabali', img:__I[157],
            alt:'Pasangan berbusana adat Bali dalam upacara pernikahan tradisional di luar ruang',
            desc:'Undangan pernikahan adat Bali dengan ornamen ukiran dan bunga kamboja, susunan upacara per tahap, dan info sesajen serta dress code tamu.',
            price:'$20',
            includes:['Susunan upacara Bali','Info dress code tamu','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Kamboja Emas', c:['#FAF3E8','#B8860B','#3A2A10'], note:'Emas kamboja untuk upacara Bali yang sakral.'},
              {n:'Ukiran Batu', c:['#F2F2F0','#54626E','#1B2229'], note:'Batu ukiran untuk pernikahan di pura dan taman.'},
              {n:'Tropis Cerah', c:['#EFF8F6','#2E8C7D','#17322E'], note:'Tropis cerah untuk pernikahan Bali di resor.'}]},
          { id:'pestaceria', name:'Pesta Ceria', niche:'Ulang Tahun Anak', url:'contoh.arsipkreatif/pestaceria', img:__I[158],
            alt:'Anak anak melompat gembira memegang balon warna warni di pesta ulang tahun',
            desc:'Undangan ulang tahun anak dengan warna cerah dan balon, susunan games dan tiup lilin, dan RSVP untuk orang tua yang mendampingi.',
            price:'$20',
            includes:['Susunan games & acara','Tema warna ceria','RSVP pendamping','Panel admin undangan lengkap'],
            versions:[
              {n:'Balon Warna', c:['#FFF6EC','#E4572E','#2B2118'], note:'Balon warna warni untuk pesta anak yang meriah.'},
              {n:'Pastel Lucu', c:['#FBF1EC','#C08A7E','#43302A'], note:'Pastel lucu untuk ulang tahun balita.'},
              {n:'Biru Langit', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Biru langit untuk tema pesawat dan luar angkasa.'}]},
          { id:'dinnertigapuluh', name:'Dinner Tiga Puluh', niche:'Ulang Tahun Dewasa', url:'contoh.arsipkreatif/dinnertigapuluh', img:__I[159],
            alt:'Teman teman bersulang di meja makan malam ulang tahun yang elegan',
            desc:'Undangan ulang tahun dewasa bergaya makan malam elegan dengan dress code rapi, daftar menu malam itu, dan galeri foto perjalanan usia.',
            price:'$20',
            includes:['Tema makan malam elegan','Dress code rapi','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Malam Emas', c:['#171410','#C9AE6E','#EFE8D8'], note:'Emas malam untuk ulang tahun milestone 30 dan 40.'},
              {n:'Anggur Merah', c:['#2A1215','#8C3A46','#F3E4CE'], note:'Merah anggur untuk dinner intim bersama sahabat.'},
              {n:'Terang Santai', c:['#FFFFFF','#2E8C7D','#17322E'], note:'Terang santai untuk ulang tahun di kafe dan taman.'}]},
          { id:'aqiqahsyukur', name:'Aqiqah Syukur', niche:'Tasyakuran Aqiqah', url:'contoh.arsipkreatif/aqiqahsyukur', img:__I[160],
            alt:'Orang tua menggendong bayi di depan dekorasi tasyakuran aqiqah',
            desc:'Undangan tasyakuran aqiqah dengan profil bayi dan arti nama, susunan acara doa dan cukur rambut, dan info lokasi untuk keluarga besar.',
            price:'$20',
            includes:['Profil bayi & arti nama','Susunan acara aqiqah','RSVP keluarga','Panel admin undangan lengkap'],
            versions:[
              {n:'Biru Bayi', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Biru lembut untuk aqiqah bayi laki laki.'},
              {n:'Merah Muda', c:['#FBF1EC','#C08A7E','#43302A'], note:'Merah muda lembut untuk aqiqah bayi perempuan.'},
              {n:'Krem Syukur', c:['#FBF6EC','#B09268','#33291C'], note:'Krem syukur yang netral untuk keluarga besar.'}]},
          { id:'khitanberkah', name:'Khitan Berkah', niche:'Khitanan', url:'contoh.arsipkreatif/khitanberkah', img:__I[161],
            alt:'Anak laki laki berbusana adat krem dan songkok emas untuk acara khitanan',
            desc:'Undangan khitanan dengan profil anak dan susunan acara syukuran, galeri foto keluarga, dan doa bersama untuk tamu yang hadir.',
            price:'$20',
            includes:['Profil anak & keluarga','Susunan acara syukuran','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Songkok Emas', c:['#FBF5E9','#C29A3B','#2E2410'], note:'Emas songkok untuk khitanan yang berkesan.'},
              {n:'Hijau Berkah', c:['#F0F7EE','#3E7A45','#1E331F'], note:'Hijau berkah untuk syukuran keluarga muslim.'},
              {n:'Biru Berani', c:['#EFF6FB','#3E7CB1','#17334A'], note:'Biru berani untuk anak yang pemberani.'}]},
          { id:'wisudabangga', name:'Wisuda Bangga', niche:'Wisuda', url:'contoh.arsipkreatif/wisudabangga', img:__I[162],
            alt:'Lulusan bertoga merayakan kelulusan dengan tangan terangkat',
            desc:'Undangan syukuran wisuda dengan profil lulusan dan kampus, jadwal sesi foto keluarga, dan lokasi acara syukuran setelah prosesi wisuda.',
            price:'$20',
            includes:['Profil lulusan & kampus','Jadwal sesi foto','RSVP keluarga','Panel admin undangan lengkap'],
            versions:[
              {n:'Toga Emas', c:['#171410','#C9AE6E','#EFE8D8'], note:'Emas toga untuk syukuran wisuda yang membanggakan.'},
              {n:'Kampus Biru', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru kampus untuk lulusan sarjana dan magister.'},
              {n:'Putih Bersih', c:['#FFFFFF','#8C8578','#1D1A15'], note:'Putih bersih untuk syukuran wisuda sederhana.'}]},
          { id:'lamaranmanis', name:'Lamaran Manis', niche:'Tunangan', url:'contoh.arsipkreatif/lamaranmanis', img:__I[163],
            alt:'Tangan pria memasangkan cincin tunangan ke jari pasangannya di kafe',
            desc:'Undangan tunangan dan lamaran dengan cerita singkat perjalanan pasangan, susunan acara tukar cincin, dan galeri foto prewedding ringan.',
            price:'$20',
            includes:['Cerita pasangan','Susunan acara lamaran','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Cincin Emas', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Emas klasik untuk lamaran keluarga yang hangat.'},
              {n:'Mawar Lembut', c:['#FBF1EC','#C08A7E','#43302A'], note:'Mawar lembut untuk tunangan romantis di taman.'},
              {n:'Kafe Hangat', c:['#F7EFE3','#B07B4F','#33261B'], note:'Hangat kafe untuk lamaran intim dua keluarga.'}]},
          { id:'sambutbuahhati', name:'Sambut Buah Hati', niche:'Baby Shower', url:'contoh.arsipkreatif/sambutbuahhati', img:__I[164],
            alt:'Dekorasi baby shower pastel dengan lengkungan balon dan meja kue',
            desc:'Undangan baby shower dengan palet pastel dan balon, daftar kebutuhan bayi untuk inspirasi kado, dan games ringan untuk tamu.',
            price:'$20',
            includes:['Daftar inspirasi kado','Games baby shower','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Pastel Balon', c:['#FBF1EC','#C08A7E','#43302A'], note:'Pastel balon untuk baby shower yang manis.'},
              {n:'Biru Mendung', c:['#EFF6FB','#7E97A8','#22303C'], note:'Biru mendung lembut untuk calon bayi laki laki.'},
              {n:'Krem Netral', c:['#FBF8F1','#B09268','#33291C'], note:'Krem netral untuk kejutan jenis kelamin.'}]},
          { id:'rustiksenja', name:'Rustik Senja', niche:'Pernikahan Outdoor Rustik', url:'contoh.arsipkreatif/rustiksenja', img:__I[165],
            alt:'Venue pernikahan rustik di depan lumbung kayu dengan lampu gantung saat senja',
            desc:'Undangan pernikahan outdoor rustik dengan kayu dan lampu gantung, info jalur menuju venue pedesaan, dan dress code kasual rapi untuk tamu.',
            price:'$20',
            includes:['Info venue pedesaan','Dress code kasual rapi','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Kayu Lumbung', c:['#FAF3EA','#A9743F','#33241A'], note:'Kayu lumbung untuk pernikahan desa yang hangat.'},
              {n:'Lampu Senja', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Lampu senja untuk resepsi malam di halaman.'},
              {n:'Jerami Krem', c:['#FBF5E9','#C2A878','#3A2E1C'], note:'Krem jerami untuk pesta kebun yang santai.'}]},
          { id:'malamelegan', name:'Malam Elegan', niche:'Pernikahan Elegan Gelap', url:'contoh.arsipkreatif/malamelegan', img:__I[166],
            alt:'Pasangan pengantin berbusana gelap berpose intim dengan latar hitam dramatis',
            desc:'Undangan pernikahan elegan gelap dengan palet hitam dan burgundy, suasana malam yang dramatis, dan dress code formal gelap untuk tamu.',
            price:'$20',
            includes:['Palet malam dramatis','Dress code formal gelap','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Hitam Burgundy', c:['#12100C','#8C3A46','#EFE8D8'], note:'Hitam burgundy untuk malam yang dramatis dan mewah.'},
              {n:'Emas Malam', c:['#171410','#C9AE6E','#EFE8D8'], note:'Emas malam untuk gala dinner pernikahan.'},
              {n:'Beludru Abu', c:['#1B2126','#7A8699','#E8EEF4'], note:'Abu beludru untuk resepsi malam yang modern.'}]},
          { id:'floralromantis', name:'Floral Romantis', niche:'Pernikahan Floral', url:'contoh.arsipkreatif/floralromantis', img:__I[167],
            alt:'Pengantin berciuman di bawah lengkungan bunga mawar merah muda yang lebat',
            desc:'Undangan pernikahan floral dengan lengkungan bunga mawar dan peony, galeri foto di taman bunga, dan palet pastel yang romantis.',
            price:'$20',
            includes:['Tema bunga mawar & peony','Galeri taman bunga','RSVP & buku ucapan','Panel admin undangan lengkap'],
            versions:[
              {n:'Mawar Merah Muda', c:['#FBF1EC','#C08A7E','#43302A'], note:'Mawar merah muda untuk pernikahan yang romantis.'},
              {n:'Peony Putih', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Peony putih untuk taman bunga yang terang.'},
              {n:'Lavender Lembut', c:['#F4F1FA','#8A7BB8','#2E2440'], note:'Lavender lembut untuk pernikahan musim semi.'}]}
        ],
        en: [
          { id:'jawaklasik', name:'Jawa Klasik', niche:'Javanese Traditional Wedding', url:'sample.arsipkreatif/jawaklasik', img:__I[149],
            alt:'A Javanese traditional wedding couple in maroon velvet and gold attire holding hands',
            desc:'A Javanese traditional wedding invitation with carved and batik ornaments, the traditional procession rundown per stage, and a traditional couple photo gallery.',
            price:'$20',
            includes:['Javanese procession rundown','Traditional couple gallery','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Maroon Velvet', c:['#2A1215','#C9AE6E','#F3E4CE'], note:'Maroon velvet and gold for a classic Javanese wedding.'},
              {n:'Batik Cream', c:['#FBF6EC','#8A5A2B','#2B1D12'], note:'Warm batik cream for a big family celebration.'},
              {n:'Palace Green', c:['#F0F7EE','#2F5D3A','#1E331F'], note:'Palace green for a sacred traditional wedding.'}]},
          { id:'putihminimal', name:'Putih Minimal', niche:'Modern Minimalist Wedding', url:'sample.arsipkreatif/putihminimal', img:__I[150],
            alt:'A modern wedding couple in white attire in a bright minimalist setting',
            desc:'A modern minimalist wedding invitation with clean typography and generous white space, perfect for couples who love a simple and elegant look.',
            price:'$20',
            includes:['Clean minimal typography','Compact one page layout','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Pure White', c:['#FFFFFF','#171410','#B9B2A4'], note:'Pure white with no ornaments for modern couples.'},
              {n:'Soft Gray', c:['#F4F4F2','#5B6770','#1D2226'], note:'Soft gray for a small intimate reception.'},
              {n:'Black Line', c:['#FAFAF8','#12100C','#9A7B34'], note:'Firm black lines with a thin gold touch.'}]},
          { id:'senjapantai', name:'Senja Pantai', niche:'Beach Wedding', url:'sample.arsipkreatif/senjapantai', img:__I[151],
            alt:'A bride and groom kissing on a beach at sunset',
            desc:'A beach wedding invitation with a seaside sunset mood, relaxed dress code information, and directions to the beach venue for out of town guests.',
            price:'$20',
            includes:['Beach venue info & directions','Relaxed dress code','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Golden Dusk', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Golden dusk for a late afternoon beach ceremony.'},
              {n:'Wave Blue', c:['#EFF7FB','#2B7EA7','#14384A'], note:'Fresh wave blue for a daytime beach party.'},
              {n:'White Sand', c:['#FBF4E6','#C2A878','#3A2E1C'], note:'Soft white sand for a resort wedding.'}]},
          { id:'tamanmekar', name:'Taman Mekar', niche:'Garden Wedding', url:'sample.arsipkreatif/tamanmekar', img:__I[152],
            alt:'A garden wedding ceremony under a lush floral archway',
            desc:'A garden wedding invitation with flower and foliage decoration, an outdoor venue area map, and parking plus guest gathering point information.',
            price:'$20',
            includes:['Garden area map','Parking & gathering point info','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Fresh Leaf', c:['#F2F7EC','#5B8447','#24351A'], note:'Fresh leaves for a lush green garden.'},
              {n:'Pastel Bloom', c:['#FBF1EC','#C08A7E','#43302A'], note:'Pastel blooms for a romantic garden party.'},
              {n:'Garden White', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Clean garden white for a morning event.'}]},
          { id:'ballroomemas', name:'Ballroom Emas', niche:'Luxury Wedding', url:'sample.arsipkreatif/ballroomemas', img:__I[153],
            alt:'A luxury wedding ballroom with crystal chandeliers and long tables with gold chairs',
            desc:'A luxury hotel ballroom wedding invitation with gold and crystal details, a reception night entertainment list, and valet plus formal dress code information.',
            price:'$25',
            includes:['Ballroom reception details','Formal dress code','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Crystal Gold', c:['#14110C','#C9AE6E','#EFE8D8'], note:'Crystal gold for a five star hotel ballroom.'},
              {n:'Marble White', c:['#FAFAF8','#8C8578','#1D1A15'], note:'Marble white for a bright luxury reception.'},
              {n:'Gala Night', c:['#171410','#8C3A46','#F3E4CE'], note:'Burgundy gala night for a grand reception.'}]},
          { id:'akadberkah', name:'Akad Berkah', niche:'Islamic Wedding', url:'sample.arsipkreatif/akadberkah', img:__I[154],
            alt:'A muslim wedding couple embracing outdoors in modest white attire',
            desc:'An Islamic wedding invitation with verse and prayer quotes, an orderly akad and walimah rundown, and gentle etiquette reminders for guests.',
            price:'$20',
            includes:['Akad & walimah rundown','Verse & prayer quotes','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Blessed White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean white and teal for a solemn akad.'},
              {n:'Prayer Cream', c:['#FBF6EC','#B09268','#33291C'], note:'Warm cream for a big family walimah.'},
              {n:'Emerald Green', c:['#F0F7EE','#2F5D3A','#1E331F'], note:'Calm emerald for a modern Islamic wedding.'}]},
          { id:'ulosbatak', name:'Ulos Batak', niche:'Batak Wedding', url:'sample.arsipkreatif/ulosbatak', img:__I[155],
            alt:'A Batak wedding couple in red and gold ulos attire in front of dried leaf decoration',
            desc:'A Batak traditional wedding invitation with red and gold ulos motifs, the traditional ceremony and blessing rundown, and introductions of both extended families.',
            price:'$20',
            includes:['Batak ceremony rundown','Extended family introductions','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Red Ulos', c:['#2A1215','#C0392B','#F3E4CE'], note:'Bold ulos red for a Toba Batak wedding.'},
              {n:'Traditional Gold', c:['#171410','#C9AE6E','#EFE8D8'], note:'Traditional gold for a festive Batak reception.'},
              {n:'Woven Cream', c:['#FBF5E9','#A85B3A','#2E1C12'], note:'Woven cream for a more relaxed traditional event.'}]},
          { id:'sigersunda', name:'Siger Sunda', niche:'Sundanese Wedding', url:'sample.arsipkreatif/sigersunda', img:__I[156],
            alt:'A Sundanese bride wearing a gold siger and an embellished white outfit',
            desc:'A Sundanese traditional wedding invitation with siger and jasmine details, the sungkeman and saweran rundown, and a Sundanese traditional couple photo gallery.',
            price:'$20',
            includes:['Sundanese ceremony rundown','Traditional couple gallery','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Gold Siger', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Classic siger gold for a Sundanese bride.'},
              {n:'Jasmine White', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Graceful jasmine white for a morning akad.'},
              {n:'Elegant Silver', c:['#F4F4F2','#7A8699','#1D2733'], note:'Elegant silver for a modern Sundanese wedding.'}]},
          { id:'dewatabali', name:'Dewata Bali', niche:'Balinese Wedding', url:'sample.arsipkreatif/dewatabali', img:__I[157],
            alt:'A couple in Balinese traditional attire during an outdoor wedding ceremony',
            desc:'A Balinese traditional wedding invitation with carved ornaments and frangipani flowers, the ceremony rundown per stage, and offering plus guest dress code information.',
            price:'$20',
            includes:['Balinese ceremony rundown','Guest dress code info','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Frangipani Gold', c:['#FAF3E8','#B8860B','#3A2A10'], note:'Frangipani gold for a sacred Balinese ceremony.'},
              {n:'Carved Stone', c:['#F2F2F0','#54626E','#1B2229'], note:'Carved stone for a temple and garden wedding.'},
              {n:'Bright Tropical', c:['#EFF8F6','#2E8C7D','#17322E'], note:'Bright tropical for a Balinese resort wedding.'}]},
          { id:'pestaceria', name:'Pesta Ceria', niche:'Kids Birthday', url:'sample.arsipkreatif/pestaceria', img:__I[158],
            alt:'Children jumping joyfully holding colorful balloons at a birthday party',
            desc:'A kids birthday invitation with bright colors and balloons, a games and candle blowing rundown, and RSVP for accompanying parents.',
            price:'$20',
            includes:['Games & event rundown','Cheerful color theme','Companion RSVP','Complete invitation admin panel'],
            versions:[
              {n:'Color Balloons', c:['#FFF6EC','#E4572E','#2B2118'], note:'Colorful balloons for a lively kids party.'},
              {n:'Cute Pastel', c:['#FBF1EC','#C08A7E','#43302A'], note:'Cute pastels for a toddler birthday.'},
              {n:'Sky Blue', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Sky blue for plane and space themes.'}]},
          { id:'dinnertigapuluh', name:'Dinner Tiga Puluh', niche:'Adult Birthday', url:'sample.arsipkreatif/dinnertigapuluh', img:__I[159],
            alt:'Friends toasting at an elegant birthday dinner table',
            desc:'An adult birthday invitation in an elegant dinner style with a neat dress code, the dinner menu of the night, and a life journey photo gallery.',
            price:'$20',
            includes:['Elegant dinner theme','Neat dress code','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Golden Night', c:['#171410','#C9AE6E','#EFE8D8'], note:'Golden night for milestone 30th and 40th birthdays.'},
              {n:'Wine Red', c:['#2A1215','#8C3A46','#F3E4CE'], note:'Wine red for an intimate dinner with close friends.'},
              {n:'Relaxed Light', c:['#FFFFFF','#2E8C7D','#17322E'], note:'Relaxed light for a cafe or garden birthday.'}]},
          { id:'aqiqahsyukur', name:'Aqiqah Syukur', niche:'Aqiqah Thanksgiving', url:'sample.arsipkreatif/aqiqahsyukur', img:__I[160],
            alt:'Parents holding their baby in front of an aqiqah thanksgiving decoration',
            desc:'An aqiqah thanksgiving invitation with the baby profile and name meaning, a prayer and hair cutting rundown, and venue information for the extended family.',
            price:'$20',
            includes:['Baby profile & name meaning','Aqiqah event rundown','Family RSVP','Complete invitation admin panel'],
            versions:[
              {n:'Baby Blue', c:['#EFF6FB','#5B8DD9','#1E3350'], note:'Soft blue for a baby boy aqiqah.'},
              {n:'Soft Pink', c:['#FBF1EC','#C08A7E','#43302A'], note:'Soft pink for a baby girl aqiqah.'},
              {n:'Grateful Cream', c:['#FBF6EC','#B09268','#33291C'], note:'Neutral grateful cream for the extended family.'}]},
          { id:'khitanberkah', name:'Khitan Berkah', niche:'Circumcision Celebration', url:'sample.arsipkreatif/khitanberkah', img:__I[161],
            alt:'A young boy in cream traditional attire and a gold songkok for a khitanan celebration',
            desc:'A khitanan invitation with the child profile and thanksgiving rundown, a family photo gallery, and a shared prayer for attending guests.',
            price:'$20',
            includes:['Child & family profile','Thanksgiving rundown','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Gold Songkok', c:['#FBF5E9','#C29A3B','#2E2410'], note:'Songkok gold for a memorable khitanan.'},
              {n:'Blessed Green', c:['#F0F7EE','#3E7A45','#1E331F'], note:'Blessed green for a muslim family thanksgiving.'},
              {n:'Brave Blue', c:['#EFF6FB','#3E7CB1','#17334A'], note:'Brave blue for a brave young boy.'}]},
          { id:'wisudabangga', name:'Wisuda Bangga', niche:'Graduation', url:'sample.arsipkreatif/wisudabangga', img:__I[162],
            alt:'A graduate in a cap and gown celebrating with raised arms',
            desc:'A graduation thanksgiving invitation with the graduate and campus profile, a family photo session schedule, and the thanksgiving venue after the graduation ceremony.',
            price:'$20',
            includes:['Graduate & campus profile','Photo session schedule','Family RSVP','Complete invitation admin panel'],
            versions:[
              {n:'Gown Gold', c:['#171410','#C9AE6E','#EFE8D8'], note:'Gown gold for a proud graduation thanksgiving.'},
              {n:'Campus Blue', c:['#EFF6FB','#2456A6','#12233C'], note:'Campus blue for bachelor and master graduates.'},
              {n:'Clean White', c:['#FFFFFF','#8C8578','#1D1A15'], note:'Clean white for a simple graduation thanksgiving.'}]},
          { id:'lamaranmanis', name:'Lamaran Manis', niche:'Engagement', url:'sample.arsipkreatif/lamaranmanis', img:__I[163],
            alt:'A man placing an engagement ring on his partner finger at a cafe',
            desc:'An engagement invitation with a short story of the couple journey, a ring exchange rundown, and a light prewedding photo gallery.',
            price:'$20',
            includes:['Couple story','Engagement rundown','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Ring Gold', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Classic gold for a warm family engagement.'},
              {n:'Soft Rose', c:['#FBF1EC','#C08A7E','#43302A'], note:'Soft rose for a romantic garden engagement.'},
              {n:'Warm Cafe', c:['#F7EFE3','#B07B4F','#33261B'], note:'Warm cafe for an intimate two family engagement.'}]},
          { id:'sambutbuahhati', name:'Sambut Buah Hati', niche:'Baby Shower', url:'sample.arsipkreatif/sambutbuahhati', img:__I[164],
            alt:'A pastel baby shower decoration with a balloon arch and a cake table',
            desc:'A baby shower invitation with a pastel palette and balloons, a baby needs list for gift inspiration, and light games for guests.',
            price:'$20',
            includes:['Gift inspiration list','Baby shower games','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Balloon Pastel', c:['#FBF1EC','#C08A7E','#43302A'], note:'Balloon pastels for a sweet baby shower.'},
              {n:'Cloud Blue', c:['#EFF6FB','#7E97A8','#22303C'], note:'Soft cloud blue for a baby boy on the way.'},
              {n:'Neutral Cream', c:['#FBF8F1','#B09268','#33291C'], note:'Neutral cream for a gender reveal surprise.'}]},
          { id:'rustiksenja', name:'Rustik Senja', niche:'Rustic Outdoor Wedding', url:'sample.arsipkreatif/rustiksenja', img:__I[165],
            alt:'A rustic wedding venue in front of a wooden barn with string lights at dusk',
            desc:'A rustic outdoor wedding invitation with wood and string lights, route information to the countryside venue, and a neat casual dress code for guests.',
            price:'$20',
            includes:['Countryside venue info','Neat casual dress code','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Barn Wood', c:['#FAF3EA','#A9743F','#33241A'], note:'Barn wood for a warm village wedding.'},
              {n:'Dusk Lights', c:['#1D1410','#D08A3E','#F3E4CE'], note:'Dusk lights for an evening yard reception.'},
              {n:'Hay Cream', c:['#FBF5E9','#C2A878','#3A2E1C'], note:'Hay cream for a relaxed garden party.'}]},
          { id:'malamelegan', name:'Malam Elegan', niche:'Dark Elegant Wedding', url:'sample.arsipkreatif/malamelegan', img:__I[166],
            alt:'A wedding couple in dark attire posing intimately against a dramatic black background',
            desc:'A dark elegant wedding invitation with a black and burgundy palette, a dramatic night mood, and a dark formal dress code for guests.',
            price:'$20',
            includes:['Dramatic night palette','Dark formal dress code','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Black Burgundy', c:['#12100C','#8C3A46','#EFE8D8'], note:'Black burgundy for a dramatic luxurious night.'},
              {n:'Night Gold', c:['#171410','#C9AE6E','#EFE8D8'], note:'Night gold for a wedding gala dinner.'},
              {n:'Velvet Gray', c:['#1B2126','#7A8699','#E8EEF4'], note:'Velvet gray for a modern night reception.'}]},
          { id:'floralromantis', name:'Floral Romantis', niche:'Floral Wedding', url:'sample.arsipkreatif/floralromantis', img:__I[167],
            alt:'A bride and groom kissing under a lush pink rose floral arch',
            desc:'A floral wedding invitation with rose and peony arches, a flower garden photo gallery, and a romantic pastel palette.',
            price:'$20',
            includes:['Rose & peony flower theme','Flower garden gallery','RSVP & guest wishes','Complete invitation admin panel'],
            versions:[
              {n:'Pink Rose', c:['#FBF1EC','#C08A7E','#43302A'], note:'Pink roses for a romantic wedding.'},
              {n:'White Peony', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'White peonies for a bright flower garden.'},
              {n:'Soft Lavender', c:['#F4F1FA','#8A7BB8','#2E2440'], note:'Soft lavender for a spring wedding.'}]}
        ]
      };
      /* ---------- Koleksi Website Dashboard: 19 desain baru (desain no. 1 = produk dashboard di katalog) ---------- */
      var DBDESIGNS = {
        id: [
          { id:'analispro', name:'AnalisPro', niche:'Analitik Penjualan', url:'contoh.arsipkreatif/analispro', img:__I[168],
            alt:'Laptop menampilkan dashboard analitik penjualan dengan grafik saat rapat tim bisnis',
            desc:'Dashboard analitik penjualan dengan KPI omzet, funnel konversi, dan peringkat produk terlaris untuk tim sales dan manajer.',
            price:'$45',
            includes:['KPI omzet, konversi, dan nilai transaksi rata rata','Funnel penjualan dan peringkat produk terlaris','Laporan per wilayah dan per kanal penjualan','Ekspor laporan penjualan CSV dan PDF'],
            versions:[
              {n:'Biru Data', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Biru tenang berbasis data untuk tim penjualan korporat.'},
              {n:'Putih Bersih', c:['#FFFFFF','#D8542E','#1D3A2A'], note:'Putih terang dengan aksen oranye untuk membaca angka dengan cepat.'},
              {n:'Gelap Monitor', c:['#10151D','#38BDF8','#E6EDF3'], note:'Gelap kontras tinggi untuk ruang monitoring penjualan.'}]},
          { id:'relasiku', name:'RelasiKu', niche:'CRM & Hubungan Pelanggan', url:'contoh.arsipkreatif/relasiku', img:__I[169],
            alt:'Tim layanan pelanggan bekerja dengan laptop di kantor modern',
            desc:'Panel CRM untuk mengelola prospek, pipeline deal, dan riwayat interaksi pelanggan dalam satu tempat yang rapi.',
            price:'$45',
            includes:['Pipeline deal seret dan letakkan per tahap','Database kontak dan perusahaan pelanggan','Riwayat interaksi: email, telepon, dan pertemuan','Pengingat tindak lanjut dan tugas tim sales'],
            versions:[
              {n:'Teal Ramah', c:['#EDF7F5','#1F7A6D','#14302B'], note:'Hijau teal yang ramah untuk tim yang menghadap pelanggan setiap hari.'},
              {n:'Ungu Lembut', c:['#F4F1FA','#6C4AB0','#241B38'], note:'Sentuhan ungu lembut untuk CRM startup dan agensi.'},
              {n:'Netral Profesional', c:['#F3EFE6','#9A7B34','#171410'], note:'Netral kuningan yang aman untuk tim sales B2B.'}]},
          { id:'niagapanel', name:'NiagaPanel', niche:'Admin E-Commerce', url:'contoh.arsipkreatif/niagapanel', img:__I[170],
            alt:'Pekerja gudang mengemas pesanan toko online ke dalam kardus',
            desc:'Panel admin toko online lengkap: pesanan, produk, stok, dan pengiriman untuk pemilik toko dan tim operasional.',
            price:'$45',
            includes:['Pesanan masuk dengan status dan label pengiriman','Produk, varian, dan stok per gudang','Kurir, resi, dan pelacakan pengiriman','Laporan penjualan dan produk terlaris'],
            versions:[
              {n:'Oranye Niaga', c:['#FFF6EC','#D8542E','#3A2318'], note:'Oranye energik ala marketplace untuk operasional toko yang cepat.'},
              {n:'Hijau Toko', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Hijau segar untuk toko kebutuhan harian dan sembako.'},
              {n:'Abu Rapi', c:['#F4F4F2','#4A4A44','#1D1A15'], note:'Abu netral yang rapi untuk admin toko multi cabang.'}]},
          { id:'proyekta', name:'Proyekta', niche:'Manajemen Proyek', url:'contoh.arsipkreatif/proyekta', img:__I[171],
            alt:'Tim proyek berdiskusi di depan papan kanban berisi catatan tempel',
            desc:'Dashboard manajemen proyek dengan papan kanban, linimasa, dan beban kerja tim untuk agensi dan tim produk.',
            price:'$45',
            includes:['Papan kanban per proyek dan per tahap','Linimasa dan tenggat dengan pengingat','Beban kerja dan kapasitas per anggota tim','Komentar, lampiran, dan riwayat perubahan tugas'],
            versions:[
              {n:'Indigo Fokus', c:['#EEF0FA','#4A5AA8','#1B2036'], note:'Biru keunguan yang fokus untuk tim produk digital.'},
              {n:'Kertas Cerah', c:['#FBF8F1','#C2703D','#33261B'], note:'Hangat seperti kertas untuk studio kreatif dan agensi.'},
              {n:'Mono Tugas', c:['#FFFFFF','#171410','#8C8578'], note:'Monokrom tegas agar status tugas yang jadi bintang.'}]},
          { id:'aruskas', name:'ArusKas', niche:'Keuangan & Akuntansi', url:'contoh.arsipkreatif/aruskas', img:__I[172],
            alt:'Meja kerja keuangan dengan kalkulator, dokumen, dan laptop',
            desc:'Panel keuangan untuk memantau arus kas, invoice, dan laporan laba rugi usaha kecil sampai menengah.',
            price:'$50',
            includes:['Arus kas masuk dan keluar per periode','Invoice dan status pembayaran klien','Kategori pengeluaran dan anggaran per pos','Laporan laba rugi dan ekspor akuntansi'],
            versions:[
              {n:'Hijau Uang', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Hijau keuangan yang tepercaya untuk pemilik usaha.'},
              {n:'Navy Akuntan', c:['#EEF2F7','#2C4A73','#16222F'], note:'Biru navy formal untuk firma akuntansi dan konsultan pajak.'},
              {n:'Krem Buku', c:['#FAF6EE','#9A7B34','#33291A'], note:'Krem seperti buku besar untuk usaha keluarga dan UMKM.'}]},
          { id:'otakai', name:'OtakAI', niche:'Konsol AI & Machine Learning', url:'contoh.arsipkreatif/otakai', img:__I[173],
            alt:'Ilustrasi robot dan teknologi kecerdasan buatan yang futuristik',
            desc:'Konsol pemantauan model AI: penggunaan token, biaya inferensi, dan kualitas jawaban untuk tim produk AI.',
            price:'$50',
            includes:['Penggunaan token dan biaya per model','Latensi dan tingkat error per endpoint','Evaluasi kualitas jawaban dan umpan balik pengguna','Kuota, batas pemakaian, dan peringatan biaya'],
            versions:[
              {n:'Neon Gelap', c:['#0D1117','#22D3EE','#E6EDF3'], note:'Gelap dengan aksen sian untuk konsol developer AI.'},
              {n:'Violet Lab', c:['#F3F0FA','#7A4FD0','#241640'], note:'Ungu laboratorium untuk tim riset dan eksperimen model.'},
              {n:'Putih Riset', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Putih bersih untuk laporan riset yang dibagikan ke manajemen.'}]},
          { id:'galerinft', name:'GaleriNFT', niche:'NFT & Koleksi Digital', url:'contoh.arsipkreatif/galerinft', img:__I[174],
            alt:'Karya seni digital berwarna warni tampil di layar besar',
            desc:'Dashboard koleksi NFT dan aset digital: floor price, volume perdagangan, dan aktivitas dompet dalam satu panel.',
            price:'$50',
            includes:['Floor price dan volume per koleksi','Aktivitas mint, jual, dan transfer terbaru','Daftar dompet yang dipantau dan nilainya','Peringatan perubahan harga koleksi pilihan'],
            versions:[
              {n:'Hitam Galeri', c:['#0E0D12','#B48CE8','#EFEAF6'], note:'Hitam galeri agar karya digital yang jadi pusat perhatian.'},
              {n:'Magenta Pasar', c:['#160D18','#D6336C','#F6E8F0'], note:'Magenta berani untuk komunitas kolektor yang aktif.'},
              {n:'Grafit Kalem', c:['#17181C','#9AA3AD','#EDF0F2'], note:'Grafit kalem untuk analis pasar NFT yang serius.'}]},
          { id:'tiketku', name:'TiketKu', niche:'Help Desk & Tiket Dukungan', url:'contoh.arsipkreatif/tiketku', img:__I[175],
            alt:'Agen dukungan pelanggan memakai headset sambil tersenyum di pusat bantuan',
            desc:'Panel help desk untuk mengelola tiket dukungan, antrean agen, dan kepuasan pelanggan dalam satu layar.',
            price:'$40',
            includes:['Antrean tiket dengan prioritas dan status SLA','Penugasan tiket ke agen dan tim','Basis pengetahuan dan jawaban siap pakai','Skor kepuasan pelanggan per agen dan per topik'],
            versions:[
              {n:'Biru Bantuan', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Biru menenangkan untuk tim dukungan yang sibuk.'},
              {n:'Kuning Cepat', c:['#FFF9E8','#D9A514','#38300F'], note:'Kuning cerah untuk antrean tiket bervolume tinggi.'},
              {n:'Abu Layanan', c:['#F4F4F2','#5A5A52','#1D1A15'], note:'Abu layanan yang netral untuk help desk internal perusahaan.'}]},
          { id:'larispanel', name:'LarisPanel', niche:'Pipeline Penjualan B2B', url:'contoh.arsipkreatif/larispanel', img:__I[176],
            alt:'Tim penjualan rapat membahas grafik pertumbuhan di kantor',
            desc:'Dashboard pipeline penjualan B2B dengan nilai deal per tahap, aktivitas sales, dan target kuartal per wilayah.',
            price:'$45',
            includes:['Nilai pipeline per tahap dan per sales','Aktivitas kunjungan, telepon, dan demo produk','Target kuartal dan pencapaian per wilayah','Perkiraan penutupan deal bulan berjalan'],
            versions:[
              {n:'Emas Target', c:['#FBF6E9','#9A7B34','#33291A'], note:'Aksen emas untuk papan target tim penjualan premium.'},
              {n:'Merah Semangat', c:['#FDF0EC','#C2432B','#38160E'], note:'Merah membara untuk ruang perang penjualan akhir kuartal.'},
              {n:'Biru Wilayah', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Biru peta untuk penjualan multi wilayah dan cabang.'}]},
          { id:'kriptoku', name:'KriptoKu', niche:'Portofolio & Trading Crypto', url:'contoh.arsipkreatif/kriptoku', img:__I[177],
            alt:'Layar gelap menampilkan grafik perdagangan crypto dan bitcoin',
            desc:'Panel portofolio crypto pribadi: nilai aset, grafik harga, dan riwayat transaksi, tanpa alamat wallet asli di dalam contoh.',
            price:'$50',
            includes:['Nilai portofolio dan perubahan 24 jam','Grafik harga per aset dengan rentang waktu','Riwayat transaksi beli, jual, dan tukar','Daftar pantau aset dan peringatan harga contoh'],
            versions:[
              {n:'Terminal Gelap', c:['#0B0E13','#F0B90B','#E8EAED'], note:'Gelap ala terminal trading dengan aksen kuning.'},
              {n:'Hijau Grafik', c:['#0E1512','#2F9E6E','#E4F2E9'], note:'Hijau grafik untuk pembacaan tren yang cepat.'},
              {n:'Slate Kalem', c:['#131720','#7C8DA6','#E6EBF2'], note:'Slate kalem untuk investor jangka panjang yang tenang.'}]},
          { id:'rantaiku', name:'RantaiKu', niche:'Operasional Logistik', url:'contoh.arsipkreatif/rantaiku', img:__I[178],
            alt:'Gudang logistik besar dengan forklift dan kontainer pengiriman',
            desc:'Dashboard operasional logistik: armada, pengiriman aktif, dan status gudang untuk perusahaan ekspedisi dan distributor.',
            price:'$50',
            includes:['Pengiriman aktif dan status per rute','Armada: kendaraan aktif, servis, dan sopir bertugas','Kapasitas dan pergerakan stok per gudang','Keterlambatan dan pengecualian pengiriman'],
            versions:[
              {n:'Oranye Armada', c:['#FFF4E8','#D97A1E','#38220D'], note:'Oranye armada yang mudah terlihat di lapangan.'},
              {n:'Baja Gudang', c:['#EEF1F4','#4A6076','#1B2530'], note:'Biru baja industrial untuk operasional gudang besar.'},
              {n:'Hijau Rute', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Hijau rute untuk distributor dan ekspedisi daerah.'}]},
          { id:'sdmpro', name:'SDMPro', niche:'HR & Kepegawaian', url:'contoh.arsipkreatif/sdmpro', img:__I[179],
            alt:'Wawancara kerja dan pertemuan tim HR di ruang kantor',
            desc:'Panel HR untuk data karyawan, absensi, cuti, dan rekrutmen perusahaan kecil sampai menengah.',
            price:'$45',
            includes:['Data karyawan per divisi dan status kerja','Absensi, keterlambatan, dan pengajuan cuti','Pipeline rekrutmen per lowongan','Pengingat kontrak berakhir dan masa percobaan'],
            versions:[
              {n:'Korpri Biru', c:['#EEF3FA','#33608F','#1B2A3D'], note:'Biru resmi untuk HR perusahaan dan instansi.'},
              {n:'Sage Hangat', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Hijau sage yang hangat untuk budaya kantor yang ramah.'},
              {n:'Putih SDM', c:['#FFFFFF','#8A5A2B','#2B1D12'], note:'Putih bersih dengan aksen cokelat untuk HR ritel dan F&B.'}]},
          { id:'kelaspanel', name:'KelasPanel', niche:'Pendidikan & LMS', url:'contoh.arsipkreatif/kelaspanel', img:__I[180],
            alt:'Siswa belajar online lewat laptop dengan kelas video',
            desc:'Dashboard lembaga kursus dan LMS: kelas aktif, progres siswa, dan pembayaran SPP dalam satu panel pengelola.',
            price:'$40',
            includes:['Kelas aktif dan jadwal per pengajar','Progres belajar dan nilai per siswa','Pendaftaran baru dan daftar tunggu','Pembayaran SPP dan tunggakan per siswa'],
            versions:[
              {n:'Biru Belajar', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Biru belajar yang cerah untuk bimbel dan kursus online.'},
              {n:'Kuning Ceria', c:['#FFF9E8','#D9A514','#38300F'], note:'Kuning ceria untuk lembaga anak dan kursus bahasa.'},
              {n:'Ungu Kampus', c:['#F4F1FA','#5B4A9E','#221C38'], note:'Ungu akademik untuk kampus dan pelatihan profesional.'}]},
          { id:'medisku', name:'MedisKu', niche:'Operasional Kesehatan', url:'contoh.arsipkreatif/medisku', img:__I[181],
            alt:'Tim dokter rumah sakit berdiskusi sambil melihat tablet',
            desc:'Panel operasional rumah sakit dan klinik besar: antrean pasien, jadwal dokter, dan ketersediaan ruangan.',
            price:'$50',
            includes:['Antrean pasien per poli dan status layanan','Jadwal dokter dan ketersediaan ruangan periksa','Ketersediaan tempat tidur dan ruang rawat','Ringkasan kunjungan harian per unit layanan'],
            versions:[
              {n:'Toska Medis', c:['#EDF7F5','#1F7A6D','#14302B'], note:'Toska bersih untuk operasional klinik dan rumah sakit.'},
              {n:'Putih Steril', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih steril dengan aksen teal untuk rasa aman pasien.'},
              {n:'Biru RS', c:['#EEF3FA','#33608F','#1B2A3D'], note:'Biru rumah sakit untuk jaringan layanan multi cabang.'}]},
          { id:'rasapanel', name:'RasaPanel', niche:'Operasional Restoran & POS', url:'contoh.arsipkreatif/rasapanel', img:__I[182],
            alt:'Kasir restoran memakai mesin POS di meja kasir',
            desc:'Dashboard operasional restoran: penjualan per jam, meja aktif, dan stok bahan kritis untuk pemilik dan manajer resto.',
            price:'$45',
            includes:['Penjualan per jam dan menu terlaris hari ini','Meja aktif dan status pesanan dapur','Stok bahan kritis dan peringatan habis','Laporan kasir dan rekap pembayaran crypto'],
            versions:[
              {n:'Hangat Kasir', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Hangat kayu untuk resto keluarga dan kafe.'},
              {n:'Gelap Dapur', c:['#14100B','#C9AE6E','#EFE8D8'], note:'Gelap elegan untuk fine dining dan bar.'},
              {n:'Merah Cepat', c:['#FDF0EC','#C2432B','#38160E'], note:'Merah cepat saji untuk operasional jam ramai.'}]},
          { id:'singgahpanel', name:'SinggahPanel', niche:'Hotel & Reservasi', url:'contoh.arsipkreatif/singgahpanel', img:__I[183],
            alt:'Meja resepsionis hotel mewah di lobi yang terang',
            desc:'Panel operasional hotel: okupansi, reservasi masuk, dan status kamar untuk front office dan manajer hotel.',
            price:'$45',
            includes:['Okupansi hari ini dan perkiraan minggu ini','Reservasi masuk, check in, dan check out','Status kamar: terisi, kosong, dibersihkan, perbaikan','Pendapatan per tipe kamar dan kanal booking'],
            versions:[
              {n:'Emas Lobi', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Emas lobi untuk hotel berbintang dan resort.'},
              {n:'Pasir Pantai', c:['#FAF4EA','#B07B4F','#33261B'], note:'Pasir hangat untuk villa dan penginapan wisata.'},
              {n:'Slate Kota', c:['#F1F3F5','#4A6076','#1B2530'], note:'Slate kota untuk hotel bisnis dan apartemen servis.'}]},
          { id:'stokku', name:'StokKu', niche:'Inventaris & Gudang', url:'contoh.arsipkreatif/stokku', img:__I[184],
            alt:'Pekerja gudang memindai barcode di rak inventaris yang tinggi',
            desc:'Dashboard inventaris gudang: stok per lokasi, barang masuk keluar, dan peringatan stok minimum untuk distributor.',
            price:'$45',
            includes:['Stok per gudang dan per lokasi rak','Barang masuk, keluar, dan mutasi antar gudang','Peringatan stok minimum dan stok mati','Opname berkala dan selisih stok'],
            versions:[
              {n:'Kuning Gudang', c:['#FFF9E8','#C9930A','#38300F'], note:'Kuning keselamatan gudang yang mudah dikenali.'},
              {n:'Baja Rak', c:['#EEF1F4','#4A6076','#1B2530'], note:'Baja industrial untuk gudang distributor besar.'},
              {n:'Hijau Stok', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Hijau stok untuk gudang UMKM dan toko grosir.'}]},
          { id:'gaungpanel', name:'GaungPanel', niche:'Marketing & Campaign', url:'contoh.arsipkreatif/gaungpanel', img:__I[185],
            alt:'Tim marketing menganalisis media sosial dan campaign di laptop',
            desc:'Panel marketing untuk memantau performa campaign, konten media sosial, dan biaya iklan per kanal.',
            price:'$45',
            includes:['Performa campaign per kanal dan per konten','Jangkauan, klik, dan konversi media sosial','Biaya iklan dan hasil per rupiah yang keluar','Kalender konten dan status persetujuan'],
            versions:[
              {n:'Fuchsia Gaung', c:['#FDF0F6','#C2257C','#38101F'], note:'Fuchsia berani untuk tim sosial media yang serba cepat.'},
              {n:'Oranye Iklan', c:['#FFF6EC','#D8542E','#3A2318'], note:'Oranye iklan untuk agensi performa dan e-commerce.'},
              {n:'Putih Agensi', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Putih laporan untuk dibagikan ke klien agensi.'}]},
          { id:'saaspanel', name:'SaaSPanel', niche:'Metrik SaaS & Langganan', url:'contoh.arsipkreatif/saaspanel', img:__I[186],
            alt:'Tim software bekerja di depan banyak monitor di kantor modern',
            desc:'Dashboard metrik SaaS untuk founder: MRR, churn, dan pertumbuhan pengguna aktif dalam satu panel langganan.',
            price:'$50',
            includes:['MRR, pertumbuhan, dan pendapatan per pengguna','Churn dan retensi per kohort langganan','Pengguna aktif harian dan mingguan','Uji coba aktif dan konversi ke berbayar'],
            versions:[
              {n:'Indigo SaaS', c:['#EEF0FA','#4A5AA8','#1B2036'], note:'Indigo khas SaaS untuk founder dan tim produk.'},
              {n:'Gelap Founder', c:['#10131A','#7C8DA6','#E6EBF2'], note:'Gelap fokus untuk meninjau angka larut malam.'},
              {n:'Mint Tumbuh', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Mint pertumbuhan untuk laporan investor yang optimistis.'}]}
        ],
        en: [
          { id:'analispro', name:'AnalisPro', niche:'Sales Analytics', url:'sample.arsipkreatif/analispro', img:__I[168],
            alt:'A laptop showing a sales analytics dashboard with charts during a business team meeting',
            desc:'A sales analytics dashboard with revenue KPIs, a conversion funnel, and best seller rankings for sales teams and managers.',
            price:'$45',
            includes:['Revenue, conversion, and average transaction KPIs','Sales funnel and best seller rankings','Reports per region and per sales channel','Sales report exports to CSV and PDF'],
            versions:[
              {n:'Data Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Calm data blue for corporate sales teams.'},
              {n:'Clean White', c:['#FFFFFF','#D8542E','#1D3A2A'], note:'Bright white with orange accents for reading numbers fast.'},
              {n:'Monitor Dark', c:['#10151D','#38BDF8','#E6EDF3'], note:'High contrast dark for sales monitoring rooms.'}]},
          { id:'relasiku', name:'RelasiKu', niche:'CRM & Customer Relations', url:'sample.arsipkreatif/relasiku', img:__I[169],
            alt:'A customer service team working on laptops in a modern office',
            desc:'A CRM panel to manage leads, deal pipelines, and customer interaction history in one tidy place.',
            price:'$45',
            includes:['Drag and drop deal pipeline per stage','Contact and company customer database','Interaction history: emails, calls, and meetings','Follow up reminders and sales team tasks'],
            versions:[
              {n:'Friendly Teal', c:['#EDF7F5','#1F7A6D','#14302B'], note:'Friendly teal for teams facing customers every day.'},
              {n:'Soft Purple', c:['#F4F1FA','#6C4AB0','#241B38'], note:'A soft purple touch for startup and agency CRMs.'},
              {n:'Professional Neutral', c:['#F3EFE6','#9A7B34','#171410'], note:'Brass neutral, safe for B2B sales teams.'}]},
          { id:'niagapanel', name:'NiagaPanel', niche:'E-Commerce Admin', url:'sample.arsipkreatif/niagapanel', img:__I[170],
            alt:'A warehouse worker packing online store orders into boxes',
            desc:'A complete online store admin panel: orders, products, stock, and shipping for store owners and operations teams.',
            price:'$45',
            includes:['Incoming orders with status and shipping labels','Products, variants, and stock per warehouse','Couriers, tracking numbers, and delivery tracking','Sales reports and best selling products'],
            versions:[
              {n:'Commerce Orange', c:['#FFF6EC','#D8542E','#3A2318'], note:'Marketplace energy orange for fast store operations.'},
              {n:'Store Green', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Fresh green for daily goods and grocery stores.'},
              {n:'Tidy Gray', c:['#F4F4F2','#4A4A44','#1D1A15'], note:'Tidy neutral gray for multi branch store admins.'}]},
          { id:'proyekta', name:'Proyekta', niche:'Project Management', url:'sample.arsipkreatif/proyekta', img:__I[171],
            alt:'A project team discussing in front of a kanban board with sticky notes',
            desc:'A project management dashboard with kanban boards, timelines, and team workload for agencies and product teams.',
            price:'$45',
            includes:['Kanban boards per project and per stage','Timelines and deadlines with reminders','Workload and capacity per team member','Comments, attachments, and task change history'],
            versions:[
              {n:'Focus Indigo', c:['#EEF0FA','#4A5AA8','#1B2036'], note:'Focused bluish purple for digital product teams.'},
              {n:'Bright Paper', c:['#FBF8F1','#C2703D','#33261B'], note:'Warm like paper for creative studios and agencies.'},
              {n:'Task Mono', c:['#FFFFFF','#171410','#8C8578'], note:'Firm monochrome so task status takes the stage.'}]},
          { id:'aruskas', name:'ArusKas', niche:'Finance & Accounting', url:'sample.arsipkreatif/aruskas', img:__I[172],
            alt:'A finance desk with a calculator, documents, and a laptop',
            desc:'A finance panel to monitor cash flow, invoices, and profit and loss reports for small to medium businesses.',
            price:'$50',
            includes:['Cash in and out per period','Invoices and client payment status','Expense categories and budgets per line','Profit and loss reports and accounting exports'],
            versions:[
              {n:'Money Green', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Trustworthy finance green for business owners.'},
              {n:'Accountant Navy', c:['#EEF2F7','#2C4A73','#16222F'], note:'Formal navy for accounting firms and tax consultants.'},
              {n:'Ledger Cream', c:['#FAF6EE','#9A7B34','#33291A'], note:'Ledger book cream for family businesses and SMEs.'}]},
          { id:'otakai', name:'OtakAI', niche:'AI & Machine Learning Console', url:'sample.arsipkreatif/otakai', img:__I[173],
            alt:'A futuristic robot and artificial intelligence technology illustration',
            desc:'An AI model monitoring console: token usage, inference costs, and answer quality for AI product teams.',
            price:'$50',
            includes:['Token usage and cost per model','Latency and error rates per endpoint','Answer quality evaluation and user feedback','Quotas, usage limits, and cost alerts'],
            versions:[
              {n:'Neon Dark', c:['#0D1117','#22D3EE','#E6EDF3'], note:'Dark with cyan accents for AI developer consoles.'},
              {n:'Lab Violet', c:['#F3F0FA','#7A4FD0','#241640'], note:'Laboratory purple for model research and experiments.'},
              {n:'Research White', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Clean white for research reports shared with management.'}]},
          { id:'galerinft', name:'GaleriNFT', niche:'NFT & Digital Collectibles', url:'sample.arsipkreatif/galerinft', img:__I[174],
            alt:'Colorful digital artwork displayed on a large screen',
            desc:'An NFT and digital asset collection dashboard: floor prices, trading volume, and wallet activity in one panel.',
            price:'$50',
            includes:['Floor price and volume per collection','Latest mint, sale, and transfer activity','Watched wallet list and their values','Price change alerts for favorite collections'],
            versions:[
              {n:'Gallery Black', c:['#0E0D12','#B48CE8','#EFEAF6'], note:'Gallery black so the digital art takes center stage.'},
              {n:'Market Magenta', c:['#160D18','#D6336C','#F6E8F0'], note:'Bold magenta for active collector communities.'},
              {n:'Calm Graphite', c:['#17181C','#9AA3AD','#EDF0F2'], note:'Calm graphite for serious NFT market analysts.'}]},
          { id:'tiketku', name:'TiketKu', niche:'Help Desk & Support Tickets', url:'sample.arsipkreatif/tiketku', img:__I[175],
            alt:'A customer support agent wearing a headset and smiling at a help center',
            desc:'A help desk panel to manage support tickets, agent queues, and customer satisfaction on one screen.',
            price:'$40',
            includes:['Ticket queues with priority and SLA status','Ticket assignment to agents and teams','Knowledge base and ready to use replies','Customer satisfaction scores per agent and topic'],
            versions:[
              {n:'Help Blue', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Calming blue for busy support teams.'},
              {n:'Fast Yellow', c:['#FFF9E8','#D9A514','#38300F'], note:'Bright yellow for high volume ticket queues.'},
              {n:'Service Gray', c:['#F4F4F2','#5A5A52','#1D1A15'], note:'Neutral service gray for internal company help desks.'}]},
          { id:'larispanel', name:'LarisPanel', niche:'B2B Sales Pipeline', url:'sample.arsipkreatif/larispanel', img:__I[176],
            alt:'A sales team meeting to discuss a growth chart in an office',
            desc:'A B2B sales pipeline dashboard with deal value per stage, sales activity, and quarterly targets per region.',
            price:'$45',
            includes:['Pipeline value per stage and per salesperson','Visit, call, and product demo activity','Quarterly targets and achievement per region','Deal closing forecasts for the current month'],
            versions:[
              {n:'Target Gold', c:['#FBF6E9','#9A7B34','#33291A'], note:'Gold accents for premium sales team target boards.'},
              {n:'Spirit Red', c:['#FDF0EC','#C2432B','#38160E'], note:'Fiery red for end of quarter sales war rooms.'},
              {n:'Region Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Map blue for multi region and branch sales.'}]},
          { id:'kriptoku', name:'KriptoKu', niche:'Crypto Portfolio & Trading', url:'sample.arsipkreatif/kriptoku', img:__I[177],
            alt:'A dark screen showing crypto trading charts and bitcoin',
            desc:'A personal crypto portfolio panel: asset values, price charts, and transaction history, with no real wallet address in the sample.',
            price:'$50',
            includes:['Portfolio value and 24 hour change','Price charts per asset with time ranges','Buy, sell, and swap transaction history','Asset watchlist and sample price alerts'],
            versions:[
              {n:'Dark Terminal', c:['#0B0E13','#F0B90B','#E8EAED'], note:'Trading terminal dark with yellow accents.'},
              {n:'Chart Green', c:['#0E1512','#2F9E6E','#E4F2E9'], note:'Chart green for reading trends quickly.'},
              {n:'Calm Slate', c:['#131720','#7C8DA6','#E6EBF2'], note:'Calm slate for patient long term investors.'}]},
          { id:'rantaiku', name:'RantaiKu', niche:'Logistics Operations', url:'sample.arsipkreatif/rantaiku', img:__I[178],
            alt:'A large logistics warehouse with a forklift and shipping containers',
            desc:'A logistics operations dashboard: fleet, active shipments, and warehouse status for couriers and distributors.',
            price:'$50',
            includes:['Active shipments and status per route','Fleet: active vehicles, servicing, and drivers on duty','Capacity and stock movement per warehouse','Delivery delays and exceptions'],
            versions:[
              {n:'Fleet Orange', c:['#FFF4E8','#D97A1E','#38220D'], note:'Fleet orange that stays visible in the field.'},
              {n:'Warehouse Steel', c:['#EEF1F4','#4A6076','#1B2530'], note:'Industrial steel blue for large warehouse operations.'},
              {n:'Route Green', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Route green for regional distributors and couriers.'}]},
          { id:'sdmpro', name:'SDMPro', niche:'HR & People Operations', url:'sample.arsipkreatif/sdmpro', img:__I[179],
            alt:'A job interview and HR team meeting in an office room',
            desc:'An HR panel for employee data, attendance, leave, and recruitment for small to medium companies.',
            price:'$45',
            includes:['Employee data per division and work status','Attendance, lateness, and leave requests','Recruitment pipeline per vacancy','Contract expiry and probation reminders'],
            versions:[
              {n:'Corporate Blue', c:['#EEF3FA','#33608F','#1B2A3D'], note:'Official blue for company and institution HR.'},
              {n:'Warm Sage', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Warm sage green for a friendly office culture.'},
              {n:'HR White', c:['#FFFFFF','#8A5A2B','#2B1D12'], note:'Clean white with brown accents for retail and F&B HR.'}]},
          { id:'kelaspanel', name:'KelasPanel', niche:'Education & LMS', url:'sample.arsipkreatif/kelaspanel', img:__I[180],
            alt:'A student learning online through a laptop with a video class',
            desc:'A course institution and LMS dashboard: active classes, student progress, and tuition payments in one manager panel.',
            price:'$40',
            includes:['Active classes and schedules per teacher','Learning progress and grades per student','New enrollments and waiting lists','Tuition payments and arrears per student'],
            versions:[
              {n:'Learning Blue', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Bright learning blue for tutoring and online courses.'},
              {n:'Cheerful Yellow', c:['#FFF9E8','#D9A514','#38300F'], note:'Cheerful yellow for kids institutions and language courses.'},
              {n:'Campus Purple', c:['#F4F1FA','#5B4A9E','#221C38'], note:'Academic purple for campuses and professional training.'}]},
          { id:'medisku', name:'MedisKu', niche:'Healthcare Operations', url:'sample.arsipkreatif/medisku', img:__I[181],
            alt:'A hospital doctor team discussing while looking at a tablet',
            desc:'A hospital and large clinic operations panel: patient queues, doctor schedules, and room availability.',
            price:'$50',
            includes:['Patient queues per clinic and service status','Doctor schedules and exam room availability','Bed and ward room availability','Daily visit summaries per service unit'],
            versions:[
              {n:'Medical Teal', c:['#EDF7F5','#1F7A6D','#14302B'], note:'Clean teal for clinic and hospital operations.'},
              {n:'Sterile White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Sterile white with teal accents for patient peace of mind.'},
              {n:'Hospital Blue', c:['#EEF3FA','#33608F','#1B2A3D'], note:'Hospital blue for multi branch care networks.'}]},
          { id:'rasapanel', name:'RasaPanel', niche:'Restaurant Operations & POS', url:'sample.arsipkreatif/rasapanel', img:__I[182],
            alt:'A restaurant cashier using a POS machine at the cashier counter',
            desc:'A restaurant operations dashboard: hourly sales, active tables, and critical ingredient stock for owners and managers.',
            price:'$45',
            includes:['Hourly sales and today best selling menus','Active tables and kitchen order status','Critical ingredient stock and low stock alerts','Cashier reports and crypto payment recaps'],
            versions:[
              {n:'Warm Cashier', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Warm wood for family restaurants and cafes.'},
              {n:'Kitchen Dark', c:['#14100B','#C9AE6E','#EFE8D8'], note:'Elegant dark for fine dining and bars.'},
              {n:'Fast Red', c:['#FDF0EC','#C2432B','#38160E'], note:'Fast food red for peak hour operations.'}]},
          { id:'singgahpanel', name:'SinggahPanel', niche:'Hotel & Reservations', url:'sample.arsipkreatif/singgahpanel', img:__I[183],
            alt:'A luxury hotel front desk in a bright lobby',
            desc:'A hotel operations panel: occupancy, incoming reservations, and room status for front office and hotel managers.',
            price:'$45',
            includes:['Today occupancy and this week forecast','Incoming reservations, check ins, and check outs','Room status: occupied, vacant, cleaning, maintenance','Revenue per room type and booking channel'],
            versions:[
              {n:'Lobby Gold', c:['#FBF7EE','#9A7B34','#3A3125'], note:'Lobby gold for starred hotels and resorts.'},
              {n:'Beach Sand', c:['#FAF4EA','#B07B4F','#33261B'], note:'Warm sand for villas and tourist stays.'},
              {n:'City Slate', c:['#F1F3F5','#4A6076','#1B2530'], note:'City slate for business hotels and serviced apartments.'}]},
          { id:'stokku', name:'StokKu', niche:'Inventory & Warehouse', url:'sample.arsipkreatif/stokku', img:__I[184],
            alt:'A warehouse worker scanning a barcode on tall inventory shelves',
            desc:'A warehouse inventory dashboard: stock per location, goods in and out, and minimum stock alerts for distributors.',
            price:'$45',
            includes:['Stock per warehouse and per rack location','Goods in, out, and transfers between warehouses','Minimum stock and dead stock alerts','Periodic stocktaking and stock differences'],
            versions:[
              {n:'Warehouse Yellow', c:['#FFF9E8','#C9930A','#38300F'], note:'Recognizable warehouse safety yellow.'},
              {n:'Rack Steel', c:['#EEF1F4','#4A6076','#1B2530'], note:'Industrial steel for large distributor warehouses.'},
              {n:'Stock Green', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Stock green for SME warehouses and wholesale stores.'}]},
          { id:'gaungpanel', name:'GaungPanel', niche:'Marketing & Campaigns', url:'sample.arsipkreatif/gaungpanel', img:__I[185],
            alt:'A marketing team analyzing social media and campaigns on a laptop',
            desc:'A marketing panel to monitor campaign performance, social media content, and ad spend per channel.',
            price:'$45',
            includes:['Campaign performance per channel and per content','Social media reach, clicks, and conversions','Ad spend and results per rupiah spent','Content calendar and approval status'],
            versions:[
              {n:'Buzz Fuchsia', c:['#FDF0F6','#C2257C','#38101F'], note:'Bold fuchsia for fast moving social media teams.'},
              {n:'Ads Orange', c:['#FFF6EC','#D8542E','#3A2318'], note:'Ads orange for performance agencies and e-commerce.'},
              {n:'Agency White', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Report white to share with agency clients.'}]},
          { id:'saaspanel', name:'SaaSPanel', niche:'SaaS Metrics & Subscriptions', url:'sample.arsipkreatif/saaspanel', img:__I[186],
            alt:'A software team working in front of many monitors in a modern office',
            desc:'A SaaS metrics dashboard for founders: MRR, churn, and active user growth in one subscription panel.',
            price:'$50',
            includes:['MRR, growth, and revenue per user','Churn and retention per subscription cohort','Daily and weekly active users','Active trials and conversion to paid'],
            versions:[
              {n:'SaaS Indigo', c:['#EEF0FA','#4A5AA8','#1B2036'], note:'Classic SaaS indigo for founders and product teams.'},
              {n:'Founder Dark', c:['#10131A','#7C8DA6','#E6EBF2'], note:'Focused dark for reviewing numbers late at night.'},
              {n:'Growth Mint', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Growth mint for optimistic investor reports.'}]}
        ]
      };

      /* ---------- Koleksi Website Blog: 19 desain baru (desain no. 1 = produk blog di katalog) ---------- */
      var BLDESIGNS = {
        id: [
          { id:'teknokini', name:'TeknoKini', niche:'Blog Teknologi', url:'contoh.arsipkreatif/teknokini', img:__I[187],
            alt:'Seseorang memakai smartphone dan laptop dengan aneka gadget di meja',
            desc:'Blog teknologi dengan ulasan gadget, berita startup, dan tutorial yang ditulis rapat dan cepat dibaca.',
            price:'$25',
            includes:['Artikel unggulan dan berita teknologi terbaru','Kategori gadget, aplikasi, dan startup','Skor ulasan dan tabel spesifikasi per gadget','Newsletter mingguan ringkasan teknologi'],
            versions:[
              {n:'Sian Tech', c:['#0D1117','#22D3EE','#E6EDF3'], note:'Gelap sian untuk pembaca gadget dan developer.'},
              {n:'Putih Gadget', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Putih bersih untuk ulasan yang terasa objektif.'},
              {n:'Oranye Startup', c:['#FFF6EC','#D8542E','#3A2318'], note:'Oranye energik untuk media startup anak muda.'}]},
          { id:'dapurcerita', name:'DapurCerita', niche:'Blog Kuliner', url:'contoh.arsipkreatif/dapurcerita', img:__I[188],
            alt:'Hidangan lezat tertata rapi di meja restoran siap difoto',
            desc:'Blog kuliner berisi resep langkah demi langkah, review tempat makan, dan cerita bahan lokal dari dapur penulis.',
            price:'$25',
            includes:['Resep dengan bahan, langkah, dan waktu masak','Review tempat makan dengan skor per aspek','Kategori per jenis masakan dan daerah','Kartu resep yang mudah disimpan pembaca'],
            versions:[
              {n:'Hangat Dapur', c:['#FBF6EE','#B4552D','#332016'], note:'Hangat rempah untuk resep rumahan dan warung legendaris.'},
              {n:'Segar Sayur', c:['#F2F7EE','#5B7F3C','#26331A'], note:'Hijau segar untuk kuliner sehat dan plant based.'},
              {n:'Krem Kafe', c:['#FAF5EC','#9A7B34','#33291A'], note:'Krem kafe untuk review kedai kopi dan brunch.'}]},
          { id:'langkahjauh', name:'LangkahJauh', niche:'Blog Travel', url:'contoh.arsipkreatif/langkahjauh', img:__I[189],
            alt:'Pelancong dengan ransel memandang pegunungan saat petualangan',
            desc:'Blog travel dengan panduan destinasi, itinerary per hari, dan cerita perjalanan backpacker maupun keluarga.',
            price:'$25',
            includes:['Panduan destinasi per kota dan negara','Itinerary per hari dengan estimasi biaya','Tips transportasi dan penginapan per destinasi','Peta lokasi yang disebut di artikel'],
            versions:[
              {n:'Langit Luas', c:['#EEF6FB','#2E7DA8','#17394D'], note:'Biru langit untuk cerita gunung, laut, dan perjalanan jauh.'},
              {n:'Pasir Senja', c:['#FAF1E6','#C2703D','#38220D'], note:'Pasir senja untuk perjalanan darat dan kota tua.'},
              {n:'Hijau Rimba', c:['#EFF6EF','#3E6B35','#1E2B1A'], note:'Hijau rimba untuk ekowisata dan pendakian.'}]},
          { id:'gayahariini', name:'GayaHariIni', niche:'Blog Fashion', url:'contoh.arsipkreatif/gayahariini', img:__I[190],
            alt:'Perempuan bergaya street style berjalan di tengah kota',
            desc:'Blog fashion berisi inspirasi outfit harian, liputan tren musim, dan panduan memadukan pakaian yang sudah dimiliki.',
            price:'$25',
            includes:['Inspirasi outfit per acara dan musim','Liputan tren dengan foto look lengkap','Panduan padu padan per item pakaian','Daftar belanja kurasi dengan tautan toko'],
            versions:[
              {n:'Monokrom Chic', c:['#FFFFFF','#111111','#8C8C8C'], note:'Hitam putih tegas ala majalah fashion ibu kota.'},
              {n:'Pastel Lembut', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk pembaca modest dan hijab fashion.'},
              {n:'Berani Warna', c:['#FDF6EC','#D6336C','#38101F'], note:'Berani warna untuk street style dan Gen Z.'}]},
          { id:'tumbuhbersama', name:'TumbuhBersama', niche:'Blog Parenting', url:'contoh.arsipkreatif/tumbuhbersama', img:__I[191],
            alt:'Ibu dan anak bermain bersama dengan gembira di rumah',
            desc:'Blog parenting berisi panduan tumbuh kembang per usia, ide aktivitas anak, dan cerita jujur orang tua baru.',
            price:'$25',
            includes:['Panduan per tahap usia anak','Ide aktivitas dan permainan di rumah','Tanya jawab dengan ahli anak per topik','Cerita pengalaman orang tua per kategori'],
            versions:[
              {n:'Sage Lembut', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Hijau sage yang menenangkan untuk orang tua baru.'},
              {n:'Kuning Ceria', c:['#FFF9E8','#D9A514','#38300F'], note:'Kuning ceria untuk aktivitas anak yang seru.'},
              {n:'Biru Tenang', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Biru tenang untuk topik kesehatan dan tumbuh kembang.'}]},
          { id:'uangpintar', name:'UangPintar', niche:'Blog Keuangan Pribadi', url:'contoh.arsipkreatif/uangpintar', img:__I[192],
            alt:'Perencanaan keuangan pribadi dengan buku catatan dan uang yang ditata',
            desc:'Blog keuangan pribadi tentang anggaran, dana darurat, dan investasi pemula, ditulis dengan bahasa sehari hari.',
            price:'$25',
            includes:['Panduan anggaran dan dana darurat per tahap','Penjelasan instrumen investasi untuk pemula','Kalkulator tujuan keuangan sederhana','Seri artikel per tujuan: rumah, pensiun, pendidikan'],
            versions:[
              {n:'Hijau Uang', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Hijau keuangan yang tepercaya untuk pembaca pemula.'},
              {n:'Navy Serius', c:['#EEF2F7','#2C4A73','#16222F'], note:'Navy serius untuk pembaca profesional muda.'},
              {n:'Putih Rapi', c:['#FFFFFF','#9A7B34','#33291A'], note:'Putih rapi dengan aksen emas untuk kesan premium.'}]},
          { id:'sehatalami', name:'SehatAlami', niche:'Blog Kesehatan & Wellness', url:'contoh.arsipkreatif/sehatalami', img:__I[193],
            alt:'Gaya hidup sehat dengan yoga dan wellness di pagi hari',
            desc:'Blog kesehatan dan wellness berisi panduan pola hidup sehat, nutrisi, dan kesehatan mental untuk pembaca umum.',
            price:'$25',
            includes:['Panduan pola hidup sehat per topik','Artikel nutrisi dan resep sehat mingguan','Kesehatan mental dan manajemen stres','Penjelasan gejala umum dengan rujukan ahli'],
            versions:[
              {n:'Toska Segar', c:['#EDF7F5','#1F7A6D','#14302B'], note:'Toska segar untuk rasa bersih dan sehat.'},
              {n:'Sage Wellness', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Sage alami untuk wellness dan hidup seimbang.'},
              {n:'Putih Klinis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih klinis untuk artikel berbasis penjelasan medis.'}]},
          { id:'rodakini', name:'RodaKini', niche:'Blog Otomotif', url:'contoh.arsipkreatif/rodakini', img:__I[194],
            alt:'Mobil melaju di jalan raya dalam perjalanan otomotif',
            desc:'Blog otomotif dengan review mobil dan motor, tips perawatan, dan liputan perjalanan darat untuk penggemar roda.',
            price:'$25',
            includes:['Review kendaraan dengan skor per aspek','Tips perawatan dan bengkel untuk pemula','Berita industri dan peluncuran model baru','Liputan touring dan perjalanan darat'],
            versions:[
              {n:'Aspal Gelap', c:['#121316','#D8542E','#EDEBE6'], note:'Gelap aspal dengan aksen oranye untuk penggemar mesin.'},
              {n:'Baja Terang', c:['#EEF1F4','#4A6076','#1B2530'], note:'Baja terang untuk review yang teknis dan rapi.'},
              {n:'Merah Balap', c:['#FDF0EC','#C2432B','#38160E'], note:'Merah balap untuk liputan motorsport dan touring.'}]},
          { id:'layarcerita', name:'LayarCerita', niche:'Blog Film & Serial', url:'contoh.arsipkreatif/layarcerita', img:__I[195],
            alt:'Penonton menikmati film di bioskop dengan popcorn',
            desc:'Blog film berisi review tanpa spoiler, rekomendasi tontonan mingguan, dan esai sinema untuk penikmat layar.',
            price:'$25',
            includes:['Review film dan serial dengan skor bintang','Rekomendasi tontonan per mood dan genre','Esai dan analisis sinema per tema','Kalender rilis film yang dinanti pembaca'],
            versions:[
              {n:'Bioskop Gelap', c:['#0E0D12','#C9AE6E','#EFE8D8'], note:'Gelap bioskop dengan aksen emas untuk review premium.'},
              {n:'Neon Layar', c:['#100F1A','#7A4FD0','#ECE9F7'], note:'Neon layar untuk pembaca serial dan budaya pop.'},
              {n:'Kertas Kritik', c:['#FAF8F3','#171410','#9A7B34'], note:'Kertas kritik ala jurnal film klasik.'}]},
          { id:'rakbuku', name:'RakBuku', niche:'Blog Buku & Sastra', url:'contoh.arsipkreatif/rakbuku', img:__I[196],
            alt:'Tumpukan buku dibaca di perpustakaan yang hangat dan nyaman',
            desc:'Blog buku berisi resensi bacaan, rekomendasi per genre, dan kabar dunia penerbitan untuk pembaca setia.',
            price:'$25',
            includes:['Resensi buku dengan skor dan kutipan pilihan','Rekomendasi bacaan per genre dan mood','Wawancara penulis dan kabar penerbitan','Tantangan baca dan klub buku pembaca'],
            versions:[
              {n:'Kertas Antik', c:['#FAF4E8','#8A5A2B','#2B1D12'], note:'Kertas antik untuk resensi sastra dan klasik.'},
              {n:'Hijau Pustaka', c:['#F0F5EE','#3E6B35','#1E2B1A'], note:'Hijau perpustakaan yang tenang untuk pembaca serius.'},
              {n:'Putih Modern', c:['#FFFFFF','#C2703D','#33261B'], note:'Putih modern untuk rekomendasi buku populer.'}]},
          { id:'bingkaiku', name:'BingkaiKu', niche:'Blog Fotografi', url:'contoh.arsipkreatif/bingkaiku', img:__I[197],
            alt:'Fotografer memegang kamera dan memotret subjeknya',
            desc:'Blog fotografi berisi tutorial teknik, cerita di balik foto, dan review gear untuk fotografer pemula sampai mahir.',
            price:'$25',
            includes:['Tutorial teknik per genre fotografi','Cerita di balik foto dengan data pengaturan kamera','Review lensa dan kamera dengan contoh hasil','Galeri foto pembaca per tema mingguan'],
            versions:[
              {n:'Galeri Hitam', c:['#12100C','#EFE8D8','#9A7B34'], note:'Hitam galeri agar foto yang jadi bintang utama.'},
              {n:'Putih Studio', c:['#FFFFFF','#171410','#8C8578'], note:'Putih studio untuk tutorial yang bersih dan teknis.'},
              {n:'Film Hangat', c:['#FAF3E7','#B4552D','#332016'], note:'Hangat seperti film analog untuk fotografi jalanan.'}]},
          { id:'hidupringan', name:'HidupRingan', niche:'Blog Gaya Hidup', url:'contoh.arsipkreatif/hidupringan', img:__I[198],
            alt:'Meja pagi yang minimal dengan kopi dan jurnal gaya hidup',
            desc:'Blog gaya hidup berisi kebiasaan pagi, minimalisme, dan produktivitas ringan untuk pekerja kota yang sibuk.',
            price:'$25',
            includes:['Rutinitas dan kebiasaan per tema hidup','Minimalisme dan penataan ruang tinggal','Produktivitas ringan tanpa tekanan berlebihan','Jurnal mingguan dan refleksi penulis'],
            versions:[
              {n:'Beige Tenang', c:['#F7F2E9','#A68A5B','#38301F'], note:'Beige tenang untuk hidup minimalis yang hangat.'},
              {n:'Putih Udara', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Putih lapang dengan hijau daun untuk rasa ringan.'},
              {n:'Sage Pagi', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Sage pagi untuk rutinitas dan jurnal harian.'}]},
          { id:'bisnismula', name:'BisnisMula', niche:'Blog Bisnis & UMKM', url:'contoh.arsipkreatif/bisnismula', img:__I[199],
            alt:'Pemilik usaha kecil bekerja di tokonya sendiri',
            desc:'Blog bisnis untuk UMKM dan freelancer: studi kasus usaha nyata, panduan pemasaran, dan pengelolaan operasional.',
            price:'$25',
            includes:['Studi kasus UMKM dengan angka nyata','Panduan pemasaran online per kanal','Pengelolaan stok, kas, dan tim kecil','Wawancara pemilik usaha per industri'],
            versions:[
              {n:'Navy Usaha', c:['#EEF2F7','#2C4A73','#16222F'], note:'Navy usaha untuk pembaca pemilik bisnis yang serius.'},
              {n:'Oranye UMKM', c:['#FFF6EC','#D8542E','#3A2318'], note:'Oranye semangat untuk pelaku UMKM dan pedagang online.'},
              {n:'Hijau Tumbuh', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Hijau tumbuh untuk cerita bisnis yang sedang naik.'}]},
          { id:'lapangankini', name:'LapanganKini', niche:'Blog Olahraga', url:'contoh.arsipkreatif/lapangankini', img:__I[200],
            alt:'Atlet berlari dengan aksi olahraga di stadion',
            desc:'Blog olahraga berisi liputan pertandingan, profil atlet, dan panduan latihan untuk pembaca penggemar sport.',
            price:'$25',
            includes:['Liputan dan analisis pertandingan per cabang','Profil dan perjalanan karier atlet','Panduan latihan dan kebugaran per level','Jadwal pertandingan dan hasil terbaru'],
            versions:[
              {n:'Hijau Lapangan', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Hijau lapangan untuk liputan bola dan olahraga tim.'},
              {n:'Merah Podium', c:['#FDF0EC','#C2432B','#38160E'], note:'Merah podium untuk liputan balap dan bela diri.'},
              {n:'Biru Stadion', c:['#EEF4FB','#2B5EA7','#16283F'], note:'Biru stadion untuk analisis data pertandingan.'}]},
          { id:'nadacerita', name:'NadaCerita', niche:'Blog Musik', url:'contoh.arsipkreatif/nadacerita', img:__I[201],
            alt:'Musisi memainkan gitar dalam pertunjukan musik langsung',
            desc:'Blog musik berisi review album, liputan konser, dan cerita skena lokal untuk pembaca penikmat nada.',
            price:'$25',
            includes:['Review album dan single dengan skor','Liputan konser dan festival per kota','Profil musisi dan cerita skena lokal','Playlist kurasi per tema dan musim'],
            versions:[
              {n:'Panggung Gelap', c:['#0E0D12','#D6336C','#F6E8F0'], note:'Gelap panggung dengan magenta untuk liputan konser.'},
              {n:'Vinil Krem', c:['#FAF5EC','#9A7B34','#33291A'], note:'Krem vinil untuk review album dan musik klasik.'},
              {n:'Neon Skena', c:['#100F1A','#22D3EE','#E6EDF3'], note:'Neon skena untuk musik elektronik dan indie.'}]},
          { id:'ruangbelajar', name:'RuangBelajar', niche:'Blog Pendidikan', url:'contoh.arsipkreatif/ruangbelajar', img:__I[202],
            alt:'Pelajar belajar bersama dengan buku di perpustakaan',
            desc:'Blog pendidikan berisi tips belajar, panduan beasiswa, dan cerita guru untuk pelajar, mahasiswa, dan orang tua.',
            price:'$25',
            includes:['Tips belajar per jenjang dan mata pelajaran','Panduan beasiswa dalam dan luar negeri','Cerita guru dan praktik kelas yang berhasil','Sumber belajar gratis yang terkurasi per topik'],
            versions:[
              {n:'Biru Kelas', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Biru kelas yang cerah untuk pelajar dan mahasiswa.'},
              {n:'Kuning Papan', c:['#FFF9E8','#D9A514','#38300F'], note:'Kuning papan tulis untuk guru dan pendidik.'},
              {n:'Hijau Kampus', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Hijau kampus untuk panduan beasiswa dan karier.'}]},
          { id:'loronggelap', name:'LorongGelap', niche:'Blog Horor & Misteri', url:'contoh.arsipkreatif/loronggelap', img:__I[203],
            alt:'Rumah tua gelap yang seram di malam berkabut',
            desc:'Blog horor berisi cerita seram per daerah, legenda urban, dan review film horor untuk pembaca penikmat misteri.',
            price:'$25',
            includes:['Cerita horor per daerah dan tema','Legenda urban dengan penelusuran sumber cerita','Review film dan serial horor per tahun','Thread cerita pembaca dengan moderasi ketat'],
            versions:[
              {n:'Hitam Kabut', c:['#0B0B0E','#8C8578','#E8E4DA'], note:'Hitam berkabut untuk cerita malam yang mencekam.'},
              {n:'Merah Darah', c:['#140B0D','#A31621','#F0E4E4'], note:'Merah gelap untuk review horor yang ekstrem.'},
              {n:'Abu Makam', c:['#17181C','#9AA3AD','#EDF0F2'], note:'Abu makam untuk legenda urban yang dingin.'}]},
          { id:'jejakmasa', name:'JejakMasa', niche:'Blog Sejarah', url:'contoh.arsipkreatif/jejakmasa', img:__I[204],
            alt:'Candi dan reruntuhan bersejarah dengan arsitektur kuno',
            desc:'Blog sejarah berisi kisah peradaban, tokoh, dan peristiwa Nusantara serta dunia, ditulis naratif dengan sumber jelas.',
            price:'$25',
            includes:['Kisah peristiwa per periode dan wilayah','Profil tokoh dengan linimasa hidupnya','Sejarah tempat dan bangunan yang masih berdiri','Daftar sumber dan bacaan lanjutan per artikel'],
            versions:[
              {n:'Perunggu Arsip', c:['#FAF4E8','#9A7B34','#33291A'], note:'Perunggu arsip untuk kisah klasik dan kerajaan.'},
              {n:'Bata Kuno', c:['#F8F0E8','#A0522D','#331D10'], note:'Bata kuno untuk sejarah tempat dan peninggalan.'},
              {n:'Putih Museum', c:['#FFFFFF','#4A6076','#1B2530'], note:'Putih museum untuk artikel edukasi sekolah.'}]},
          { id:'cekdulu', name:'CekDulu', niche:'Blog Review Produk', url:'contoh.arsipkreatif/cekdulu', img:__I[205],
            alt:'Unboxing gadget baru di meja review produk yang rapi',
            desc:'Blog review produk berisi uji pakai jujur, perbandingan antar produk, dan panduan memilih sebelum membeli.',
            price:'$25',
            includes:['Review uji pakai dengan skor per aspek','Perbandingan dua produk dalam satu tabel','Panduan memilih per kebutuhan dan anggaran','Daftar produk terbaik per kategori dan tahun'],
            versions:[
              {n:'Putih Uji', c:['#FFFFFF','#D8542E','#1D3A2A'], note:'Putih uji dengan aksen oranye untuk kesan objektif.'},
              {n:'Biru Banding', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Biru perbandingan untuk tabel dan skor yang jelas.'},
              {n:'Gelap Gear', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap gear untuk review gadget kelas premium.'}]}
        ],
        en: [
          { id:'teknokini', name:'TeknoKini', niche:'Tech Blog', url:'sample.arsipkreatif/teknokini', img:__I[187],
            alt:'A person using a smartphone and laptop with assorted gadgets on a desk',
            desc:'A tech blog with gadget reviews, startup news, and tutorials written tight and fast to read.',
            price:'$25',
            includes:['Featured articles and the latest tech news','Gadget, app, and startup categories','Review scores and spec tables per gadget','A weekly tech digest newsletter'],
            versions:[
              {n:'Tech Cyan', c:['#0D1117','#22D3EE','#E6EDF3'], note:'Cyan dark for gadget readers and developers.'},
              {n:'Gadget White', c:['#FFFFFF','#2456A6','#1B2A3D'], note:'Clean white for reviews that feel objective.'},
              {n:'Startup Orange', c:['#FFF6EC','#D8542E','#3A2318'], note:'Energetic orange for young startup media.'}]},
          { id:'dapurcerita', name:'DapurCerita', niche:'Food Blog', url:'sample.arsipkreatif/dapurcerita', img:__I[188],
            alt:'A delicious dish neatly arranged on a restaurant table, ready to be photographed',
            desc:'A food blog with step by step recipes, eatery reviews, and local ingredient stories from the writer kitchen.',
            price:'$25',
            includes:['Recipes with ingredients, steps, and cooking time','Eatery reviews with scores per aspect','Categories per cuisine type and region','Recipe cards readers can easily save'],
            versions:[
              {n:'Warm Kitchen', c:['#FBF6EE','#B4552D','#332016'], note:'Spice warm for home recipes and legendary food stalls.'},
              {n:'Fresh Greens', c:['#F2F7EE','#5B7F3C','#26331A'], note:'Fresh green for healthy and plant based cooking.'},
              {n:'Cafe Cream', c:['#FAF5EC','#9A7B34','#33291A'], note:'Cafe cream for coffee shop and brunch reviews.'}]},
          { id:'langkahjauh', name:'LangkahJauh', niche:'Travel Blog', url:'sample.arsipkreatif/langkahjauh', img:__I[189],
            alt:'A traveler with a backpack looking at mountains on an adventure',
            desc:'A travel blog with destination guides, day by day itineraries, and trip stories for backpackers and families.',
            price:'$25',
            includes:['Destination guides per city and country','Day by day itineraries with cost estimates','Transport and stay tips per destination','Location maps mentioned in articles'],
            versions:[
              {n:'Wide Sky', c:['#EEF6FB','#2E7DA8','#17394D'], note:'Sky blue for mountain, sea, and long journey stories.'},
              {n:'Dusk Sand', c:['#FAF1E6','#C2703D','#38220D'], note:'Dusk sand for road trips and old towns.'},
              {n:'Jungle Green', c:['#EFF6EF','#3E6B35','#1E2B1A'], note:'Jungle green for ecotourism and hiking.'}]},
          { id:'gayahariini', name:'GayaHariIni', niche:'Fashion Blog', url:'sample.arsipkreatif/gayahariini', img:__I[190],
            alt:'A woman in street style walking in the middle of a city',
            desc:'A fashion blog with daily outfit inspiration, seasonal trend coverage, and guides to styling clothes you already own.',
            price:'$25',
            includes:['Outfit inspiration per occasion and season','Trend coverage with complete look photos','Mix and match guides per clothing item','Curated shopping lists with store links'],
            versions:[
              {n:'Chic Monochrome', c:['#FFFFFF','#111111','#8C8C8C'], note:'Firm black and white like a capital fashion magazine.'},
              {n:'Soft Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastel for modest and hijab fashion readers.'},
              {n:'Bold Color', c:['#FDF6EC','#D6336C','#38101F'], note:'Bold color for street style and Gen Z.'}]},
          { id:'tumbuhbersama', name:'TumbuhBersama', niche:'Parenting Blog', url:'sample.arsipkreatif/tumbuhbersama', img:__I[191],
            alt:'A mother and child playing together happily at home',
            desc:'A parenting blog with development guides per age, kids activity ideas, and honest stories from new parents.',
            price:'$25',
            includes:['Guides per child age stage','Activity and play ideas at home','Q&A with child experts per topic','Parent experience stories per category'],
            versions:[
              {n:'Soft Sage', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Calming sage green for new parents.'},
              {n:'Cheerful Yellow', c:['#FFF9E8','#D9A514','#38300F'], note:'Cheerful yellow for fun kids activities.'},
              {n:'Calm Blue', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Calm blue for health and development topics.'}]},
          { id:'uangpintar', name:'UangPintar', niche:'Personal Finance Blog', url:'sample.arsipkreatif/uangpintar', img:__I[192],
            alt:'Personal finance planning with a notebook and arranged money',
            desc:'A personal finance blog about budgeting, emergency funds, and beginner investing, written in everyday language.',
            price:'$25',
            includes:['Budget and emergency fund guides per stage','Investment instrument explainers for beginners','Simple financial goal calculators','Article series per goal: home, retirement, education'],
            versions:[
              {n:'Money Green', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Trustworthy finance green for beginner readers.'},
              {n:'Serious Navy', c:['#EEF2F7','#2C4A73','#16222F'], note:'Serious navy for young professional readers.'},
              {n:'Tidy White', c:['#FFFFFF','#9A7B34','#33291A'], note:'Tidy white with gold accents for a premium feel.'}]},
          { id:'sehatalami', name:'SehatAlami', niche:'Health & Wellness Blog', url:'sample.arsipkreatif/sehatalami', img:__I[193],
            alt:'A healthy lifestyle with yoga and wellness in the morning',
            desc:'A health and wellness blog with healthy living guides, nutrition, and mental health for general readers.',
            price:'$25',
            includes:['Healthy living guides per topic','Nutrition articles and weekly healthy recipes','Mental health and stress management','Common symptom explainers with expert references'],
            versions:[
              {n:'Fresh Teal', c:['#EDF7F5','#1F7A6D','#14302B'], note:'Fresh teal for a clean and healthy feel.'},
              {n:'Wellness Sage', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Natural sage for wellness and balanced living.'},
              {n:'Clinical White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clinical white for medically explained articles.'}]},
          { id:'rodakini', name:'RodaKini', niche:'Automotive Blog', url:'sample.arsipkreatif/rodakini', img:__I[194],
            alt:'A car driving on a highway on an automotive journey',
            desc:'An automotive blog with car and motorcycle reviews, maintenance tips, and road trip coverage for wheel enthusiasts.',
            price:'$25',
            includes:['Vehicle reviews with scores per aspect','Maintenance and workshop tips for beginners','Industry news and new model launches','Touring and road trip coverage'],
            versions:[
              {n:'Dark Asphalt', c:['#121316','#D8542E','#EDEBE6'], note:'Asphalt dark with orange accents for engine fans.'},
              {n:'Bright Steel', c:['#EEF1F4','#4A6076','#1B2530'], note:'Bright steel for technical and tidy reviews.'},
              {n:'Racing Red', c:['#FDF0EC','#C2432B','#38160E'], note:'Racing red for motorsport and touring coverage.'}]},
          { id:'layarcerita', name:'LayarCerita', niche:'Film & Series Blog', url:'sample.arsipkreatif/layarcerita', img:__I[195],
            alt:'An audience enjoying a movie in a cinema with popcorn',
            desc:'A film blog with spoiler free reviews, weekly watch recommendations, and cinema essays for screen lovers.',
            price:'$25',
            includes:['Film and series reviews with star scores','Watch recommendations per mood and genre','Cinema essays and analysis per theme','A release calendar of films readers await'],
            versions:[
              {n:'Cinema Dark', c:['#0E0D12','#C9AE6E','#EFE8D8'], note:'Cinema dark with gold accents for premium reviews.'},
              {n:'Screen Neon', c:['#100F1A','#7A4FD0','#ECE9F7'], note:'Screen neon for series and pop culture readers.'},
              {n:'Critic Paper', c:['#FAF8F3','#171410','#9A7B34'], note:'Critic paper like a classic film journal.'}]},
          { id:'rakbuku', name:'RakBuku', niche:'Book & Literature Blog', url:'sample.arsipkreatif/rakbuku', img:__I[196],
            alt:'A stack of books being read in a warm and cozy library',
            desc:'A book blog with reading reviews, recommendations per genre, and publishing world news for loyal readers.',
            price:'$25',
            includes:['Book reviews with scores and favorite quotes','Reading recommendations per genre and mood','Author interviews and publishing news','Reading challenges and a reader book club'],
            versions:[
              {n:'Antique Paper', c:['#FAF4E8','#8A5A2B','#2B1D12'], note:'Antique paper for literature and classic reviews.'},
              {n:'Library Green', c:['#F0F5EE','#3E6B35','#1E2B1A'], note:'Calm library green for serious readers.'},
              {n:'Modern White', c:['#FFFFFF','#C2703D','#33261B'], note:'Modern white for popular book recommendations.'}]},
          { id:'bingkaiku', name:'BingkaiKu', niche:'Photography Blog', url:'sample.arsipkreatif/bingkaiku', img:__I[197],
            alt:'A photographer holding a camera and photographing a subject',
            desc:'A photography blog with technique tutorials, stories behind photos, and gear reviews for beginners to advanced shooters.',
            price:'$25',
            includes:['Technique tutorials per photography genre','Stories behind photos with camera setting data','Lens and camera reviews with sample results','A weekly themed reader photo gallery'],
            versions:[
              {n:'Black Gallery', c:['#12100C','#EFE8D8','#9A7B34'], note:'Gallery black so photos take the main stage.'},
              {n:'Studio White', c:['#FFFFFF','#171410','#8C8578'], note:'Studio white for clean and technical tutorials.'},
              {n:'Warm Film', c:['#FAF3E7','#B4552D','#332016'], note:'Warm like analog film for street photography.'}]},
          { id:'hidupringan', name:'HidupRingan', niche:'Lifestyle Blog', url:'sample.arsipkreatif/hidupringan', img:__I[198],
            alt:'A minimal morning desk with coffee and a lifestyle journal',
            desc:'A lifestyle blog about morning habits, minimalism, and light productivity for busy city workers.',
            price:'$25',
            includes:['Routines and habits per life theme','Minimalism and living space organizing','Light productivity without excessive pressure','Weekly journals and writer reflections'],
            versions:[
              {n:'Calm Beige', c:['#F7F2E9','#A68A5B','#38301F'], note:'Calm beige for warm minimalist living.'},
              {n:'Airy White', c:['#FFFFFF','#7A8B5A','#2E3325'], note:'Roomy white with leaf green for a light feel.'},
              {n:'Morning Sage', c:['#F2F5EE','#6B7F4E','#262B1E'], note:'Morning sage for routines and daily journals.'}]},
          { id:'bisnismula', name:'BisnisMula', niche:'Business & SME Blog', url:'sample.arsipkreatif/bisnismula', img:__I[199],
            alt:'A small business owner working in their own shop',
            desc:'A business blog for SMEs and freelancers: real business case studies, marketing guides, and operations management.',
            price:'$25',
            includes:['SME case studies with real numbers','Online marketing guides per channel','Stock, cash, and small team management','Business owner interviews per industry'],
            versions:[
              {n:'Business Navy', c:['#EEF2F7','#2C4A73','#16222F'], note:'Business navy for serious business owner readers.'},
              {n:'SME Orange', c:['#FFF6EC','#D8542E','#3A2318'], note:'Spirit orange for SMEs and online sellers.'},
              {n:'Growth Green', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Growth green for rising business stories.'}]},
          { id:'lapangankini', name:'LapanganKini', niche:'Sports Blog', url:'sample.arsipkreatif/lapangankini', img:__I[200],
            alt:'An athlete running with sports action in a stadium',
            desc:'A sports blog with match coverage, athlete profiles, and training guides for sports fan readers.',
            price:'$25',
            includes:['Match coverage and analysis per sport','Athlete profiles and career journeys','Training and fitness guides per level','Match schedules and the latest results'],
            versions:[
              {n:'Field Green', c:['#EFF7F0','#2F7D4F','#1C2A1F'], note:'Field green for football and team sports coverage.'},
              {n:'Podium Red', c:['#FDF0EC','#C2432B','#38160E'], note:'Podium red for racing and martial arts coverage.'},
              {n:'Stadium Blue', c:['#EEF4FB','#2B5EA7','#16283F'], note:'Stadium blue for match data analysis.'}]},
          { id:'nadacerita', name:'NadaCerita', niche:'Music Blog', url:'sample.arsipkreatif/nadacerita', img:__I[201],
            alt:'A musician playing guitar in a live music performance',
            desc:'A music blog with album reviews, concert coverage, and local scene stories for tone loving readers.',
            price:'$25',
            includes:['Album and single reviews with scores','Concert and festival coverage per city','Musician profiles and local scene stories','Curated playlists per theme and season'],
            versions:[
              {n:'Stage Dark', c:['#0E0D12','#D6336C','#F6E8F0'], note:'Stage dark with magenta for concert coverage.'},
              {n:'Vinyl Cream', c:['#FAF5EC','#9A7B34','#33291A'], note:'Vinyl cream for album and classical music reviews.'},
              {n:'Scene Neon', c:['#100F1A','#22D3EE','#E6EDF3'], note:'Scene neon for electronic and indie music.'}]},
          { id:'ruangbelajar', name:'RuangBelajar', niche:'Education Blog', url:'sample.arsipkreatif/ruangbelajar', img:__I[202],
            alt:'Students studying together with books in a library',
            desc:'An education blog with study tips, scholarship guides, and teacher stories for students and parents.',
            price:'$25',
            includes:['Study tips per level and subject','Domestic and overseas scholarship guides','Teacher stories and classroom practices that work','Curated free learning resources per topic'],
            versions:[
              {n:'Class Blue', c:['#EEF5FB','#2B6CB0','#17304D'], note:'Bright class blue for students.'},
              {n:'Board Yellow', c:['#FFF9E8','#D9A514','#38300F'], note:'Chalkboard yellow for teachers and educators.'},
              {n:'Campus Green', c:['#EFF7F1','#2F6B45','#1C2A1F'], note:'Campus green for scholarship and career guides.'}]},
          { id:'loronggelap', name:'LorongGelap', niche:'Horror & Mystery Blog', url:'sample.arsipkreatif/loronggelap', img:__I[203],
            alt:'A dark spooky old house on a foggy night',
            desc:'A horror blog with scary stories per region, urban legends, and horror film reviews for mystery loving readers.',
            price:'$25',
            includes:['Horror stories per region and theme','Urban legends with story source tracing','Horror film and series reviews per year','Reader story threads with strict moderation'],
            versions:[
              {n:'Fog Black', c:['#0B0B0E','#8C8578','#E8E4DA'], note:'Foggy black for gripping night stories.'},
              {n:'Blood Red', c:['#140B0D','#A31621','#F0E4E4'], note:'Dark red for extreme horror reviews.'},
              {n:'Tomb Gray', c:['#17181C','#9AA3AD','#EDF0F2'], note:'Tomb gray for cold urban legends.'}]},
          { id:'jejakmasa', name:'JejakMasa', niche:'History Blog', url:'sample.arsipkreatif/jejakmasa', img:__I[204],
            alt:'A historical temple and ruins with ancient architecture',
            desc:'A history blog with stories of civilizations, figures, and events from the archipelago and the world, written narratively with clear sources.',
            price:'$25',
            includes:['Event stories per period and region','Figure profiles with life timelines','Histories of places and buildings still standing','Source lists and further reading per article'],
            versions:[
              {n:'Archive Bronze', c:['#FAF4E8','#9A7B34','#33291A'], note:'Archive bronze for classic tales and kingdoms.'},
              {n:'Ancient Brick', c:['#F8F0E8','#A0522D','#331D10'], note:'Ancient brick for place histories and relics.'},
              {n:'Museum White', c:['#FFFFFF','#4A6076','#1B2530'], note:'Museum white for school education articles.'}]},
          { id:'cekdulu', name:'CekDulu', niche:'Product Review Blog', url:'sample.arsipkreatif/cekdulu', img:__I[205],
            alt:'Unboxing a new gadget on a tidy product review desk',
            desc:'A product review blog with honest hands on tests, product comparisons, and buying guides before you spend.',
            price:'$25',
            includes:['Hands on reviews with scores per aspect','Two product comparisons in one table','Buying guides per need and budget','Best product lists per category and year'],
            versions:[
              {n:'Test White', c:['#FFFFFF','#D8542E','#1D3A2A'], note:'Test white with orange accents for an objective feel.'},
              {n:'Compare Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Comparison blue for clear tables and scores.'},
              {n:'Gear Dark', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gear dark for premium gadget reviews.'}]}
        ]
      };

      var SSDESIGNS = {
        id: [
          { id:'metrikly', name:'Metrikly', niche:'SaaS Analitik Data', url:'contoh.arsipkreatif/metrikly', img:__I[11],
            alt:'Laptop menampilkan dashboard analitik data dengan grafik garis dan batang berwarna teal',
            desc:'Situs SaaS analitik data multi halaman dengan halaman fitur per modul, dokumentasi API, dan preview dashboard berisi grafik real time, laporan terjadwal, dan ekspor data.',
            price:'$50',
            includes:['Halaman fitur: dashboard, laporan, integrasi, API','Preview dashboard: grafik, KPI, dan tabel data','Halaman harga tiga paket plus tabel perbandingan','Dokumentasi dan blog produk terstruktur'],
            versions:[
              {n:'Analitik Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap dengan aksen teal, terasa teknis dan fokus pada data.'},
              {n:'Analitik Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Bersih dan ringan untuk tim bisnis yang non teknis.'},
              {n:'Analitik Kontras', c:['#101418','#F5C518','#F4F6F8'], note:'Hitam dan kuning tegas untuk produk data yang berani tampil.'}]},
          { id:'klienhub', name:'KlienHub', niche:'CRM dan Manajemen Pelanggan', url:'contoh.arsipkreatif/klienhub', img:__I[206],
            alt:'Tim penjualan meninjau pipeline CRM di layar laptop saat rapat',
            desc:'Situs CRM lengkap dengan halaman fitur pipeline, manajemen kontak, dan otomasi tindak lanjut, plus preview dashboard berisi papan pipeline penjualan per tahap dan aktivitas tim.',
            price:'$50',
            includes:['Halaman fitur: pipeline, kontak, email, laporan','Preview dashboard: papan pipeline seret dan lepas','Halaman harga per jumlah pengguna','Studi kasus tim sales dan halaman integrasi'],
            versions:[
              {n:'Pipeline Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru tepercaya untuk tim sales korporat dan B2B.'},
              {n:'Pipeline Hangat', c:['#FFF7EC','#E4572E','#33231A'], note:'Hangat dan energik untuk tim sales UKM yang cepat bergerak.'},
              {n:'Pipeline Mono', c:['#F7F7F5','#171410','#8A8378'], note:'Monokrom tenang untuk konsultan dan agensi penjualan.'}]},
          { id:'alurkerja', name:'AlurKerja', niche:'Manajemen Proyek dan Tim', url:'contoh.arsipkreatif/alurkerja', img:__I[207],
            alt:'Tim proyek berdiskusi mengelilingi laptop di ruang rapat kantor',
            desc:'Situs manajemen proyek multi halaman: fitur papan tugas, linimasa, dan beban kerja tim, dengan preview dashboard proyek berisi papan kanban, kalender, dan laporan progres.',
            price:'$45',
            includes:['Halaman fitur: papan, linimasa, dokumen, laporan','Preview dashboard: kanban, kalender, dan grafik progres','Halaman harga per anggota tim','Halaman solusi untuk tim produk, marketing, dan operasional'],
            versions:[
              {n:'Kanban Ceria', c:['#FFF6EC','#D8542E','#264653'], note:'Warna cerah dan ramah untuk tim kreatif dan startup.'},
              {n:'Kanban Tenang', c:['#F2F7F4','#2F6B45','#1E3319'], note:'Hijau tenang untuk tim operasional dan NGO.'},
              {n:'Kanban Gelap', c:['#14171C','#7C9EF8','#E8EDF5'], note:'Gelap fokus untuk tim engineering yang bekerja malam.'}]},
          { id:'kasbuku', name:'KasBuku', niche:'Akuntansi dan Keuangan Bisnis', url:'contoh.arsipkreatif/kasbuku', img:__I[208],
            alt:'Tangan memakai kalkulator di atas dokumen laporan keuangan dan grafik',
            desc:'Situs SaaS akuntansi untuk bisnis: fitur jurnal otomatis, faktur, dan laporan pajak, dengan preview dashboard berisi arus kas, laba rugi, dan daftar faktur jatuh tempo.',
            price:'$45',
            includes:['Halaman fitur: jurnal, faktur, stok, laporan pajak','Preview dashboard: arus kas dan ringkasan laba rugi','Halaman harga untuk UKM sampai perusahaan menengah','Halaman mitra akuntan dan panduan migrasi data'],
            versions:[
              {n:'Ledger Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik dan mapan, cocok untuk firma akuntansi dan klien korporat.'},
              {n:'Ledger Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar dan ringan untuk pemilik UKM yang baru go digital.'},
              {n:'Ledger Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal biru untuk perusahaan dengan banyak cabang.'}]},
          { id:'talentaone', name:'TalentaOne', niche:'HR dan Rekrutmen', url:'contoh.arsipkreatif/talentaone', img:__I[209],
            alt:'Sesi wawancara kerja antara perekrut dan kandidat di kantor modern',
            desc:'Situs platform HR lengkap: fitur rekrutmen, data karyawan, cuti, dan penggajian, dengan preview dashboard berisi pipeline kandidat, kalender wawancara, dan ringkasan kehadiran.',
            price:'$50',
            includes:['Halaman fitur: rekrutmen, absensi, cuti, payroll','Preview dashboard: pipeline kandidat dan jadwal wawancara','Halaman portal karier untuk perusahaan klien','Halaman harga per karyawan per bulan'],
            versions:[
              {n:'Rekrut Ramah', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Lembut dan manusiawi untuk employer branding yang hangat.'},
              {n:'Rekrut Korporat', c:['#EFF4FB','#33566E','#16232C'], note:'Stabil dan resmi untuk perusahaan besar dan BUMN.'},
              {n:'Rekrut Segar', c:['#F2F8FF','#2F9E6E','#17352A'], note:'Segar dan cepat untuk startup yang sedang agresif merekrut.'}]},
          { id:'sapabot', name:'SapaBot', niche:'AI Chatbot dan Asisten Virtual', url:'contoh.arsipkreatif/sapabot', img:__I[210],
            alt:'Seseorang memegang ponsel dengan layar percakapan chat yang aktif',
            desc:'Situs produk AI chatbot multi halaman: fitur balasan otomatis, basis pengetahuan, dan serah terima ke agen manusia, dengan preview dashboard berisi statistik percakapan dan editor alur bot.',
            price:'$50',
            includes:['Halaman fitur: alur bot, basis pengetahuan, kanal chat','Preview dashboard: statistik chat dan editor alur visual','Demo widget chat langsung di halaman produk','Halaman harga per jumlah percakapan'],
            versions:[
              {n:'Chat Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria dan akrab untuk toko online dan layanan konsumen.'},
              {n:'Chat Tenang', c:['#EFF6FB','#2E7D74','#17322E'], note:'Tenang dan tepercaya untuk klinik, bank, dan layanan resmi.'},
              {n:'Chat Futuristik', c:['#0E1116','#8B7CF6','#EDEBFF'], note:'Gelap futuristik untuk produk AI yang ingin tampil mutakhir.'}]},
          { id:'katapintar', name:'KataPintar', niche:'AI Content Writer', url:'contoh.arsipkreatif/katapintar', img:__I[211],
            alt:'Seseorang menulis catatan di buku di atas laptop dengan secangkir kopi',
            desc:'Situs AI content writer dengan halaman fitur generator artikel, copywriting iklan, dan parafrase, plus preview dashboard berisi editor dokumen, riwayat tulisan, dan kredit kata.',
            price:'$45',
            includes:['Halaman fitur: artikel, iklan, media sosial, email','Preview dashboard: editor AI dan pustaka template tulisan','Halaman harga per kredit kata','Galeri contoh hasil tulisan per kategori'],
            versions:[
              {n:'Tulis Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat seperti kertas dan kopi, cocok untuk penulis dan blogger.'},
              {n:'Tulis Bersih', c:['#FFFFFF','#171410','#9A7B34'], note:'Minimalis bersih untuk tim konten dan agensi.'},
              {n:'Tulis Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Kontras berani untuk brand yang bermain di media sosial.'}]},
          { id:'lukisai', name:'LukisAI', niche:'AI Image Generator', url:'contoh.arsipkreatif/lukisai', img:__I[212],
            alt:'Karya seni digital berwarna cerah hasil generator gambar AI',
            desc:'Situs AI image generator dengan halaman fitur text to image, edit gaya, dan upscale, plus preview dashboard berisi galeri hasil karya, antrean render, dan kredit gambar pengguna.',
            price:'$50',
            includes:['Halaman fitur: text to image, gaya, upscale, API','Preview dashboard: galeri karya dan riwayat render','Galeri publik contoh karya per gaya','Halaman harga per kredit gambar dan paket kreator'],
            versions:[
              {n:'Galeri Gelap', c:['#100E0A','#C9AE6E','#EFE8D8'], note:'Galeri gelap elegan agar karya warna warni jadi bintang.'},
              {n:'Galeri Pelangi', c:['#1B1030','#E4579E','#FFF0F7'], note:'Berani dan ekspresif untuk kreator media sosial.'},
              {n:'Galeri Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk ilustrator dan brand lifestyle.'}]},
          { id:'bugartrack', name:'BugarTrack', niche:'Aplikasi Fitness Tracking', url:'contoh.arsipkreatif/bugartrack', img:__I[213],
            alt:'Seseorang memegang ponsel aplikasi latihan dengan jam kebugaran di pergelangan',
            desc:'Situs aplikasi fitness tracking multi halaman: fitur catatan latihan, target harian, dan tantangan komunitas, dengan preview dashboard berisi grafik aktivitas, rekor pribadi, dan kalender latihan.',
            price:'$45',
            includes:['Halaman fitur: latihan, nutrisi, tidur, tantangan','Preview dashboard: grafik aktivitas dan rekor pribadi','Halaman untuk gym dan pelatih sebagai mitra','Halaman harga freemium dan premium tahunan'],
            versions:[
              {n:'Energi Oranye', c:['#FFF6EC','#E4572E','#2B1D12'], note:'Energik dan membakar semangat untuk komunitas lari dan gym.'},
              {n:'Energi Gelap', c:['#101418','#B8E62E','#F2F7E4'], note:'Gelap dengan aksen lime untuk atlet dan pelatih serius.'},
              {n:'Energi Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar dan ramah untuk pemula yang baru mulai hidup sehat.'}]},
          { id:'dompetku', name:'DompetKu', niche:'Aplikasi Keuangan Pribadi', url:'contoh.arsipkreatif/dompetku', img:__I[214],
            alt:'Tangan memegang ponsel yang menampilkan aplikasi pencatat keuangan pribadi',
            desc:'Situs aplikasi keuangan pribadi: fitur catat pengeluaran, anggaran per kategori, dan target tabungan, dengan preview dashboard berisi ringkasan saldo, grafik arus uang, dan pengingat tagihan.',
            price:'$40',
            includes:['Halaman fitur: anggaran, tabungan, tagihan, laporan','Preview dashboard: grafik arus uang dan skor keuangan','Halaman edukasi keuangan dan kalkulator target','Halaman harga gratis, plus, dan keluarga'],
            versions:[
              {n:'Dompet Tenang', c:['#EFF6FB','#2E7D74','#17322E'], note:'Toska tenang untuk rasa aman mengelola uang.'},
              {n:'Dompet Cerah', c:['#FFF7E8','#C99327','#3A2C12'], note:'Cerah optimistis untuk anak muda dan perantau.'},
              {n:'Dompet Premium', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Gelap premium untuk profesional dan investor ritel.'}]},
          { id:'bahasaku', name:'BahasaKu', niche:'Aplikasi Belajar Bahasa', url:'contoh.arsipkreatif/bahasaku', img:__I[215],
            alt:'Pelajar perempuan belajar bahasa secara online dengan laptop dan headphone',
            desc:'Situs aplikasi belajar bahasa multi halaman: fitur pelajaran harian, latihan percakapan, dan uji level, dengan preview dashboard berisi peta progres, seri belajar, dan papan peringkat.',
            price:'$45',
            includes:['Halaman fitur: pelajaran, percakapan, kuis, sertifikat','Preview dashboard: progres belajar dan seri harian','Halaman bahasa yang tersedia dan level CEFR','Halaman harga individu, keluarga, dan sekolah'],
            versions:[
              {n:'Belajar Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria dan memotivasi untuk pelajar muda dan pemula.'},
              {n:'Belajar Fokus', c:['#F5F7FA','#2456A6','#12233C'], note:'Rapi dan serius untuk persiapan ujian dan kerja.'},
              {n:'Belajar Santai', c:['#FBF3EE','#7A9B6D','#2E3A28'], note:'Santai bernuansa alam untuk pembelajar dewasa.'}]},
          { id:'suratlaris', name:'SuratLaris', niche:'Email Marketing', url:'contoh.arsipkreatif/suratlaris', img:__I[216],
            alt:'Seseorang membuka email promosi di ponsel dan laptop di meja kerja',
            desc:'Situs platform email marketing lengkap: fitur editor seret dan lepas, otomasi, dan segmentasi kontak, dengan preview dashboard berisi statistik kampanye, kurva buka klik, dan daftar kontak.',
            price:'$50',
            includes:['Halaman fitur: editor, otomasi, segmentasi, A/B test','Preview dashboard: statistik kampanye dan pertumbuhan daftar','Galeri template email per industri','Halaman harga per jumlah kontak'],
            versions:[
              {n:'Kampanye Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Kontras tinggi untuk brand e-commerce yang agresif promosi.'},
              {n:'Kampanye Bersih', c:['#FFFFFF','#2456A6','#16283F'], note:'Bersih dan profesional untuk SaaS dan layanan B2B.'},
              {n:'Kampanye Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat untuk brand kuliner, fashion, dan lifestyle.'}]},
          { id:'bantudesk', name:'BantuDesk', niche:'Helpdesk dan Customer Support', url:'contoh.arsipkreatif/bantudesk', img:__I[217],
            alt:'Agen customer support tersenyum memakai headset di depan laptop',
            desc:'Situs helpdesk multi halaman: fitur tiket, live chat, dan basis pengetahuan, dengan preview dashboard berisi antrean tiket, SLA per prioritas, dan skor kepuasan pelanggan.',
            price:'$50',
            includes:['Halaman fitur: tiket, live chat, basis pengetahuan','Preview dashboard: antrean tiket dan pantauan SLA','Halaman pusat bantuan contoh yang bisa ditelusuri','Halaman harga per agen dan per kanal'],
            versions:[
              {n:'Dukungan Ramah', c:['#FBF7F0','#C98A7D','#4A3A35'], note:'Ramah dan menenangkan untuk layanan konsumen brand ritel.'},
              {n:'Dukungan Profesional', c:['#EFF4FB','#2456A6','#12233C'], note:'Profesional untuk SaaS B2B dan layanan keuangan.'},
              {n:'Dukungan Tenang', c:['#F2F7F4','#2E7D74','#17322E'], note:'Tenang dan jernih untuk klinik dan layanan publik.'}]},
          { id:'tandasah', name:'TandaSah', niche:'E-Signature dan Manajemen Dokumen', url:'contoh.arsipkreatif/tandasah', img:__I[218],
            alt:'Tangan menandatangani dokumen kontrak dengan pena secara close up',
            desc:'Situs e-signature lengkap: fitur tanda tangan digital, alur persetujuan, dan jejak audit, dengan preview dashboard berisi daftar dokumen, status tanda tangan, dan arsip kontrak.',
            price:'$50',
            includes:['Halaman fitur: tanda tangan, alur persetujuan, template','Preview dashboard: status dokumen dan jejak audit','Halaman keamanan dan kepatuhan hukum','Halaman harga per pengguna dan per dokumen'],
            versions:[
              {n:'Dokumen Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal dan meyakinkan untuk hukum, HR, dan keuangan.'},
              {n:'Dokumen Modern', c:['#FFFFFF','#2F9E6E','#17352A'], note:'Modern dan cepat untuk startup dan tim sales.'},
              {n:'Dokumen Aman', c:['#14171C','#C9AE6E','#EFE8D8'], note:'Gelap berwibawa untuk dokumen bernilai tinggi.'}]},
          { id:'serverku', name:'ServerKu', niche:'Cloud Hosting dan Server', url:'contoh.arsipkreatif/serverku', img:__I[219],
            alt:'Koridor pusat data dengan deretan rak server di kedua sisi',
            desc:'Situs cloud hosting multi halaman: fitur VPS, server dedicated, dan domain, dengan preview dashboard berisi status server, grafik pemakaian sumber daya, dan pengelolaan tagihan.',
            price:'$50',
            includes:['Halaman fitur: VPS, dedicated, domain, SSL','Preview dashboard: status server dan grafik pemakaian','Halaman status jaringan dan jaminan uptime','Halaman harga per spesifikasi server'],
            versions:[
              {n:'Server Gelap', c:['#0B1220','#37C978','#E8F5EC'], note:'Gelap teknis dengan aksen hijau terminal untuk developer.'},
              {n:'Server Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru tepercaya untuk perusahaan dan instansi.'},
              {n:'Server Minimal', c:['#F7F7F5','#171410','#8A8378'], note:'Minimal dan cepat untuk indie hacker dan studio kecil.'}]},
          { id:'amansiber', name:'AmanSiber', niche:'Cybersecurity dan Keamanan', url:'contoh.arsipkreatif/amansiber', img:__I[220],
            alt:'Petugas keamanan siber memantau banyak layar di pusat operasi keamanan',
            desc:'Situs platform cybersecurity: fitur pemantauan ancaman, pemindaian celah, dan respons insiden, dengan preview dashboard berisi peta ancaman, skor risiko, dan daftar insiden aktif.',
            price:'$50',
            includes:['Halaman fitur: pemantauan, pemindaian, respons insiden','Preview dashboard: skor risiko dan daftar insiden','Halaman kepatuhan dan sertifikasi keamanan','Halaman harga untuk UKM sampai enterprise'],
            versions:[
              {n:'Siber Gelap', c:['#0A0F0D','#37C978','#E8F5EC'], note:'Gelap waspada khas pusat operasi keamanan.'},
              {n:'Siber Waspada', c:['#171008','#F0A13C','#FFF3DF'], note:'Aksen amber peringatan untuk produk deteksi ancaman.'},
              {n:'Siber Korporat', c:['#F5F7FA','#33566E','#16232C'], note:'Rapi dan resmi untuk klien enterprise dan perbankan.'}]},
          { id:'jumpaonline', name:'JumpaOnline', niche:'Video Conference dan Meeting', url:'contoh.arsipkreatif/jumpaonline', img:__I[221],
            alt:'Layar laptop menampilkan rapat video conference dengan banyak peserta',
            desc:'Situs platform video conference multi halaman: fitur ruang rapat, rekaman cloud, dan webinar, dengan preview dashboard berisi jadwal rapat, daftar rekaman, dan statistik peserta.',
            price:'$50',
            includes:['Halaman fitur: rapat, webinar, rekaman, ruang tim','Preview dashboard: jadwal rapat dan arsip rekaman','Halaman perbandingan dengan kompetitor','Halaman harga per host dan paket webinar'],
            versions:[
              {n:'Rapat Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang dan bersahabat untuk tim kerja hibrida.'},
              {n:'Rapat Gelap', c:['#14171C','#7C9EF8','#E8EDF5'], note:'Gelap fokus untuk sesi kerja malam dan webinar besar.'},
              {n:'Rapat Santai', c:['#FFF6EC','#E4572E','#33231A'], note:'Santai dan hangat untuk komunitas dan kelas online.'}]},
          { id:'situsku', name:'SitusKu', niche:'Website Builder dan Toko Online SaaS', url:'contoh.arsipkreatif/situsku', img:__I[222],
            alt:'Desainer menyusun tampilan website di monitor besar di meja kerja',
            desc:'Situs website builder lengkap: fitur editor seret dan lepas, template, dan toko online bawaan, dengan preview dashboard berisi daftar situs, statistik kunjungan, dan pesanan toko.',
            price:'$45',
            includes:['Halaman fitur: editor, template, toko online, domain','Preview dashboard: statistik situs dan pesanan toko','Galeri template per kategori usaha','Halaman harga gratis, personal, dan bisnis'],
            versions:[
              {n:'Kreator Warna', c:['#FFF6EC','#D8542E','#264653'], note:'Penuh warna untuk kreator dan toko online fashion.'},
              {n:'Kreator Bersih', c:['#FFFFFF','#171410','#9A7B34'], note:'Bersih galeri untuk portofolio dan jasa profesional.'},
              {n:'Kreator Berani', c:['#17181C','#F5C518','#FFF7E0'], note:'Berani kontras untuk brand anak muda dan komunitas.'}]},
          { id:'propertios', name:'PropertiOS', niche:'Manajemen Properti dan Sewa', url:'contoh.arsipkreatif/propertios', img:__I[223],
            alt:'Deretan gedung apartemen modern di bawah langit biru cerah',
            desc:'Situs SaaS manajemen properti: fitur data unit, kontrak sewa, dan tagihan penghuni, dengan preview dashboard berisi okupansi, pembayaran sewa, dan tiket perawatan gedung.',
            price:'$50',
            includes:['Halaman fitur: unit, kontrak, tagihan, perawatan','Preview dashboard: okupansi dan arus pembayaran sewa','Halaman solusi untuk apartemen, kos, dan ruko','Halaman harga per jumlah unit'],
            versions:[
              {n:'Properti Kokoh', c:['#EFF1F3','#33566E','#16232C'], note:'Kokoh dan resmi untuk pengelola apartemen dan gedung.'},
              {n:'Properti Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat untuk pengelola kos dan guesthouse modern.'},
              {n:'Properti Modern', c:['#F5F7FA','#2F9E6E','#17352A'], note:'Modern segar untuk startup manajemen properti.'}]},
          { id:'kasirku', name:'KasirKu', niche:'POS dan Reservasi Restoran SaaS', url:'contoh.arsipkreatif/kasirku', img:__I[224],
            alt:'Tablet POS kasir menampilkan menu di meja kasir sebuah kafe',
            desc:'Situs SaaS POS restoran multi halaman: fitur kasir, reservasi meja, dan stok bahan, dengan preview dashboard berisi penjualan harian, menu terlaris, dan denah meja restoran.',
            price:'$45',
            includes:['Halaman fitur: POS, reservasi, dapur, stok bahan','Preview dashboard: penjualan dan menu terlaris','Halaman solusi untuk kafe, restoran, dan cloud kitchen','Halaman harga per outlet dan paket multi cabang'],
            versions:[
              {n:'Kasir Hangat', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Hangat menggugah selera untuk restoran dan kafe.'},
              {n:'Kasir Cepat', c:['#FFFFFF','#2456A6','#12233C'], note:'Cepat dan efisien untuk gerai cepat saji dan kopi.'},
              {n:'Kasir Premium', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium gelap untuk fine dining dan lounge.'}]}
        ],
        en: [
          { id:'metrikly', name:'Metrikly', niche:'Data Analytics SaaS', url:'sample.arsipkreatif/metrikly', img:__I[11],
            alt:'A laptop showing a data analytics dashboard with teal line and bar charts',
            desc:'A multi page data analytics SaaS website with a feature page per module, API documentation, and a dashboard preview with real time charts, scheduled reports, and data exports.',
            price:'$50',
            includes:['Feature pages: dashboard, reports, integrations, API','Dashboard preview: charts, KPIs, and data tables','Pricing page with three plans and a comparison table','Structured product documentation and blog'],
            versions:[
              {n:'Dark Analytics', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Dark with teal accents, technical and data focused.'},
              {n:'Light Analytics', c:['#FFFFFF','#2456A6','#16283F'], note:'Clean and light for non technical business teams.'},
              {n:'Contrast Analytics', c:['#101418','#F5C518','#F4F6F8'], note:'Bold black and yellow for a data product that stands out.'}]},
          { id:'klienhub', name:'KlienHub', niche:'CRM and Customer Management', url:'sample.arsipkreatif/klienhub', img:__I[206],
            alt:'A sales team reviewing a CRM pipeline on a laptop screen during a meeting',
            desc:'A complete CRM website with pipeline, contact management, and follow up automation feature pages, plus a dashboard preview with a sales pipeline board per stage and team activity.',
            price:'$50',
            includes:['Feature pages: pipeline, contacts, email, reports','Dashboard preview: a drag and drop pipeline board','Pricing page per number of users','Sales team case studies and an integrations page'],
            versions:[
              {n:'Blue Pipeline', c:['#EFF4FB','#2456A6','#12233C'], note:'Trustworthy blue for corporate and B2B sales teams.'},
              {n:'Warm Pipeline', c:['#FFF7EC','#E4572E','#33231A'], note:'Warm and energetic for fast moving SMB sales teams.'},
              {n:'Mono Pipeline', c:['#F7F7F5','#171410','#8A8378'], note:'Calm monochrome for consultants and sales agencies.'}]},
          { id:'alurkerja', name:'AlurKerja', niche:'Project and Team Management', url:'sample.arsipkreatif/alurkerja', img:__I[207],
            alt:'A project team discussing around a laptop in an office meeting room',
            desc:'A multi page project management website: task boards, timelines, and team workload features, with a project dashboard preview containing a kanban board, calendar, and progress reports.',
            price:'$45',
            includes:['Feature pages: boards, timelines, documents, reports','Dashboard preview: kanban, calendar, and progress charts','Pricing page per team member','Solution pages for product, marketing, and operations teams'],
            versions:[
              {n:'Cheerful Kanban', c:['#FFF6EC','#D8542E','#264653'], note:'Bright and friendly for creative teams and startups.'},
              {n:'Calm Kanban', c:['#F2F7F4','#2F6B45','#1E3319'], note:'Calm green for operations teams and NGOs.'},
              {n:'Dark Kanban', c:['#14171C','#7C9EF8','#E8EDF5'], note:'Focused dark for engineering teams working late.'}]},
          { id:'kasbuku', name:'KasBuku', niche:'Business Accounting and Finance', url:'sample.arsipkreatif/kasbuku', img:__I[208],
            alt:'A hand using a calculator over financial report documents and charts',
            desc:'An accounting SaaS website for businesses: automatic journals, invoicing, and tax reports, with a dashboard preview showing cash flow, profit and loss, and due invoices.',
            price:'$45',
            includes:['Feature pages: journals, invoices, stock, tax reports','Dashboard preview: cash flow and profit summaries','Pricing for SMBs up to mid sized companies','Accountant partner page and a data migration guide'],
            versions:[
              {n:'Classic Ledger', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic and established, right for accounting firms and corporate clients.'},
              {n:'Fresh Ledger', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh and light for SMB owners going digital.'},
              {n:'Formal Ledger', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal blue for companies with many branches.'}]},
          { id:'talentaone', name:'TalentaOne', niche:'HR and Recruitment', url:'sample.arsipkreatif/talentaone', img:__I[209],
            alt:'A job interview session between a recruiter and a candidate in a modern office',
            desc:'A complete HR platform website: recruitment, employee data, leave, and payroll features, with a dashboard preview showing a candidate pipeline, interview calendar, and attendance summary.',
            price:'$50',
            includes:['Feature pages: recruitment, attendance, leave, payroll','Dashboard preview: candidate pipeline and interview schedule','A careers portal page for client companies','Pricing page per employee per month'],
            versions:[
              {n:'Friendly Hiring', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft and human for warm employer branding.'},
              {n:'Corporate Hiring', c:['#EFF4FB','#33566E','#16232C'], note:'Stable and official for large companies and state enterprises.'},
              {n:'Fresh Hiring', c:['#F2F8FF','#2F9E6E','#17352A'], note:'Fresh and fast for startups hiring aggressively.'}]},
          { id:'sapabot', name:'SapaBot', niche:'AI Chatbot and Virtual Assistant', url:'sample.arsipkreatif/sapabot', img:__I[210],
            alt:'A person holding a phone with an active chat conversation on screen',
            desc:'A multi page AI chatbot product website: automatic replies, a knowledge base, and human agent handover features, with a dashboard preview showing conversation statistics and a visual bot flow editor.',
            price:'$50',
            includes:['Feature pages: bot flows, knowledge base, chat channels','Dashboard preview: chat statistics and a visual flow editor','A live chat widget demo on the product page','Pricing page per conversation volume'],
            versions:[
              {n:'Cheerful Chat', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful and familiar for online stores and consumer services.'},
              {n:'Calm Chat', c:['#EFF6FB','#2E7D74','#17322E'], note:'Calm and trustworthy for clinics, banks, and official services.'},
              {n:'Futuristic Chat', c:['#0E1116','#8B7CF6','#EDEBFF'], note:'Futuristic dark for an AI product that wants to look cutting edge.'}]},
          { id:'katapintar', name:'KataPintar', niche:'AI Content Writer', url:'sample.arsipkreatif/katapintar', img:__I[211],
            alt:'A person writing notes in a book on top of a laptop with a cup of coffee',
            desc:'An AI content writer website with article generation, ad copywriting, and paraphrasing feature pages, plus a dashboard preview with a document editor, writing history, and word credits.',
            price:'$45',
            includes:['Feature pages: articles, ads, social media, email','Dashboard preview: an AI editor and a writing template library','Pricing page per word credit','A gallery of sample outputs per category'],
            versions:[
              {n:'Warm Writing', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm like paper and coffee, right for writers and bloggers.'},
              {n:'Clean Writing', c:['#FFFFFF','#171410','#9A7B34'], note:'Clean minimal for content teams and agencies.'},
              {n:'Bold Writing', c:['#17181C','#E4572E','#FFF1E6'], note:'Bold contrast for brands playing on social media.'}]},
          { id:'lukisai', name:'LukisAI', niche:'AI Image Generator', url:'sample.arsipkreatif/lukisai', img:__I[212],
            alt:'Bright colorful digital artwork produced by an AI image generator',
            desc:'An AI image generator website with text to image, style editing, and upscaling feature pages, plus a dashboard preview with a result gallery, a render queue, and user image credits.',
            price:'$50',
            includes:['Feature pages: text to image, styles, upscale, API','Dashboard preview: a work gallery and render history','A public gallery of sample works per style','Pricing per image credit and creator plans'],
            versions:[
              {n:'Dark Gallery', c:['#100E0A','#C9AE6E','#EFE8D8'], note:'An elegant dark gallery that lets colorful work shine.'},
              {n:'Rainbow Gallery', c:['#1B1030','#E4579E','#FFF0F7'], note:'Bold and expressive for social media creators.'},
              {n:'Pastel Gallery', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastels for illustrators and lifestyle brands.'}]},
          { id:'bugartrack', name:'BugarTrack', niche:'Fitness Tracking App', url:'sample.arsipkreatif/bugartrack', img:__I[213],
            alt:'A person holding a workout app phone with a fitness watch on the wrist',
            desc:'A multi page fitness tracking app website: workout logs, daily goals, and community challenges, with a dashboard preview showing activity charts, personal records, and a training calendar.',
            price:'$45',
            includes:['Feature pages: workouts, nutrition, sleep, challenges','Dashboard preview: activity charts and personal records','A partner page for gyms and coaches','Freemium and annual premium pricing'],
            versions:[
              {n:'Orange Energy', c:['#FFF6EC','#E4572E','#2B1D12'], note:'Energetic and motivating for running and gym communities.'},
              {n:'Dark Energy', c:['#101418','#B8E62E','#F2F7E4'], note:'Dark with lime accents for serious athletes and coaches.'},
              {n:'Fresh Energy', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh and friendly for beginners starting a healthy life.'}]},
          { id:'dompetku', name:'DompetKu', niche:'Personal Finance App', url:'sample.arsipkreatif/dompetku', img:__I[214],
            alt:'A hand holding a phone showing a personal finance tracking app',
            desc:'A personal finance app website: expense logging, category budgets, and savings goals, with a dashboard preview showing a balance summary, money flow charts, and bill reminders.',
            price:'$40',
            includes:['Feature pages: budgets, savings, bills, reports','Dashboard preview: money flow charts and a finance score','A financial education page and a goal calculator','Free, plus, and family pricing'],
            versions:[
              {n:'Calm Wallet', c:['#EFF6FB','#2E7D74','#17322E'], note:'Calm teal for a sense of safety in managing money.'},
              {n:'Bright Wallet', c:['#FFF7E8','#C99327','#3A2C12'], note:'Bright and optimistic for young people and newcomers in a city.'},
              {n:'Premium Wallet', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium dark for professionals and retail investors.'}]},
          { id:'bahasaku', name:'BahasaKu', niche:'Language Learning App', url:'sample.arsipkreatif/bahasaku', img:__I[215],
            alt:'A female student learning a language online with a laptop and headphones',
            desc:'A multi page language learning app website: daily lessons, conversation practice, and level tests, with a dashboard preview showing a progress map, learning streaks, and a leaderboard.',
            price:'$45',
            includes:['Feature pages: lessons, conversation, quizzes, certificates','Dashboard preview: learning progress and daily streaks','Available languages and CEFR level pages','Individual, family, and school pricing'],
            versions:[
              {n:'Cheerful Learning', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful and motivating for young learners and beginners.'},
              {n:'Focused Learning', c:['#F5F7FA','#2456A6','#12233C'], note:'Tidy and serious for exam and work preparation.'},
              {n:'Relaxed Learning', c:['#FBF3EE','#7A9B6D','#2E3A28'], note:'Relaxed nature tones for adult learners.'}]},
          { id:'suratlaris', name:'SuratLaris', niche:'Email Marketing', url:'sample.arsipkreatif/suratlaris', img:__I[216],
            alt:'A person opening a promotional email on a phone and laptop at a desk',
            desc:'A complete email marketing platform website: a drag and drop editor, automation, and contact segmentation, with a dashboard preview showing campaign statistics, open and click curves, and contact lists.',
            price:'$50',
            includes:['Feature pages: editor, automation, segmentation, A/B testing','Dashboard preview: campaign statistics and list growth','An email template gallery per industry','Pricing page per contact count'],
            versions:[
              {n:'Bold Campaign', c:['#17181C','#E4572E','#FFF1E6'], note:'High contrast for e-commerce brands with aggressive promos.'},
              {n:'Clean Campaign', c:['#FFFFFF','#2456A6','#16283F'], note:'Clean and professional for SaaS and B2B services.'},
              {n:'Warm Campaign', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm for culinary, fashion, and lifestyle brands.'}]},
          { id:'bantudesk', name:'BantuDesk', niche:'Helpdesk and Customer Support', url:'sample.arsipkreatif/bantudesk', img:__I[217],
            alt:'A smiling customer support agent wearing a headset in front of a laptop',
            desc:'A multi page helpdesk website: tickets, live chat, and a knowledge base, with a dashboard preview showing a ticket queue, SLA per priority, and customer satisfaction scores.',
            price:'$50',
            includes:['Feature pages: tickets, live chat, knowledge base','Dashboard preview: ticket queue and SLA monitoring','A browsable sample help center page','Pricing per agent and per channel'],
            versions:[
              {n:'Friendly Support', c:['#FBF7F0','#C98A7D','#4A3A35'], note:'Friendly and calming for retail brand consumer services.'},
              {n:'Professional Support', c:['#EFF4FB','#2456A6','#12233C'], note:'Professional for B2B SaaS and financial services.'},
              {n:'Calm Support', c:['#F2F7F4','#2E7D74','#17322E'], note:'Calm and clear for clinics and public services.'}]},
          { id:'tandasah', name:'TandaSah', niche:'E-Signature and Document Management', url:'sample.arsipkreatif/tandasah', img:__I[218],
            alt:'A hand signing a contract document with a pen in close up',
            desc:'A complete e-signature website: digital signatures, approval flows, and audit trails, with a dashboard preview showing document lists, signing status, and a contract archive.',
            price:'$50',
            includes:['Feature pages: signatures, approval flows, templates','Dashboard preview: document status and audit trails','A security and legal compliance page','Pricing per user and per document'],
            versions:[
              {n:'Formal Document', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal and convincing for legal, HR, and finance.'},
              {n:'Modern Document', c:['#FFFFFF','#2F9E6E','#17352A'], note:'Modern and fast for startups and sales teams.'},
              {n:'Secure Document', c:['#14171C','#C9AE6E','#EFE8D8'], note:'Authoritative dark for high value documents.'}]},
          { id:'serverku', name:'ServerKu', niche:'Cloud Hosting and Servers', url:'sample.arsipkreatif/serverku', img:__I[219],
            alt:'A data center corridor with rows of server racks on both sides',
            desc:'A multi page cloud hosting website: VPS, dedicated servers, and domains, with a dashboard preview showing server status, resource usage charts, and billing management.',
            price:'$50',
            includes:['Feature pages: VPS, dedicated, domains, SSL','Dashboard preview: server status and usage charts','A network status and uptime guarantee page','Pricing page per server specification'],
            versions:[
              {n:'Dark Server', c:['#0B1220','#37C978','#E8F5EC'], note:'Technical dark with terminal green accents for developers.'},
              {n:'Blue Server', c:['#EFF4FB','#2456A6','#12233C'], note:'Trustworthy blue for companies and institutions.'},
              {n:'Minimal Server', c:['#F7F7F5','#171410','#8A8378'], note:'Minimal and fast for indie hackers and small studios.'}]},
          { id:'amansiber', name:'AmanSiber', niche:'Cybersecurity and Security', url:'sample.arsipkreatif/amansiber', img:__I[220],
            alt:'A cybersecurity officer monitoring many screens in a security operations center',
            desc:'A cybersecurity platform website: threat monitoring, vulnerability scanning, and incident response, with a dashboard preview showing a threat map, risk scores, and active incidents.',
            price:'$50',
            includes:['Feature pages: monitoring, scanning, incident response','Dashboard preview: risk scores and an incident list','A compliance and security certification page','Pricing for SMBs up to enterprise'],
            versions:[
              {n:'Dark Cyber', c:['#0A0F0D','#37C978','#E8F5EC'], note:'Vigilant dark in the style of a security operations center.'},
              {n:'Alert Cyber', c:['#171008','#F0A13C','#FFF3DF'], note:'Amber warning accents for a threat detection product.'},
              {n:'Corporate Cyber', c:['#F5F7FA','#33566E','#16232C'], note:'Tidy and official for enterprise and banking clients.'}]},
          { id:'jumpaonline', name:'JumpaOnline', niche:'Video Conference and Meetings', url:'sample.arsipkreatif/jumpaonline', img:__I[221],
            alt:'A laptop screen showing a video conference meeting with many participants',
            desc:'A multi page video conference platform website: meeting rooms, cloud recording, and webinars, with a dashboard preview showing a meeting schedule, recording lists, and participant statistics.',
            price:'$50',
            includes:['Feature pages: meetings, webinars, recording, team rooms','Dashboard preview: meeting schedule and recording archive','A comparison page against competitors','Pricing per host and webinar plans'],
            versions:[
              {n:'Light Meeting', c:['#FFFFFF','#2456A6','#16283F'], note:'Light and friendly for hybrid work teams.'},
              {n:'Dark Meeting', c:['#14171C','#7C9EF8','#E8EDF5'], note:'Focused dark for evening sessions and large webinars.'},
              {n:'Relaxed Meeting', c:['#FFF6EC','#E4572E','#33231A'], note:'Relaxed and warm for communities and online classes.'}]},
          { id:'situsku', name:'SitusKu', niche:'Website Builder and Online Store SaaS', url:'sample.arsipkreatif/situsku', img:__I[222],
            alt:'A designer arranging a website layout on a large monitor at a desk',
            desc:'A complete website builder website: a drag and drop editor, templates, and a built in online store, with a dashboard preview showing site lists, visit statistics, and store orders.',
            price:'$45',
            includes:['Feature pages: editor, templates, online store, domains','Dashboard preview: site statistics and store orders','A template gallery per business category','Free, personal, and business pricing'],
            versions:[
              {n:'Colorful Creator', c:['#FFF6EC','#D8542E','#264653'], note:'Full of color for creators and fashion online stores.'},
              {n:'Clean Creator', c:['#FFFFFF','#171410','#9A7B34'], note:'Clean gallery style for portfolios and professional services.'},
              {n:'Bold Creator', c:['#17181C','#F5C518','#FFF7E0'], note:'Bold contrast for youth brands and communities.'}]},
          { id:'propertios', name:'PropertiOS', niche:'Property and Rental Management', url:'sample.arsipkreatif/propertios', img:__I[223],
            alt:'Rows of modern apartment buildings under a bright blue sky',
            desc:'A property management SaaS website: unit data, rental contracts, and tenant billing, with a dashboard preview showing occupancy, rent payments, and building maintenance tickets.',
            price:'$50',
            includes:['Feature pages: units, contracts, billing, maintenance','Dashboard preview: occupancy and rent payment flow','Solution pages for apartments, boarding houses, and shophouses','Pricing page per unit count'],
            versions:[
              {n:'Solid Property', c:['#EFF1F3','#33566E','#16232C'], note:'Solid and official for apartment and building managers.'},
              {n:'Warm Property', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm for modern boarding house and guesthouse managers.'},
              {n:'Modern Property', c:['#F5F7FA','#2F9E6E','#17352A'], note:'Fresh modern for property management startups.'}]},
          { id:'kasirku', name:'KasirKu', niche:'Restaurant POS and Reservation SaaS', url:'sample.arsipkreatif/kasirku', img:__I[224],
            alt:'A POS cashier tablet showing a menu on a cafe cashier counter',
            desc:'A multi page restaurant POS SaaS website: cashier, table reservations, and ingredient stock, with a dashboard preview showing daily sales, best selling menus, and a restaurant floor plan.',
            price:'$45',
            includes:['Feature pages: POS, reservations, kitchen, ingredient stock','Dashboard preview: sales and best selling menus','Solution pages for cafes, restaurants, and cloud kitchens','Pricing per outlet and multi branch plans'],
            versions:[
              {n:'Warm Cashier', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warm and appetizing for restaurants and cafes.'},
              {n:'Fast Cashier', c:['#FFFFFF','#2456A6','#12233C'], note:'Fast and efficient for fast food and coffee outlets.'},
              {n:'Premium Cashier', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium dark for fine dining and lounges.'}]}
        ]
      };

      var TVDESIGNS = {
        id: [
          { id:'jelajahtrip', name:'JelajahTrip', niche:'Agen Travel Umum', url:'contoh.arsipkreatif/jelajahtrip', img:__I[225],
            alt:'Sekelompok wisatawan melihat peta bersama di sebuah alun alun kota',
            desc:'Template agen travel umum dengan katalog paket wisata per destinasi, pencarian jadwal, dan alur booking lengkap sampai e-tiket, cocok untuk biro perjalanan yang melayani banyak rute.',
            price:'$40',
            includes:['Katalog paket: domestik, internasional, open trip','Detail paket: itinerary harian, harga, kuota','Booking online dan pembayaran crypto','Halaman cabang dan testimoni pelanggan'],
            versions:[
              {n:'Jelajah Cerah', c:['#FFF6EC','#E4572E','#264653'], note:'Cerah dan bersemangat untuk agen travel ritel dan keluarga.'},
              {n:'Jelajah Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik elegan untuk biro perjalanan yang sudah mapan.'},
              {n:'Jelajah Tropis', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar tropis untuk spesialis wisata alam dan pulau.'}]},
          { id:'puncaktrip', name:'PuncakTrip', niche:'Tour Gunung dan Hiking', url:'contoh.arsipkreatif/puncaktrip', img:__I[226],
            alt:'Jalur pendakian gunung dengan pemandangan gunung berapi di kejauhan',
            desc:'Template operator tour gunung dan hiking dengan katalog jalur pendakian per gunung, tingkat kesulitan, jadwal open trip, dan daftar perlengkapan wajib untuk pendaki.',
            price:'$35',
            includes:['Katalog gunung: level, durasi, titik kumpul','Detail trip: itinerary, perlengkapan, aturan gunung','Kalender open trip dan kuota pendaki','Profil porter dan pemandu bersertifikat'],
            versions:[
              {n:'Kabut Pagi', c:['#EFF4F1','#5B7A68','#22332A'], note:'Sejuk berkabut untuk nuansa pendakian pagi hari.'},
              {n:'Batu Kokoh', c:['#F2F2F0','#3C4147','#17191C'], note:'Kokoh dan maskulin untuk komunitas pendaki serius.'},
              {n:'Langit Jernih', c:['#EFF6FB','#2456A6','#12233C'], note:'Jernih dan optimistis untuk open trip pemula.'}]},
          { id:'pulautrip', name:'PulauTrip', niche:'Tour Pantai dan Pulau', url:'contoh.arsipkreatif/pulautrip', img:__I[12],
            alt:'Foto udara kepulauan tropis dengan air laut toska yang jernih',
            desc:'Template tour pantai dan pulau dengan katalog island hopping, jadwal kapal antar pulau, dan galeri destinasi bawah laut maupun pantai pasir putih per paket.',
            price:'$35',
            includes:['Katalog pulau dan paket island hopping','Detail paket: jadwal kapal, spot snorkeling, penginapan','Galeri foto destinasi per pulau','Booking per tanggal dengan kuota kapal'],
            versions:[
              {n:'Ombak Toska', c:['#EAFBF7','#0E7C86','#0C2E33'], note:'Toska jernih seperti air laut untuk spesialis pulau tropis.'},
              {n:'Pasir Putih', c:['#FFFDF7','#C99327','#3A2C12'], note:'Terang bersih seperti pasir untuk paket keluarga.'},
              {n:'Senja Pulau', c:['#2B1D2E','#E4572E','#FFE8D6'], note:'Senja dramatis untuk paket privat dan honeymoon.'}]},
          { id:'barokahtravel', name:'BarokahTravel', niche:'Umroh dan Wisata Religi', url:'contoh.arsipkreatif/barokahtravel', img:__I[227],
            alt:'Kaaba di Masjidil Haram dikelilingi ribuan jamaah umroh',
            desc:'Template biro umroh dan wisata religi dengan katalog paket per musim, jadwal keberangkatan, rincian hotel Makkah dan Madinah, serta panduan manasik untuk calon jamaah.',
            price:'$45',
            includes:['Katalog paket: reguler, plus, privat, Ramadan','Detail paket: maskapai, hotel, jarak ke masjid','Jadwal keberangkatan dan sisa seat','Halaman manasik, syarat berkas, dan cicilan info'],
            versions:[
              {n:'Religi Emas', c:['#FAF6EE','#9A7B34','#171410'], note:'Emas dan krem yang khidmat untuk biro umroh terpercaya.'},
              {n:'Religi Tenang', c:['#F2F7F4','#2E7D74','#17322E'], note:'Hijau tenang yang menenangkan calon jamaah dan keluarga.'},
              {n:'Religi Bersih', c:['#FFFFFF','#33566E','#16232C'], note:'Bersih dan informatif untuk biro dengan banyak jadwal.'}]},
          { id:'arunikagrand', name:'Arunika Grand', niche:'Hotel Mewah', url:'contoh.arsipkreatif/arunikagrand', img:__I[228],
            alt:'Lobi hotel mewah dengan lampu gantung kristal dan lantai marmer',
            desc:'Template hotel mewah dengan katalog tipe kamar dan suite, fasilitas spa dan restoran, serta alur reservasi langsung dengan pilihan tanggal dan tipe tempat tidur.',
            price:'$50',
            includes:['Katalog kamar dan suite dengan galeri per tipe','Halaman fasilitas: spa, restoran, ballroom, kolam','Reservasi langsung dengan kalender ketersediaan','Halaman penawaran khusus dan paket menginap'],
            versions:[
              {n:'Lobi Marmer', c:['#FAF6EE','#9A7B34','#171410'], note:'Marmer dan emas klasik untuk hotel bintang lima.'},
              {n:'Lobi Modern', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern minimal untuk hotel bisnis di pusat kota.'},
              {n:'Lobi Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap mewah untuk hotel butik dan resort premium.'}]},
          { id:'uluwatuvillas', name:'Uluwatu Villas', niche:'Resort dan Villa Bali', url:'contoh.arsipkreatif/uluwatuvillas', img:__I[229],
            alt:'Villa tropis Bali dengan kolam renang pribadi dan atap jerami',
            desc:'Template resort dan villa Bali dengan katalog unit villa per jumlah kamar, fasilitas kolam pribadi, dan reservasi lengkap dengan layanan tambahan seperti spa dan antar jemput.',
            price:'$50',
            includes:['Katalog villa: satu sampai lima kamar tidur','Detail unit: denah, fasilitas, galeri per sudut','Reservasi dengan layanan tambahan dan permintaan khusus','Halaman pengalaman: spa, yoga, dan tur sekitar villa'],
            versions:[
              {n:'Bali Tropis', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hijau tropis rimbun untuk villa di Ubud dan sekitarnya.'},
              {n:'Bali Kayu', c:['#FBF7F0','#B07B4F','#33261B'], note:'Kayu hangat untuk villa joglo dan rumah tropis.'},
              {n:'Bali Senja', c:['#2B2118','#E4572E','#FFE8D6'], note:'Senja hangat untuk villa tebing Uluwatu dan Jimbaran.'}]},
          { id:'rumahsinggah', name:'RumahSinggah', niche:'Homestay dan Guesthouse', url:'contoh.arsipkreatif/rumahsinggah', img:__I[230],
            alt:'Kamar tidur homestay yang cerah dan nyaman dengan tempat tidur kayu',
            desc:'Template homestay dan guesthouse dengan katalog kamar per tipe, cerita tuan rumah, dan reservasi sederhana yang ramah untuk tamu keluarga maupun rombongan kecil.',
            price:'$35',
            includes:['Katalog kamar dengan foto dan fasilitas per kamar','Profil tuan rumah dan cerita rumah','Reservasi langsung tanpa perantara','Halaman panduan wisata sekitar homestay'],
            versions:[
              {n:'Singgah Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat seperti rumah sendiri untuk homestay keluarga.'},
              {n:'Singgah Kayu', c:['#F7F3EC','#7A5A34','#2E2115'], note:'Nuansa kayu untuk guesthouse dekat alam dan desa wisata.'},
              {n:'Singgah Cerah', c:['#FFFFFF','#E4572E','#33231A'], note:'Cerah dan bersahabat untuk guesthouse di tengah kota.'}]},
          { id:'ranselhostel', name:'RanselHostel', niche:'Hostel Backpacker', url:'contoh.arsipkreatif/ranselhostel', img:__I[231],
            alt:'Ruang dormitory hostel modern dengan tempat tidur tingkat kayu',
            desc:'Template hostel backpacker dengan katalog dormitory dan kamar privat, denah kasur per kamar, fasilitas ruang bersama, dan booking per kasur yang cepat.',
            price:'$35',
            includes:['Katalog dorm: campuran, perempuan, privat','Peta kasur dan ketersediaan per tanggal','Halaman fasilitas: dapur bersama, ruang santai, loker','Event komunitas dan tur gabungan untuk tamu'],
            versions:[
              {n:'Ransel Ceria', c:['#FFF6EC','#F0A13C','#264653'], note:'Ceria dan sosial untuk hostel anak muda dan backpacker.'},
              {n:'Ransel Kayu', c:['#F7F3EC','#7A5A34','#2E2115'], note:'Kayu hangat untuk hostel bernuansa alam dan pantai.'},
              {n:'Ransel Urban', c:['#F4F5F6','#171410','#9A7B34'], note:'Urban ringkas untuk hostel transit di pusat kota.'}]},
          { id:'setirku', name:'SetirKu', niche:'Rental Mobil dan Supir', url:'contoh.arsipkreatif/setirku', img:__I[232],
            alt:'Perempuan tersenyum mengendarai mobil konvertibel di jalan yang cerah',
            desc:'Template rental mobil dan supir dengan katalog armada per kelas, tarif lepas kunci dan dengan supir, serta form booking dengan titik jemput dan jadwal pemakaian.',
            price:'$35',
            includes:['Katalog armada: city car, MPV, SUV, premium','Tarif per durasi: 12 jam, harian, mingguan','Booking dengan titik jemput dan supir','Halaman syarat sewa dan area layanan'],
            versions:[
              {n:'Jalan Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru tepercaya untuk rental korporat dan keluarga.'},
              {n:'Jalan Santai', c:['#FFF6EC','#E4572E','#33231A'], note:'Santai dan cerah untuk rental wisata dan liburan.'},
              {n:'Jalan Premium', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium gelap untuk armada eksekutif dan acara khusus.'}]},
          { id:'layartrip', name:'LayarTrip', niche:'Sewa Kapal dan Yacht', url:'contoh.arsipkreatif/layartrip', img:__I[233],
            alt:'Yacht mewah berlayar di laut biru di bawah langit cerah',
            desc:'Template sewa kapal dan yacht dengan katalog armada per kapasitas, rute pelayaran populer, paket acara di atas kapal, dan form permintaan penawaran privat.',
            price:'$50',
            includes:['Katalog kapal: yacht, phinisi, speedboat','Detail armada: kapasitas, kabin, fasilitas di kapal','Paket rute: sunset cruise, island trip, acara privat','Form permintaan penawaran dan jadwal ketersediaan'],
            versions:[
              {n:'Layar Mewah', c:['#0C2E33','#C9AE6E','#EFE8D8'], note:'Biru laut dalam dan emas untuk yacht premium.'},
              {n:'Layar Klasik', c:['#FAF6EE','#33566E','#16232C'], note:'Klasik nautikal untuk phinisi dan kapal kayu elegan.'},
              {n:'Layar Senja', c:['#2B1D2E','#E4572E','#FFE8D6'], note:'Senja romantis untuk paket sunset cruise.'}]},
          { id:'rasatrip', name:'RasaTrip', niche:'Wisata Kuliner', url:'contoh.arsipkreatif/rasatrip', img:__I[234],
            alt:'Penjual kaki lima memasak di pasar malam kuliner yang ramai',
            desc:'Template wisata kuliner dengan katalog tur makanan per kota, rute jajanan legendaris, kelas memasak, dan jadwal tur malam bersama pemandu lokal.',
            price:'$35',
            includes:['Katalog tur kuliner per kota dan tema','Detail tur: rute, daftar makanan, titik kumpul','Kelas memasak dan kunjungan pasar tradisional','Booking per sesi dengan pilihan diet tamu'],
            versions:[
              {n:'Rasa Malam', c:['#171008','#F0A13C','#FFF3DF'], note:'Nuansa pasar malam yang hangat dan menggugah selera.'},
              {n:'Rasa Tradisi', c:['#FAF4E8','#7A5A34','#2E2115'], note:'Tradisional untuk tur kuliner heritage dan kota tua.'},
              {n:'Rasa Modern', c:['#FFFFFF','#E4572E','#33231A'], note:'Modern cerah untuk tur kafe dan kuliner kekinian.'}]},
          { id:'gowestrip', name:'GowesTrip', niche:'Tour Sepeda', url:'contoh.arsipkreatif/gowestrip', img:__I[235],
            alt:'Rombongan pesepeda melintasi jalan di tengah sawah hijau',
            desc:'Template tour sepeda dengan katalog rute per tingkat kesulitan, pilihan sepeda dan e-bike, jadwal tur pagi dan sore, serta perlengkapan keselamatan yang termasuk.',
            price:'$35',
            includes:['Katalog rute: desa, sawah, kota, pantai','Detail rute: jarak, elevasi, titik berhenti','Pilihan sepeda, e-bike, dan ukuran untuk anak','Booking per grup dengan pemandu dan mobil pendukung'],
            versions:[
              {n:'Gowes Hijau', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hijau segar untuk rute desa dan persawahan.'},
              {n:'Gowes Pagi', c:['#FFF7E8','#C99327','#3A2C12'], note:'Cerah pagi hari untuk tur santai keluarga.'},
              {n:'Gowes Kota', c:['#F4F5F6','#33566E','#16232C'], note:'Ringkas urban untuk tur sepeda dalam kota.'}]},
          { id:'biruselam', name:'BiruSelam', niche:'Diving dan Snorkeling', url:'contoh.arsipkreatif/biruselam', img:__I[236],
            alt:'Penyelam snorkeling di atas terumbu karang penuh ikan tropis',
            desc:'Template operator diving dan snorkeling dengan katalog spot selam per kedalaman, paket kursus sertifikasi, jadwal trip harian, dan daftar peralatan yang disediakan.',
            price:'$35',
            includes:['Katalog spot: karang, bangkai kapal, manta point','Paket fun dive, snorkeling, dan kursus sertifikasi','Jadwal trip dan kondisi laut per musim','Profil instruktur dan standar keselamatan'],
            versions:[
              {n:'Selam Dalam', c:['#062A3A','#2DD4BF','#E6FFFA'], note:'Biru dalam misterius untuk penyelam berpengalaman.'},
              {n:'Selam Terang', c:['#EAFBF7','#0E7C86','#0C2E33'], note:'Terang jernih untuk snorkeling keluarga dan pemula.'},
              {n:'Selam Karang', c:['#1B1030','#E4579E','#FFF0F7'], note:'Warna karang yang hidup untuk fotografer bawah air.'}]},
          { id:'saljutrip', name:'SaljuTrip', niche:'Ski dan Musim Dingin', url:'contoh.arsipkreatif/saljutrip', img:__I[237],
            alt:'Para pemain ski menuruni lereng bersalju di bawah langit biru',
            desc:'Template tur ski dan musim dingin dengan katalog destinasi salju, paket pelajaran ski untuk pemula, penyewaan perlengkapan, dan panduan pakaian musim dingin.',
            price:'$40',
            includes:['Katalog destinasi: Jepang, Korea, Eropa, Selandia Baru','Paket ski: pelajaran, lift pass, sewa perlengkapan','Detail penginapan dekat lereng dan antar jemput','Panduan musim, suhu, dan persiapan pakaian'],
            versions:[
              {n:'Salju Biru', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru jernih pegunungan untuk operator tur musim dingin.'},
              {n:'Salju Putih', c:['#FFFFFF','#5B6770','#1C2124'], note:'Putih bersih minimal ala resort ski modern.'},
              {n:'Salju Senja', c:['#2B2118','#C98A7D','#FFF1E6'], note:'Senja hangat untuk paket bulan madu musim dingin.'}]},
          { id:'savanatrip', name:'SavanaTrip', niche:'Safari dan Alam Liar', url:'contoh.arsipkreatif/savanatrip', img:__I[238],
            alt:'Kawanan gajah berjalan melintasi padang savana keemasan',
            desc:'Template tur safari dan alam liar dengan katalog destinasi taman nasional, jadwal game drive, tipe akomodasi tenda dan lodge, serta daftar satwa yang bisa ditemui.',
            price:'$45',
            includes:['Katalog safari: Afrika, Taman Nasional Indonesia','Detail trip: jadwal game drive pagi dan sore','Pilihan akomodasi: tenda safari, lodge, resort','Panduan musim terbaik dan daftar satwa per taman'],
            versions:[
              {n:'Savana Emas', c:['#FFF7E8','#C99327','#3A2C12'], note:'Emas padang rumput untuk safari klasik Afrika.'},
              {n:'Savana Tanah', c:['#FAF4E8','#7A5A34','#2E2115'], note:'Nada tanah yang membumi untuk ekowisata dan konservasi.'},
              {n:'Savana Fajar', c:['#2B1D12','#E4572E','#FFE8D6'], note:'Fajar dramatis untuk fotografer satwa liar.'}]},
          { id:'kotatrip', name:'KotaTrip', niche:'Tur Kota', url:'contoh.arsipkreatif/kotatrip', img:__I[239],
            alt:'Gerbang kuil Senso-ji di Tokyo yang ramai dikunjungi wisatawan',
            desc:'Template tur kota dengan katalog city tour per kota, pilihan tur privat dan gabungan, rute landmark dan kuliner kota, serta pemandu berbahasa pilihan.',
            price:'$35',
            includes:['Katalog tur per kota: Jakarta, Yogyakarta, Tokyo, dan lainnya','Detail tur: rute, durasi, titik jemput','Pilihan pemandu bahasa Indonesia, Inggris, dan lainnya','Tur privat, gabungan, dan tur malam'],
            versions:[
              {n:'Kota Metropolitan', c:['#F4F5F6','#33566E','#16232C'], note:'Modern metropolitan untuk city tour bisnis dan keluarga.'},
              {n:'Kota Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik untuk tur heritage dan kota tua.'},
              {n:'Kota Malam', c:['#14171C','#F5C518','#FFF7E0'], note:'Malam berpendar untuk tur kuliner dan lampu kota.'}]},
          { id:'bulanmadu', name:'BulanMadu', niche:'Honeymoon dan Bulan Madu', url:'contoh.arsipkreatif/bulanmadu', img:__I[240],
            alt:'Pasangan menikmati makan malam romantis di tepi pantai saat senja',
            desc:'Template paket honeymoon dengan katalog destinasi romantis, dekorasi kamar dan makan malam privat, sesi foto pasangan, dan penyesuaian paket per pasangan.',
            price:'$45',
            includes:['Katalog destinasi: Bali, Lombok, Labuan Bajo, luar negeri','Detail paket: villa privat, dinner romantis, spa pasangan','Tambahan: sesi foto, dekorasi, kejutan ulang tahun pernikahan','Konsultasi paket custom per tanggal pernikahan'],
            versions:[
              {n:'Madu Senja', c:['#2B1D2E','#E4572E','#FFE8D6'], note:'Senja romantis untuk paket pantai dan kapal.'},
              {n:'Madu Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik elegan untuk pasangan yang suka kemewahan tenang.'},
              {n:'Madu Tropis', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Tropis lembut untuk villa dan resort pulau.'}]},
          { id:'lensatrip', name:'LensaTrip', niche:'Tur Fotografi', url:'contoh.arsipkreatif/lensatrip', img:__I[241],
            alt:'Fotografer memotret matahari terbit di atas pegunungan dari tepi tebing',
            desc:'Template tur fotografi dengan katalog trip per tema, jadwal berburu golden hour, mentor fotografer profesional, dan galeri hasil karya peserta trip sebelumnya.',
            price:'$40',
            includes:['Katalog trip: lanskap, budaya, satwa, astro','Detail trip: jadwal cahaya, spot foto, level peserta','Profil mentor dan portofolio karya mereka','Galeri hasil peserta dan testimoni fotografer'],
            versions:[
              {n:'Lensa Fajar', c:['#171008','#F0A13C','#FFF3DF'], note:'Fajar keemasan untuk pemburu sunrise dan lanskap.'},
              {n:'Lensa Dramatis', c:['#101418','#7C9EF8','#E8EDF5'], note:'Dramatis gelap untuk fotografi malam dan astro.'},
              {n:'Lensa Tenang', c:['#F2F7F4','#2E7D74','#17322E'], note:'Tenang untuk fotografi budaya dan perjalanan lambat.'}]},
          { id:'kemahtrip', name:'KemahTrip', niche:'Camping dan Glamping', url:'contoh.arsipkreatif/kemahtrip', img:__I[242],
            alt:'Tenda glamping menyala hangat di bawah langit malam penuh bintang',
            desc:'Template camping dan glamping dengan katalog lokasi per tipe tenda, fasilitas api unggun dan sarapan, aktivitas alam, serta booking per malam dan per grup.',
            price:'$35',
            includes:['Katalog lokasi: danau, hutan, pantai, pegunungan','Detail unit: tipe tenda, kapasitas, fasilitas mandi','Paket aktivitas: api unggun, trekking, kano','Booking per malam dengan tambahan per orang'],
            versions:[
              {n:'Kemah Bintang', c:['#0E1526','#F5C518','#FFF7E0'], note:'Malam berbintang untuk glamping romantis dan astro.'},
              {n:'Kemah Hutan', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hutan hijau untuk camping keluarga dan komunitas.'},
              {n:'Kemah Mewah', c:['#FAF6EE','#9A7B34','#171410'], note:'Mewah tenang untuk glamping premium dan acara privat.'}]},
          { id:'terbangku', name:'TerbangKu', niche:'Agen Tiket Pesawat dan Kereta', url:'contoh.arsipkreatif/terbangku', img:__I[243],
            alt:'Sayap pesawat terbang di atas awan saat matahari terbenam',
            desc:'Template agen tiket pesawat dan kereta dengan pencarian rute dan jadwal, perbandingan harga per maskapai dan kelas kereta, serta pemesanan sampai terbit e-tiket.',
            price:'$40',
            includes:['Pencarian tiket: pesawat, kereta, dan gabungan rute','Perbandingan harga per jadwal dan kelas layanan','Pemesanan dengan data penumpang dan bagasi tambahan','Halaman ubah jadwal, refund, dan pusat bantuan'],
            versions:[
              {n:'Terbang Senja', c:['#2B2118','#E4572E','#FFE8D6'], note:'Senja hangat untuk agen tiket ritel dan keluarga.'},
              {n:'Terbang Cerah', c:['#EFF6FB','#2456A6','#12233C'], note:'Cerah dan cepat untuk pemesanan bisnis dan korporat.'},
              {n:'Terbang Hemat', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar dan hemat untuk pemburu promo dan backpacker.'}]}
        ],
        en: [
          { id:'jelajahtrip', name:'JelajahTrip', niche:'General Travel Agency', url:'sample.arsipkreatif/jelajahtrip', img:__I[225],
            alt:'A group of travelers looking at a map together in a city square',
            desc:'A general travel agency template with a tour package catalog per destination, schedule search, and a complete booking flow up to the e-ticket, right for travel bureaus serving many routes.',
            price:'$40',
            includes:['Package catalog: domestic, international, open trips','Package detail: daily itinerary, price, quota','Online booking and crypto payment','Branch pages and customer testimonials'],
            versions:[
              {n:'Bright Explore', c:['#FFF6EC','#E4572E','#264653'], note:'Bright and spirited for retail and family travel agencies.'},
              {n:'Classic Explore', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic elegance for established travel bureaus.'},
              {n:'Tropical Explore', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh tropical for nature and island tour specialists.'}]},
          { id:'puncaktrip', name:'PuncakTrip', niche:'Mountain and Hiking Tours', url:'sample.arsipkreatif/puncaktrip', img:__I[226],
            alt:'A mountain hiking trail with a volcano view in the distance',
            desc:'A mountain and hiking tour operator template with a climbing route catalog per mountain, difficulty levels, open trip schedules, and a mandatory gear list for hikers.',
            price:'$35',
            includes:['Mountain catalog: level, duration, meeting point','Trip detail: itinerary, gear, mountain rules','Open trip calendar and hiker quotas','Certified porter and guide profiles'],
            versions:[
              {n:'Morning Mist', c:['#EFF4F1','#5B7A68','#22332A'], note:'Cool and misty for the feel of an early morning climb.'},
              {n:'Solid Rock', c:['#F2F2F0','#3C4147','#17191C'], note:'Solid and masculine for serious hiking communities.'},
              {n:'Clear Sky', c:['#EFF6FB','#2456A6','#12233C'], note:'Clear and optimistic for beginner open trips.'}]},
          { id:'pulautrip', name:'PulauTrip', niche:'Beach and Island Tours', url:'sample.arsipkreatif/pulautrip', img:__I[12],
            alt:'An aerial photo of a tropical archipelago with clear turquoise water',
            desc:'A beach and island tour template with an island hopping catalog, inter island boat schedules, and a destination gallery of underwater spots and white sand beaches per package.',
            price:'$35',
            includes:['Island catalog and island hopping packages','Package detail: boat schedule, snorkeling spots, lodging','A photo gallery per island destination','Booking per date with boat quotas'],
            versions:[
              {n:'Turquoise Waves', c:['#EAFBF7','#0E7C86','#0C2E33'], note:'Clear turquoise like sea water for tropical island specialists.'},
              {n:'White Sand', c:['#FFFDF7','#C99327','#3A2C12'], note:'Bright and clean like sand for family packages.'},
              {n:'Island Dusk', c:['#2B1D2E','#E4572E','#FFE8D6'], note:'Dramatic dusk for private and honeymoon packages.'}]},
          { id:'barokahtravel', name:'BarokahTravel', niche:'Umrah and Religious Tours', url:'sample.arsipkreatif/barokahtravel', img:__I[227],
            alt:'The Kaaba at the Grand Mosque surrounded by thousands of umrah pilgrims',
            desc:'An umrah and religious tour bureau template with a package catalog per season, departure schedules, Makkah and Madinah hotel details, and a manasik guide for prospective pilgrims.',
            price:'$45',
            includes:['Package catalog: regular, plus, private, Ramadan','Package detail: airline, hotel, distance to the mosque','Departure schedule and remaining seats','Manasik page, document requirements, and installment info'],
            versions:[
              {n:'Golden Faith', c:['#FAF6EE','#9A7B34','#171410'], note:'Solemn gold and cream for a trusted umrah bureau.'},
              {n:'Calm Faith', c:['#F2F7F4','#2E7D74','#17322E'], note:'Calming green for prospective pilgrims and their families.'},
              {n:'Clean Faith', c:['#FFFFFF','#33566E','#16232C'], note:'Clean and informative for bureaus with many schedules.'}]},
          { id:'arunikagrand', name:'Arunika Grand', niche:'Luxury Hotel', url:'sample.arsipkreatif/arunikagrand', img:__I[228],
            alt:'A luxury hotel lobby with a crystal chandelier and marble floor',
            desc:'A luxury hotel template with a room and suite type catalog, spa and restaurant facilities, and a direct reservation flow with date and bed type choices.',
            price:'$50',
            includes:['Room and suite catalog with a gallery per type','Facility pages: spa, restaurant, ballroom, pool','Direct reservation with an availability calendar','Special offers and stay package pages'],
            versions:[
              {n:'Marble Lobby', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic marble and gold for five star hotels.'},
              {n:'Modern Lobby', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern minimal for business hotels downtown.'},
              {n:'Dark Lobby', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Luxurious dark for boutique hotels and premium resorts.'}]},
          { id:'uluwatuvillas', name:'Uluwatu Villas', niche:'Bali Resort and Villas', url:'sample.arsipkreatif/uluwatuvillas', img:__I[229],
            alt:'A tropical Bali villa with a private pool and a thatched roof',
            desc:'A Bali resort and villa template with a villa unit catalog per bedroom count, private pool facilities, and complete reservations with add on services such as spa and airport transfer.',
            price:'$50',
            includes:['Villa catalog: one to five bedrooms','Unit detail: floor plan, facilities, gallery per corner','Reservation with add ons and special requests','Experience pages: spa, yoga, and tours around the villa'],
            versions:[
              {n:'Tropical Bali', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Lush tropical green for villas in Ubud and beyond.'},
              {n:'Wooden Bali', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm wood for joglo villas and tropical houses.'},
              {n:'Dusk Bali', c:['#2B2118','#E4572E','#FFE8D6'], note:'Warm dusk for cliff villas in Uluwatu and Jimbaran.'}]},
          { id:'rumahsinggah', name:'RumahSinggah', niche:'Homestay and Guesthouse', url:'sample.arsipkreatif/rumahsinggah', img:__I[230],
            alt:'A bright and cozy homestay bedroom with a wooden bed',
            desc:'A homestay and guesthouse template with a room catalog per type, the host story, and simple direct reservations that are friendly for family guests and small groups.',
            price:'$35',
            includes:['Room catalog with photos and facilities per room','Host profile and the house story','Direct reservation without intermediaries','A local sightseeing guide page around the homestay'],
            versions:[
              {n:'Warm Stay', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm like home for family homestays.'},
              {n:'Wooden Stay', c:['#F7F3EC','#7A5A34','#2E2115'], note:'Wood tones for guesthouses near nature and tourism villages.'},
              {n:'Bright Stay', c:['#FFFFFF','#E4572E','#33231A'], note:'Bright and friendly for guesthouses in the city center.'}]},
          { id:'ranselhostel', name:'RanselHostel', niche:'Backpacker Hostel', url:'sample.arsipkreatif/ranselhostel', img:__I[231],
            alt:'A modern hostel dormitory room with wooden bunk beds',
            desc:'A backpacker hostel template with a dormitory and private room catalog, a bed map per room, shared space facilities, and fast per bed booking.',
            price:'$35',
            includes:['Dorm catalog: mixed, female only, private','Bed map and availability per date','Facility pages: shared kitchen, lounge, lockers','Community events and joint tours for guests'],
            versions:[
              {n:'Cheerful Backpack', c:['#FFF6EC','#F0A13C','#264653'], note:'Cheerful and social for youth hostels and backpackers.'},
              {n:'Wooden Backpack', c:['#F7F3EC','#7A5A34','#2E2115'], note:'Warm wood for hostels with nature and beach vibes.'},
              {n:'Urban Backpack', c:['#F4F5F6','#171410','#9A7B34'], note:'Compact urban for transit hostels downtown.'}]},
          { id:'setirku', name:'SetirKu', niche:'Car Rental and Driver', url:'sample.arsipkreatif/setirku', img:__I[232],
            alt:'A woman smiling while driving a convertible car on a sunny road',
            desc:'A car rental and driver template with a fleet catalog per class, self drive and with driver rates, and a booking form with pickup points and usage schedules.',
            price:'$35',
            includes:['Fleet catalog: city car, MPV, SUV, premium','Rates per duration: 12 hours, daily, weekly','Booking with pickup point and driver','Rental terms and service area pages'],
            versions:[
              {n:'Blue Road', c:['#EFF4FB','#2456A6','#12233C'], note:'Trustworthy blue for corporate and family rentals.'},
              {n:'Relaxed Road', c:['#FFF6EC','#E4572E','#33231A'], note:'Relaxed and bright for holiday and leisure rentals.'},
              {n:'Premium Road', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium dark for executive fleets and special events.'}]},
          { id:'layartrip', name:'LayarTrip', niche:'Boat and Yacht Charter', url:'sample.arsipkreatif/layartrip', img:__I[233],
            alt:'A luxury yacht sailing on blue sea under a clear sky',
            desc:'A boat and yacht charter template with a fleet catalog per capacity, popular sailing routes, onboard event packages, and a private quote request form.',
            price:'$50',
            includes:['Boat catalog: yachts, phinisi, speedboats','Fleet detail: capacity, cabins, onboard facilities','Route packages: sunset cruise, island trips, private events','Quote request form and an availability schedule'],
            versions:[
              {n:'Luxury Sail', c:['#0C2E33','#C9AE6E','#EFE8D8'], note:'Deep sea blue and gold for premium yachts.'},
              {n:'Classic Sail', c:['#FAF6EE','#33566E','#16232C'], note:'Nautical classic for phinisi and elegant wooden boats.'},
              {n:'Dusk Sail', c:['#2B1D2E','#E4572E','#FFE8D6'], note:'Romantic dusk for sunset cruise packages.'}]},
          { id:'rasatrip', name:'RasaTrip', niche:'Culinary Tours', url:'sample.arsipkreatif/rasatrip', img:__I[234],
            alt:'A street food vendor cooking at a busy culinary night market',
            desc:'A culinary tour template with a food tour catalog per city, legendary snack routes, cooking classes, and evening tour schedules with local guides.',
            price:'$35',
            includes:['Culinary tour catalog per city and theme','Tour detail: route, food list, meeting point','Cooking classes and traditional market visits','Booking per session with guest diet choices'],
            versions:[
              {n:'Night Taste', c:['#171008','#F0A13C','#FFF3DF'], note:'Warm night market vibes that stir the appetite.'},
              {n:'Traditional Taste', c:['#FAF4E8','#7A5A34','#2E2115'], note:'Traditional for heritage food tours and old towns.'},
              {n:'Modern Taste', c:['#FFFFFF','#E4572E','#33231A'], note:'Bright modern for cafe and trending food tours.'}]},
          { id:'gowestrip', name:'GowesTrip', niche:'Cycling Tours', url:'sample.arsipkreatif/gowestrip', img:__I[235],
            alt:'A group of cyclists riding along a road through green rice fields',
            desc:'A cycling tour template with a route catalog per difficulty level, bike and e-bike choices, morning and afternoon tour schedules, and included safety gear.',
            price:'$35',
            includes:['Route catalog: villages, rice fields, cities, beaches','Route detail: distance, elevation, rest stops','Bike, e-bike, and kids size choices','Group booking with a guide and support car'],
            versions:[
              {n:'Green Ride', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Fresh green for village and rice field routes.'},
              {n:'Morning Ride', c:['#FFF7E8','#C99327','#3A2C12'], note:'Bright morning for relaxed family tours.'},
              {n:'City Ride', c:['#F4F5F6','#33566E','#16232C'], note:'Compact urban for in city cycling tours.'}]},
          { id:'biruselam', name:'BiruSelam', niche:'Diving and Snorkeling', url:'sample.arsipkreatif/biruselam', img:__I[236],
            alt:'A snorkeler swimming above a coral reef full of tropical fish',
            desc:'A diving and snorkeling operator template with a dive spot catalog per depth, certification course packages, daily trip schedules, and a provided equipment list.',
            price:'$35',
            includes:['Spot catalog: reefs, wrecks, manta points','Fun dive, snorkeling, and certification course packages','Trip schedule and sea conditions per season','Instructor profiles and safety standards'],
            versions:[
              {n:'Deep Dive', c:['#062A3A','#2DD4BF','#E6FFFA'], note:'Mysterious deep blue for experienced divers.'},
              {n:'Bright Dive', c:['#EAFBF7','#0E7C86','#0C2E33'], note:'Bright and clear for family snorkeling and beginners.'},
              {n:'Coral Dive', c:['#1B1030','#E4579E','#FFF0F7'], note:'Living coral colors for underwater photographers.'}]},
          { id:'saljutrip', name:'SaljuTrip', niche:'Ski and Winter Tours', url:'sample.arsipkreatif/saljutrip', img:__I[237],
            alt:'Skiers descending a snowy slope under a blue sky',
            desc:'A ski and winter tour template with a snow destination catalog, beginner ski lesson packages, equipment rental, and a winter clothing guide.',
            price:'$40',
            includes:['Destination catalog: Japan, Korea, Europe, New Zealand','Ski packages: lessons, lift passes, equipment rental','Lodging detail near the slopes and transfers','Season, temperature, and clothing preparation guide'],
            versions:[
              {n:'Blue Snow', c:['#EFF6FB','#2456A6','#12233C'], note:'Clear mountain blue for winter tour operators.'},
              {n:'White Snow', c:['#FFFFFF','#5B6770','#1C2124'], note:'Clean white minimal in modern ski resort style.'},
              {n:'Dusk Snow', c:['#2B2118','#C98A7D','#FFF1E6'], note:'Warm dusk for winter honeymoon packages.'}]},
          { id:'savanatrip', name:'SavanaTrip', niche:'Safari and Wildlife Tours', url:'sample.arsipkreatif/savanatrip', img:__I[238],
            alt:'A herd of elephants walking across a golden savanna',
            desc:'A safari and wildlife tour template with a national park destination catalog, game drive schedules, tent and lodge accommodation types, and a list of animals to spot.',
            price:'$45',
            includes:['Safari catalog: Africa, Indonesian national parks','Trip detail: morning and afternoon game drive schedules','Accommodation choices: safari tents, lodges, resorts','Best season guide and an animal list per park'],
            versions:[
              {n:'Golden Savanna', c:['#FFF7E8','#C99327','#3A2C12'], note:'Grassland gold for classic African safaris.'},
              {n:'Earth Savanna', c:['#FAF4E8','#7A5A34','#2E2115'], note:'Grounded earth tones for ecotourism and conservation.'},
              {n:'Dawn Savanna', c:['#2B1D12','#E4572E','#FFE8D6'], note:'Dramatic dawn for wildlife photographers.'}]},
          { id:'kotatrip', name:'KotaTrip', niche:'City Tours', url:'sample.arsipkreatif/kotatrip', img:__I[239],
            alt:'The Senso-ji temple gate in Tokyo crowded with tourists',
            desc:'A city tour template with a city tour catalog per city, private and shared tour choices, landmark and city food routes, and guides in selectable languages.',
            price:'$35',
            includes:['Tour catalog per city: Jakarta, Yogyakarta, Tokyo, and more','Tour detail: route, duration, pickup points','Guide choices in Indonesian, English, and other languages','Private, shared, and night tours'],
            versions:[
              {n:'Metropolitan City', c:['#F4F5F6','#33566E','#16232C'], note:'Modern metropolitan for business and family city tours.'},
              {n:'Classic City', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic for heritage tours and old towns.'},
              {n:'Night City', c:['#14171C','#F5C518','#FFF7E0'], note:'Glowing night for food tours and city lights.'}]},
          { id:'bulanmadu', name:'BulanMadu', niche:'Honeymoon Packages', url:'sample.arsipkreatif/bulanmadu', img:__I[240],
            alt:'A couple enjoying a romantic dinner on the beach at sunset',
            desc:'A honeymoon package template with a romantic destination catalog, room decoration and private dinners, couple photo sessions, and per couple package customization.',
            price:'$45',
            includes:['Destination catalog: Bali, Lombok, Labuan Bajo, overseas','Package detail: private villa, romantic dinner, couple spa','Add ons: photo sessions, decoration, anniversary surprises','Custom package consultation per wedding date'],
            versions:[
              {n:'Dusk Honeymoon', c:['#2B1D2E','#E4572E','#FFE8D6'], note:'Romantic dusk for beach and boat packages.'},
              {n:'Classic Honeymoon', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic elegance for couples who love quiet luxury.'},
              {n:'Tropical Honeymoon', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft tropical for island villas and resorts.'}]},
          { id:'lensatrip', name:'LensaTrip', niche:'Photography Tours', url:'sample.arsipkreatif/lensatrip', img:__I[241],
            alt:'A photographer shooting a sunrise over mountains from a cliff edge',
            desc:'A photography tour template with a trip catalog per theme, golden hour hunting schedules, professional photographer mentors, and a gallery of past participant work.',
            price:'$40',
            includes:['Trip catalog: landscape, culture, wildlife, astro','Trip detail: light schedule, photo spots, participant level','Mentor profiles and their work portfolios','A participant results gallery and photographer testimonials'],
            versions:[
              {n:'Dawn Lens', c:['#171008','#F0A13C','#FFF3DF'], note:'Golden dawn for sunrise hunters and landscapes.'},
              {n:'Dramatic Lens', c:['#101418','#7C9EF8','#E8EDF5'], note:'Dark dramatic for night and astro photography.'},
              {n:'Calm Lens', c:['#F2F7F4','#2E7D74','#17322E'], note:'Calm for culture photography and slow travel.'}]},
          { id:'kemahtrip', name:'KemahTrip', niche:'Camping and Glamping', url:'sample.arsipkreatif/kemahtrip', img:__I[242],
            alt:'A glamping tent glowing warmly under a starry night sky',
            desc:'A camping and glamping template with a location catalog per tent type, bonfire and breakfast facilities, nature activities, and booking per night and per group.',
            price:'$35',
            includes:['Location catalog: lakes, forests, beaches, mountains','Unit detail: tent type, capacity, bathroom facilities','Activity packages: bonfires, trekking, canoeing','Booking per night with per person add ons'],
            versions:[
              {n:'Star Camp', c:['#0E1526','#F5C518','#FFF7E0'], note:'Starry nights for romantic glamping and astro trips.'},
              {n:'Forest Camp', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Green forest for family and community camping.'},
              {n:'Luxury Camp', c:['#FAF6EE','#9A7B34','#171410'], note:'Quiet luxury for premium glamping and private events.'}]},
          { id:'terbangku', name:'TerbangKu', niche:'Flight and Train Ticket Agency', url:'sample.arsipkreatif/terbangku', img:__I[243],
            alt:'An airplane wing flying above clouds at sunset',
            desc:'A flight and train ticket agency template with route and schedule search, price comparison per airline and train class, and booking through to e-ticket issuance.',
            price:'$40',
            includes:['Ticket search: flights, trains, and combined routes','Price comparison per schedule and service class','Booking with passenger data and extra baggage','Schedule change, refund, and help center pages'],
            versions:[
              {n:'Dusk Flight', c:['#2B2118','#E4572E','#FFE8D6'], note:'Warm dusk for retail and family ticket agencies.'},
              {n:'Bright Flight', c:['#EFF6FB','#2456A6','#12233C'], note:'Bright and fast for business and corporate booking.'},
              {n:'Saver Flight', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh and thrifty for promo hunters and backpackers.'}]}
        ]
      };

      var EDDESIGNS = {
        id: [
          { id:'inggrispro', name:'InggrisPro', niche:'Kursus Bahasa Inggris', url:'contoh.arsipkreatif/inggrispro', img:__I[13],
            alt:'Perempuan belajar bahasa Inggris online dengan laptop dan headphone sambil mencatat',
            desc:'Template situs kursus bahasa Inggris lengkap dengan katalog kelas per level, halaman instruktur native dan lokal, tes penempatan online, dan alur daftar sampai pembayaran.',
            price:'$40',
            includes:['Katalog kursus: anak, remaja, dewasa, IELTS dan TOEFL','Halaman instruktur dengan profil dan jadwal mengajar','Tes penempatan dan konsultasi gratis','Harga per level dan paket bundel keluarga'],
            versions:[
              {n:'Kelas Cerah', c:['#FFF6EC','#2456A6','#12233C'], note:'Biru cerah yang memotivasi untuk pelajar semua usia.'},
              {n:'Kelas Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik berwibawa untuk lembaga bahasa yang sudah mapan.'},
              {n:'Kelas Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar dan ramah untuk kursus anak dan remaja.'}
            ]},
          { id:'kodekamp', name:'KodeKamp', niche:'Kursus Coding dan Programming', url:'contoh.arsipkreatif/kodekamp', img:__I[244],
            alt:'Siswa belajar pemrograman bersama di laboratorium komputer dengan kode di layar',
            desc:'Template situs kursus coding dengan katalog bootcamp dan kelas reguler, halaman mentor engineer, proyek portofolio siswa, dan alur daftar dengan pilihan cicilan kelas.',
            price:'$50',
            includes:['Katalog kelas: web, mobile, data, dan game development','Halaman mentor dengan latar belakang industri','Galeri proyek dan demo day siswa','Harga bootcamp intensif dan kelas akhir pekan'],
            versions:[
              {n:'Terminal Gelap', c:['#0B1220','#37C978','#E8F5EC'], note:'Gelap teknis dengan aksen hijau terminal untuk calon developer.'},
              {n:'Terminal Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang bersih untuk kursus coding anak dan sekolah.'},
              {n:'Terminal Berani', c:['#17181C','#F5C518','#FFF7E0'], note:'Kontras berani untuk bootcamp yang agresif merekrut.'}
            ]},
          { id:'desainia', name:'Desainia', niche:'Kursus Desain Grafis', url:'contoh.arsipkreatif/desainia', img:__I[245],
            alt:'Desainer grafis bekerja dengan tablet gambar dan monitor berisi proyek layout',
            desc:'Template situs kursus desain grafis dengan katalog kelas per software, halaman instruktur praktisi, galeri karya siswa, dan paket kelas privat maupun kelompok.',
            price:'$45',
            includes:['Katalog kelas: Photoshop, Illustrator, Figma, dan motion','Halaman instruktur praktisi agensi dan freelance','Galeri karya dan pameran siswa per angkatan','Harga kelas reguler, privat, dan in house training'],
            versions:[
              {n:'Studio Warna', c:['#FFF6EC','#D8542E','#264653'], note:'Penuh warna untuk sekolah desain yang ekspresif.'},
              {n:'Studio Mono', c:['#F7F7F5','#171410','#8A8378'], note:'Monokrom galeri untuk kursus desain premium.'},
              {n:'Studio Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk kelas desain fashion dan ilustrasi.'}
            ]},
          { id:'pasardigital', name:'PasarDigital', niche:'Kursus Digital Marketing', url:'contoh.arsipkreatif/pasardigital', img:__I[246],
            alt:'Tim membahas dasbor analitik pemasaran digital di layar laptop saat rapat',
            desc:'Template situs kursus digital marketing dengan katalog kelas SEO, iklan, dan media sosial, halaman instruktur praktisi, studi kasus kampanye nyata, dan sertifikasi per kelas.',
            price:'$45',
            includes:['Katalog kelas: SEO, Meta Ads, Google Ads, konten','Halaman instruktur dengan portofolio kampanye','Studi kasus hasil kampanye siswa dan alumni','Harga per kelas dan jalur sertifikasi lengkap'],
            versions:[
              {n:'Kampanye Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Kontras tinggi untuk sekolah marketing yang agresif.'},
              {n:'Kampanye Bersih', c:['#FFFFFF','#2456A6','#16283F'], note:'Bersih profesional untuk pelatihan korporat.'},
              {n:'Kampanye Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat untuk kursus UMKM dan kreator konten.'}
            ]},
          { id:'bimbelcerdas', name:'BimbelCerdas', niche:'Bimbel SD, SMP, dan SMA', url:'contoh.arsipkreatif/bimbelcerdas', img:__I[247],
            alt:'Guru membimbing anak anak sekolah dasar menulis di meja kelas',
            desc:'Template situs bimbel SD sampai SMA dengan katalog program per jenjang, halaman pengajar, jadwal kelas per cabang, dan laporan perkembangan siswa untuk orang tua.',
            price:'$40',
            includes:['Katalog program: SD, SMP, SMA, dan kelas olimpiade','Halaman pengajar per mata pelajaran','Jadwal kelas dan info cabang terdekat','Harga per semester dan paket kakak adik'],
            versions:[
              {n:'Bimbel Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria dan bersahabat untuk anak dan orang tua.'},
              {n:'Bimbel Fokus', c:['#F5F7FA','#2456A6','#12233C'], note:'Rapi dan serius untuk bimbel berorientasi prestasi.'},
              {n:'Bimbel Tenang', c:['#F2F7F4','#2E7D74','#17322E'], note:'Tenang dan tepercaya untuk jaringan bimbel besar.'}
            ]},
          { id:'lolosutbk', name:'LolosUTBK', niche:'Persiapan UTBK dan CPNS', url:'contoh.arsipkreatif/lolosutbk', img:__I[248],
            alt:'Siswa belajar intensif di kelas yang penuh tumpukan buku dan soal latihan',
            desc:'Template situs persiapan UTBK dan CPNS dengan katalog program tryout dan karantina, halaman mentor alumni kampus negeri, peringkat tryout nasional, dan garansi program.',
            price:'$45',
            includes:['Katalog program: UTBK, CPNS, kedinasan, dan TNI Polri','Bank soal dan tryout online berkala','Peringkat tryout dan statistik kelulusan alumni','Harga program reguler, intensif, dan karantina'],
            versions:[
              {n:'Target Merah', c:['#FFF1E6','#C0392B','#3A1610'], note:'Merah penuh target untuk program persiapan ujian.'},
              {n:'Target Biru', c:['#EFF4FB','#1F4E79','#101E33'], note:'Biru fokus untuk lembaga persiapan kedinasan.'},
              {n:'Target Gelap', c:['#14171C','#F5C518','#FFF7E0'], note:'Gelap serius untuk kelas karantina intensif.'}
            ]},
          { id:'tamanmain', name:'TamanMain', niche:'Sekolah Dasar dan TK', url:'contoh.arsipkreatif/tamanmain', img:__I[249],
            alt:'Anak anak TK bermain balok warna warni bersama di ruang kelas yang cerah',
            desc:'Template situs sekolah dasar dan TK dengan profil sekolah, katalog program unggulan, halaman guru kelas, galeri kegiatan anak, dan alur pendaftaran siswa baru lengkap.',
            price:'$35',
            includes:['Profil sekolah: visi, kurikulum, dan fasilitas bermain','Katalog program: tahfidz, bilingual, dan seni anak','Halaman guru dan kalender kegiatan sekolah','Formulir pendaftaran siswa baru dan tur sekolah'],
            versions:[
              {n:'Taman Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria penuh warna untuk TK dan SD swasta.'},
              {n:'Taman Alam', c:['#F2F8EC','#7A9B6D','#2E3A28'], note:'Bernuansa alam untuk sekolah alam dan montessori.'},
              {n:'Taman Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi dan informatif untuk sekolah dasar negeri dan swasta.'}
            ]},
          { id:'kampusnusa', name:'KampusNusa', niche:'Universitas dan Kampus', url:'contoh.arsipkreatif/kampusnusa', img:__I[250],
            alt:'Mahasiswa berjalan dan berbincang di pelataran gedung kampus modern',
            desc:'Template situs universitas dengan katalog fakultas dan program studi, halaman dosen dan riset, berita kampus, serta portal pendaftaran mahasiswa baru dan beasiswa.',
            price:'$50',
            includes:['Katalog fakultas dan program studi per jenjang','Halaman dosen, riset, dan jurnal kampus','Portal PMB: jalur reguler, prestasi, dan beasiswa','Berita kampus dan kalender akademik'],
            versions:[
              {n:'Kampus Resmi', c:['#F5F7FA','#1F4E79','#101E33'], note:'Resmi dan berwibawa untuk universitas negeri dan swasta besar.'},
              {n:'Kampus Modern', c:['#FFFFFF','#2F9E6E','#17352A'], note:'Modern segar untuk kampus swasta yang sedang tumbuh.'},
              {n:'Kampus Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik akademik untuk universitas dengan sejarah panjang.'}
            ]},
          { id:'nadabelajar', name:'NadaBelajar', niche:'Kursus Musik', url:'contoh.arsipkreatif/nadabelajar', img:__I[251],
            alt:'Guru musik di piano bersama siswa yang memegang gitar saat pelajaran',
            desc:'Template situs kursus musik dengan katalog kelas piano, gitar, vokal, dan biola, halaman pengajar musisi, jadwal resital siswa, dan pilihan kelas di studio atau di rumah.',
            price:'$35',
            includes:['Katalog kelas: piano, gitar, vokal, biola, drum','Halaman pengajar dengan latar belakang panggung','Jadwal resital dan konser siswa per semester','Harga kelas privat, grup, dan kunjungan ke rumah'],
            versions:[
              {n:'Nada Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat seperti kayu instrumen untuk sekolah musik klasik.'},
              {n:'Nada Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap elegan untuk kursus musik premium dan jazz.'},
              {n:'Nada Ceria', c:['#FFF6EC','#E4572E','#33231A'], note:'Ceria untuk kursus musik anak dan remaja.'}
            ]},
          { id:'dapurkelas', name:'DapurKelas', niche:'Kursus Memasak', url:'contoh.arsipkreatif/dapurkelas', img:__I[252],
            alt:'Chef mendemonstrasikan teknik memasak kepada siswa di dapur kelas yang modern',
            desc:'Template situs kursus memasak dengan katalog kelas per masakan, halaman chef instruktur, jadwal kelas harian, dan paket kelas privat, korporat, dan anak.',
            price:'$40',
            includes:['Katalog kelas: nusantara, western, baking, dan pastry','Halaman chef instruktur dan dapur studio','Jadwal kelas dan kuota peserta per sesi','Harga kelas reguler, privat, dan team building'],
            versions:[
              {n:'Dapur Hangat', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Hangat menggugah selera untuk sekolah masak rumahan.'},
              {n:'Dapur Bersih', c:['#FFFFFF','#2F6B45','#1E3319'], note:'Bersih segar untuk kursus baking dan pastry.'},
              {n:'Dapur Premium', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium gelap untuk kelas chef profesional.'}
            ]},
          { id:'bidikpro', name:'BidikPro', niche:'Kursus Fotografi', url:'contoh.arsipkreatif/bidikpro', img:__I[253],
            alt:'Peserta kursus fotografi berlatih memotret dengan kamera DSLR di luar ruangan',
            desc:'Template situs kursus fotografi dengan katalog kelas dasar sampai profesional, halaman mentor fotografer, jadwal hunting foto bersama, dan galeri hasil karya peserta.',
            price:'$40',
            includes:['Katalog kelas: dasar, portrait, landscape, dan produk','Halaman mentor dengan portofolio fotografi','Jadwal hunting dan field trip per angkatan','Harga kelas reguler, privat, dan workshop akhir pekan'],
            versions:[
              {n:'Bidik Gelap', c:['#101418','#E8EDF5','#7C9EF8'], note:'Gelap fokus seperti ruang gelap untuk fotografer serius.'},
              {n:'Bidik Terang', c:['#FFFFFF','#171410','#9A7B34'], note:'Terang galeri untuk sekolah fotografi dan komunitas.'},
              {n:'Bidik Alam', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Bernuansa alam untuk kelas landscape dan travel.'}
            ]},
          { id:'wirausaha', name:'WiraUsaha', niche:'Kursus Bisnis dan Wirausaha', url:'contoh.arsipkreatif/wirausaha', img:__I[254],
            alt:'Perempuan mempresentasikan materi bisnis kepada peserta workshop wirausaha',
            desc:'Template situs kursus bisnis dengan katalog kelas manajemen, keuangan, dan ekspor, halaman mentor praktisi usaha, jadwal workshop, dan program inkubasi untuk peserta.',
            price:'$45',
            includes:['Katalog kelas: manajemen, keuangan UMKM, ekspor, franchise','Halaman mentor pendiri usaha dan konsultan','Jadwal workshop dan kelas malam untuk karyawan','Harga per kelas dan program inkubasi tiga bulan'],
            versions:[
              {n:'Usaha Kokoh', c:['#EFF4FB','#33566E','#16232C'], note:'Kokoh dan resmi untuk lembaga pelatihan bisnis.'},
              {n:'Usaha Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Berani untuk akademi startup dan komunitas founder.'},
              {n:'Usaha Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat untuk pelatihan UMKM dan koperasi.'}
            ]},
          { id:'pintarai', name:'PintarAI', niche:'Kursus AI dan Data Science', url:'contoh.arsipkreatif/pintarai', img:__I[255],
            alt:'Tim profesional meninjau grafik dan laporan data di layar besar',
            desc:'Template situs kursus AI dan data science dengan katalog jalur belajar machine learning, halaman mentor data scientist, proyek akhir berbasis dataset nyata, dan kelas korporat.',
            price:'$50',
            includes:['Katalog jalur: data analyst, data science, machine learning, AI generatif','Halaman mentor praktisi industri teknologi','Proyek akhir dan sertifikasi per jalur belajar','Harga kelas online, hybrid, dan pelatihan korporat'],
            versions:[
              {n:'Data Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap teknis untuk akademi AI dan data yang mutakhir.'},
              {n:'Data Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang rapi untuk pelatihan data korporat.'},
              {n:'Data Kontras', c:['#101418','#F5C518','#F4F6F8'], note:'Kontras tegas untuk bootcamp data yang berani tampil.'}
            ]},
          { id:'tutorku', name:'TutorKu', niche:'Les Privat dan Tutor', url:'contoh.arsipkreatif/tutorku', img:__I[256],
            alt:'Tutor perempuan membimbing anak belajar satu lawan satu di meja rumah',
            desc:'Template situs les privat dengan katalog tutor per mata pelajaran, profil tutor terverifikasi, pilihan les di rumah atau online, dan laporan belajar berkala untuk orang tua.',
            price:'$35',
            includes:['Katalog tutor: matematika, fisika, bahasa, dan musik','Profil tutor dengan latar pendidikan dan rating','Pilihan jadwal fleksibel di rumah atau online','Harga per sesi dan paket bulanan per mata pelajaran'],
            versions:[
              {n:'Privat Ramah', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Ramah dan menenangkan untuk orang tua dan anak.'},
              {n:'Privat Rapi', c:['#F5F7FA','#2456A6','#12233C'], note:'Rapi dan tepercaya untuk platform tutor besar.'},
              {n:'Privat Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar untuk layanan les privat berbasis aplikasi.'}
            ]},
          { id:'sekolahdigital', name:'SekolahDigital', niche:'Platform LMS Sekolah', url:'contoh.arsipkreatif/sekolahdigital', img:__I[257],
            alt:'Siswa sekolah belajar dengan tablet di kelas yang terang',
            desc:'Template situs platform LMS sekolah dengan halaman fitur kelas online, halaman untuk guru dan orang tua, demo dashboard belajar, dan paket langganan per sekolah.',
            price:'$50',
            includes:['Halaman fitur: kelas online, tugas, kuis, dan rapor digital','Halaman peran: guru, siswa, orang tua, dan admin sekolah','Demo dashboard belajar dan kalender akademik','Harga langganan per sekolah dan per jumlah siswa'],
            versions:[
              {n:'LMS Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru tepercaya untuk platform pendidikan formal.'},
              {n:'LMS Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar dan ringan untuk sekolah yang baru go digital.'},
              {n:'LMS Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria untuk LMS sekolah dasar dan menengah.'}
            ]},
          { id:'jarumkelas', name:'JarumKelas', niche:'Kursus Menjahit dan Fashion', url:'contoh.arsipkreatif/jarumkelas', img:__I[258],
            alt:'Penjahit mengerjakan kain bermotif di atas manekin di bengkel jahit yang terang',
            desc:'Template situs kursus menjahit dengan katalog kelas pola dasar sampai busana, halaman instruktur penjahit, galeri karya busana siswa, dan paket kelas untuk pemula dan penjahit rumahan.',
            price:'$35',
            includes:['Katalog kelas: pola dasar, busana wanita, pria, dan anak','Halaman instruktur penjahit dan desainer busana','Galeri karya dan fashion show siswa','Harga kelas reguler, privat, dan paket mesin jahit'],
            versions:[
              {n:'Jarum Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat seperti atelier rumahan untuk kursus jahit.'},
              {n:'Jarum Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk kelas fashion dan busana muslim.'},
              {n:'Jarum Rapi', c:['#FFFFFF','#33566E','#16232C'], note:'Rapi profesional untuk sekolah mode dan vokasi.'}
            ]},
          { id:'akademibola', name:'AkademiBola', niche:'Akademi Sepak Bola dan Olahraga', url:'contoh.arsipkreatif/akademibola', img:__I[259],
            alt:'Anak anak berlatih menggiring bola di lapangan akademi sepak bola',
            desc:'Template situs akademi sepak bola dengan katalog kelompok usia, halaman pelatih berlisensi, jadwal latihan dan uji coba, serta galeri turnamen dan prestasi siswa akademi.',
            price:'$40',
            includes:['Katalog kelompok usia: U8, U10, U12, U14, dan U17','Halaman pelatih dengan lisensi dan pengalaman klub','Jadwal latihan, uji coba, dan seleksi masuk','Harga per bulan dan paket perlengkapan latihan'],
            versions:[
              {n:'Lapangan Hijau', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hijau lapangan untuk akademi sepak bola anak.'},
              {n:'Lapangan Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Berani dan energik untuk akademi kompetitif.'},
              {n:'Lapangan Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru resmi untuk sekolah olahraga dan SSB besar.'}
            ]},
          { id:'setiraman', name:'SetirAman', niche:'Kursus Mengemudi', url:'contoh.arsipkreatif/setiraman', img:__I[260],
            alt:'Instruktur dan siswa tersenyum di dalam mobil saat pelajaran mengemudi',
            desc:'Template situs kursus mengemudi dengan katalog paket belajar manual dan matik, halaman instruktur bersertifikat, pilihan jadwal latihan, dan alur daftar sampai pendampingan ujian SIM.',
            price:'$35',
            includes:['Katalog paket: manual, matik, dan paket sampai bisa','Halaman instruktur dan armada mobil latihan','Pilihan jadwal pagi, sore, dan akhir pekan','Harga per paket dan biaya pendampingan ujian SIM'],
            versions:[
              {n:'Setir Aman', c:['#EFF6FB','#2E7D74','#17322E'], note:'Tenang dan meyakinkan untuk sekolah mengemudi keluarga.'},
              {n:'Setir Cepat', c:['#FFFFFF','#E4572E','#33231A'], note:'Cepat dan energik untuk kursus mengemudi anak muda.'},
              {n:'Setir Resmi', c:['#F5F7FA','#1F4E79','#101E33'], note:'Resmi untuk lembaga kursus mengemudi besar.'}
            ]},
          { id:'panggungonline', name:'PanggungOnline', niche:'Webinar dan Seminar Online', url:'contoh.arsipkreatif/panggungonline', img:__I[261],
            alt:'Pembicara mempresentasikan layar konferensi video dengan banyak peserta webinar',
            desc:'Template situs webinar dan seminar online dengan katalog acara per topik, halaman pembicara, jadwal sesi langsung, dan alur daftar dengan e-sertifikat serta rekaman sesi.',
            price:'$35',
            includes:['Katalog webinar per topik dan seri bulanan','Halaman pembicara praktisi dan akademisi','Jadwal sesi, kuota peserta, dan pengingat acara','Harga per sesi, per seri, dan akses rekaman tahunan'],
            versions:[
              {n:'Panggung Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang bersahabat untuk platform webinar umum.'},
              {n:'Panggung Gelap', c:['#14171C','#7C9EF8','#E8EDF5'], note:'Gelap fokus untuk seminar teknologi dan bisnis.'},
              {n:'Panggung Hangat', c:['#FFF6EC','#D8542E','#264653'], note:'Hangat untuk kelas komunitas dan kreator.'}
            ]},
          { id:'pustakadigital', name:'PustakaDigital', niche:'Perpustakaan Digital dan E-Book', url:'contoh.arsipkreatif/pustakadigital', img:__I[262],
            alt:'Perempuan membaca tablet di perpustakaan di antara rak buku yang tinggi',
            desc:'Template situs perpustakaan digital dengan katalog koleksi e-book per kategori, halaman kurasi bacaan, fitur pinjam dan baca online, dan paket langganan individu maupun institusi.',
            price:'$35',
            includes:['Katalog koleksi: fiksi, nonfiksi, akademik, dan anak','Halaman kurasi: pilihan editor dan bacaan terpopuler','Fitur pinjam, antre, dan baca langsung di browser','Harga langganan bulanan, tahunan, dan institusi'],
            versions:[
              {n:'Pustaka Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik seperti ruang baca perpustakaan kota.'},
              {n:'Pustaka Modern', c:['#FFFFFF','#2E7D74','#17322E'], note:'Modern bersih untuk platform e-book startup.'},
              {n:'Pustaka Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap nyaman untuk membaca malam hari.'}
            ]},
        ],
        en: [
          { id:'inggrispro', name:'InggrisPro', niche:'English Language Course', url:'sample.arsipkreatif/inggrispro', img:__I[13],
            alt:'A woman learning English online with a laptop and headphones while taking notes',
            desc:'A complete English course website template with a class catalog per level, native and local instructor pages, an online placement test, and a full enrollment flow through payment.',
            price:'$40',
            includes:['Course catalog: kids, teens, adults, IELTS and TOEFL','Instructor pages with profiles and teaching schedules','A placement test and free consultation','Pricing per level and family bundle plans'],
            versions:[
              {n:'Bright Class', c:['#FFF6EC','#2456A6','#12233C'], note:'Bright motivating blue for learners of all ages.'},
              {n:'Classic Class', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic and established for long running language institutes.'},
              {n:'Fresh Class', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh and friendly for kids and teen courses.'}
            ]},
          { id:'kodekamp', name:'KodeKamp', niche:'Coding and Programming Course', url:'sample.arsipkreatif/kodekamp', img:__I[244],
            alt:'Students learning programming together in a computer lab with code on screen',
            desc:'A coding course website template with bootcamp and regular class catalogs, engineer mentor pages, student portfolio projects, and an enrollment flow with class installment options.',
            price:'$50',
            includes:['Class catalog: web, mobile, data, and game development','Mentor pages with industry backgrounds','A student project gallery and demo day','Intensive bootcamp and weekend class pricing'],
            versions:[
              {n:'Dark Terminal', c:['#0B1220','#37C978','#E8F5EC'], note:'Technical dark with terminal green accents for aspiring developers.'},
              {n:'Light Terminal', c:['#FFFFFF','#2456A6','#16283F'], note:'Clean and light for kids coding courses and schools.'},
              {n:'Bold Terminal', c:['#17181C','#F5C518','#FFF7E0'], note:'Bold contrast for aggressively recruiting bootcamps.'}
            ]},
          { id:'desainia', name:'Desainia', niche:'Graphic Design Course', url:'sample.arsipkreatif/desainia', img:__I[245],
            alt:'A graphic designer working with a drawing tablet and a monitor showing a layout project',
            desc:'A graphic design course website template with a class catalog per software, practitioner instructor pages, a student work gallery, and private and group class packages.',
            price:'$45',
            includes:['Class catalog: Photoshop, Illustrator, Figma, and motion','Instructor pages of agency and freelance practitioners','A student work gallery and exhibition per cohort','Regular, private, and in house training pricing'],
            versions:[
              {n:'Color Studio', c:['#FFF6EC','#D8542E','#264653'], note:'Full of color for an expressive design school.'},
              {n:'Mono Studio', c:['#F7F7F5','#171410','#8A8378'], note:'Gallery monochrome for premium design courses.'},
              {n:'Pastel Studio', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastels for fashion design and illustration classes.'}
            ]},
          { id:'pasardigital', name:'PasarDigital', niche:'Digital Marketing Course', url:'sample.arsipkreatif/pasardigital', img:__I[246],
            alt:'A team reviewing a digital marketing analytics dashboard on a laptop during a meeting',
            desc:'A digital marketing course website template with SEO, ads, and social media class catalogs, practitioner instructor pages, real campaign case studies, and per class certification.',
            price:'$45',
            includes:['Class catalog: SEO, Meta Ads, Google Ads, content','Instructor pages with campaign portfolios','Student and alumni campaign result case studies','Per class pricing and a full certification path'],
            versions:[
              {n:'Bold Campaign', c:['#17181C','#E4572E','#FFF1E6'], note:'High contrast for an aggressive marketing school.'},
              {n:'Clean Campaign', c:['#FFFFFF','#2456A6','#16283F'], note:'Clean and professional for corporate training.'},
              {n:'Warm Campaign', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm for small business and content creator courses.'}
            ]},
          { id:'bimbelcerdas', name:'BimbelCerdas', niche:'Elementary to High School Tutoring', url:'sample.arsipkreatif/bimbelcerdas', img:__I[247],
            alt:'A teacher guiding elementary school children writing at a classroom table',
            desc:'A tutoring center website template for elementary to high school with programs per level, teacher pages, class schedules per branch, and student progress reports for parents.',
            price:'$40',
            includes:['Program catalog: elementary, middle, high school, olympiad','Teacher pages per subject','Class schedules and nearest branch info','Per semester pricing and sibling packages'],
            versions:[
              {n:'Cheerful Tutoring', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful and friendly for children and parents.'},
              {n:'Focused Tutoring', c:['#F5F7FA','#2456A6','#12233C'], note:'Tidy and serious for achievement focused tutoring.'},
              {n:'Calm Tutoring', c:['#F2F7F4','#2E7D74','#17322E'], note:'Calm and trustworthy for large tutoring networks.'}
            ]},
          { id:'lolosutbk', name:'LolosUTBK', niche:'UTBK and Civil Service Exam Prep', url:'sample.arsipkreatif/lolosutbk', img:__I[248],
            alt:'Students studying intensively in a classroom full of book stacks and practice tests',
            desc:'A UTBK and civil service exam prep website template with tryout and intensive program catalogs, state university alumni mentor pages, national tryout rankings, and program guarantees.',
            price:'$45',
            includes:['Program catalog: UTBK, civil service, official schools, military','A question bank and periodic online tryouts','Tryout rankings and alumni pass statistics','Regular, intensive, and residential program pricing'],
            versions:[
              {n:'Target Red', c:['#FFF1E6','#C0392B','#3A1610'], note:'Target driven red for exam preparation programs.'},
              {n:'Target Blue', c:['#EFF4FB','#1F4E79','#101E33'], note:'Focused blue for official school prep institutes.'},
              {n:'Target Dark', c:['#14171C','#F5C518','#FFF7E0'], note:'Serious dark for intensive residential classes.'}
            ]},
          { id:'tamanmain', name:'TamanMain', niche:'Elementary School and Kindergarten', url:'sample.arsipkreatif/tamanmain', img:__I[249],
            alt:'Kindergarten children playing with colorful blocks together in a bright classroom',
            desc:'An elementary school and kindergarten website template with a school profile, featured program catalog, homeroom teacher pages, a children activity gallery, and a complete new student admission flow.',
            price:'$35',
            includes:['School profile: vision, curriculum, and play facilities','Program catalog: memorization, bilingual, and kids art','Teacher pages and a school activity calendar','A new student admission form and school tours'],
            versions:[
              {n:'Cheerful Garden', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful and colorful for private kindergartens and schools.'},
              {n:'Nature Garden', c:['#F2F8EC','#7A9B6D','#2E3A28'], note:'Nature toned for nature schools and montessori.'},
              {n:'Tidy Garden', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy and informative for public and private elementary schools.'}
            ]},
          { id:'kampusnusa', name:'KampusNusa', niche:'University and Campus', url:'sample.arsipkreatif/kampusnusa', img:__I[250],
            alt:'Students walking and talking on the plaza of a modern campus building',
            desc:'A university website template with faculty and study program catalogs, lecturer and research pages, campus news, and a new student admission and scholarship portal.',
            price:'$50',
            includes:['Faculty and study program catalogs per degree level','Lecturer, research, and campus journal pages','Admission portal: regular, achievement, and scholarship paths','Campus news and an academic calendar'],
            versions:[
              {n:'Official Campus', c:['#F5F7FA','#1F4E79','#101E33'], note:'Official and authoritative for large public and private universities.'},
              {n:'Modern Campus', c:['#FFFFFF','#2F9E6E','#17352A'], note:'Fresh and modern for growing private campuses.'},
              {n:'Classic Campus', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic academic for universities with a long history.'}
            ]},
          { id:'nadabelajar', name:'NadaBelajar', niche:'Music Course', url:'sample.arsipkreatif/nadabelajar', img:__I[251],
            alt:'A music teacher at a piano with a student holding a guitar during a lesson',
            desc:'A music course website template with piano, guitar, vocal, and violin class catalogs, musician teacher pages, student recital schedules, and studio or home class options.',
            price:'$35',
            includes:['Class catalog: piano, guitar, vocals, violin, drums','Teacher pages with stage performance backgrounds','Student recital and concert schedules per semester','Private, group, and home visit class pricing'],
            versions:[
              {n:'Warm Tone', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm like instrument wood for classical music schools.'},
              {n:'Dark Tone', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Elegant dark for premium music and jazz courses.'},
              {n:'Cheerful Tone', c:['#FFF6EC','#E4572E','#33231A'], note:'Cheerful for kids and teen music courses.'}
            ]},
          { id:'dapurkelas', name:'DapurKelas', niche:'Cooking Course', url:'sample.arsipkreatif/dapurkelas', img:__I[252],
            alt:'A chef demonstrating a cooking technique to students in a modern class kitchen',
            desc:'A cooking course website template with class catalogs per cuisine, chef instructor pages, daily class schedules, and private, corporate, and kids class packages.',
            price:'$40',
            includes:['Class catalog: Indonesian, western, baking, and pastry','Chef instructor pages and the studio kitchen','Class schedules and seats per session','Regular, private, and team building class pricing'],
            versions:[
              {n:'Warm Kitchen', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warm and appetizing for home style cooking schools.'},
              {n:'Clean Kitchen', c:['#FFFFFF','#2F6B45','#1E3319'], note:'Clean and fresh for baking and pastry courses.'},
              {n:'Premium Kitchen', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium dark for professional chef classes.'}
            ]},
          { id:'bidikpro', name:'BidikPro', niche:'Photography Course', url:'sample.arsipkreatif/bidikpro', img:__I[253],
            alt:'Photography course participants practicing with DSLR cameras outdoors',
            desc:'A photography course website template with beginner to professional class catalogs, photographer mentor pages, group photo hunt schedules, and a participant work gallery.',
            price:'$40',
            includes:['Class catalog: basics, portrait, landscape, and product','Mentor pages with photography portfolios','Photo hunt and field trip schedules per cohort','Regular, private, and weekend workshop pricing'],
            versions:[
              {n:'Dark Frame', c:['#101418','#E8EDF5','#7C9EF8'], note:'Focused dark like a darkroom for serious photographers.'},
              {n:'Light Frame', c:['#FFFFFF','#171410','#9A7B34'], note:'Gallery light for photography schools and communities.'},
              {n:'Nature Frame', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Nature toned for landscape and travel classes.'}
            ]},
          { id:'wirausaha', name:'WiraUsaha', niche:'Business and Entrepreneurship Course', url:'sample.arsipkreatif/wirausaha', img:__I[254],
            alt:'A woman presenting business material to entrepreneurship workshop participants',
            desc:'A business course website template with management, finance, and export class catalogs, business practitioner mentor pages, workshop schedules, and an incubation program for participants.',
            price:'$45',
            includes:['Class catalog: management, small business finance, export, franchise','Mentor pages of founders and consultants','Workshop schedules and evening classes for employees','Per class pricing and a three month incubation program'],
            versions:[
              {n:'Solid Business', c:['#EFF4FB','#33566E','#16232C'], note:'Solid and official for business training institutes.'},
              {n:'Bold Business', c:['#17181C','#E4572E','#FFF1E6'], note:'Bold for startup academies and founder communities.'},
              {n:'Warm Business', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm for small business and cooperative training.'}
            ]},
          { id:'pintarai', name:'PintarAI', niche:'AI and Data Science Course', url:'sample.arsipkreatif/pintarai', img:__I[255],
            alt:'A team of professionals reviewing data charts and reports on a large screen',
            desc:'An AI and data science course website template with machine learning learning path catalogs, data scientist mentor pages, final projects on real datasets, and corporate classes.',
            price:'$50',
            includes:['Path catalog: data analyst, data science, machine learning, generative AI','Mentor pages of tech industry practitioners','Final projects and certification per learning path','Online, hybrid, and corporate training pricing'],
            versions:[
              {n:'Dark Data', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Technical dark for a cutting edge AI and data academy.'},
              {n:'Light Data', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy and light for corporate data training.'},
              {n:'Data Contrast', c:['#101418','#F5C518','#F4F6F8'], note:'Bold contrast for a data bootcamp that stands out.'}
            ]},
          { id:'tutorku', name:'TutorKu', niche:'Private Lessons and Tutors', url:'sample.arsipkreatif/tutorku', img:__I[256],
            alt:'A female tutor guiding a child studying one on one at a home table',
            desc:'A private tutoring website template with a tutor catalog per subject, verified tutor profiles, home or online lesson options, and periodic learning reports for parents.',
            price:'$35',
            includes:['Tutor catalog: math, physics, languages, and music','Tutor profiles with education backgrounds and ratings','Flexible schedules at home or online','Per session pricing and monthly packages per subject'],
            versions:[
              {n:'Friendly Private', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Friendly and reassuring for parents and children.'},
              {n:'Tidy Private', c:['#F5F7FA','#2456A6','#12233C'], note:'Tidy and trustworthy for large tutor platforms.'},
              {n:'Fresh Private', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh for app based private tutoring services.'}
            ]},
          { id:'sekolahdigital', name:'SekolahDigital', niche:'School LMS Platform', url:'sample.arsipkreatif/sekolahdigital', img:__I[257],
            alt:'School students learning with tablets in a bright classroom',
            desc:'A school LMS platform website template with online class feature pages, pages for teachers and parents, a learning dashboard demo, and subscription plans per school.',
            price:'$50',
            includes:['Feature pages: online classes, assignments, quizzes, digital report cards','Role pages: teachers, students, parents, and school admins','A learning dashboard demo and academic calendar','Subscription pricing per school and per student count'],
            versions:[
              {n:'Blue LMS', c:['#EFF4FB','#2456A6','#12233C'], note:'Trustworthy blue for formal education platforms.'},
              {n:'Fresh LMS', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh and light for schools going digital.'},
              {n:'Cheerful LMS', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful for elementary and middle school LMS.'}
            ]},
          { id:'jarumkelas', name:'JarumKelas', niche:'Sewing and Fashion Course', url:'sample.arsipkreatif/jarumkelas', img:__I[258],
            alt:'A tailor working on patterned fabric over a dress form in a bright sewing workshop',
            desc:'A sewing course website template with basic pattern to garment class catalogs, tailor instructor pages, a student garment gallery, and classes for beginners and home tailors.',
            price:'$35',
            includes:['Class catalog: basic patterns, women, men, and kids garments','Instructor pages of tailors and fashion designers','A student work gallery and fashion show','Regular, private, and sewing machine bundle pricing'],
            versions:[
              {n:'Warm Needle', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm like a home atelier for sewing courses.'},
              {n:'Pastel Needle', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastels for fashion and modest wear classes.'},
              {n:'Tidy Needle', c:['#FFFFFF','#33566E','#16232C'], note:'Tidy and professional for fashion and vocational schools.'}
            ]},
          { id:'akademibola', name:'AkademiBola', niche:'Soccer and Sports Academy', url:'sample.arsipkreatif/akademibola', img:__I[259],
            alt:'Children practicing dribbling on a soccer academy field',
            desc:'A soccer academy website template with age group catalogs, licensed coach pages, training and trial schedules, and a gallery of academy tournaments and achievements.',
            price:'$40',
            includes:['Age group catalog: U8, U10, U12, U14, and U17','Coach pages with licenses and club experience','Training, trial, and admission selection schedules','Monthly pricing and training kit packages'],
            versions:[
              {n:'Green Field', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Field green for kids soccer academies.'},
              {n:'Bold Field', c:['#17181C','#E4572E','#FFF1E6'], note:'Bold and energetic for competitive academies.'},
              {n:'Blue Field', c:['#EFF4FB','#2456A6','#12233C'], note:'Official blue for sports schools and large academies.'}
            ]},
          { id:'setiraman', name:'SetirAman', niche:'Driving Course', url:'sample.arsipkreatif/setiraman', img:__I[260],
            alt:'An instructor and student smiling inside a car during a driving lesson',
            desc:'A driving course website template with manual and automatic learning package catalogs, certified instructor pages, practice schedule options, and enrollment through license test assistance.',
            price:'$35',
            includes:['Package catalog: manual, automatic, and until you can packages','Instructor pages and the training car fleet','Morning, afternoon, and weekend schedule options','Per package pricing and license test assistance fees'],
            versions:[
              {n:'Safe Steering', c:['#EFF6FB','#2E7D74','#17322E'], note:'Calm and reassuring for family driving schools.'},
              {n:'Fast Steering', c:['#FFFFFF','#E4572E','#33231A'], note:'Fast and energetic for young learner driving courses.'},
              {n:'Official Steering', c:['#F5F7FA','#1F4E79','#101E33'], note:'Official for large driving course institutes.'}
            ]},
          { id:'panggungonline', name:'PanggungOnline', niche:'Online Webinars and Seminars', url:'sample.arsipkreatif/panggungonline', img:__I[261],
            alt:'A speaker presenting a video conference screen with many webinar participants',
            desc:'An online webinar and seminar website template with event catalogs per topic, speaker pages, live session schedules, and enrollment with e-certificates and session recordings.',
            price:'$35',
            includes:['Webinar catalog per topic and monthly series','Speaker pages of practitioners and academics','Session schedules, seats, and event reminders','Per session, per series, and annual recording access pricing'],
            versions:[
              {n:'Bright Stage', c:['#FFFFFF','#2456A6','#16283F'], note:'Light and friendly for general webinar platforms.'},
              {n:'Dark Stage', c:['#14171C','#7C9EF8','#E8EDF5'], note:'Focused dark for technology and business seminars.'},
              {n:'Warm Stage', c:['#FFF6EC','#D8542E','#264653'], note:'Warm for community and creator classes.'}
            ]},
          { id:'pustakadigital', name:'PustakaDigital', niche:'Digital Library and E-Books', url:'sample.arsipkreatif/pustakadigital', img:__I[262],
            alt:'A woman reading a tablet in a library among tall bookshelves',
            desc:'A digital library website template with an e-book collection catalog per category, reading curation pages, borrow and read online features, and individual and institutional subscription plans.',
            price:'$35',
            includes:['Collection catalog: fiction, nonfiction, academic, and kids','Curation pages: editor picks and most popular reads','Borrow, queue, and read in browser features','Monthly, yearly, and institutional subscription pricing'],
            versions:[
              {n:'Classic Library', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic like a city library reading room.'},
              {n:'Modern Library', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean and modern for e-book startup platforms.'},
              {n:'Dark Library', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Comfortable dark for night reading.'}
            ]},
        ]
      };

      var NWDESIGNS = {
        id: [
          { id:'kabarin', name:'KabarIn', niche:'Portal Berita Umum', url:'contoh.arsipkreatif/kabarin', img:__I[14],
            alt:'Pembawa berita duduk di meja siaran studio televisi modern',
            desc:'Template portal berita umum multi seksi dengan berita utama besar, ticker breaking news berjalan, ruang iklan di header dan sidebar, serta halaman redaksi dan pedoman media siber.',
            price:'$50',
            includes:['Berita utama dan pilihan editor di posisi teratas','Ticker breaking news dan label liputan langsung','Seksi lengkap: nasional, daerah, ekonomi, olahraga, hiburan','Ruang iklan header, sidebar, dan di dalam artikel'],
            versions:[
              {n:'Kabar Merah', c:['#FFFFFF','#C0392B','#171410'], note:'Merah khas portal berita cepat dan tegas.'},
              {n:'Kabar Biru', c:['#F5F7FA','#1F4E79','#101E33'], note:'Biru tepercaya untuk portal berita arus utama.'},
              {n:'Kabar Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap serius untuk portal berita investigasi.'}
            ]},
          { id:'teknohari', name:'TeknoHari', niche:'Berita Teknologi', url:'contoh.arsipkreatif/teknohari', img:__I[263],
            alt:'Reviewer teknologi memegang ponsel dan earbud di meja berisi banyak gawai',
            desc:'Template portal berita teknologi dengan berita utama gawai terbaru, ticker rilis dan harga, seksi review dan perbandingan, ruang iklan afiliasi produk, dan newsletter teknologi mingguan.',
            price:'$50',
            includes:['Berita utama teknologi dan gadget terbaru','Ticker harga dan jadwal rilis produk','Seksi review, perbandingan, dan rekomendasi beli','Ruang iklan dan tautan afiliasi produk teknologi'],
            versions:[
              {n:'Tekno Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap futuristik untuk media teknologi mutakhir.'},
              {n:'Tekno Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang bersih untuk portal teknologi arus utama.'},
              {n:'Tekno Kontras', c:['#101418','#F5C518','#F4F6F8'], note:'Kontras berani untuk media gadget anak muda.'}
            ]},
          { id:'skorbola', name:'SkorBola', niche:'Berita Olahraga', url:'contoh.arsipkreatif/skorbola', img:__I[264],
            alt:'Suporter sepak bola bersorak kompak di tribun stadion yang penuh',
            desc:'Template portal berita olahraga dengan skor langsung di header, berita utama pertandingan, ticker hasil dan jadwal, seksi per cabang olahraga, dan ruang iklan sponsor di banyak posisi.',
            price:'$50',
            includes:['Skor langsung dan klasemen di bagian atas halaman','Berita utama pertandingan dan transfer pemain','Ticker hasil pertandingan dan jadwal berikutnya','Ruang iklan sponsor di header, sidebar, dan jeda artikel'],
            versions:[
              {n:'Skor Hijau', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hijau lapangan untuk portal olahraga umum.'},
              {n:'Skor Merah', c:['#FFF1E6','#C0392B','#3A1610'], note:'Merah membara untuk media suporter dan fans.'},
              {n:'Skor Gelap', c:['#101418','#B8E62E','#F2F7E4'], note:'Gelap dengan aksen lime untuk media olahraga malam.'}
            ]},
          { id:'pasarhari', name:'PasarHari', niche:'Berita Bisnis dan Keuangan', url:'contoh.arsipkreatif/pasarhari', img:__I[265],
            alt:'Halaman literasi keuangan dengan grafik dan penjelasan produk keuangan',
            desc:'Template portal berita bisnis dengan data indeks saham berjalan, berita utama ekonomi, ticker kurs dan komoditas, seksi pasar modal dan UMKM, serta ruang iklan layanan keuangan.',
            price:'$50',
            includes:['Strip indeks saham dan kurs yang selalu terlihat','Berita utama ekonomi, pasar modal, dan perbankan','Ticker harga komoditas dan kripto pilihan redaksi','Ruang iklan layanan keuangan dan seminar bisnis'],
            versions:[
              {n:'Pasar Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal biru untuk media bisnis dan investor.'},
              {n:'Pasar Emas', c:['#FAF6EE','#9A7B34','#171410'], note:'Emas mapan untuk majalah bisnis premium.'},
              {n:'Pasar Gelap', c:['#0B1220','#37C978','#E8F5EC'], note:'Gelap terminal untuk portal data pasar.'}
            ]},
          { id:'gayarunway', name:'GayaRunway', niche:'Majalah Fashion', url:'contoh.arsipkreatif/gayarunway', img:__I[266],
            alt:'Model model berjalan di runway dengan busana haute couture',
            desc:'Template majalah fashion digital dengan cover story besar, seksi tren dan runway, galeri street style, ruang iklan brand fashion, dan halaman langganan edisi digital.',
            price:'$45',
            includes:['Cover story dan editorial utama layar penuh','Seksi tren, runway, dan beauty per musim','Galeri street style dan profil desainer','Ruang iklan brand dan halaman langganan digital'],
            versions:[
              {n:'Runway Mono', c:['#FFFFFF','#111111','#8C8C8C'], note:'Monokrom tajam ala majalah fashion ibu kota.'},
              {n:'Runway Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk majalah fashion perempuan.'},
              {n:'Runway Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap glamor untuk majalah fashion premium.'}
            ]},
          { id:'rasaindonesia', name:'RasaIndonesia', niche:'Majalah Kuliner', url:'contoh.arsipkreatif/rasaindonesia', img:__I[267],
            alt:'Hidangan gourmet tertata rapi di atas piring keramik gelap',
            desc:'Template majalah kuliner dengan cerita utama resep dan chef, seksi review restoran, galeri foto makanan besar, ruang iklan produk bahan makanan, dan indeks resep yang bisa dicari.',
            price:'$45',
            includes:['Cerita utama kuliner dengan foto besar menggugah selera','Seksi review restoran dan rekomendasi tempat makan','Indeks resep per bahan dan per tingkat kesulitan','Ruang iklan produk makanan dan peralatan dapur'],
            versions:[
              {n:'Rasa Hangat', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Hangat menggugah selera untuk majalah kuliner nusantara.'},
              {n:'Rasa Bersih', c:['#FFFFFF','#2F6B45','#1E3319'], note:'Bersih segar untuk majalah resep sehat.'},
              {n:'Rasa Premium', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium gelap untuk majalah fine dining.'}
            ]},
          { id:'rodadua', name:'RodaDua', niche:'Majalah Otomotif', url:'contoh.arsipkreatif/rodadua', img:__I[268],
            alt:'Sampul majalah otomotif dengan mobil sport biru melaju di jalan',
            desc:'Template majalah otomotif dengan ulasan mobil utama, seksi test drive dan perbandingan, ticker harga mobil baru, galeri modifikasi, dan ruang iklan dealer serta aksesori.',
            price:'$45',
            includes:['Ulasan utama mobil dan motor terbaru','Seksi test drive, perbandingan, dan tips perawatan','Ticker harga mobil baru dan bekas pilihan','Ruang iklan dealer, bengkel, dan aksesori kendaraan'],
            versions:[
              {n:'Roda Aspal', c:['#F2F2F0','#3C4147','#17191C'], note:'Abu aspal maskulin untuk majalah otomotif umum.'},
              {n:'Roda Merah', c:['#FFF1E6','#C0392B','#3A1610'], note:'Merah balap untuk media mobil sport dan modifikasi.'},
              {n:'Roda Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru teknis untuk majalah mobil listrik dan teknologi.'}
            ]},
          { id:'sorotlampu', name:'SorotLampu', niche:'Berita Hiburan dan Selebriti', url:'contoh.arsipkreatif/sorotlampu', img:__I[269],
            alt:'Selebriti berpose di karpet merah dikelilingi fotografer yang memotret',
            desc:'Template portal hiburan dengan berita utama selebriti, galeri karpet merah, ticker jadwal film dan konser, seksi musik dan drama, serta ruang iklan brand lifestyle.',
            price:'$45',
            includes:['Berita utama selebriti dan momen viral pilihan','Galeri karpet merah dan acara penghargaan','Ticker jadwal rilis film, drama, dan konser','Ruang iklan brand lifestyle dan platform streaming'],
            versions:[
              {n:'Sorot Glamor', c:['#17181C','#E4579E','#FFF0F7'], note:'Glamor gelap untuk portal gosip dan hiburan.'},
              {n:'Sorot Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria untuk media hiburan anak muda.'},
              {n:'Sorot Elegan', c:['#FAF6EE','#9A7B34','#171410'], note:'Elegan untuk majalah hiburan premium.'}
            ]},
          { id:'mejamerah', name:'MejaMerah', niche:'Berita Politik', url:'contoh.arsipkreatif/mejamerah', img:__I[270],
            alt:'Pejabat berbicara kepada media pada konferensi pers di gedung parlemen',
            desc:'Template portal berita politik dengan berita utama kebijakan dan parlemen, ticker pernyataan resmi, seksi pemilu dan daerah, kolom opini, serta ruang iklan yang dipisah jelas dari redaksi.',
            price:'$50',
            includes:['Berita utama politik, kebijakan, dan parlemen','Ticker pernyataan resmi dan agenda sidang','Seksi pemilu, partai, dan politik daerah','Kolom opini dan ruang iklan terpisah dari redaksi'],
            versions:[
              {n:'Meja Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal dan netral untuk portal politik arus utama.'},
              {n:'Meja Merah', c:['#FFFFFF','#C0392B','#171410'], note:'Merah tegas untuk media politik yang kritis.'},
              {n:'Meja Gelap', c:['#14171C','#C9AE6E','#EFE8D8'], note:'Gelap serius untuk analisis politik mendalam.'}
            ]},
          { id:'jalanterus', name:'JalanTerus', niche:'Majalah Travel', url:'contoh.arsipkreatif/jalanterus', img:__I[271],
            alt:'Laguna tropis dengan perahu kecil dan pegunungan hijau di latar',
            desc:'Template majalah travel dengan cerita destinasi utama, seksi panduan kota, galeri foto perjalanan besar, ruang iklan hotel dan maskapai, serta halaman langganan edisi digital.',
            price:'$45',
            includes:['Cerita destinasi utama dengan foto layar penuh','Seksi panduan kota, kuliner perjalanan, dan itinerary','Galeri foto dan cerita pembaca terpilih','Ruang iklan hotel, maskapai, dan biro perjalanan'],
            versions:[
              {n:'Jalan Tropis', c:['#F2F8EC','#0E7C86','#0C2E33'], note:'Toska tropis untuk majalah wisata alam dan pulau.'},
              {n:'Jalan Senja', c:['#2B2118','#E4572E','#FFE8D6'], note:'Senja hangat untuk majalah perjalanan romantis.'},
              {n:'Jalan Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik jurnal perjalanan untuk majalah travel premium.'}
            ]},
          { id:'sehatkabar', name:'SehatKabar', niche:'Berita Kesehatan', url:'contoh.arsipkreatif/sehatkabar', img:__I[272],
            alt:'Dokter peneliti memeriksa sampel di mikroskop di laboratorium',
            desc:'Template portal berita kesehatan dengan berita utama medis, ticker info penyakit dan vaksin, seksi tanya dokter, cek fakta kesehatan, dan ruang iklan layanan kesehatan yang terkurasi.',
            price:'$45',
            includes:['Berita utama kesehatan dan penemuan medis','Ticker info vaksin, penyakit musiman, dan layanan publik','Seksi tanya dokter dan cek fakta kesehatan','Ruang iklan klinik dan layanan kesehatan terkurasi'],
            versions:[
              {n:'Sehat Tenang', c:['#F2F7F4','#2E7D74','#17322E'], note:'Toska tenang untuk portal kesehatan keluarga.'},
              {n:'Sehat Bersih', c:['#FFFFFF','#2456A6','#16283F'], note:'Bersih klinis untuk media kesehatan profesional.'},
              {n:'Sehat Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar untuk majalah gaya hidup sehat.'}
            ]},
          { id:'ruangidaman', name:'RuangIdaman', niche:'Majalah Properti dan Interior', url:'contoh.arsipkreatif/ruangidaman', img:__I[273],
            alt:'Ruang tamu mewah modern dengan jendela besar dan sofa putih',
            desc:'Template majalah properti dan interior dengan cerita rumah utama, seksi tren interior, ticker harga properti per kota, galeri sebelum sesudah renovasi, dan ruang iklan developer.',
            price:'$45',
            includes:['Cerita utama rumah dan apartemen pilihan editor','Seksi tren interior, furnitur, dan renovasi hemat','Ticker kisaran harga properti per kota','Ruang iklan developer, furnitur, dan material bangunan'],
            versions:[
              {n:'Ruang Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik elegan untuk majalah properti premium.'},
              {n:'Ruang Modern', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern minimal untuk majalah interior urban.'},
              {n:'Ruang Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat kayu untuk majalah rumah dan keluarga.'}
            ]},
          { id:'arenagame', name:'ArenaGame', niche:'Berita Game dan Esports', url:'contoh.arsipkreatif/arenagame', img:__I[274],
            alt:'Pemain esports bertanding di panggung arena dengan layar besar',
            desc:'Template portal berita game dengan berita utama turnamen, ticker jadwal pertandingan dan hasil, seksi review game, profil tim dan pemain, serta ruang iklan brand gaming.',
            price:'$45',
            includes:['Berita utama turnamen dan update patch game','Ticker jadwal dan hasil pertandingan esports','Seksi review game dan rekomendasi perangkat gaming','Ruang iklan brand gaming dan platform top up'],
            versions:[
              {n:'Arena Gelap', c:['#0E1116','#8B7CF6','#EDEBFF'], note:'Gelap futuristik khas arena esports malam.'},
              {n:'Arena Neon', c:['#101418','#B8E62E','#F2F7E4'], note:'Neon lime untuk media game anak muda.'},
              {n:'Arena Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru rapi untuk portal game arus utama.'}
            ]},
          { id:'panggungmusik', name:'PanggungMusik', niche:'Majalah Musik', url:'contoh.arsipkreatif/panggungmusik', img:__I[275],
            alt:'Penonton konser musik mengangkat tangan di bawah sorot lampu panggung',
            desc:'Template majalah musik dengan cerita utama album dan konser, seksi tangga lagu, galeri panggung, profil musisi, ticker jadwal konser, dan ruang iklan label serta promotor.',
            price:'$45',
            includes:['Cerita utama album, konser, dan festival musik','Seksi tangga lagu lokal dan internasional','Galeri foto panggung dan profil musisi per genre','Ticker jadwal konser dan ruang iklan promotor'],
            versions:[
              {n:'Panggung Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap panggung untuk majalah musik premium.'},
              {n:'Panggung Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Berani untuk majalah musik rock dan indie.'},
              {n:'Panggung Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria untuk majalah musik pop dan fans.'}
            ]},
          { id:'kabardaerah', name:'KabarDaerah', niche:'Portal Berita Daerah', url:'contoh.arsipkreatif/kabardaerah', img:__I[276],
            alt:'Suasana pasar dan jalanan kota di Indonesia pada siang hari',
            desc:'Template portal berita daerah dengan berita utama kota, ticker agenda dan layanan publik, seksi per kabupaten, liputan pasar dan UMKM lokal, serta ruang iklan usaha daerah.',
            price:'$40',
            includes:['Berita utama kota dan kabupaten sekitar','Ticker agenda pemerintah dan info layanan publik','Liputan pasar, UMKM, dan komunitas lokal','Ruang iklan usaha daerah dan lowongan lokal'],
            versions:[
              {n:'Daerah Hangat', c:['#FFF6EC','#D8542E','#264653'], note:'Hangat dan dekat untuk portal berita kabupaten.'},
              {n:'Daerah Rapi', c:['#FFFFFF','#33566E','#16232C'], note:'Rapi informatif untuk jaringan media daerah.'},
              {n:'Daerah Hijau', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Hijau untuk portal daerah agraris dan wisata.'}
            ]},
          { id:'koinpedia', name:'KoinPedia', niche:'Berita Kripto dan Finansial', url:'contoh.arsipkreatif/koinpedia', img:__I[277],
            alt:'Layar platform trading kripto dengan grafik harga dan panel order',
            desc:'Template portal berita kripto dengan harga koin berjalan di header, berita utama pasar, ticker sentimen dan kalender event, seksi edukasi blockchain, dan ruang iklan platform finansial.',
            price:'$50',
            includes:['Strip harga koin utama yang selalu terlihat','Berita utama pasar kripto, regulasi, dan proyek blockchain','Ticker kalender event dan sentimen pasar','Ruang iklan platform finansial dan kelas trading'],
            versions:[
              {n:'Koin Gelap', c:['#0B1220','#F5C518','#FFF7E0'], note:'Gelap dengan aksen emas khas terminal kripto.'},
              {n:'Koin Biru', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru tepercaya untuk media kripto arus utama.'},
              {n:'Koin Hijau', c:['#0A0F0D','#37C978','#E8F5EC'], note:'Hijau terminal untuk portal data dan analisis kripto.'}
            ]},
          { id:'orangtuacerdas', name:'OrangTuaCerdas', niche:'Majalah Parenting', url:'contoh.arsipkreatif/orangtuacerdas', img:__I[278],
            alt:'Ibu membacakan buku untuk dua anaknya di ruang keluarga yang hangat',
            desc:'Template majalah parenting dengan cerita utama tumbuh kembang anak, seksi resep keluarga dan kesehatan anak, galeri aktivitas keluarga, tanya ahli, dan ruang iklan produk anak terkurasi.',
            price:'$40',
            includes:['Cerita utama kehamilan, bayi, dan tumbuh kembang anak','Seksi resep keluarga, kesehatan, dan pendidikan anak','Tanya ahli: dokter anak, psikolog, dan nutrisionis','Ruang iklan produk anak dan kelas parenting terkurasi'],
            versions:[
              {n:'Keluarga Lembut', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Lembut dan menenangkan untuk majalah ibu dan anak.'},
              {n:'Keluarga Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria untuk majalah parenting anak usia dini.'},
              {n:'Keluarga Rapi', c:['#FFFFFF','#2E7D74','#17322E'], note:'Rapi tepercaya untuk portal parenting berbasis ahli.'}
            ]},
          { id:'sainsupdate', name:'SainsUpdate', niche:'Berita Sains', url:'contoh.arsipkreatif/sainsupdate', img:__I[279],
            alt:'Ilmuwan memeriksa spesimen dengan mikroskop di laboratorium',
            desc:'Template portal berita sains dengan berita utama penemuan, ticker misi luar angkasa dan riset, seksi iklim dan teknologi, penjelasan visual, serta ruang iklan institusi riset dan edukasi.',
            price:'$45',
            includes:['Berita utama penemuan dan publikasi jurnal pilihan','Ticker misi luar angkasa, riset, dan beasiswa sains','Seksi iklim, kesehatan, dan teknologi masa depan','Ruang iklan institusi riset, museum, dan kursus sains'],
            versions:[
              {n:'Sains Biru', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru jernih untuk portal sains arus utama.'},
              {n:'Sains Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap antariksa untuk media sains dan luar angkasa.'},
              {n:'Sains Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar untuk majalah sains anak dan remaja.'}
            ]},
          { id:'layarreview', name:'LayarReview', niche:'Majalah Film dan Review', url:'contoh.arsipkreatif/layarreview', img:__I[280],
            alt:'Penonton menikmati film di bioskop gelap sambil makan popcorn',
            desc:'Template majalah film dengan review utama berating bintang, seksi jadwal tayang, galeri still film, profil sutradara dan aktor, ticker box office, dan ruang iklan platform streaming.',
            price:'$45',
            includes:['Review utama film baru dengan rating bintang redaksi','Seksi jadwal tayang dan rekomendasi tontonan mingguan','Galeri still film dan profil sutradara serta aktor','Ticker box office dan ruang iklan platform streaming'],
            versions:[
              {n:'Layar Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap sinematik ala ruang bioskop premium.'},
              {n:'Layar Merah', c:['#17181C','#C0392B','#FFF1E6'], note:'Merah karpet untuk majalah film dan festival.'},
              {n:'Layar Klasik', c:['#FAF6EE','#33566E','#16232C'], note:'Klasik untuk majalah review film serius.'}
            ]},
          { id:'buletinkita', name:'BuletinKita', niche:'Buletin Komunitas dan Kampus', url:'contoh.arsipkreatif/buletinkita', img:__I[281],
            alt:'Mahasiswa berlari meriah melewati kerumunan pada acara penyambutan kampus',
            desc:'Template buletin komunitas dan kampus dengan pengumuman utama, ticker agenda kegiatan, seksi prestasi anggota, galeri acara, arsip edisi buletin, dan ruang info sponsor kegiatan.',
            price:'$35',
            includes:['Pengumuman utama komunitas dan kampus','Ticker agenda kegiatan dan pendaftaran acara','Seksi prestasi, profil anggota, dan galeri acara','Arsip edisi buletin dan ruang info sponsor kegiatan'],
            versions:[
              {n:'Buletin Ceria', c:['#FFF6EC','#E4572E','#264653'], note:'Ceria untuk buletin kampus dan komunitas muda.'},
              {n:'Buletin Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi resmi untuk buletin sekolah dan instansi.'},
              {n:'Buletin Alam', c:['#F2F8EC','#7A9B6D','#2E3A28'], note:'Bernuansa alam untuk buletin komunitas lingkungan.'}
            ]},
        ],
        en: [
          { id:'kabarin', name:'KabarIn', niche:'General News Portal', url:'sample.arsipkreatif/kabarin', img:__I[14],
            alt:'A news anchor sitting at a broadcast desk in a modern television studio',
            desc:'A general multi section news portal template with a large top story, a running breaking news ticker, ad slots in the header and sidebar, plus an editorial page and cyber media guidelines.',
            price:'$50',
            includes:['Top stories and editor picks in the lead position','A breaking news ticker and live coverage labels','Complete sections: national, regional, economy, sports, entertainment','Ad slots in the header, sidebar, and inside articles'],
            versions:[
              {n:'Red Headline', c:['#FFFFFF','#C0392B','#171410'], note:'Signature red for a fast and assertive news portal.'},
              {n:'Blue Headline', c:['#F5F7FA','#1F4E79','#101E33'], note:'Trustworthy blue for a mainstream news portal.'},
              {n:'Dark Headline', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Serious dark for an investigative news portal.'}
            ]},
          { id:'teknohari', name:'TeknoHari', niche:'Technology News', url:'sample.arsipkreatif/teknohari', img:__I[263],
            alt:'A tech reviewer holding a phone and earbuds at a desk full of gadgets',
            desc:'A technology news portal template with the latest gadget top stories, a release and price ticker, review and comparison sections, product affiliate ad slots, and a weekly tech newsletter.',
            price:'$50',
            includes:['Top technology and latest gadget stories','A product price and release schedule ticker','Review, comparison, and buying recommendation sections','Ad slots and tech product affiliate links'],
            versions:[
              {n:'Dark Tech', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Futuristic dark for a cutting edge tech media.'},
              {n:'Light Tech', c:['#FFFFFF','#2456A6','#16283F'], note:'Clean and light for a mainstream tech portal.'},
              {n:'Tech Contrast', c:['#101418','#F5C518','#F4F6F8'], note:'Bold contrast for a youth gadget media.'}
            ]},
          { id:'skorbola', name:'SkorBola', niche:'Sports News', url:'sample.arsipkreatif/skorbola', img:__I[264],
            alt:'Football supporters cheering together in a packed stadium stand',
            desc:'A sports news portal template with live scores in the header, match top stories, a results and schedule ticker, sections per sport, and sponsor ad slots in many positions.',
            price:'$50',
            includes:['Live scores and standings at the top of the page','Match and player transfer top stories','A match results and upcoming schedule ticker','Sponsor ad slots in the header, sidebar, and article breaks'],
            versions:[
              {n:'Green Score', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Field green for a general sports portal.'},
              {n:'Red Score', c:['#FFF1E6','#C0392B','#3A1610'], note:'Fiery red for supporter and fan media.'},
              {n:'Dark Score', c:['#101418','#B8E62E','#F2F7E4'], note:'Dark with lime accents for night sports media.'}
            ]},
          { id:'pasarhari', name:'PasarHari', niche:'Business and Finance News', url:'sample.arsipkreatif/pasarhari', img:__I[265],
            alt:'A financial literacy page with charts and financial product explanations',
            desc:'A business news portal template with a running stock index strip, economy top stories, a currency and commodity ticker, capital market and small business sections, and financial service ad slots.',
            price:'$50',
            includes:['A stock index and currency strip that is always visible','Economy, capital market, and banking top stories','An editor picked commodity and crypto price ticker','Financial service and business seminar ad slots'],
            versions:[
              {n:'Formal Market', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal blue for business and investor media.'},
              {n:'Golden Market', c:['#FAF6EE','#9A7B34','#171410'], note:'Established gold for a premium business magazine.'},
              {n:'Dark Market', c:['#0B1220','#37C978','#E8F5EC'], note:'Terminal dark for a market data portal.'}
            ]},
          { id:'gayarunway', name:'GayaRunway', niche:'Fashion Magazine', url:'sample.arsipkreatif/gayarunway', img:__I[266],
            alt:'Models walking a runway in haute couture outfits',
            desc:'A digital fashion magazine template with a large cover story, trend and runway sections, a street style gallery, fashion brand ad slots, and a digital edition subscription page.',
            price:'$45',
            includes:['A full screen cover story and lead editorial','Trend, runway, and beauty sections per season','A street style gallery and designer profiles','Brand ad slots and a digital subscription page'],
            versions:[
              {n:'Mono Runway', c:['#FFFFFF','#111111','#8C8C8C'], note:'Sharp monochrome in capital fashion magazine style.'},
              {n:'Pastel Runway', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastels for a women fashion magazine.'},
              {n:'Dark Runway', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Glamorous dark for a premium fashion magazine.'}
            ]},
          { id:'rasaindonesia', name:'RasaIndonesia', niche:'Culinary Magazine', url:'sample.arsipkreatif/rasaindonesia', img:__I[267],
            alt:'A gourmet dish neatly plated on a dark ceramic plate',
            desc:'A culinary magazine template with lead recipe and chef stories, a restaurant review section, a large food photo gallery, grocery product ad slots, and a searchable recipe index.',
            price:'$45',
            includes:['Lead culinary stories with large appetizing photos','A restaurant review and dining recommendation section','A recipe index per ingredient and difficulty level','Food product and kitchenware ad slots'],
            versions:[
              {n:'Warm Taste', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warm and appetizing for an Indonesian culinary magazine.'},
              {n:'Clean Taste', c:['#FFFFFF','#2F6B45','#1E3319'], note:'Clean and fresh for a healthy recipe magazine.'},
              {n:'Premium Taste', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium dark for a fine dining magazine.'}
            ]},
          { id:'rodadua', name:'RodaDua', niche:'Automotive Magazine', url:'sample.arsipkreatif/rodadua', img:__I[268],
            alt:'An automotive magazine cover with a blue sports car speeding on a road',
            desc:'An automotive magazine template with lead car reviews, test drive and comparison sections, a new car price ticker, a modification gallery, and dealer and accessory ad slots.',
            price:'$45',
            includes:['Lead reviews of the newest cars and motorcycles','Test drive, comparison, and maintenance tip sections','A picked new and used car price ticker','Dealer, workshop, and vehicle accessory ad slots'],
            versions:[
              {n:'Asphalt Wheel', c:['#F2F2F0','#3C4147','#17191C'], note:'Masculine asphalt gray for a general automotive magazine.'},
              {n:'Red Wheel', c:['#FFF1E6','#C0392B','#3A1610'], note:'Racing red for sports car and modification media.'},
              {n:'Blue Wheel', c:['#EFF4FB','#2456A6','#12233C'], note:'Technical blue for electric car and technology magazines.'}
            ]},
          { id:'sorotlampu', name:'SorotLampu', niche:'Entertainment and Celebrity News', url:'sample.arsipkreatif/sorotlampu', img:__I[269],
            alt:'A celebrity posing on a red carpet surrounded by photographers shooting',
            desc:'An entertainment portal template with celebrity top stories, a red carpet gallery, a film and concert schedule ticker, music and drama sections, and lifestyle brand ad slots.',
            price:'$45',
            includes:['Celebrity top stories and picked viral moments','A red carpet and award show gallery','A film, drama, and concert release schedule ticker','Lifestyle brand and streaming platform ad slots'],
            versions:[
              {n:'Glamour Spotlight', c:['#17181C','#E4579E','#FFF0F7'], note:'Glamorous dark for gossip and entertainment portals.'},
              {n:'Cheerful Spotlight', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful for youth entertainment media.'},
              {n:'Elegant Spotlight', c:['#FAF6EE','#9A7B34','#171410'], note:'Elegant for a premium entertainment magazine.'}
            ]},
          { id:'mejamerah', name:'MejaMerah', niche:'Politics News', url:'sample.arsipkreatif/mejamerah', img:__I[270],
            alt:'An official speaking to media at a press conference in a parliament building',
            desc:'A politics news portal template with policy and parliament top stories, an official statement ticker, election and regional sections, an opinion column, and ad slots clearly separated from editorial.',
            price:'$50',
            includes:['Politics, policy, and parliament top stories','An official statement and assembly agenda ticker','Election, party, and regional politics sections','An opinion column and ad slots separated from editorial'],
            versions:[
              {n:'Formal Desk', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal and neutral for a mainstream politics portal.'},
              {n:'Red Desk', c:['#FFFFFF','#C0392B','#171410'], note:'Assertive red for a critical politics media.'},
              {n:'Dark Desk', c:['#14171C','#C9AE6E','#EFE8D8'], note:'Serious dark for in depth political analysis.'}
            ]},
          { id:'jalanterus', name:'JalanTerus', niche:'Travel Magazine', url:'sample.arsipkreatif/jalanterus', img:__I[271],
            alt:'A tropical lagoon with small boats and green mountains in the background',
            desc:'A travel magazine template with lead destination stories, a city guide section, a large travel photo gallery, hotel and airline ad slots, and a digital edition subscription page.',
            price:'$45',
            includes:['Lead destination stories with full screen photos','City guide, travel food, and itinerary sections','A photo gallery and picked reader stories','Hotel, airline, and travel agency ad slots'],
            versions:[
              {n:'Tropical Journey', c:['#F2F8EC','#0E7C86','#0C2E33'], note:'Tropical teal for nature and island travel magazines.'},
              {n:'Sunset Journey', c:['#2B2118','#E4572E','#FFE8D6'], note:'Warm sunset for romantic travel magazines.'},
              {n:'Classic Journey', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic travel journal for a premium travel magazine.'}
            ]},
          { id:'sehatkabar', name:'SehatKabar', niche:'Health News', url:'sample.arsipkreatif/sehatkabar', img:__I[272],
            alt:'A research doctor examining a sample under a microscope in a laboratory',
            desc:'A health news portal template with medical top stories, a disease and vaccine info ticker, an ask a doctor section, health fact checks, and curated health service ad slots.',
            price:'$45',
            includes:['Health and medical discovery top stories','A vaccine, seasonal disease, and public service info ticker','An ask a doctor section and health fact checks','Curated clinic and health service ad slots'],
            versions:[
              {n:'Calm Health', c:['#F2F7F4','#2E7D74','#17322E'], note:'Calm teal for a family health portal.'},
              {n:'Clean Health', c:['#FFFFFF','#2456A6','#16283F'], note:'Clinical clean for professional health media.'},
              {n:'Fresh Health', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh for a healthy lifestyle magazine.'}
            ]},
          { id:'ruangidaman', name:'RuangIdaman', niche:'Property and Interior Magazine', url:'sample.arsipkreatif/ruangidaman', img:__I[273],
            alt:'A modern luxury living room with large windows and white sofas',
            desc:'A property and interior magazine template with lead home stories, an interior trend section, a property price ticker per city, a renovation before and after gallery, and developer ad slots.',
            price:'$45',
            includes:['Editor picked lead home and apartment stories','Interior trend, furniture, and budget renovation sections','A property price range ticker per city','Developer, furniture, and building material ad slots'],
            versions:[
              {n:'Classic Space', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic and elegant for a premium property magazine.'},
              {n:'Modern Space', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern minimal for an urban interior magazine.'},
              {n:'Warm Space', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm wood for a home and family magazine.'}
            ]},
          { id:'arenagame', name:'ArenaGame', niche:'Gaming and Esports News', url:'sample.arsipkreatif/arenagame', img:__I[274],
            alt:'Esports players competing on an arena stage with a large screen',
            desc:'A gaming news portal template with tournament top stories, a match schedule and results ticker, game review sections, team and player profiles, and gaming brand ad slots.',
            price:'$45',
            includes:['Tournament and game patch update top stories','An esports match schedule and results ticker','Game review and gaming gear recommendation sections','Gaming brand and top up platform ad slots'],
            versions:[
              {n:'Dark Arena', c:['#0E1116','#8B7CF6','#EDEBFF'], note:'Futuristic dark in night esports arena style.'},
              {n:'Neon Arena', c:['#101418','#B8E62E','#F2F7E4'], note:'Neon lime for youth gaming media.'},
              {n:'Blue Arena', c:['#EFF4FB','#2456A6','#12233C'], note:'Tidy blue for a mainstream gaming portal.'}
            ]},
          { id:'panggungmusik', name:'PanggungMusik', niche:'Music Magazine', url:'sample.arsipkreatif/panggungmusik', img:__I[275],
            alt:'A music concert crowd raising hands under stage spotlights',
            desc:'A music magazine template with lead album and concert stories, a chart section, a stage gallery, musician profiles, a concert schedule ticker, and label and promoter ad slots.',
            price:'$45',
            includes:['Lead album, concert, and music festival stories','Local and international chart sections','A stage photo gallery and musician profiles per genre','A concert schedule ticker and promoter ad slots'],
            versions:[
              {n:'Dark Stage', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Stage dark for a premium music magazine.'},
              {n:'Bold Stage', c:['#17181C','#E4572E','#FFF1E6'], note:'Bold for rock and indie music magazines.'},
              {n:'Cheerful Stage', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful for pop music and fan magazines.'}
            ]},
          { id:'kabardaerah', name:'KabarDaerah', niche:'Regional News Portal', url:'sample.arsipkreatif/kabardaerah', img:__I[276],
            alt:'A market and city street scene in Indonesia during the day',
            desc:'A regional news portal template with city top stories, a public agenda and service ticker, sections per regency, local market and small business coverage, and regional business ad slots.',
            price:'$40',
            includes:['City and surrounding regency top stories','A government agenda and public service info ticker','Local market, small business, and community coverage','Regional business and local job ad slots'],
            versions:[
              {n:'Warm Region', c:['#FFF6EC','#D8542E','#264653'], note:'Warm and close for a regency news portal.'},
              {n:'Tidy Region', c:['#FFFFFF','#33566E','#16232C'], note:'Tidy and informative for a regional media network.'},
              {n:'Green Region', c:['#F2F8EC','#2F6B45','#1E3319'], note:'Green for agrarian and tourism region portals.'}
            ]},
          { id:'koinpedia', name:'KoinPedia', niche:'Crypto and Financial News', url:'sample.arsipkreatif/koinpedia', img:__I[277],
            alt:'A crypto trading platform screen with a price chart and order panel',
            desc:'A crypto news portal template with a running coin price strip in the header, market top stories, a sentiment and event calendar ticker, a blockchain education section, and financial platform ad slots.',
            price:'$50',
            includes:['A main coin price strip that is always visible','Crypto market, regulation, and blockchain project top stories','An event calendar and market sentiment ticker','Financial platform and trading class ad slots'],
            versions:[
              {n:'Dark Coin', c:['#0B1220','#F5C518','#FFF7E0'], note:'Dark with gold accents in crypto terminal style.'},
              {n:'Blue Coin', c:['#EFF4FB','#2456A6','#12233C'], note:'Trustworthy blue for mainstream crypto media.'},
              {n:'Green Coin', c:['#0A0F0D','#37C978','#E8F5EC'], note:'Terminal green for crypto data and analysis portals.'}
            ]},
          { id:'orangtuacerdas', name:'OrangTuaCerdas', niche:'Parenting Magazine', url:'sample.arsipkreatif/orangtuacerdas', img:__I[278],
            alt:'A mother reading a book to her two children in a warm living room',
            desc:'A parenting magazine template with lead child development stories, family recipe and child health sections, a family activity gallery, ask an expert, and curated kids product ad slots.',
            price:'$40',
            includes:['Lead pregnancy, baby, and child development stories','Family recipe, health, and child education sections','Ask an expert: pediatricians, psychologists, nutritionists','Curated kids product and parenting class ad slots'],
            versions:[
              {n:'Gentle Family', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Gentle and calming for a mother and child magazine.'},
              {n:'Cheerful Family', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful for early childhood parenting magazines.'},
              {n:'Tidy Family', c:['#FFFFFF','#2E7D74','#17322E'], note:'Tidy and trustworthy for expert based parenting portals.'}
            ]},
          { id:'sainsupdate', name:'SainsUpdate', niche:'Science News', url:'sample.arsipkreatif/sainsupdate', img:__I[279],
            alt:'A scientist examining a specimen with a microscope in a laboratory',
            desc:'A science news portal template with discovery top stories, a space mission and research ticker, climate and technology sections, visual explainers, and research and education institution ad slots.',
            price:'$45',
            includes:['Lead discovery stories and picked journal publications','A space mission, research, and science scholarship ticker','Climate, health, and future technology sections','Research institution, museum, and science course ad slots'],
            versions:[
              {n:'Blue Science', c:['#EFF6FB','#2456A6','#12233C'], note:'Clear blue for a mainstream science portal.'},
              {n:'Dark Science', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Space dark for science and space media.'},
              {n:'Fresh Science', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh for kids and teen science magazines.'}
            ]},
          { id:'layarreview', name:'LayarReview', niche:'Film and Review Magazine', url:'sample.arsipkreatif/layarreview', img:__I[280],
            alt:'An audience enjoying a film in a dark cinema while eating popcorn',
            desc:'A film magazine template with star rated lead reviews, a screening schedule section, a film still gallery, director and actor profiles, a box office ticker, and streaming platform ad slots.',
            price:'$45',
            includes:['Lead reviews of new films with editorial star ratings','A screening schedule and weekly watch recommendation section','A film still gallery and director and actor profiles','A box office ticker and streaming platform ad slots'],
            versions:[
              {n:'Dark Screen', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Cinematic dark in premium cinema style.'},
              {n:'Red Screen', c:['#17181C','#C0392B','#FFF1E6'], note:'Red carpet for film and festival magazines.'},
              {n:'Classic Screen', c:['#FAF6EE','#33566E','#16232C'], note:'Classic for a serious film review magazine.'}
            ]},
          { id:'buletinkita', name:'BuletinKita', niche:'Community and Campus Bulletin', url:'sample.arsipkreatif/buletinkita', img:__I[281],
            alt:'Students running joyfully past a crowd at a campus welcome event',
            desc:'A community and campus bulletin template with lead announcements, an activity agenda ticker, member achievement sections, an event gallery, a bulletin edition archive, and event sponsor info slots.',
            price:'$35',
            includes:['Lead community and campus announcements','An activity agenda and event registration ticker','Achievement, member profile, and event gallery sections','A bulletin edition archive and event sponsor info slots'],
            versions:[
              {n:'Cheerful Bulletin', c:['#FFF6EC','#E4572E','#264653'], note:'Cheerful for campus and youth community bulletins.'},
              {n:'Tidy Bulletin', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy and official for school and institution bulletins.'},
              {n:'Nature Bulletin', c:['#F2F8EC','#7A9B6D','#2E3A28'], note:'Nature toned for environmental community bulletins.'}
            ]},
        ]
      };

      var AGDESIGNS = {
        id: [
          { id:'growthads', name:'GrowthAds', niche:'Agensi Digital Marketing', url:'contoh.arsipkreatif/growthads', img:__I[15],
            alt:'Tim agensi digital marketing berdiskusi mengelilingi meja dengan laptop di kantor modern',
            desc:'Template agensi digital marketing dengan studi kasus berangka hasil, daftar layanan iklan dan SEO, paket retainer bulanan, serta formulir brief proyek untuk calon klien.',
            price:'$50',
            includes:['Studi kasus kampanye dengan angka hasil terukur','Daftar layanan: iklan digital, SEO, konten, dan email','Paket retainer bulanan dengan isi dan harga jelas','Formulir brief proyek dan jadwal konsultasi'],
            versions:[
              {n:'Growth Berani', c:['#17181C','#E4572E','#FFF1E6'], note:'Berani oranye untuk agensi yang menjual pertumbuhan cepat.'},
              {n:'Growth Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi biru untuk agensi marketing B2B yang formal.'},
              {n:'Growth Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap data untuk agensi performance marketing.'}
            ]},
          { id:'puncakseo', name:'PuncakSEO', niche:'Agensi SEO', url:'contoh.arsipkreatif/puncakseo', img:__I[282],
            alt:'Spesialis SEO memeriksa dashboard performa pencarian di laptop',
            desc:'Template agensi SEO dengan studi kasus kenaikan peringkat, daftar layanan audit dan optimasi, paket SEO bulanan, serta formulir cek website gratis untuk menarik lead.',
            price:'$50',
            includes:['Studi kasus peringkat kata kunci dan trafik organik','Daftar layanan: audit, on page, off page, dan SEO lokal','Paket SEO bulanan per skala website','Formulir audit gratis dan laporan contoh'],
            versions:[
              {n:'Puncak Biru', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru tepercaya untuk agensi SEO arus utama.'},
              {n:'Puncak Hijau', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Hijau naik untuk agensi SEO yang menonjolkan pertumbuhan.'},
              {n:'Puncak Gelap', c:['#101418','#B8E62E','#F2F7E4'], note:'Gelap teknis untuk agensi SEO yang data driven.'}
            ]},
          { id:'studioforma', name:'StudioForma', niche:'Studio Desain Grafis', url:'contoh.arsipkreatif/studioforma', img:__I[283],
            alt:'Desainer grafis bekerja dengan tablet gambar dan roda warna di studio desain',
            desc:'Template studio desain grafis dengan galeri karya besar, daftar layanan desain cetak dan digital, paket desain per proyek, serta alur brief dan revisi yang jelas.',
            price:'$45',
            includes:['Galeri karya per jenis desain dan industri klien','Daftar layanan: logo, kemasan, media sosial, dan cetak','Paket desain per proyek dengan jumlah revisi jelas','Formulir brief desain dan unggah referensi'],
            versions:[
              {n:'Forma Mono', c:['#FFFFFF','#111111','#8C8C8C'], note:'Monokrom tajam ala studio desain ibu kota.'},
              {n:'Forma Warna', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warna hangat untuk studio desain yang ekspresif.'},
              {n:'Forma Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk studio desain brand perempuan.'}
            ]},
          { id:'identiklab', name:'IdentikLab', niche:'Agensi Branding', url:'contoh.arsipkreatif/identiklab', img:__I[284],
            alt:'Tim agensi branding meninjau cetakan mockup dan palet warna di meja studio',
            desc:'Template agensi branding dengan studi kasus transformasi merek, daftar layanan identitas dan strategi, paket branding bertahap, serta proses kerja sama yang transparan.',
            price:'$50',
            includes:['Studi kasus rebranding dengan sebelum dan sesudah','Daftar layanan: strategi, identitas visual, dan brand guideline','Paket branding: dasar, lengkap, dan pendampingan','Halaman proses kerja dari riset sampai serah terima'],
            versions:[
              {n:'Identik Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik emas untuk agensi branding premium.'},
              {n:'Identik Berani', c:['#17181C','#E4579E','#FFF0F7'], note:'Berani magenta untuk agensi branding brand anak muda.'},
              {n:'Identik Bersih', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih toska untuk agensi branding korporat.'}
            ]},
          { id:'sorotads', name:'SorotAds', niche:'Agensi Iklan', url:'contoh.arsipkreatif/sorotads', img:__I[285],
            alt:'Tim kreatif agensi iklan mengulas materi kampanye cetak di meja rapat',
            desc:'Template agensi iklan dengan studi kasus kampanye lintas media, daftar layanan kreatif dan media buying, paket kampanye per musim, serta showreel karya terbaik.',
            price:'$50',
            includes:['Studi kasus kampanye dengan jangkauan dan hasil','Daftar layanan: konsep kreatif, produksi, dan media buying','Paket kampanye per peluncuran dan per musim','Showreel video dan galeri materi iklan'],
            versions:[
              {n:'Sorot Merah', c:['#FFF1E6','#C0392B','#3A1610'], note:'Merah membara untuk agensi iklan yang agresif.'},
              {n:'Sorot Kuning', c:['#FFF9E6','#E8A812','#33300F'], note:'Kuning ceria untuk agensi iklan produk konsumen.'},
              {n:'Sorot Gelap', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Gelap elegan untuk agensi iklan brand premium.'}
            ]},
          { id:'lensaproduksi', name:'LensaProduksi', niche:'Studio Video dan Produksi', url:'contoh.arsipkreatif/lensaproduksi', img:__I[286],
            alt:'Kru studio video mengatur kamera profesional di lokasi syuting',
            desc:'Template studio video dan produksi dengan showreel utama, studi kasus iklan dan profil perusahaan, daftar layanan produksi, serta paket video per jenis output.',
            price:'$50',
            includes:['Showreel video besar di halaman depan','Studi kasus iklan, profil perusahaan, dan liputan acara','Daftar layanan: konsep, syuting, editing, dan grading','Paket video per durasi dan jumlah output'],
            versions:[
              {n:'Lensa Sinema', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Sinematik gelap untuk rumah produksi film dan iklan.'},
              {n:'Lensa Terang', c:['#FFFFFF','#2456A6','#16283F'], note:'Terang bersih untuk studio video korporat.'},
              {n:'Lensa Kontras', c:['#101418','#F5C518','#F4F6F8'], note:'Kontras kuning untuk studio konten cepat.'}
            ]},
          { id:'viralnesia', name:'ViralNesia', niche:'Agensi Media Sosial', url:'contoh.arsipkreatif/viralnesia', img:__I[287],
            alt:'Kreator agensi media sosial merekam konten video dengan ponsel dan gimbal',
            desc:'Template agensi media sosial dengan studi kasus pertumbuhan akun, daftar layanan manajemen dan produksi konten, paket bulanan per platform, serta contoh kalender konten.',
            price:'$45',
            includes:['Studi kasus pertumbuhan pengikut dan penjualan dari konten','Daftar layanan: strategi, produksi, dan manajemen komunitas','Paket bulanan per jumlah platform dan konten','Contoh kalender konten dan laporan performa bulanan'],
            versions:[
              {n:'Viral Ceria', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Ceria oranye untuk agensi sosial media brand konsumen.'},
              {n:'Viral Ungu', c:['#171226','#8B7CF6','#EDEBFF'], note:'Ungu malam untuk agensi konten anak muda.'},
              {n:'Viral Rapi', c:['#FFFFFF','#2E7D74','#17322E'], note:'Rapi toska untuk agensi media sosial korporat.'}
            ]},
          { id:'kodekarya', name:'KodeKarya', niche:'Agensi Web Development', url:'contoh.arsipkreatif/kodekarya', img:__I[288],
            alt:'Dua developer agensi web berdiskusi di depan dua monitor berisi kode',
            desc:'Template agensi web development dengan studi kasus aplikasi dan website klien, daftar layanan pengembangan, paket pembuatan dan pemeliharaan, serta estimasi proyek awal.',
            price:'$50',
            includes:['Studi kasus website dan aplikasi dengan teknologi yang dipakai','Daftar layanan: website, aplikasi web, dan pemeliharaan','Paket pengembangan per skala proyek','Formulir estimasi proyek dan tanya jawab teknis'],
            versions:[
              {n:'Kode Gelap', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Gelap terminal untuk agensi dev yang teknis.'},
              {n:'Kode Terang', c:['#F5F7FA','#1F4E79','#101E33'], note:'Terang formal untuk agensi web korporat.'},
              {n:'Kode Lime', c:['#101418','#B8E62E','#F2F7E4'], note:'Lime berani untuk agensi web startup.'}
            ]},
          { id:'suarapublik', name:'SuaraPublik', niche:'Agensi PR dan Komunikasi', url:'contoh.arsipkreatif/suarapublik', img:__I[289],
            alt:'Juru bicara dikelilingi mikrofon wartawan pada konferensi pers',
            desc:'Template agensi PR dan komunikasi dengan studi kasus liputan media, daftar layanan relasi media dan manajemen krisis, paket retainer komunikasi, serta daftar klien dan mitra media.',
            price:'$50',
            includes:['Studi kasus liputan media dan nilai publisitas','Daftar layanan: relasi media, krisis, dan acara pers','Paket retainer komunikasi per cakupan layanan','Galeri liputan dan daftar mitra media'],
            versions:[
              {n:'Suara Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal biru untuk agensi PR korporat.'},
              {n:'Suara Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik untuk agensi komunikasi institusi.'},
              {n:'Suara Tegas', c:['#FFFFFF','#C0392B','#171410'], note:'Tegas merah untuk agensi PR yang vokal.'}
            ]},
          { id:'gerakstudio', name:'GerakStudio', niche:'Studio Animasi dan Motion', url:'contoh.arsipkreatif/gerakstudio', img:__I[290],
            alt:'Animator mengerjakan motion graphics di monitor dengan timeline animasi',
            desc:'Template studio animasi dan motion dengan showreel gerak, studi kasus video penjelasan dan iklan animasi, daftar layanan animasi 2D dan 3D, serta paket per durasi video.',
            price:'$50',
            includes:['Showreel animasi dan motion graphics terbaru','Studi kasus video penjelasan, iklan, dan logo animasi','Daftar layanan: animasi 2D, 3D, dan motion untuk sosial media','Paket per durasi dengan jumlah revisi jelas'],
            versions:[
              {n:'Gerak Gelap', c:['#171226','#8B7CF6','#EDEBFF'], note:'Gelap ungu untuk studio motion yang futuristik.'},
              {n:'Gerak Cerah', c:['#FFF6EC','#E4572E','#264653'], note:'Cerah playful untuk studio animasi brand konsumen.'},
              {n:'Gerak Mono', c:['#FFFFFF','#111111','#8C8C8C'], note:'Mono bersih untuk studio motion korporat.'}
            ]},
          { id:'bintangtalent', name:'BintangTalent', niche:'Agensi Influencer', url:'contoh.arsipkreatif/bintangtalent', img:__I[291],
            alt:'Influencer merekam video dengan ring light dan ponsel di studio rumahan',
            desc:'Template agensi influencer dengan daftar talent per kategori, studi kasus kampanye kreator, daftar layanan endorsement dan manajemen talent, serta paket kampanye per skala.',
            price:'$50',
            includes:['Daftar talent per kategori dan jumlah pengikut','Studi kasus kampanye dengan hasil penjualan dan jangkauan','Daftar layanan: endorsement, live shopping, dan manajemen talent','Paket kampanye per jumlah kreator dan platform'],
            versions:[
              {n:'Bintang Glamor', c:['#17181C','#E4579E','#FFF0F7'], note:'Glamor untuk agensi talent kecantikan dan lifestyle.'},
              {n:'Bintang Ceria', c:['#FFF9E6','#E8A812','#33300F'], note:'Ceria untuk agensi kreator hiburan dan kuliner.'},
              {n:'Bintang Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi untuk agensi influencer B2B dan teknologi.'}
            ]},
          { id:'arahbisnis', name:'ArahBisnis', niche:'Konsultan Bisnis', url:'contoh.arsipkreatif/arahbisnis', img:__I[292],
            alt:'Konsultan bisnis mempresentasikan grafik strategi kepada klien di ruang rapat',
            desc:'Template konsultan bisnis dengan studi kasus pendampingan perusahaan, daftar layanan strategi dan operasional, paket konsultasi per tahap, serta profil konsultan senior.',
            price:'$50',
            includes:['Studi kasus pendampingan dengan hasil bisnis terukur','Daftar layanan: strategi, operasional, dan ekspansi pasar','Paket konsultasi per sesi, per proyek, dan retainer','Profil konsultan dan jadwal sesi perkenalan'],
            versions:[
              {n:'Arah Formal', c:['#F5F7FA','#33566E','#16232C'], note:'Formal baja untuk konsultan korporat.'},
              {n:'Arah Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik berwibawa untuk konsultan bisnis senior.'},
              {n:'Arah Modern', c:['#FFFFFF','#2F9E6E','#17352A'], note:'Modern hijau untuk konsultan UMKM dan startup.'}
            ]},
          { id:'tegakhukum', name:'TegakHukum', niche:'Firma Hukum', url:'contoh.arsipkreatif/tegakhukum', img:__I[293],
            alt:'Tim firma hukum berdiskusi di meja berisi laptop, buku hukum, dan timbangan keadilan',
            desc:'Template firma hukum dengan daftar bidang praktik, profil pengacara, paket konsultasi dan pendampingan perkara, serta formulir konsultasi awal yang rahasia.',
            price:'$50',
            includes:['Daftar bidang praktik: korporat, pidana, perdata, dan keluarga','Profil pengacara dan rekam jejak pendidikan serta izin praktik','Paket konsultasi awal dan pendampingan per jenis perkara','Formulir konsultasi rahasia dan jadwal pertemuan'],
            versions:[
              {n:'Tegak Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik emas untuk firma hukum mapan.'},
              {n:'Tegak Gelap', c:['#14171C','#C9AE6E','#EFE8D8'], note:'Gelap serius untuk firma hukum litigasi.'},
              {n:'Tegak Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal biru untuk firma hukum korporat.'}
            ]},
          { id:'hitungpasti', name:'HitungPasti', niche:'Konsultan Pajak dan Akuntansi', url:'contoh.arsipkreatif/hitungpasti', img:__I[294],
            alt:'Konsultan pajak bekerja dengan kalkulator, laptop, dan dokumen keuangan',
            desc:'Template konsultan pajak dan akuntansi dengan daftar layanan pembukuan dan pelaporan pajak, paket bulanan per skala usaha, kalkulator estimasi biaya, serta jadwal konsultasi.',
            price:'$50',
            includes:['Daftar layanan: pembukuan, pajak bulanan, dan laporan tahunan','Paket bulanan per jumlah transaksi dan karyawan','Penjelasan alur kerja dan dokumen yang disiapkan klien','Formulir konsultasi dan jadwal panggilan awal'],
            versions:[
              {n:'Hitung Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi biru untuk kantor konsultan arus utama.'},
              {n:'Hitung Hijau', c:['#F2F7F4','#2E7D74','#17322E'], note:'Hijau tenang untuk konsultan pajak UMKM.'},
              {n:'Hitung Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik untuk kantor akuntan publik yang mapan.'}
            ]},
          { id:'pestakarya', name:'PestaKarya', niche:'Agensi Event Organizer', url:'contoh.arsipkreatif/pestakarya', img:__I[295],
            alt:'Tim produksi event organizer mengatur konser dari ruang kendali panggung',
            desc:'Template agensi event organizer dengan galeri acara terdahulu, daftar layanan produksi acara, paket event per skala, serta formulir permintaan konsep dan anggaran awal.',
            price:'$50',
            includes:['Galeri acara: konser, pameran, gathering, dan peluncuran produk','Daftar layanan: konsep, produksi, talent, dan dokumentasi','Paket event per skala tamu dan jenis acara','Formulir brief acara dan estimasi anggaran awal'],
            versions:[
              {n:'Pesta Gemerlap', c:['#171226','#E4579E','#FFF0F7'], note:'Gemerlap untuk EO konser dan festival.'},
              {n:'Pesta Formal', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal untuk EO acara korporat dan pemerintah.'},
              {n:'Pesta Hangat', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Hangat untuk EO acara komunitas dan brand lokal.'}
            ]},
          { id:'ruangbentuk', name:'RuangBentuk', niche:'Studio Arsitektur', url:'contoh.arsipkreatif/ruangbentuk', img:__I[296],
            alt:'Arsitek mengerjakan model bangunan dan gambar kerja di studio arsitektur',
            desc:'Template studio arsitektur dengan portofolio proyek terbangun, daftar layanan desain dan pengawasan, paket jasa per meter persegi, serta alur konsultasi desain awal.',
            price:'$50',
            includes:['Portofolio proyek per jenis bangunan dan lokasi','Daftar layanan: desain, gambar kerja, dan pengawasan berkala','Paket jasa arsitek per meter persegi dan per tahap','Formulir konsultasi desain dan survei lokasi'],
            versions:[
              {n:'Ruang Mono', c:['#FAFAF8','#171410','#9A7B34'], note:'Mono galeri untuk studio arsitektur desain.'},
              {n:'Ruang Hangat', c:['#FBF7F0','#B07B4F','#33261B'], note:'Hangat kayu untuk studio arsitektur rumah tinggal.'},
              {n:'Ruang Modern', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern abu untuk studio arsitektur komersial.'}
            ]},
          { id:'katadunia', name:'KataDunia', niche:'Agensi Penerjemah dan Bahasa', url:'contoh.arsipkreatif/katadunia', img:__I[297],
            alt:'Penerjemah lisan bekerja dengan headset di bilik interpretasi konferensi',
            desc:'Template agensi penerjemah dan bahasa dengan daftar pasangan bahasa, layanan dokumen dan interpretasi, tarif per kata dan per jam, serta formulir unggah dokumen untuk estimasi.',
            price:'$45',
            includes:['Daftar pasangan bahasa dan bidang dokumen yang dilayani','Daftar layanan: dokumen, tersumpah, lokalisasi, dan interpretasi','Tarif per kata, per halaman, dan per jam interpretasi','Formulir unggah dokumen untuk estimasi harga'],
            versions:[
              {n:'Kata Rapi', c:['#FFFFFF','#2456A6','#16283F'], note:'Rapi untuk agensi bahasa korporat dan legal.'},
              {n:'Kata Hangat', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Hangat untuk agensi bahasa penerbitan dan wisata.'},
              {n:'Kata Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik untuk biro penerjemah tersumpah.'}
            ]},
          { id:'talentamitra', name:'TalentaMitra', niche:'Konsultan HR', url:'contoh.arsipkreatif/talentamitra', img:__I[298],
            alt:'Konsultan HR mewawancarai kandidat bersama manajer perusahaan klien',
            desc:'Template konsultan HR dengan daftar layanan rekrutmen dan pengembangan SDM, studi kasus penempatan, paket layanan per kebutuhan perusahaan, serta formulir kebutuhan tenaga kerja.',
            price:'$50',
            includes:['Daftar layanan: rekrutmen, pelatihan, dan sistem SDM','Studi kasus penempatan dan perbaikan retensi karyawan','Paket layanan per proyek dan retainer HR bulanan','Formulir kebutuhan tenaga kerja untuk perusahaan'],
            versions:[
              {n:'Talenta Formal', c:['#F5F7FA','#33566E','#16232C'], note:'Formal untuk konsultan HR korporat.'},
              {n:'Talenta Segar', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Segar untuk konsultan HR startup dan UMKM.'},
              {n:'Talenta Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik untuk firma headhunter senior.'}
            ]},
          { id:'datapandang', name:'DataPandang', niche:'Agensi Riset Pasar', url:'contoh.arsipkreatif/datapandang', img:__I[299],
            alt:'Peserta diskusi kelompok terarah riset pasar duduk melingkar bersama moderator',
            desc:'Template agensi riset pasar dengan daftar metode riset, studi kasus wawasan konsumen, paket riset per skala sampel, serta contoh laporan dan dashboard hasil riset.',
            price:'$50',
            includes:['Daftar metode: survei, diskusi kelompok, dan wawancara mendalam','Studi kasus riset dengan keputusan bisnis yang dihasilkan','Paket riset per jumlah responden dan kedalaman laporan','Contoh laporan ringkas dan dashboard data riset'],
            versions:[
              {n:'Data Biru', c:['#EFF6FB','#2456A6','#12233C'], note:'Biru analitis untuk agensi riset arus utama.'},
              {n:'Data Gelap', c:['#0B1220','#37C978','#E8F5EC'], note:'Gelap terminal data untuk agensi riset digital.'},
              {n:'Data Klasik', c:['#FAF6EE','#9A7B34','#171410'], note:'Klasik untuk lembaga riset institusi dan pemerintah.'}
            ]},
          { id:'cahayakom', name:'CahayaKom', niche:'Studio Fotografi Komersial', url:'contoh.arsipkreatif/cahayakom', img:__I[300],
            alt:'Fotografer studio memotret produk dengan pencahayaan softbox profesional',
            desc:'Template studio fotografi komersial dengan galeri foto produk dan kampanye, daftar layanan fotografi per kategori produk, paket foto per jumlah produk, serta jadwal sesi studio.',
            price:'$45',
            includes:['Galeri foto produk, makanan, fashion, dan kampanye brand','Daftar layanan: foto produk, katalog, dan foto kampanye','Paket foto per jumlah produk dan jumlah hasil edit','Formulir booking sesi dan daftar kebutuhan properti'],
            versions:[
              {n:'Cahaya Terang', c:['#FFFFFF','#111111','#8C8C8C'], note:'Terang bersih untuk studio foto produk e-commerce.'},
              {n:'Cahaya Gelap', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Gelap premium untuk studio foto kampanye brand.'},
              {n:'Cahaya Hangat', c:['#FFF6EC','#B07B4F','#33261B'], note:'Hangat untuk studio foto makanan dan gaya hidup.'}
            ]}
        ],
        en: [
          { id:'growthads', name:'GrowthAds', niche:'Digital Marketing Agency', url:'sample.arsipkreatif/growthads', img:__I[15],
            alt:'A digital marketing agency team discussing work around a table with laptops in a modern office',
            desc:'A digital marketing agency template with result numbered case studies, an advertising and SEO service list, monthly retainer plans, and a project brief form for prospective clients.',
            price:'$50',
            includes:['Campaign case studies with measured result numbers','A service list: digital ads, SEO, content, and email','Monthly retainer plans with clear contents and prices','A project brief form and consultation scheduling'],
            versions:[
              {n:'Bold Growth', c:['#17181C','#E4572E','#FFF1E6'], note:'Bold orange for an agency selling fast growth.'},
              {n:'Tidy Growth', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy blue for a formal B2B marketing agency.'},
              {n:'Dark Growth', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Data dark for a performance marketing agency.'}
            ]},
          { id:'puncakseo', name:'PuncakSEO', niche:'SEO Agency', url:'sample.arsipkreatif/puncakseo', img:__I[282],
            alt:'An SEO specialist reviewing a search performance dashboard on a laptop',
            desc:'An SEO agency template with ranking growth case studies, an audit and optimization service list, monthly SEO plans, and a free website check form that pulls in leads.',
            price:'$50',
            includes:['Keyword ranking and organic traffic case studies','A service list: audits, on page, off page, and local SEO','Monthly SEO plans per website scale','A free audit form and sample reports'],
            versions:[
              {n:'Blue Peak', c:['#EFF6FB','#2456A6','#12233C'], note:'Trustworthy blue for a mainstream SEO agency.'},
              {n:'Green Peak', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Growth green for an SEO agency highlighting progress.'},
              {n:'Dark Peak', c:['#101418','#B8E62E','#F2F7E4'], note:'Technical dark for a data driven SEO agency.'}
            ]},
          { id:'studioforma', name:'StudioForma', niche:'Graphic Design Studio', url:'sample.arsipkreatif/studioforma', img:__I[283],
            alt:'A graphic designer working with a drawing tablet and a color wheel in a design studio',
            desc:'A graphic design studio template with a large work gallery, a print and digital design service list, per project design plans, and a clear brief and revision flow.',
            price:'$45',
            includes:['A work gallery per design type and client industry','A service list: logos, packaging, social media, and print','Per project design plans with clear revision counts','A design brief form with reference uploads'],
            versions:[
              {n:'Mono Forma', c:['#FFFFFF','#111111','#8C8C8C'], note:'Sharp monochrome in capital city design studio style.'},
              {n:'Color Forma', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warm color for an expressive design studio.'},
              {n:'Pastel Forma', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastel for a women focused brand design studio.'}
            ]},
          { id:'identiklab', name:'IdentikLab', niche:'Branding Agency', url:'sample.arsipkreatif/identiklab', img:__I[284],
            alt:'A branding agency team reviewing printed mockups and color palettes on a studio table',
            desc:'A branding agency template with brand transformation case studies, an identity and strategy service list, staged branding plans, and a transparent engagement process.',
            price:'$50',
            includes:['Rebranding case studies with before and after views','A service list: strategy, visual identity, and brand guidelines','Branding plans: starter, complete, and accompanied','A process page from research to handover'],
            versions:[
              {n:'Classic Identity', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic gold for a premium branding agency.'},
              {n:'Bold Identity', c:['#17181C','#E4579E','#FFF0F7'], note:'Bold magenta for a youth brand branding agency.'},
              {n:'Clean Identity', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean teal for a corporate branding agency.'}
            ]},
          { id:'sorotads', name:'SorotAds', niche:'Advertising Agency', url:'sample.arsipkreatif/sorotads', img:__I[285],
            alt:'An advertising agency creative team reviewing printed campaign materials at a meeting table',
            desc:'An advertising agency template with cross media campaign case studies, a creative and media buying service list, per season campaign plans, and a best work showreel.',
            price:'$50',
            includes:['Campaign case studies with reach and results','A service list: creative concepts, production, and media buying','Campaign plans per launch and per season','A video showreel and ad material gallery'],
            versions:[
              {n:'Red Spotlight', c:['#FFF1E6','#C0392B','#3A1610'], note:'Burning red for an aggressive advertising agency.'},
              {n:'Yellow Spotlight', c:['#FFF9E6','#E8A812','#33300F'], note:'Cheerful yellow for a consumer product ad agency.'},
              {n:'Dark Spotlight', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Elegant dark for a premium brand ad agency.'}
            ]},
          { id:'lensaproduksi', name:'LensaProduksi', niche:'Video and Production Studio', url:'sample.arsipkreatif/lensaproduksi', img:__I[286],
            alt:'A video studio crew setting up a professional camera on a shooting location',
            desc:'A video and production studio template with a lead showreel, commercial and company profile case studies, a production service list, and video plans per output type.',
            price:'$50',
            includes:['A large video showreel on the home page','Case studies: commercials, company profiles, and event coverage','A service list: concepts, shooting, editing, and grading','Video plans per duration and output count'],
            versions:[
              {n:'Cinema Lens', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Cinematic dark for a film and commercial production house.'},
              {n:'Bright Lens', c:['#FFFFFF','#2456A6','#16283F'], note:'Clean bright for a corporate video studio.'},
              {n:'Contrast Lens', c:['#101418','#F5C518','#F4F6F8'], note:'Yellow contrast for a fast content studio.'}
            ]},
          { id:'viralnesia', name:'ViralNesia', niche:'Social Media Agency', url:'sample.arsipkreatif/viralnesia', img:__I[287],
            alt:'A social media agency creator filming video content with a phone and a gimbal',
            desc:'A social media agency template with account growth case studies, a management and content production service list, monthly plans per platform, and a sample content calendar.',
            price:'$45',
            includes:['Follower growth and content driven sales case studies','A service list: strategy, production, and community management','Monthly plans per platform and content volume','A sample content calendar and monthly performance reports'],
            versions:[
              {n:'Cheerful Viral', c:['#FFF6EC','#F0A13C','#3A2A16'], note:'Cheerful orange for a consumer brand social agency.'},
              {n:'Purple Viral', c:['#171226','#8B7CF6','#EDEBFF'], note:'Night purple for a youth content agency.'},
              {n:'Tidy Viral', c:['#FFFFFF','#2E7D74','#17322E'], note:'Tidy teal for a corporate social media agency.'}
            ]},
          { id:'kodekarya', name:'KodeKarya', niche:'Web Development Agency', url:'sample.arsipkreatif/kodekarya', img:__I[288],
            alt:'Two agency web developers discussing work in front of two monitors showing code',
            desc:'A web development agency template with client website and app case studies, a development service list, build and maintenance plans, and an early project estimate form.',
            price:'$50',
            includes:['Website and app case studies with the technology used','A service list: websites, web apps, and maintenance','Development plans per project scale','A project estimate form and technical Q and A'],
            versions:[
              {n:'Dark Code', c:['#0B1220','#2DD4BF','#E6FFFA'], note:'Terminal dark for a technical dev agency.'},
              {n:'Light Code', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal light for a corporate web agency.'},
              {n:'Lime Code', c:['#101418','#B8E62E','#F2F7E4'], note:'Bold lime for a startup web agency.'}
            ]},
          { id:'suarapublik', name:'SuaraPublik', niche:'PR and Communications Agency', url:'sample.arsipkreatif/suarapublik', img:__I[289],
            alt:'A spokesperson surrounded by reporter microphones at a press conference',
            desc:'A PR and communications agency template with media coverage case studies, a media relations and crisis management service list, communications retainer plans, and a client and media partner list.',
            price:'$50',
            includes:['Media coverage case studies and publicity value','A service list: media relations, crisis, and press events','Communications retainer plans per service scope','A coverage gallery and media partner list'],
            versions:[
              {n:'Formal Voice', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal blue for a corporate PR agency.'},
              {n:'Classic Voice', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic for an institutional communications agency.'},
              {n:'Firm Voice', c:['#FFFFFF','#C0392B','#171410'], note:'Firm red for an outspoken PR agency.'}
            ]},
          { id:'gerakstudio', name:'GerakStudio', niche:'Animation and Motion Studio', url:'sample.arsipkreatif/gerakstudio', img:__I[290],
            alt:'An animator working on motion graphics on a monitor with an animation timeline',
            desc:'An animation and motion studio template with a motion showreel, explainer video and animated ad case studies, a 2D and 3D animation service list, and plans per video duration.',
            price:'$50',
            includes:['An animation and motion graphics showreel','Case studies: explainer videos, ads, and animated logos','A service list: 2D animation, 3D animation, and social motion','Per duration plans with clear revision counts'],
            versions:[
              {n:'Dark Motion', c:['#171226','#8B7CF6','#EDEBFF'], note:'Purple dark for a futuristic motion studio.'},
              {n:'Bright Motion', c:['#FFF6EC','#E4572E','#264653'], note:'Playful bright for a consumer brand animation studio.'},
              {n:'Mono Motion', c:['#FFFFFF','#111111','#8C8C8C'], note:'Clean mono for a corporate motion studio.'}
            ]},
          { id:'bintangtalent', name:'BintangTalent', niche:'Influencer Agency', url:'sample.arsipkreatif/bintangtalent', img:__I[291],
            alt:'An influencer recording a video with a ring light and a phone in a home studio',
            desc:'An influencer agency template with a talent roster per category, creator campaign case studies, endorsement and talent management services, and campaign plans per scale.',
            price:'$50',
            includes:['A talent roster per category and follower count','Campaign case studies with sales and reach results','A service list: endorsements, live shopping, and talent management','Campaign plans per creator count and platform'],
            versions:[
              {n:'Glam Star', c:['#17181C','#E4579E','#FFF0F7'], note:'Glamorous for a beauty and lifestyle talent agency.'},
              {n:'Cheerful Star', c:['#FFF9E6','#E8A812','#33300F'], note:'Cheerful for entertainment and culinary creator agencies.'},
              {n:'Tidy Star', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy for B2B and technology influencer agencies.'}
            ]},
          { id:'arahbisnis', name:'ArahBisnis', niche:'Business Consultant', url:'sample.arsipkreatif/arahbisnis', img:__I[292],
            alt:'A business consultant presenting strategy charts to a client in a meeting room',
            desc:'A business consultant template with company mentoring case studies, a strategy and operations service list, per stage consulting plans, and senior consultant profiles.',
            price:'$50',
            includes:['Mentoring case studies with measured business results','A service list: strategy, operations, and market expansion','Consulting plans per session, per project, and retainer','Consultant profiles and intro session scheduling'],
            versions:[
              {n:'Formal Direction', c:['#F5F7FA','#33566E','#16232C'], note:'Steel formal for a corporate consultant.'},
              {n:'Classic Direction', c:['#FAF6EE','#9A7B34','#171410'], note:'Established classic for a senior business consultant.'},
              {n:'Modern Direction', c:['#FFFFFF','#2F9E6E','#17352A'], note:'Modern green for SME and startup consultants.'}
            ]},
          { id:'tegakhukum', name:'TegakHukum', niche:'Law Firm', url:'sample.arsipkreatif/tegakhukum', img:__I[293],
            alt:'A law firm team discussing work at a table with a laptop, law books, and scales of justice',
            desc:'A law firm template with a practice area list, lawyer profiles, consultation and case assistance plans, and a confidential first consultation form.',
            price:'$50',
            includes:['Practice areas: corporate, criminal, civil, and family law','Lawyer profiles with education and practice license records','First consultation and per case type assistance plans','A confidential consultation form and meeting scheduling'],
            versions:[
              {n:'Classic Upright', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic gold for an established law firm.'},
              {n:'Dark Upright', c:['#14171C','#C9AE6E','#EFE8D8'], note:'Serious dark for a litigation law firm.'},
              {n:'Formal Upright', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal blue for a corporate law firm.'}
            ]},
          { id:'hitungpasti', name:'HitungPasti', niche:'Tax and Accounting Consultant', url:'sample.arsipkreatif/hitungpasti', img:__I[294],
            alt:'A tax consultant working with a calculator, a laptop, and financial documents',
            desc:'A tax and accounting consultant template with bookkeeping and tax reporting services, monthly plans per business scale, a cost estimate explanation, and consultation scheduling.',
            price:'$50',
            includes:['A service list: bookkeeping, monthly taxes, and annual reports','Monthly plans per transaction and employee count','A workflow explanation and documents clients prepare','A consultation form and first call scheduling'],
            versions:[
              {n:'Tidy Count', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy blue for a mainstream consulting office.'},
              {n:'Green Count', c:['#F2F7F4','#2E7D74','#17322E'], note:'Calm green for an SME tax consultant.'},
              {n:'Classic Count', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic for an established public accounting firm.'}
            ]},
          { id:'pestakarya', name:'PestaKarya', niche:'Event Organizer Agency', url:'sample.arsipkreatif/pestakarya', img:__I[295],
            alt:'An event production team running a concert from the stage control room',
            desc:'An event organizer agency template with a past event gallery, an event production service list, per scale event plans, and a concept and early budget request form.',
            price:'$50',
            includes:['An event gallery: concerts, exhibitions, gatherings, and product launches','A service list: concepts, production, talent, and documentation','Event plans per guest scale and event type','An event brief form and early budget estimates'],
            versions:[
              {n:'Glitter Party', c:['#171226','#E4579E','#FFF0F7'], note:'Glittering for concert and festival organizers.'},
              {n:'Formal Party', c:['#F5F7FA','#1F4E79','#101E33'], note:'Formal for corporate and government event organizers.'},
              {n:'Warm Party', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warm for community and local brand event organizers.'}
            ]},
          { id:'ruangbentuk', name:'RuangBentuk', niche:'Architecture Studio', url:'sample.arsipkreatif/ruangbentuk', img:__I[296],
            alt:'An architect working on a building model and working drawings in an architecture studio',
            desc:'An architecture studio template with a built project portfolio, design and supervision services, per square meter service plans, and an early design consultation flow.',
            price:'$50',
            includes:['A project portfolio per building type and location','A service list: design, working drawings, and periodic supervision','Architect service plans per square meter and per stage','A design consultation and site survey form'],
            versions:[
              {n:'Mono Space', c:['#FAFAF8','#171410','#9A7B34'], note:'Gallery mono for a design architecture studio.'},
              {n:'Warm Space', c:['#FBF7F0','#B07B4F','#33261B'], note:'Warm wood for a residential architecture studio.'},
              {n:'Modern Space', c:['#F4F5F6','#5B6770','#1C2124'], note:'Modern gray for a commercial architecture studio.'}
            ]},
          { id:'katadunia', name:'KataDunia', niche:'Translation and Language Agency', url:'sample.arsipkreatif/katadunia', img:__I[297],
            alt:'A spoken language interpreter working with a headset in a conference interpretation booth',
            desc:'A translation and language agency template with a language pair list, document and interpreting services, per word and per hour rates, and a document upload form for estimates.',
            price:'$45',
            includes:['A language pair list and document fields served','A service list: documents, sworn translation, localization, and interpreting','Rates per word, per page, and per interpreting hour','A document upload form for price estimates'],
            versions:[
              {n:'Tidy Word', c:['#FFFFFF','#2456A6','#16283F'], note:'Tidy for a corporate and legal language agency.'},
              {n:'Warm Word', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Warm for publishing and tourism language agencies.'},
              {n:'Classic Word', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic for a sworn translator bureau.'}
            ]},
          { id:'talentamitra', name:'TalentaMitra', niche:'HR Consultant', url:'sample.arsipkreatif/talentamitra', img:__I[298],
            alt:'An HR consultant interviewing a candidate together with a client company manager',
            desc:'An HR consultant template with recruitment and people development services, placement case studies, per company need service plans, and a workforce needs form.',
            price:'$50',
            includes:['A service list: recruitment, training, and HR systems','Placement case studies and employee retention improvements','Service plans per project and a monthly HR retainer','A workforce needs form for companies'],
            versions:[
              {n:'Formal Talent', c:['#F5F7FA','#33566E','#16232C'], note:'Formal for a corporate HR consultant.'},
              {n:'Fresh Talent', c:['#F2F8EC','#2F9E6E','#17352A'], note:'Fresh for startup and SME HR consultants.'},
              {n:'Classic Talent', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic for a senior headhunter firm.'}
            ]},
          { id:'datapandang', name:'DataPandang', niche:'Market Research Agency', url:'sample.arsipkreatif/datapandang', img:__I[299],
            alt:'Market research focus group participants sitting in a circle with a moderator',
            desc:'A market research agency template with a research method list, consumer insight case studies, per sample scale research plans, and sample reports with a results dashboard.',
            price:'$50',
            includes:['A method list: surveys, focus groups, and in depth interviews','Research case studies with the business decisions they drove','Research plans per respondent count and report depth','Sample summary reports and a research data dashboard'],
            versions:[
              {n:'Blue Data', c:['#EFF6FB','#2456A6','#12233C'], note:'Analytical blue for a mainstream research agency.'},
              {n:'Dark Data', c:['#0B1220','#37C978','#E8F5EC'], note:'Data terminal dark for a digital research agency.'},
              {n:'Classic Data', c:['#FAF6EE','#9A7B34','#171410'], note:'Classic for institutional and government research bodies.'}
            ]},
          { id:'cahayakom', name:'CahayaKom', niche:'Commercial Photography Studio', url:'sample.arsipkreatif/cahayakom', img:__I[300],
            alt:'A studio photographer shooting a product with professional softbox lighting',
            desc:'A commercial photography studio template with a product and campaign photo gallery, photography services per product category, per product count photo plans, and studio session scheduling.',
            price:'$45',
            includes:['A gallery of product, food, fashion, and brand campaign photos','A service list: product photos, catalogs, and campaign photos','Photo plans per product count and edited result count','A session booking form and prop needs list'],
            versions:[
              {n:'Bright Light', c:['#FFFFFF','#111111','#8C8C8C'], note:'Clean bright for an e-commerce product photo studio.'},
              {n:'Dark Light', c:['#17181C','#C9AE6E','#EFE8D8'], note:'Premium dark for a brand campaign photo studio.'},
              {n:'Warm Light', c:['#FFF6EC','#B07B4F','#33261B'], note:'Warm for a food and lifestyle photo studio.'}
            ]}
        ]
      };

      var MPDESIGNS = {
        id: [
          { id:'pasarku', name:'PasarKu', niche:'Marketplace Umum Modern', url:'contoh.arsipkreatif/pasarku', img:__I[301],
            alt:'Flat lay paket belanja online berisi pakaian, tas, dan produk perawatan di atas latar mint',
            desc:'Marketplace umum serba ada dengan tampilan cerah dan modern, cocok untuk seller campuran dari fashion sampai kebutuhan harian.',
            price:'$45',
            includes:['Beranda dengan banner promo & kategori populer','Pencarian cepat dengan saran otomatis','Flash sale & voucher toko','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Mint Segar', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Hijau mint cerah yang ramah untuk pembeli umum dan seller pemula.'},
              {n:'Putih Bersih', c:['#FFFFFF','#D8542E','#1D3A2A'], note:'Dominan putih dengan aksen promo oranye untuk campaign besar.'},
              {n:'Biru Tepercaya', c:['#EFF4FB','#2B5EA7','#16283F'], note:'Nuansa biru yang tenang untuk kesan aman dan profesional.'}]},
          { id:'tokoserba', name:'TokoSerba', niche:'Marketplace Umum Gelap Elegan', url:'contoh.arsipkreatif/tokoserba', img:__I[302],
            alt:'Interior butik gelap elegan dengan rak tas, sepatu, dan pakaian premium',
            desc:'Marketplace umum bernuansa gelap elegan untuk produk pilihan dan brand yang ingin tampil premium tanpa kehilangan fungsi multi vendor.',
            price:'$50',
            includes:['Beranda gelap dengan kurasi produk pilihan','Halaman brand resmi & toko terverifikasi','Program loyalitas poin belanja','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Hitam Karbon', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Hitam pekat dan aksen emas, kesan butik mewah untuk semua kategori.'},
              {n:'Merah Anggur', c:['#1D0F12','#B03A4B','#F3E3E0'], note:'Sentuhan merah anggur yang dramatis untuk campaign malam dan edisi khusus.'},
              {n:'Abu Grafit', c:['#1B1D20','#9AA3AD','#EDF0F2'], note:'Abu gelap netral yang maskulin dan modern untuk produk teknologi dan gaya hidup.'}]},
          { id:'fashionhub', name:'FashionHub', niche:'Fashion Multi Vendor', url:'contoh.arsipkreatif/fashionhub', img:__I[303],
            alt:'Deretan rak pakaian warna warni tertata menurut warna di toko fashion',
            desc:'Marketplace khusus fashion dengan banyak seller, filter ukuran dan warna yang detail, plus lookbook untuk mendorong penjualan koleksi.',
            price:'$50',
            includes:['Filter ukuran, warna, & bahan','Lookbook dan koleksi musiman per seller','Panduan ukuran interaktif','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Warna Warni Ceria', c:['#FFFFFF','#E4572E','#264653'], note:'Aksen cerah untuk brand fashion muda dan campaign musiman.'},
              {n:'Netral Butik', c:['#F7F3EC','#8A6D4A','#2B2620'], note:'Palet tanah yang tenang untuk butik dan label lokal.'},
              {n:'Monokrom Tajam', c:['#FFFFFF','#111111','#8C8C8C'], note:'Hitam putih tegas ala streetwear dan label desainer.'}]},
          { id:'freshmart', name:'FreshMart', niche:'Sembako & Makanan Segar', url:'contoh.arsipkreatif/freshmart', img:__I[304],
            alt:'Lapak pasar penuh sayur dan buah segar warna warni',
            desc:'Marketplace sembako dan makanan segar dengan jadwal pengiriman per slot waktu, cocok untuk seller pasar, petani kota, dan toko bahan makanan.',
            price:'$45',
            includes:['Slot jadwal pengiriman harian','Harga per berat & paket bundel','Langganan belanja mingguan','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Hijau Segar', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Hijau daun yang segar untuk produk alami dan organik.'},
              {n:'Pasar Pagi', c:['#FFF7E8','#E08A2E','#3A2A16'], note:'Hangat seperti suasana pasar pagi untuk seller tradisional.'},
              {n:'Putih Higienis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Bersih dan rapi untuk makanan kemasan dan katering.'}]},
          { id:'gadgetzone', name:'GadgetZone', niche:'Elektronik & Gadget', url:'contoh.arsipkreatif/gadgetzone', img:__I[305],
            alt:'Deretan smartphone dan laptop di atas meja kayu sebagai ilustrasi toko gadget',
            desc:'Marketplace elektronik dan gadget dengan perbandingan spesifikasi, garansi per produk, dan cicilan, dibuat untuk seller gadget dan aksesori.',
            price:'$50',
            includes:['Tabel perbandingan spesifikasi','Badge garansi resmi & toko terverifikasi','Simulasi cicilan di detail produk','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Tekno Biru', c:['#EEF3FA','#2456A6','#101E33'], note:'Biru teknologi yang tepercaya untuk gadget arus utama.'},
              {n:'Gelap Neon', c:['#0E1116','#37C978','#E8F5EC'], note:'Gelap dengan aksen hijau terang untuk gaming gear dan aksesori.'},
              {n:'Perak Minimal', c:['#F5F6F7','#5B6770','#1C2124'], note:'Abu perak minimalis untuk toko gadget premium.'}]},
          { id:'crafthouse', name:'CraftHouse', niche:'Kerajinan Tangan & UMKM', url:'contoh.arsipkreatif/crafthouse', img:__I[306],
            alt:'Aneka keranjang anyaman tangan warna warni dipajang di stan pasar kerajinan',
            desc:'Marketplace kerajinan tangan untuk pengrajin dan UMKM, menonjolkan cerita pembuat, pesanan custom, dan produk edisi terbatas.',
            price:'$45',
            includes:['Profil pengrajin & cerita produk','Pesanan custom dengan form kebutuhan','Badge produk handmade terverifikasi','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Anyaman Alami', c:['#FAF4E8','#A9743F','#33241A'], note:'Warna serat alami yang hangat untuk produk anyaman dan kayu.'},
              {n:'Tanah Liat', c:['#F6EDE4','#B4552D','#33231C'], note:'Terakota lembut untuk keramik dan gerabah.'},
              {n:'Tenun Cerah', c:['#FFFDF5','#C2432F','#274156'], note:'Aksen motif cerah untuk tenun dan batik modern.'}]},
          { id:'bookbazaar', name:'BookBazaar', niche:'Buku & Alat Tulis', url:'contoh.arsipkreatif/bookbazaar', img:__I[307],
            alt:'Interior toko buku dengan rak kayu penuh buku dan meja pajang',
            desc:'Marketplace buku untuk penerbit dan toko buku independen, dengan pratinjau isi buku, kategori genre yang rapi, dan paket bundel bacaan.',
            price:'$45',
            includes:['Pratinjau halaman pertama buku','Kategori genre & kurasi editor','Bundel buku & preorder','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Perpustakaan Klasik', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Kayu hangat dan serif klasik untuk toko buku serius.'},
              {n:'Kampus Cerah', c:['#FFFFFF','#2B5EA7','#402E1B'], note:'Cerah dan ringan untuk buku kuliah dan alat tulis.'},
              {n:'Senja Hangat', c:['#F7EFE3','#B07B4F','#33261B'], note:'Nuansa senja untuk novel dan buku anak bergambar.'}]},
          { id:'autoparts', name:'AutoParts', niche:'Suku Cadang Kendaraan', url:'contoh.arsipkreatif/autoparts', img:__I[308],
            alt:'Mekanik memasang mesin mobil di bengkel sebagai ilustrasi suku cadang kendaraan',
            desc:'Marketplace suku cadang mobil dan motor dengan pencarian berdasarkan tipe kendaraan, nomor part, dan kecocokan yang terverifikasi.',
            price:'$50',
            includes:['Pencarian cocok berdasarkan kendaraan','Filter nomor part & merek','Status stok gudang per seller','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Bengkel Baja', c:['#EFF1F3','#33566E','#16232C'], note:'Abu baja yang maskulin untuk toko part dan bengkel.'},
              {n:'Oranye Garasi', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Aksen oranye energik untuk aksesori dan part performa.'},
              {n:'Gelap Karbon', c:['#14161A','#C9AE6E','#E8EAED'], note:'Gelap premium untuk part premium dan komunitas modifikasi.'}]},
          { id:'beautybox', name:'BeautyBox', niche:'Kosmetik & Perawatan', url:'contoh.arsipkreatif/beautybox', img:__I[309],
            alt:'Flat lay produk skincare dan kosmetik tertata rapi di latar krem',
            desc:'Marketplace kosmetik dan skincare dengan filter jenis kulit, badge BPOM, dan ulasan foto dari pembeli untuk produk kecantikan multi brand.',
            price:'$50',
            includes:['Filter jenis & masalah kulit','Badge nomor registrasi produk','Ulasan dengan foto pembeli','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Pastel Krem', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel lembut untuk brand skincare dan kosmetik harian.'},
              {n:'Glam Emas', c:['#171310','#C9AE6E','#F3E9DC'], note:'Gelap glamor untuk kosmetik premium dan parfum.'},
              {n:'Bersih Klinis', c:['#FFFFFF','#2E7D74','#17322E'], note:'Putih bersih untuk produk dermatologi dan apotek kecantikan.'}]},
          { id:'homedeco', name:'HomeDeco', niche:'Furnitur & Dekorasi Rumah', url:'contoh.arsipkreatif/homedeco', img:__I[310],
            alt:'Ruang tamu modern dengan sofa krem, meja kopi, dan panel kayu',
            desc:'Marketplace furnitur dan dekorasi rumah dengan galeri ruangan, dimensi produk yang jelas, dan opsi pengiriman barang besar per seller.',
            price:'$50',
            includes:['Galeri inspirasi ruangan','Dimensi & material di detail produk','Opsi kirim barang besar & rakit','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Skandinavia Terang', c:['#FAF8F3','#8A6D4A','#2B2620'], note:'Terang dan lapang untuk furnitur kayu terang dan dekorasi minimal.'},
              {n:'Kayu Hangat', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Hangat untuk pengrajin furnitur lokal dan gaya japandi.'},
              {n:'Modern Grafit', c:['#F2F2F0','#3C4147','#17191C'], note:'Netral modern untuk apartemen dan rumah kota.'}]},
          { id:'sportarena', name:'SportArena', niche:'Perlengkapan Olahraga', url:'contoh.arsipkreatif/sportarena', img:__I[311],
            alt:'Deretan dumbbell besi di rak gym sebagai ilustrasi perlengkapan olahraga',
            desc:'Marketplace perlengkapan olahraga untuk seller alat fitness, sepatu, dan apparel, dengan filter cabang olahraga dan panduan ukuran.',
            price:'$45',
            includes:['Filter per cabang olahraga','Panduan ukuran sepatu & apparel','Bundel alat latihan rumahan','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Energi Oranye', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Kontras energik untuk brand olahraga arus utama.'},
              {n:'Hitam Atletik', c:['#101214','#D8DEE3','#37C978'], note:'Gelap atletik dengan aksen hijau untuk alat fitness serius.'},
              {n:'Biru Stadion', c:['#EFF4FB','#2456A6','#12233C'], note:'Biru sporty untuk perlengkapan tim dan komunitas.'}]},
          { id:'petshop', name:'PetShop', niche:'Hewan Peliharaan', url:'contoh.arsipkreatif/petshop', img:__I[312],
            alt:'Interior toko perlengkapan hewan penuh rak makanan dan aksesori peliharaan',
            desc:'Marketplace kebutuhan hewan peliharaan dengan kategori per jenis hewan, langganan pakan berkala, dan seller toko hewan lokal.',
            price:'$45',
            includes:['Kategori per jenis hewan','Langganan pakan berkala','Filter usia & ukuran hewan','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Ceria Hangat', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Hangat dan ceria untuk toko hewan keluarga.'},
              {n:'Mint Ramah', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Segar dan bersih untuk klinik hewan dan grooming.'},
              {n:'Krem Lembut', c:['#FAF4E8','#A9743F','#33241A'], note:'Lembut untuk brand pakan premium dan aksesori.'}]},
          { id:'toyworld', name:'ToyWorld', niche:'Mainan & Kebutuhan Anak', url:'contoh.arsipkreatif/toyworld', img:__I[313],
            alt:'Ruang bermain anak penuh mainan warna warni, balok, dan boneka',
            desc:'Marketplace mainan dan kebutuhan anak dengan filter usia, label keamanan mainan, dan kategori edukasi untuk seller mainan dan perlengkapan bayi.',
            price:'$45',
            includes:['Filter usia & kategori edukasi','Label standar keamanan mainan','Kado & bungkus hadiah','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Pelangi Ceria', c:['#FFFFFF','#E4572E','#2456A6'], note:'Warna primer cerah untuk mainan anak usia dini.'},
              {n:'Pastel Lembut', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Pastel tenang untuk perlengkapan bayi dan balita.'},
              {n:'Kayu Edukasi', c:['#FAF4E8','#7A8B5A','#2E3325'], note:'Nuansa kayu untuk mainan edukasi dan montessori.'}]},
          { id:'hijabstore', name:'HijabStore', niche:'Fashion Muslim', url:'contoh.arsipkreatif/hijabstore', img:__I[314],
            alt:'Model memakai hijab motif warna warni dengan blazer cokelat',
            desc:'Marketplace fashion muslim multi seller untuk hijab, gamis, dan busana modest, dengan filter bahan, warna, dan koleksi hari raya.',
            price:'$50',
            includes:['Filter bahan, warna, & ukuran','Koleksi hari raya & musiman','Lookbook modest fashion','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Motif Sutra', c:['#FAF6EE','#9A7B34','#3A3125'], note:'Elegan dengan aksen emas untuk hijab premium dan sutra.'},
              {n:'Pastel Tanah', c:['#F7F0E6','#B07B4F','#4A3423'], note:'Warna tanah lembut untuk gamis dan busana harian.'},
              {n:'Marun Anggun', c:['#FBF3EE','#8C3A46','#33202A'], note:'Marun anggun untuk koleksi pesta dan hari raya.'}]},
          { id:'coffeebeans', name:'CoffeeBeans', niche:'Kopi & Kuliner', url:'contoh.arsipkreatif/coffeebeans', img:__I[315],
            alt:'Kantong biji kopi sangrai dengan label roastery di atas latar gelap',
            desc:'Marketplace kopi dan kuliner untuk roastery dan seller makanan, dengan pilihan level sangrai, tingkat gilingan, dan asal biji kopi.',
            price:'$45',
            includes:['Pilihan level sangrai & gilingan','Info asal biji & tanggal sangrai','Langganan kopi bulanan','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Sangrai Gelap', c:['#171310','#C08552','#EFE6DA'], note:'Cokelat gelap untuk roastery spesialti dan kopi premium.'},
              {n:'Kraft Alami', c:['#FAF4E8','#A9743F','#33241A'], note:'Nuansa kemasan kraft untuk kopi lokal dan UMKM kuliner.'},
              {n:'Kafe Modern', c:['#FFFFFF','#2F4A3C','#171410'], note:'Bersih modern untuk kafe dan toko oleh oleh.'}]},
          { id:'artmarket', name:'ArtMarket', niche:'Seni & Cetakan', url:'contoh.arsipkreatif/artmarket', img:__I[316],
            alt:'Dinding galeri penuh lukisan dan cetakan berbingkai aneka ukuran',
            desc:'Marketplace karya seni dan cetakan untuk seniman dan galeri, dengan opsi bingkai, ukuran cetak, dan sertifikat karya edisi terbatas.',
            price:'$45',
            includes:['Opsi bingkai & ukuran cetak','Profil seniman & portofolio','Sertifikat edisi terbatas','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Galeri Putih', c:['#FFFFFF','#171410','#9A7B34'], note:'Putih galeri agar karya seni jadi pusat perhatian.'},
              {n:'Studio Gelap', c:['#14120E','#EFE8D8','#9A7B34'], note:'Gelap dramatis untuk fotografi dan seni kontemporer.'},
              {n:'Kertas Hangat', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Hangat untuk ilustrasi, poster, dan cetakan buku seni.'}]},
          { id:'secondhand', name:'SecondHand', niche:'Barang Preloved', url:'contoh.arsipkreatif/secondhand', img:__I[317],
            alt:'Interior toko barang bekas dengan rak pakaian preloved yang padat',
            desc:'Marketplace barang preloved dengan label kondisi barang yang jujur, foto detail dari seller, dan garansi pengembalian untuk barang tidak sesuai.',
            price:'$45',
            includes:['Label kondisi barang terstandar','Foto detail & catatan cacat','Garansi retur bila tidak sesuai','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Vintage Hangat', c:['#F7EFE3','#B07B4F','#33261B'], note:'Nuansa retro untuk fashion vintage dan barang koleksi.'},
              {n:'Rapi Modern', c:['#FFFFFF','#2F6B45','#22301F'], note:'Bersih dan modern agar barang bekas terasa tepercaya.'},
              {n:'Denim Klasik', c:['#EFF3F7','#33566E','#16232C'], note:'Biru denim untuk preloved fashion dan sneakers.'}]},
          { id:'agrofresh', name:'AgroFresh', niche:'Hasil Tani & Kebun', url:'contoh.arsipkreatif/agrofresh', img:__I[318],
            alt:'Petani memegang peti berisi sayuran segar hasil panen di ladang',
            desc:'Marketplace hasil tani yang menghubungkan petani dan kelompok tani langsung ke pembeli, dengan harga panen harian dan pembelian partai kecil.',
            price:'$45',
            includes:['Harga panen harian per komoditas','Profil petani & kelompok tani','Beli ecer & partai kecil','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Ladang Hijau', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Hijau ladang yang segar untuk sayur dan buah langsung dari petani.'},
              {n:'Panen Emas', c:['#FFF7E8','#C99327','#3A2C12'], note:'Kuning panen untuk beras, jagung, dan hasil kebun kering.'},
              {n:'Tanah Subur', c:['#FAF4E8','#7A5A34','#2E2115'], note:'Cokelat tanah yang membumi untuk koperasi dan BUMDes.'}]},
          { id:'luxuryvault', name:'LuxuryVault', niche:'Barang Mewah & Koleksi', url:'contoh.arsipkreatif/luxuryvault', img:__I[319],
            alt:'Koleksi jam tangan mewah dan perhiasan emas di atas meja marmer hitam',
            desc:'Marketplace barang mewah terautentikasi untuk jam tangan, perhiasan, dan tas branded, dengan verifikasi keaslian dan pengiriman berasuransi.',
            price:'$50',
            includes:['Verifikasi keaslian oleh admin','Sertifikat & riwayat kepemilikan','Pengiriman berasuransi','Panel seller + panel admin lengkap'],
            versions:[
              {n:'Marmer Hitam', c:['#100E0A','#C9AE6E','#EFE8D8'], note:'Hitam marmer dan emas untuk jam tangan dan perhiasan kelas atas.'},
              {n:'Brankas Grafit', c:['#1B1D20','#9AA3AD','#EDF0F2'], note:'Grafit dingin yang maskulin untuk kolektor serius.'},
              {n:'Krem Butik', c:['#FAF6EE','#9A7B34','#171410'], note:'Krem terang elegan untuk butik barang mewah dan lelang koleksi.'}]}
        ],
        en: [
          { id:'pasarku', name:'PasarKu', niche:'Modern General Marketplace', url:'sample.arsipkreatif/pasarku', img:__I[301],
            alt:'Flat lay of online shopping parcels with clothing, a bag, and care products on a mint background',
            desc:'An all-in-one general marketplace with a bright, modern look, made for mixed sellers from fashion to daily essentials.',
            price:'$45',
            includes:['Home with promo banners & popular categories','Fast search with autocomplete suggestions','Flash sales & store vouchers','Complete seller panel + admin panel'],
            versions:[
              {n:'Fresh Mint', c:['#EAF7F0','#2F9E6E','#17352A'], note:'A bright mint green that feels friendly for general buyers and new sellers.'},
              {n:'Clean White', c:['#FFFFFF','#D8542E','#1D3A2A'], note:'Mostly white with orange promo accents for big campaigns.'},
              {n:'Trust Blue', c:['#EFF4FB','#2B5EA7','#16283F'], note:'A calm blue tone for a safe, professional impression.'}]},
          { id:'tokoserba', name:'TokoSerba', niche:'Elegant Dark General Marketplace', url:'sample.arsipkreatif/tokoserba', img:__I[302],
            alt:'Dark elegant boutique interior with shelves of premium bags, shoes, and clothing',
            desc:'A general marketplace with an elegant dark mood for curated products and brands that want a premium feel without losing multi-vendor features.',
            price:'$50',
            includes:['Dark home with curated product picks','Official brand pages & verified stores','Shopping points loyalty program','Complete seller panel + admin panel'],
            versions:[
              {n:'Carbon Black', c:['#12100C','#C9AE6E','#EFE8D8'], note:'Deep black with gold accents, a luxury boutique feel for every category.'},
              {n:'Wine Red', c:['#1D0F12','#B03A4B','#F3E3E0'], note:'A dramatic wine red touch for night campaigns and special editions.'},
              {n:'Graphite Grey', c:['#1B1D20','#9AA3AD','#EDF0F2'], note:'A neutral dark grey, masculine and modern, for tech and lifestyle products.'}]},
          { id:'fashionhub', name:'FashionHub', niche:'Multi-Vendor Fashion', url:'sample.arsipkreatif/fashionhub', img:__I[303],
            alt:'Rows of colorful clothing racks arranged by color in a fashion store',
            desc:'A fashion-only marketplace with many sellers, detailed size and color filters, plus lookbooks that help collections sell.',
            price:'$50',
            includes:['Size, color & fabric filters','Lookbooks and seasonal collections per seller','Interactive size guide','Complete seller panel + admin panel'],
            versions:[
              {n:'Cheerful Colors', c:['#FFFFFF','#E4572E','#264653'], note:'Bright accents for young fashion brands and seasonal campaigns.'},
              {n:'Boutique Neutral', c:['#F7F3EC','#8A6D4A','#2B2620'], note:'A calm earth palette for boutiques and local labels.'},
              {n:'Sharp Monochrome', c:['#FFFFFF','#111111','#8C8C8C'], note:'Bold black and white, streetwear and designer-label style.'}]},
          { id:'freshmart', name:'FreshMart', niche:'Groceries & Fresh Food', url:'sample.arsipkreatif/freshmart', img:__I[304],
            alt:'Market stall full of colorful fresh vegetables and fruit',
            desc:'A grocery and fresh food marketplace with delivery time slots, made for market sellers, urban farmers, and food stores.',
            price:'$45',
            includes:['Daily delivery time slots','Pricing by weight & bundle packs','Weekly grocery subscriptions','Complete seller panel + admin panel'],
            versions:[
              {n:'Fresh Green', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Leaf green freshness for natural and organic products.'},
              {n:'Morning Market', c:['#FFF7E8','#E08A2E','#3A2A16'], note:'Warm like a morning market, for traditional sellers.'},
              {n:'Hygienic White', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean and tidy for packaged food and catering.'}]},
          { id:'gadgetzone', name:'GadgetZone', niche:'Electronics & Gadgets', url:'sample.arsipkreatif/gadgetzone', img:__I[305],
            alt:'Row of smartphones and a laptop on a wooden desk, illustrating a gadget store',
            desc:'An electronics and gadget marketplace with spec comparisons, per-product warranties, and installments, built for gadget and accessory sellers.',
            price:'$50',
            includes:['Specification comparison table','Official warranty badge & verified stores','Installment simulator on product pages','Complete seller panel + admin panel'],
            versions:[
              {n:'Tech Blue', c:['#EEF3FA','#2456A6','#101E33'], note:'Trustworthy tech blue for mainstream gadgets.'},
              {n:'Neon Dark', c:['#0E1116','#37C978','#E8F5EC'], note:'Dark with bright green accents for gaming gear and accessories.'},
              {n:'Minimal Silver', c:['#F5F6F7','#5B6770','#1C2124'], note:'Minimal silver grey for premium gadget stores.'}]},
          { id:'crafthouse', name:'CraftHouse', niche:'Handmade Crafts & SMEs', url:'sample.arsipkreatif/crafthouse', img:__I[306],
            alt:'Colorful handwoven baskets displayed at a craft market stall',
            desc:'A handmade craft marketplace for artisans and small businesses, highlighting maker stories, custom orders, and limited editions.',
            price:'$45',
            includes:['Artisan profiles & product stories','Custom orders with a needs form','Verified handmade product badge','Complete seller panel + admin panel'],
            versions:[
              {n:'Natural Weave', c:['#FAF4E8','#A9743F','#33241A'], note:'Warm natural fiber colors for woven goods and woodcraft.'},
              {n:'Clay Earth', c:['#F6EDE4','#B4552D','#33231C'], note:'Soft terracotta for ceramics and pottery.'},
              {n:'Bright Weave', c:['#FFFDF5','#C2432F','#274156'], note:'Bright motif accents for modern weaving and batik.'}]},
          { id:'bookbazaar', name:'BookBazaar', niche:'Books & Stationery', url:'sample.arsipkreatif/bookbazaar', img:__I[307],
            alt:'Bookstore interior with wooden shelves full of books and a display table',
            desc:'A book marketplace for publishers and independent bookstores, with first-page previews, tidy genre categories, and reading bundles.',
            price:'$45',
            includes:['First-page book previews','Genre categories & editor picks','Book bundles & preorders','Complete seller panel + admin panel'],
            versions:[
              {n:'Classic Library', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Warm wood and classic serif for serious bookstores.'},
              {n:'Bright Campus', c:['#FFFFFF','#2B5EA7','#402E1B'], note:'Bright and light for textbooks and stationery.'},
              {n:'Warm Dusk', c:['#F7EFE3','#B07B4F','#33261B'], note:'A dusk mood for novels and illustrated children books.'}]},
          { id:'autoparts', name:'AutoParts', niche:'Vehicle Spare Parts', url:'sample.arsipkreatif/autoparts', img:__I[308],
            alt:'Mechanic fitting a car engine in a workshop, illustrating vehicle spare parts',
            desc:'A car and motorcycle spare parts marketplace with search by vehicle type, part number, and verified fitment.',
            price:'$50',
            includes:['Fitment search by vehicle','Part number & brand filters','Warehouse stock status per seller','Complete seller panel + admin panel'],
            versions:[
              {n:'Steel Workshop', c:['#EFF1F3','#33566E','#16232C'], note:'Masculine steel grey for part stores and workshops.'},
              {n:'Garage Orange', c:['#FFF6EC','#D8542E','#2B1D12'], note:'Energetic orange accents for accessories and performance parts.'},
              {n:'Carbon Dark', c:['#14161A','#C9AE6E','#E8EAED'], note:'Premium dark for high-end parts and modification communities.'}]},
          { id:'beautybox', name:'BeautyBox', niche:'Cosmetics & Personal Care', url:'sample.arsipkreatif/beautybox', img:__I[309],
            alt:'Flat lay of skincare and cosmetic products arranged neatly on a cream background',
            desc:'A cosmetics and skincare marketplace with skin-type filters, registration badges, and photo reviews from buyers for multi-brand beauty products.',
            price:'$50',
            includes:['Skin type & concern filters','Product registration number badge','Reviews with buyer photos','Complete seller panel + admin panel'],
            versions:[
              {n:'Cream Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Soft pastels for skincare brands and daily cosmetics.'},
              {n:'Gold Glam', c:['#171310','#C9AE6E','#F3E9DC'], note:'Glamorous dark for premium cosmetics and perfume.'},
              {n:'Clinical Clean', c:['#FFFFFF','#2E7D74','#17322E'], note:'Clean white for dermatology products and beauty pharmacies.'}]},
          { id:'homedeco', name:'HomeDeco', niche:'Furniture & Home Decor', url:'sample.arsipkreatif/homedeco', img:__I[310],
            alt:'Modern living room with a cream sofa, coffee tables, and wood paneling',
            desc:'A furniture and home decor marketplace with room galleries, clear product dimensions, and large-item delivery options per seller.',
            price:'$50',
            includes:['Room inspiration galleries','Dimensions & materials on product pages','Large-item delivery & assembly options','Complete seller panel + admin panel'],
            versions:[
              {n:'Bright Scandinavian', c:['#FAF8F3','#8A6D4A','#2B2620'], note:'Bright and airy for light wood furniture and minimal decor.'},
              {n:'Warm Wood', c:['#FBF6EE','#8A5A2B','#2B1D12'], note:'Warm for local furniture makers and japandi style.'},
              {n:'Modern Graphite', c:['#F2F2F0','#3C4147','#17191C'], note:'Modern neutral for apartments and city homes.'}]},
          { id:'sportarena', name:'SportArena', niche:'Sports Equipment', url:'sample.arsipkreatif/sportarena', img:__I[311],
            alt:'Row of iron dumbbells on a gym rack, illustrating sports equipment',
            desc:'A sports equipment marketplace for fitness gear, shoes, and apparel sellers, with filters per sport and size guides.',
            price:'$45',
            includes:['Filters per sport branch','Shoe & apparel size guides','Home workout gear bundles','Complete seller panel + admin panel'],
            versions:[
              {n:'Energy Orange', c:['#FFFFFF','#E4572E','#1D2B22'], note:'Energetic contrast for mainstream sports brands.'},
              {n:'Athletic Black', c:['#101214','#D8DEE3','#37C978'], note:'Athletic dark with green accents for serious fitness gear.'},
              {n:'Stadium Blue', c:['#EFF4FB','#2456A6','#12233C'], note:'Sporty blue for team gear and communities.'}]},
          { id:'petshop', name:'PetShop', niche:'Pet Supplies', url:'sample.arsipkreatif/petshop', img:__I[312],
            alt:'Pet supply store interior packed with shelves of pet food and accessories',
            desc:'A pet supplies marketplace with categories per animal type, recurring food subscriptions, and local pet store sellers.',
            price:'$45',
            includes:['Categories per animal type','Recurring food subscriptions','Filters by pet age & size','Complete seller panel + admin panel'],
            versions:[
              {n:'Warm & Cheerful', c:['#FFF8EC','#E08A2E','#3A2A16'], note:'Warm and cheerful for family pet stores.'},
              {n:'Friendly Mint', c:['#EAF7F0','#2F9E6E','#17352A'], note:'Fresh and clean for vet clinics and grooming.'},
              {n:'Soft Cream', c:['#FAF4E8','#A9743F','#33241A'], note:'Soft for premium pet food brands and accessories.'}]},
          { id:'toyworld', name:'ToyWorld', niche:'Toys & Kids Essentials', url:'sample.arsipkreatif/toyworld', img:__I[313],
            alt:'Children playroom full of colorful toys, blocks, and plush dolls',
            desc:'A toys and kids essentials marketplace with age filters, toy safety labels, and education categories for toy and baby gear sellers.',
            price:'$45',
            includes:['Age filters & education categories','Toy safety standard labels','Gift options & wrapping','Complete seller panel + admin panel'],
            versions:[
              {n:'Cheerful Rainbow', c:['#FFFFFF','#E4572E','#2456A6'], note:'Bright primary colors for early childhood toys.'},
              {n:'Soft Pastel', c:['#FBF3EE','#C98A7D','#4A3A35'], note:'Calm pastels for baby and toddler gear.'},
              {n:'Education Wood', c:['#FAF4E8','#7A8B5A','#2E3325'], note:'A wooden feel for educational and montessori toys.'}]},
          { id:'hijabstore', name:'HijabStore', niche:'Muslim Fashion', url:'sample.arsipkreatif/hijabstore', img:__I[314],
            alt:'Model wearing a colorful patterned hijab with a brown blazer',
            desc:'A multi-seller muslim fashion marketplace for hijabs, dresses, and modest wear, with fabric, color, and festive collection filters.',
            price:'$50',
            includes:['Fabric, color & size filters','Festive & seasonal collections','Modest fashion lookbooks','Complete seller panel + admin panel'],
            versions:[
              {n:'Silk Motif', c:['#FAF6EE','#9A7B34','#3A3125'], note:'Elegant with gold accents for premium and silk hijabs.'},
              {n:'Earth Pastel', c:['#F7F0E6','#B07B4F','#4A3423'], note:'Soft earth tones for dresses and daily wear.'},
              {n:'Graceful Maroon', c:['#FBF3EE','#8C3A46','#33202A'], note:'Graceful maroon for party and festive collections.'}]},
          { id:'coffeebeans', name:'CoffeeBeans', niche:'Coffee & Culinary', url:'sample.arsipkreatif/coffeebeans', img:__I[315],
            alt:'Bag of roasted coffee beans with a roastery label on a dark background',
            desc:'A coffee and culinary marketplace for roasteries and food sellers, with roast level, grind size, and bean origin options.',
            price:'$45',
            includes:['Roast level & grind options','Bean origin & roast date info','Monthly coffee subscriptions','Complete seller panel + admin panel'],
            versions:[
              {n:'Dark Roast', c:['#171310','#C08552','#EFE6DA'], note:'Dark brown for specialty roasteries and premium coffee.'},
              {n:'Natural Kraft', c:['#FAF4E8','#A9743F','#33241A'], note:'A kraft packaging feel for local coffee and food SMEs.'},
              {n:'Modern Cafe', c:['#FFFFFF','#2F4A3C','#171410'], note:'Clean and modern for cafes and gift shops.'}]},
          { id:'artmarket', name:'ArtMarket', niche:'Art & Prints', url:'sample.arsipkreatif/artmarket', img:__I[316],
            alt:'Gallery wall covered with framed paintings and prints in many sizes',
            desc:'An art and print marketplace for artists and galleries, with framing options, print sizes, and limited edition artwork certificates.',
            price:'$45',
            includes:['Framing & print size options','Artist profiles & portfolios','Limited edition certificates','Complete seller panel + admin panel'],
            versions:[
              {n:'White Gallery', c:['#FFFFFF','#171410','#9A7B34'], note:'Gallery white so the artwork takes center stage.'},
              {n:'Dark Studio', c:['#14120E','#EFE8D8','#9A7B34'], note:'Dramatic dark for photography and contemporary art.'},
              {n:'Warm Paper', c:['#FAF6EE','#7A4A21','#2A1D12'], note:'Warm for illustrations, posters, and art book prints.'}]},
          { id:'secondhand', name:'SecondHand', niche:'Preloved Goods', url:'sample.arsipkreatif/secondhand', img:__I[317],
            alt:'Thrift store interior with densely packed racks of preloved clothing',
            desc:'A preloved goods marketplace with honest condition labels, detailed seller photos, and a return guarantee for items that do not match.',
            price:'$45',
            includes:['Standardized condition labels','Detail photos & flaw notes','Return guarantee for mismatches','Complete seller panel + admin panel'],
            versions:[
              {n:'Warm Vintage', c:['#F7EFE3','#B07B4F','#33261B'], note:'A retro mood for vintage fashion and collectibles.'},
              {n:'Modern Tidy', c:['#FFFFFF','#2F6B45','#22301F'], note:'Clean and modern so used goods feel trustworthy.'},
              {n:'Classic Denim', c:['#EFF3F7','#33566E','#16232C'], note:'Denim blue for preloved fashion and sneakers.'}]},
          { id:'agrofresh', name:'AgroFresh', niche:'Farm & Garden Produce', url:'sample.arsipkreatif/agrofresh', img:__I[318],
            alt:'Farmer holding a crate of freshly harvested vegetables in a field',
            desc:'A farm produce marketplace connecting farmers and farmer groups directly to buyers, with daily harvest prices and small bulk buying.',
            price:'$45',
            includes:['Daily harvest prices per commodity','Farmer & farmer group profiles','Retail & small bulk buying','Complete seller panel + admin panel'],
            versions:[
              {n:'Field Green', c:['#F2F8EC','#4C9A3F','#1E3319'], note:'Fresh field green for vegetables and fruit straight from farmers.'},
              {n:'Golden Harvest', c:['#FFF7E8','#C99327','#3A2C12'], note:'Harvest yellow for rice, corn, and dry garden produce.'},
              {n:'Fertile Earth', c:['#FAF4E8','#7A5A34','#2E2115'], note:'Grounded earth brown for cooperatives and village enterprises.'}]},
          { id:'luxuryvault', name:'LuxuryVault', niche:'Luxury Goods & Collectibles', url:'sample.arsipkreatif/luxuryvault', img:__I[319],
            alt:'Collection of luxury watches and gold jewelry on a black marble table',
            desc:'An authenticated luxury goods marketplace for watches, jewelry, and branded bags, with authenticity verification and insured delivery.',
            price:'$50',
            includes:['Authenticity verification by admin','Certificates & ownership history','Insured delivery','Complete seller panel + admin panel'],
            versions:[
              {n:'Black Marble', c:['#100E0A','#C9AE6E','#EFE8D8'], note:'Black marble and gold for high-end watches and jewelry.'},
              {n:'Graphite Vault', c:['#1B1D20','#9AA3AD','#EDF0F2'], note:'Cold graphite, masculine, for serious collectors.'},
              {n:'Boutique Cream', c:['#FAF6EE','#9A7B34','#171410'], note:'Elegant bright cream for luxury boutiques and collection auctions.'}]}
        ]
      };

      function t(){ return T[LANG]; }
      var PTKEY = { education:'ptEd', news:'ptNw', agency:'ptAg', marketplace:'ptMp', company:'ptCp', landing:'ptLp', fashion:'ptFs', resto:'ptRt', klinik:'ptCl', properti:'ptPr', portofolio:'ptPf', wedding:'ptDi', dashboard:'ptDb', blog:'ptBl', saas:'ptSs', travel:'ptTv' };
      var KINDPT = { ed:'ptEd', nw:'ptNw', ag:'ptAg', mp:'ptMp', cp:'ptCp', lp:'ptLp', fs:'ptFs', rt:'ptRt', cl:'ptCl', pr:'ptPr', pf:'ptPf', di:'ptDi', db:'ptDb', bl:'ptBl', ss:'ptSs', tv:'ptTv' };
      function designTitle(p, ptKey, i){
        var L = t();
        var style = (p.versions && p.versions[0] && p.versions[0].n) ? p.versions[0].n : (p.niche || '');
        return (L[ptKey] || '') + ' · ' + style + ' ' + ('0' + (i + 1)).slice(-2);
      }
      function prods(){ return PRODS[LANG]; }
      function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;'); }
      function smSrc(u){ return String(u).replace(/(\.[a-zA-Z0-9]+)$/, '-sm$1'); }
      function safeColor(c){ return /^#[0-9a-fA-F]{6}$/.test(String(c)) ? String(c) : '#B9B2A4'; }

      /* ---------- Marquee ---------- */
      function renderMarquee(){
        var items = prods().map(function(p){ return '<span>' + esc(p.name) + ' <i>✦</i></span>'; }).join('');
        document.getElementById('marqueeTrack').innerHTML = items + items;
      }

      /* ---------- Hero: live structured preview of the Landing Page design ---------- */
      function renderHero(){
        var host = document.getElementById('heroMock');
        if(!host) return;
        var p = prods().find(function(x){ return x.id==='landing'; });
        if(!p) return;
        host.innerHTML = '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span></div>'
          + '<div class="mock-view">'+siteInner(p)+'</div></div>';
        var hm = host.querySelector('.mock');
        if(hm){
          hm.classList.add('mock-click');
          hm.setAttribute('role','button'); hm.setAttribute('tabindex','0');
          hm.setAttribute('aria-label', t().previewBtn);
          hm.addEventListener('click', function(){ openModal(p); });
          hm.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openModal(p); } });
          var hmv = hm.querySelector('.mock-view');
          if(hmv){ var hs = document.createElement('span'); hs.className = 'mock-tap'; hs.textContent = t().tapImgHint; hm.appendChild(hs); }
        }
      }

      /* ---------- Catalog ---------- */
      var grid = document.getElementById('catalogGrid');
      var SVKIND = { marketplace:'mp', company:'cp', landing:'lp', fashion:'fs', resto:'rt', klinik:'cl', properti:'pr', portofolio:'pf', wedding:'di', dashboard:'db', blog:'bl', saas:'ss', travel:'tv', education:'ed', news:'nw', agency:'ag' };
      function svHash(s){ var h = 0; s = String(s || ''); for(var i = 0; i < s.length; i++){ h = (h * 31 + s.charCodeAt(i)) >>> 0; } return h; }
      function svRp(n){ return '$' + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
      function svStrip(p, kind, C, big){
        var L = t();
        var c0 = C[0], c1 = C[1], c2 = C[2];
        var cardBg = 'color-mix(in srgb, ' + c2 + ' 13%, ' + c0 + ')';
        var cardBd = '1px solid color-mix(in srgb, ' + c2 + ' 34%, ' + c0 + ')';
        var samples = (L.pvSamplesData && L.pvSamplesData[kind]) || [];
        var feats = (p.includes || []);
        var h = svHash(p.id + '|' + p.name);
        function rating(i){ var r = (4.6 + ((h >> (i * 3)) % 4) / 10).toFixed(1); return LANG === 'en' ? r : r.replace('.', ','); }
        function price(base, step, i){ return svRp(base + ((h >>> (i * 4)) % 9) * step); }
        function head(txt, right){
          return '<div class="sv-strip"><div class="sv-strip-h" style="color:'+c1+'"><span>'+esc(txt)+'</span>' + (right ? '<span>'+esc(right)+'</span>' : '') + '</div>';
        }
        function items(list){
          return '<div class="sv-items">' + list + '</div></div>';
        }
        function tile(name, pr, meta){
          return '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(name)+'</b><span class="sv-price" style="color:'+c1+'">'+esc(pr)+'</span><span class="sv-meta">★ '+rating(1)+' · '+esc(meta)+'</span></span>';
        }
        function line(name, right, chip){
          return '<div class="sv-line" style="border-color:color-mix(in srgb, '+c2+' 30%, '+c0+')"><b>'+esc(name)+'</b><span class="sv-dots"></span>' + (chip ? '<span class="sv-chip" style="background:'+c1+';color:'+c0+'">'+esc(chip)+'</span>' : '<span class="sv-price" style="color:'+c1+'">'+esc(right)+'</span>') + '</div>';
        }
        function lines(list){ return '<div class="sv-rows">' + list + '</div></div>'; }
        var n = big ? 4 : 3;
        if(kind === 'mp' || kind === 'fs'){
          if(!samples.length) return '';
          return head(L.svPopular, feats[0] || '') + items(samples.slice(0, n).map(function(s, i){
            return tile(s, price(15, 8, i), (120 + ((h >> i) % 800)) + ' ' + (L.svSold || 'terjual'));
          }).join(''));
        }
        if(kind === 'rt'){
          if(!samples.length) return '';
          return head(L.svMenuTop, feats[0] || '') + lines(samples.slice(0, n).map(function(s, i){ return line(s, price(8, 3, i)); }).join(''));
        }
        if(kind === 'cl'){
          if(!samples.length) return '';
          var times = ['09.00', '10.30', '13.00', '15.30'];
          return head(L.svToday, feats[0] || '') + lines(samples.slice(0, n).map(function(s, i){
            return '<div class="sv-line" style="border-color:color-mix(in srgb, '+c2+' 30%, '+c0+')"><b>'+esc(s)+'</b><span class="sv-meta">'+times[i % 4]+' WIB</span><span class="sv-chip" style="background:'+c1+';color:'+c0+'">'+esc(L.svBook || 'Booking')+'</span></div>';
          }).join(''));
        }
        if(kind === 'pr'){
          if(!samples.length) return '';
          var jt = [95, 145, 210, 320, 450, 620];
          var specs = ['3 KT · 2 KM · 120 m²', '2 KT · 1 KM · 45 m²', '— · 800 m²', '4 KT · 3 KM · 250 m²'];
          return head(L.svFeatured, feats[0] || '') + items(samples.slice(0, n).map(function(s, i){
            return '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(s)+'</b><span class="sv-price" style="color:'+c1+'">$'+(jt[(h + i) % jt.length])+'K</span><span class="sv-meta">'+specs[i % specs.length]+'</span></span>';
          }).join(''));
        }
        if(kind === 'tv'){
          if(!samples.length) return '';
          return head(L.svFeatured, feats[0] || '') + items(samples.slice(0, n).map(function(s, i){
            return '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(s)+'</b><span class="sv-price" style="color:'+c1+'">'+esc(L.svFrom || 'Mulai')+' '+price(45, 25, i)+'</span><span class="sv-meta">★ '+rating(i)+' · '+esc(L.svNight || '/malam')+'</span></span>';
          }).join(''));
        }
        if(kind === 'ed'){
          if(!samples.length) return '';
          return head(L.svPopular, feats[0] || '') + items(samples.slice(0, n).map(function(s, i){
            return '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(s)+'</b><span class="sv-price" style="color:'+c1+'">'+price(29, 15, i)+'</span><span class="sv-meta">★ '+rating(i)+' · '+(300 + ((h >> i) % 900))+' '+esc(L.svLearners || 'peserta')+'</span></span>';
          }).join(''));
        }
        if(kind === 'lp' || kind === 'ss'){
          if(!samples.length) return '';
          return head(L.svFeatured, feats[0] || '') + items(samples.slice(0, n).map(function(s, i){
            return '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(s)+'</b><span class="sv-price" style="color:'+c1+'">'+svRp(19 + i * 20 + ((h >>> (i * 4)) % 9))+'<span style="font-weight:600;font-size:.85em">/bln</span></span><span class="sv-meta">'+esc(feats[i + 1] || feats[0] || '')+'</span></span>';
          }).join(''));
        }
        if(kind === 'bl' || kind === 'nw'){
          if(!samples.length) return '';
          return head(L.svLatest, '') + lines(samples.slice(0, n).map(function(s, i){
            return '<div class="sv-line" style="border-color:color-mix(in srgb, '+c2+' 30%, '+c0+')"><b>'+esc(s)+'</b><span class="sv-meta">'+(2 + i * 3)+' jam lalu</span></div>';
          }).join(''));
        }
        if(kind === 'db'){
          return head(L.svFeatured, '') + '<div class="sv-items">'
            + '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>1.284</b><span class="sv-meta">'+esc(L.dashK1)+'</span></span>'
            + '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>$86K</b><span class="sv-meta">'+esc(L.dashK2)+'</span></span>'
            + '<span class="sv-item" style="background:'+cardBg+';border:'+cardBd+'"><b>312</b><span class="sv-meta">'+esc(L.dashK3)+'</span></span></div></div>';
        }
        if(samples.length && (kind === 'cp' || kind === 'ag' || kind === 'pf' || kind === 'di')){
          return head(L.svFeatured, feats[0] || '') + lines(samples.slice(0, n).map(function(s, i){ return line(s, '', L.svOpen || 'Buka'); }).join(''));
        }
        if(feats.length){
          return head(L.pointsTitle, '') + '<div class="sv-row">' + feats.slice(0, n).map(function(f){
            return '<span class="sv-card" style="background:'+cardBg+';border:'+cardBd+'"><b>✓ '+esc(f)+'</b></span>';
          }).join('') + '</div></div>';
        }
        return '';
      }
      function siteInner(p, kind, sm){
        var L = t();
        var v = (p.versions && p.versions[0]) ? p.versions[0] : { c:['#1D1912','#C9AE6E','#EFE8D8'] };
        var C = [safeColor(v.c[0]), safeColor(v.c[1]), safeColor(v.c[2])];
        var c0 = C[0], c1 = C[1], c2 = C[2];
        kind = kind || SVKIND[p.id] || 'mp';
        var nav = (L.svNav && L.svNav.length) ? L.svNav : ['Beranda','Produk','Tentang','Kontak'];
        var cta = L.svCta || 'Mulai Sekarang';
        var sub = String(p.desc || '').split(/(?<=[.!?])\s+/)[0] || '';
        var search = (L.svSearch && L.svSearch[kind]) || '';
        var h = svHash(p.id + '|' + p.name);
        var rate = (4.6 + (h % 4) / 10).toFixed(1); if(LANG !== 'en') rate = rate.replace('.', ',');
        var imgHtml = p.img ? '<div class="sv-img"><img src="'+esc(sm ? smSrc(p.img) : p.img)+'" alt="'+esc(p.alt)+'" loading="lazy" /><span class="sv-img-badge">★ '+rate+' · '+esc(p.niche || p.catLabel || '')+'</span></div>' : '';
        return '<div class="site-view" style="background:'+c0+';color:'+c2+'">'
          + '<div class="sv-nav"><span class="sv-brand"><i style="background:'+c1+'"></i><span class="sv-brand-t">'+esc(p.name)+'</span></span>'
          + '<span class="sv-links">'+nav.slice(-3).map(function(x){ return '<span>'+esc(x)+'</span>'; }).join('')+'</span>'
          + '<span class="sv-cta" style="background:'+c1+';color:'+c0+'">'+esc(cta)+'</span></div>'
          + (search ? '<div class="sv-search" style="background:color-mix(in srgb, '+c2+' 12%, '+c0+');border:1px solid color-mix(in srgb, '+c2+' 32%, '+c0+')">'+esc(search)+'</div>' : '')
          + '<div class="sv-hero"'+(p.img ? '' : ' style="grid-template-columns:1fr"')+'><div class="sv-txt"><span class="sv-kick" style="color:'+c1+'">'+esc(p.niche || p.catLabel || '')+'</span>'
          + '<b class="sv-h">'+esc(p.name)+'</b>'
          + '<span class="sv-sub">'+esc(sub)+'</span>'
          + '<span class="sv-btn" style="background:'+c2+';color:'+c0+'">'+esc(cta)+'</span></div>'
          + imgHtml + '</div>'
          + svStrip(p, kind, C, false)
          + '</div>';
      }
      function mockInner(p, sm){
        var L = t();
        if(p.img){ return '<div class="mock-view">'+siteInner(p, null, sm)+'</div>'; }
        return '<div class="mock-view"><div class="dash" role="img" aria-label="'+esc(L.dashAria)+'">'
          + '<div class="dash-side"><i></i><i></i><i></i><i></i><i></i></div>'
          + '<div class="dash-main"><div class="dash-row">'
          + '<div class="dash-kpi"><b>'+(LANG==='en' ? '1,284' : '1.284')+'</b><span>'+esc(L.dashK1)+'</span></div>'
          + '<div class="dash-kpi"><b>$86K</b><span>'+esc(L.dashK2)+'</span></div>'
          + '<div class="dash-kpi"><b>312</b><span>'+esc(L.dashK3)+'</span></div></div>'
          + '<div class="dash-chart"><i style="height:38%"></i><i style="height:55%"></i><i style="height:44%"></i><i style="height:70%"></i><i style="height:62%"></i><i style="height:88%"></i><i style="height:76%"></i></div>'
          + '</div></div><span class="mock-badge">'+esc(L.badge)+'</span></div>';
      }
      function mpExtra(p){
        var L = t();
        var KEY = { marketplace:'mp', company:'cp', landing:'lp', fashion:'fs', resto:'rt', klinik:'cl', properti:'pr', portofolio:'pf', wedding:'di', dashboard:'db', blog:'bl', saas:'ss', travel:'tv', education:'ed', news:'nw', agency:'ag' };
        var CNT = { marketplace:L.mpCount, company:L.cpCount, landing:L.lpCount, fashion:L.fsCount, resto:L.rtCount, klinik:L.clCount, properti:L.prCount, portofolio:L.pfCount, wedding:L.diCount, dashboard:L.dbCount, blog:L.blCount, saas:L.ssCount, travel:L.tvCount, education:L.edCount, news:L.nwCount, agency:L.agCount };
        var ALL = { marketplace:L.mpViewAll, company:L.cpViewAll, landing:L.lpViewAll, fashion:L.fsViewAll, resto:L.rtViewAll, klinik:L.clViewAll, properti:L.prViewAll, portofolio:L.pfViewAll, wedding:L.diViewAll, dashboard:L.dbViewAll, blog:L.blViewAll, saas:L.ssViewAll, travel:L.tvViewAll, education:L.edViewAll, news:L.nwViewAll, agency:L.agViewAll };
        if(!KEY[p.id]) return '';
        return '<span class="cat-count">'+esc(CNT[p.id])+'</span>'
          + '<button type="button" class="view-all-link" data-cat-link="'+KEY[p.id]+'">'+esc(ALL[p.id])+' →</button>';
      }
      function renderCatalog(){
        var L = t();
        grid.innerHTML = prods().map(function(p){
          return '<article class="card" data-cat="'+p.cat+'">'
            + '<div class="mock mock-click" data-detail="'+p.id+'" role="button" tabindex="0" aria-label="'+esc(L.previewBtn)+': '+esc(p.name)+'"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span></div>'
            + mockInner(p, true) + '</div>'
            + '<div class="card-body"><span style="display:flex;gap:8px;flex-wrap:wrap"><span class="file-badge">'+esc(L.fileBadge)+'</span><span class="qa-badge">'+esc(L.qaBadge)+'</span></span><span class="card-cat">'+esc(L[PTKEY[p.id]] || p.catLabel)+'</span><h3>'+esc(p.name)+'</h3><p>'+esc(p.desc)+'</p>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price"><small>'+esc(L.fromLabel)+' · '+esc(L.samplePrice)+'</small>'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-detail="'+p.id+'">'+esc(L.detailBtn)+'</button></div>' + mpExtra(p) + '</div></article>';
        }).join('');
        grid.querySelectorAll('.card .mock-view').forEach(function(mv){
          var s = document.createElement('span'); s.className = 'mock-tap'; s.textContent = L.tapImgHint; if(mv.parentElement) mv.parentElement.appendChild(s);
        });
        applyFilter();
      }

      /* ---------- Marketplace collection gallery (20 designs) ---------- */
      var mpGrid = document.getElementById('mpGrid');
      function mpList(){
        var first = prods().find(function(x){ return x.id==='marketplace'; });
        return [first].concat(MPDESIGNS[LANG]).filter(Boolean);
      }
      function mpMock(p, num){
        var L = t();
        return '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span><span class="mock-num">'+esc(L.mpDesign)+' '+num+' / 20</span></div>'
          + '<div class="mock-view">'+siteInner(p, 'mp', true)+'</div></div>';
      }
      function renderMp(){
        var L = t();
        mpGrid.innerHTML = mpList().map(function(p, i){
          var title = designTitle(p, 'ptMp', i);
          return '<article class="card mp-card mini-card" data-mp="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + mpMock(p, i+1)
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.mpFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-mp-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openMpById(id){
        var p = mpList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'mp');
      }
      mpGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-mp]');
        if(card) openMpById(card.getAttribute('data-mp'));
      });
      mpGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-mp]');
        if(card){ e.preventDefault(); openMpById(card.getAttribute('data-mp')); }
      });
      function structGroup(title, items){
        return '<div class="struct-group"><h4>'+esc(title)+'</h4><ul>'
          + items.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div>';
      }
      function mpStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.mpBuyerTitle, L.structBuyer)
          + structGroup(L.mpSellerTitle, L.structSeller)
          + structGroup(L.mpAdminTitle, L.structAdmin);
      }
      function cpStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.cpPublicTitle, L.structCpPublic)
          + structGroup(L.cpAdminTitle, L.structCpAdmin);
      }
      function lpStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.lpFlowTitle, L.structLpFlow)
          + structGroup(L.lpPanelTitle, L.structLpPanel);
      }
      function fsStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.fsFrontTitle, L.structFsFront)
          + structGroup(L.fsAdminTitle, L.structFsAdmin);
      }
      function rtStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.rtFrontTitle, L.structRtFront)
          + structGroup(L.rtAdminTitle, L.structRtAdmin);
      }
      function clStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.clFrontTitle, L.structClFront)
          + structGroup(L.clAdminTitle, L.structClAdmin);
      }
      function prStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.prFrontTitle, L.structPrFront)
          + structGroup(L.prAdminTitle, L.structPrAdmin)
          + structGroup(L.prAgentTitle, L.structPrAgent)
          + structGroup(L.prOwnerTitle, L.structPrOwner)
          + structGroup(L.prBuyerTitle, L.structPrBuyer);
      }
      function pfStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.pfFrontTitle, L.structPfFront)
          + structGroup(L.pfAdminTitle, L.structPfAdmin);
      }
      function diStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.diFrontTitle, L.structDiFront)
          + structGroup(L.diAdminTitle, L.structDiAdmin);
      }
      function dbStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.dbShellTitle, L.structDbShell)
          + structGroup(L.dbDataTitle, L.structDbData)
          + structGroup(L.dbSystemTitle, L.structDbSystem)
          + structGroup(L.dbAuthTitle, L.structDbAuth);
      }
      function blStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.blFrontTitle, L.structBlFront)
          + structGroup(L.blAdminTitle, L.structBlAdmin);
      }
      function ssStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.ssPagesTitle, L.structSsPages)
          + structGroup(L.ssDashTitle, L.structSsDash)
          + structGroup(L.ssPanelTitle, L.structSsPanel);
      }
      function tvStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.tvFrontTitle, L.structTvFront)
          + structGroup(L.tvCustTitle, L.structTvCust)
          + structGroup(L.tvPanelTitle, L.structTvPanel);
      }
      function edStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.edCatalogTitle, L.structEdCatalog)
          + structGroup(L.edTeacherTitle, L.structEdTeacher)
          + structGroup(L.edPanelTitle, L.structEdPanel);
      }
      function nwStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.nwHeadTitle, L.structNwHead)
          + structGroup(L.nwSectionTitle, L.structNwSection)
          + structGroup(L.nwPanelTitle, L.structNwPanel);
      }
      function agStructureHtml(){
        var L = t();
        return '<p class="ver-label">'+esc(L.detailStructure)+'</p>'
          + structGroup(L.agCaseTitle, L.structAgCase)
          + structGroup(L.agPackTitle, L.structAgPack)
          + structGroup(L.agPanelTitle, L.structAgPanel);
      }

      /* ---------- Company profile collection gallery (20 designs) ---------- */
      var cpGrid = document.getElementById('cpGrid');
      function cpList(){
        var first = prods().find(function(x){ return x.id==='company'; });
        return [first].concat(CPDESIGNS[LANG]).filter(Boolean);
      }
      function galleryMock(p, num, pt, full){
        var L = t();
        var kind = Object.keys(KINDPT).find(function(k){ return KINDPT[k] === pt; }) || SVKIND[p.id] || 'mp';
        return '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span><span class="mock-num">'+esc(L.mpDesign)+' '+num+' / 20</span></div>'
          + '<div class="mock-view">'+siteInner(p, kind, !full)+'</div></div>';
      }
      function renderCp(){
        var L = t();
        cpGrid.innerHTML = cpList().map(function(p, i){
          var title = designTitle(p, 'ptCp', i);
          return '<article class="card mp-card mini-card" data-cp="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptCp')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.cpFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-cp-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openCpById(id){
        var p = cpList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'cp');
      }
      cpGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-cp]');
        if(card) openCpById(card.getAttribute('data-cp'));
      });
      cpGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-cp]');
        if(card){ e.preventDefault(); openCpById(card.getAttribute('data-cp')); }
      });

      /* ---------- Landing page collection gallery (20 designs) ---------- */
      var lpGrid = document.getElementById('lpGrid');
      function lpList(){
        var first = prods().find(function(x){ return x.id==='landing'; });
        return [first].concat(LPDESIGNS[LANG]).filter(Boolean);
      }
      function renderLp(){
        var L = t();
        lpGrid.innerHTML = lpList().map(function(p, i){
          var title = designTitle(p, 'ptLp', i);
          return '<article class="card mp-card mini-card" data-lp="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptLp')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.lpFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-lp-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openLpById(id){
        var p = lpList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'lp');
      }
      lpGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-lp]');
        if(card) openLpById(card.getAttribute('data-lp'));
      });
      lpGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-lp]');
        if(card){ e.preventDefault(); openLpById(card.getAttribute('data-lp')); }
      });
      /* Koleksi Website Fashion: galeri 20 desain */
      var fsGrid = document.getElementById('fsGrid');
      function fsList(){
        var first = prods().find(function(x){ return x.id==='fashion'; });
        return [first].concat(FSDESIGNS[LANG]).filter(Boolean);
      }
      function renderFs(){
        var L = t();
        fsGrid.innerHTML = fsList().map(function(p, i){
          var title = designTitle(p, 'ptFs', i);
          return '<article class="card mp-card mini-card" data-fs="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptFs')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.fsFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-fs-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openFsById(id){
        var p = fsList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'fs');
      }
      fsGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-fs]');
        if(card) openFsById(card.getAttribute('data-fs'));
      });
      fsGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-fs]');
        if(card){ e.preventDefault(); openFsById(card.getAttribute('data-fs')); }
      });

      /* Koleksi Website Restoran: galeri 20 desain */
      var rtGrid = document.getElementById('rtGrid');
      function rtList(){
        var first = prods().find(function(x){ return x.id==='resto'; });
        return [first].concat(RTDESIGNS[LANG]).filter(Boolean);
      }
      function renderRt(){
        var L = t();
        rtGrid.innerHTML = rtList().map(function(p, i){
          var title = designTitle(p, 'ptRt', i);
          return '<article class="card mp-card mini-card" data-rt="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptRt')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.rtFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-rt-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openRtById(id){
        var p = rtList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'rt');
      }
      rtGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-rt]');
        if(card) openRtById(card.getAttribute('data-rt'));
      });
      rtGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-rt]');
        if(card){ e.preventDefault(); openRtById(card.getAttribute('data-rt')); }
      });
      /* Koleksi Website Klinik: galeri 20 desain */
      var clGrid = document.getElementById('clGrid');
      function clList(){
        var first = prods().find(function(x){ return x.id==='klinik'; });
        return [first].concat(CLDESIGNS[LANG]).filter(Boolean);
      }
      function renderCl(){
        var L = t();
        clGrid.innerHTML = clList().map(function(p, i){
          var title = designTitle(p, 'ptCl', i);
          return '<article class="card mp-card mini-card" data-cl="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptCl')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.clFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-cl-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openClById(id){
        var p = clList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'cl');
      }
      clGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-cl]');
        if(card) openClById(card.getAttribute('data-cl'));
      });
      clGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-cl]');
        if(card){ e.preventDefault(); openClById(card.getAttribute('data-cl')); }
      });

      /* Koleksi Website Properti: galeri 20 desain */
      var prGrid = document.getElementById('prGrid');
      function prList(){
        var first = prods().find(function(x){ return x.id==='properti'; });
        return [first].concat(PRDESIGNS[LANG]).filter(Boolean);
      }
      function renderPr(){
        var L = t();
        prGrid.innerHTML = prList().map(function(p, i){
          var title = designTitle(p, 'ptPr', i);
          return '<article class="card mp-card mini-card" data-pr="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptPr')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.prFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-pr-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openPrById(id){
        var p = prList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'pr');
      }
      prGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-pr]');
        if(card) openPrById(card.getAttribute('data-pr'));
      });
      prGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-pr]');
        if(card){ e.preventDefault(); openPrById(card.getAttribute('data-pr')); }
      });
      /* Koleksi Website Portofolio: galeri 20 desain */
      var pfGrid = document.getElementById('pfGrid');
      function pfList(){
        var first = prods().find(function(x){ return x.id==='portofolio'; });
        return [first].concat(PFDESIGNS[LANG]).filter(Boolean);
      }
      function renderPf(){
        var L = t();
        pfGrid.innerHTML = pfList().map(function(p, i){
          var title = designTitle(p, 'ptPf', i);
          return '<article class="card mp-card mini-card" data-pf="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptPf')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.pfFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-pf-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openPfById(id){
        var p = pfList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'pf');
      }
      pfGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-pf]');
        if(card) openPfById(card.getAttribute('data-pf'));
      });
      pfGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-pf]');
        if(card){ e.preventDefault(); openPfById(card.getAttribute('data-pf')); }
      });

      /* Koleksi Website Undangan Digital: galeri 20 desain */
      var diGrid = document.getElementById('diGrid');
      function diList(){
        var first = prods().find(function(x){ return x.id==='wedding'; });
        return [first].concat(DIDESIGNS[LANG]).filter(Boolean);
      }
      function renderDi(){
        var L = t();
        diGrid.innerHTML = diList().map(function(p, i){
          var title = designTitle(p, 'ptDi', i);
          return '<article class="card mp-card mini-card" data-di="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptDi')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.diFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-di-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openDiById(id){
        var p = diList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'di');
      }
      diGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-di]');
        if(card) openDiById(card.getAttribute('data-di'));
      });
      diGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-di]');
        if(card){ e.preventDefault(); openDiById(card.getAttribute('data-di')); }
      });

      /* Koleksi Website Dashboard: galeri 20 desain */
      var dbGrid = document.getElementById('dbGrid');
      function dbList(){
        var first = prods().find(function(x){ return x.id==='dashboard'; });
        var L = t();
        var firstFull = first ? Object.assign({}, first, { img:__I[320], alt:L.dbFirstAlt }) : null;
        return [firstFull].concat(DBDESIGNS[LANG]).filter(Boolean);
      }
      function dbMock(p, num){
        var L = t();
        return '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span><span class="mock-num">'+esc(L.mpDesign)+' '+num+' / 20</span></div>'
          + '<div class="mock-view">'+siteInner(p, 'db', true)+'</div></div>';
      }
      function renderDb(){
        var L = t();
        dbGrid.innerHTML = dbList().map(function(p, i){
          var title = designTitle(p, 'ptDb', i);
          return '<article class="card mp-card mini-card" data-db="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + dbMock(p, i+1)
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.dbFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-db-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openDbById(id){
        var p = dbList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'db');
      }
      dbGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-db]');
        if(card) openDbById(card.getAttribute('data-db'));
      });
      dbGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-db]');
        if(card){ e.preventDefault(); openDbById(card.getAttribute('data-db')); }
      });

      /* Koleksi Website Blog: galeri 20 desain */
      var blGrid = document.getElementById('blGrid');
      function blList(){
        var first = prods().find(function(x){ return x.id==='blog'; });
        return [first].concat(BLDESIGNS[LANG]).filter(Boolean);
      }
      function renderBl(){
        var L = t();
        blGrid.innerHTML = blList().map(function(p, i){
          var title = designTitle(p, 'ptBl', i);
          return '<article class="card mp-card mini-card" data-bl="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptBl')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.blFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-bl-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openBlById(id){
        var p = blList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'bl');
      }
      blGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-bl]');
        if(card) openBlById(card.getAttribute('data-bl'));
      });
      blGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-bl]');
        if(card){ e.preventDefault(); openBlById(card.getAttribute('data-bl')); }
      });
      /* Koleksi Website SaaS: galeri 20 desain */
      var ssGrid = document.getElementById('ssGrid');
      function ssList(){
        return SSDESIGNS[LANG].slice();
      }
      function renderSs(){
        var L = t();
        ssGrid.innerHTML = ssList().map(function(p, i){
          var title = designTitle(p, 'ptSs', i);
          return '<article class="card mp-card mini-card" data-ss="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptSs')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.ssFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-ss-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openSsById(id){
        var p = ssList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'ss');
      }
      ssGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-ss]');
        if(card) openSsById(card.getAttribute('data-ss'));
      });
      ssGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-ss]');
        if(card){ e.preventDefault(); openSsById(card.getAttribute('data-ss')); }
      });
      /* Koleksi Website Travel: galeri 20 desain */
      var tvGrid = document.getElementById('tvGrid');
      function tvList(){
        return TVDESIGNS[LANG].slice();
      }
      function renderTv(){
        var L = t();
        tvGrid.innerHTML = tvList().map(function(p, i){
          var title = designTitle(p, 'ptTv', i);
          return '<article class="card mp-card mini-card" data-tv="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptTv')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.tvFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-tv-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openTvById(id){
        var p = tvList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'tv');
      }
      tvGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-tv]');
        if(card) openTvById(card.getAttribute('data-tv'));
      });
      tvGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-tv]');
        if(card){ e.preventDefault(); openTvById(card.getAttribute('data-tv')); }
      });
      /* Koleksi Website Kursus: galeri 20 desain */
      var edGrid = document.getElementById('edGrid');
      function edList(){
        return EDDESIGNS[LANG].slice();
      }
      function renderEd(){
        var L = t();
        edGrid.innerHTML = edList().map(function(p, i){
          var title = designTitle(p, 'ptEd', i);
          return '<article class="card mp-card mini-card" data-ed="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptEd')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.edFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-ed-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openEdById(id){
        var p = edList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'ed');
      }
      edGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-ed]');
        if(card) openEdById(card.getAttribute('data-ed'));
      });
      edGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-ed]');
        if(card){ e.preventDefault(); openEdById(card.getAttribute('data-ed')); }
      });
      /* Koleksi Website Berita: galeri 20 desain */
      var nwGrid = document.getElementById('nwGrid');
      function nwList(){
        return NWDESIGNS[LANG].slice();
      }
      function renderNw(){
        var L = t();
        nwGrid.innerHTML = nwList().map(function(p, i){
          var title = designTitle(p, 'ptNw', i);
          return '<article class="card mp-card mini-card" data-nw="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptNw')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.nwFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-nw-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openNwById(id){
        var p = nwList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'nw');
      }
      nwGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-nw]');
        if(card) openNwById(card.getAttribute('data-nw'));
      });
      nwGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-nw]');
        if(card){ e.preventDefault(); openNwById(card.getAttribute('data-nw')); }
      });
      /* Koleksi Website Agensi: galeri 20 desain */
      var agGrid = document.getElementById('agGrid');
      function agList(){
        return AGDESIGNS[LANG].slice();
      }
      function renderAg(){
        var L = t();
        agGrid.innerHTML = agList().map(function(p, i){
          var title = designTitle(p, 'ptAg', i);
          return '<article class="card mp-card mini-card" data-ag="'+p.id+'" tabindex="0" role="button" aria-label="'+esc(title)+'">'
            + galleryMock(p, i+1, 'ptAg')
            + '<div class="card-body mini-body"><span class="qa-badge">'+esc(L.qaBadge)+'</span>'
            + '<h3 class="mini-title">'+esc(title)+'</h3><span class="mp-niche">'+esc(L.egLabel)+': '+esc(p.name)+' · '+esc(p.niche || L.agFirstNiche)+'</span>'
            + '<p class="card-sub">'+esc(L.cardSub)+'</p><div class="card-foot"><span class="price">'+esc(p.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-ag-open="'+p.id+'">'+esc(L.detailBtn)+'</button></div></div></article>';
        }).join('');
      }
      function openAgById(id){
        var p = agList().find(function(x){ return x.id===id; });
        if(p) openModal(p, 'ag');
      }
      agGrid.addEventListener('click', function(e){
        var card = e.target.closest('[data-ag]');
        if(card) openAgById(card.getAttribute('data-ag'));
      });
      agGrid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var card = e.target.closest('[data-ag]');
        if(card){ e.preventDefault(); openAgById(card.getAttribute('data-ag')); }
      });
      var chips = document.querySelectorAll('#chips .chip');
      function applyFilter(){
        var active = document.querySelector('#chips .chip[aria-pressed="true"]');
        var f = active ? active.getAttribute('data-filter') : 'semua';
        grid.querySelectorAll('.card').forEach(function(card){
          card.style.display = (f==='semua' || card.getAttribute('data-cat')===f) ? '' : 'none';
        });
      }
      chips.forEach(function(chip){
        chip.addEventListener('click', function(){
          chips.forEach(function(c){ c.setAttribute('aria-pressed','false'); });
          chip.setAttribute('aria-pressed','true');
          applyFilter();
        });
      });

      /* ---------- Modal ---------- */
      var overlay = document.getElementById('overlay');
      var modalContent = document.getElementById('modalContent');
      var current = null;
      function collList(kind){
        return kind==='cp' ? cpList() : kind==='lp' ? lpList() : kind==='fs' ? fsList() : kind==='rt' ? rtList() : kind==='cl' ? clList() : kind==='pr' ? prList() : kind==='pf' ? pfList() : kind==='di' ? diList() : kind==='db' ? dbList() : kind==='bl' ? blList() : kind==='ss' ? ssList() : kind==='tv' ? tvList() : kind==='ed' ? edList() : kind==='nw' ? nwList() : kind==='ag' ? agList() : mpList();
      }
      function openModal(p, kind){
        var L = t();
        current = p;
        var vers = p.versions.map(function(v,i){
          return '<button class="ver" data-ver="'+i+'" aria-pressed="'+(i===0)+'"><span class="dots">'
            + v.c.map(function(col){ return '<i style="background:'+safeColor(col)+'"></i>'; }).join('') + '</span>'+esc(v.n)+'</button>';
        }).join('');
        var mockHtml = kind ? galleryMock(p, collList(kind).indexOf(p)+1, KINDPT[kind], true)
          : '<div class="mock"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span></div>' + mockInner(p) + '</div>';
        var catFallback = kind==='cp' ? 'Company Profile' : kind==='lp' ? 'Landing Page' : kind==='fs' ? 'Fashion Store' : kind==='rt' ? 'Restaurant' : kind==='cl' ? 'Clinic' : kind==='pr' ? 'Property' : kind==='pf' ? 'Portfolio' : kind==='di' ? 'Digital Invitation' : kind==='db' ? 'Dashboard' : kind==='bl' ? 'Blog' : kind==='ss' ? 'SaaS dan Startup' : kind==='tv' ? 'Travel dan Hotel' : kind==='ed' ? 'Education dan Kursus Online' : kind==='nw' ? 'Berita dan Majalah' : kind==='ag' ? 'Agensi Kreatif dan Digital' : 'Marketplace';
        var structHtml = kind==='mp' ? mpStructureHtml() : kind==='cp' ? cpStructureHtml() : kind==='lp' ? lpStructureHtml() : kind==='fs' ? fsStructureHtml() : kind==='rt' ? rtStructureHtml() : kind==='cl' ? clStructureHtml() : kind==='pr' ? prStructureHtml() : kind==='pf' ? pfStructureHtml() : kind==='di' ? diStructureHtml() : kind==='db' ? dbStructureHtml() : kind==='bl' ? blStructureHtml() : kind==='ss' ? ssStructureHtml() : kind==='tv' ? tvStructureHtml() : kind==='ed' ? edStructureHtml() : kind==='nw' ? nwStructureHtml() : kind==='ag' ? agStructureHtml()
          : ((STRUCTURE[LANG] && STRUCTURE[LANG][p.id]) ? '<p class="ver-label">'+esc(L.detailStructure)+'</p><ul>'
          + STRUCTURE[LANG][p.id].map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul>' : '');
        var catText = (kind && L[KINDPT[kind]]) || L[PTKEY[p.id]] || p.catLabel || catFallback;
        var dTitle = kind ? designTitle(p, KINDPT[kind], collList(kind).indexOf(p)) : p.name;
        var structClean = structHtml.replace(/^<p class="ver-label">.*?<\/p>/, '');
        modalContent.innerHTML = mockHtml
          + '<div class="modal-body"><span class="file-badge" style="margin-bottom:10px">'+esc(L.fileBadge)+'</span><span class="qa-badge" style="margin-left:8px">'+esc(L.qaBadge)+'</span><br /><span class="card-cat">'+esc(catText)+esc(L.detailCatSuffix)+'</span>'
          + '<h3 id="modalTitle">'+esc(dTitle)+'</h3>' + (kind ? '<p class="mp-niche" style="margin:0 0 10px">'+esc(L.egLabel)+': '+esc(p.name)+(p.niche ? ' · '+esc(p.niche) : '')+'</p>' : '')
          + '<p class="price" style="margin:0 0 12px"><small>'+esc(L.detailPriceLabel)+'</small>'+esc(p.price)+'</p>'
          + '<p>'+esc(p.desc)+'</p>'
          + ((p.includes && p.includes.length) ? '<div class="points-block"><p class="ver-label">'+esc(L.pointsTitle)+'</p><ul>'
            + p.includes.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div>' : '')
          + '<p class="ver-label">'+esc(L.detailVersions)+'</p><div class="vers">'+vers+'</div>'
          + '<p class="ver-note" id="verNote">'+esc(p.versions[0].note)+'</p>'
          + '<button class="btn btn-line modal-order-top" id="modalPreview">'+esc(L.previewBtn)+'</button>'
          + '<button class="btn btn-brass modal-order-top" id="modalPickTop">'+esc(L.orderBtn)+'</button>'
          + '<div class="pack-block"><p class="ver-label">'+esc(L.packTitle)+'</p><ul>'
          + L.packItems.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div>'
          + '<details class="modal-acc"><summary>'+esc(L.detailStructure)+'</summary><div class="acc-in">' + structClean + '</div></details>'
          + '<div class="modal-testi"><p class="ver-label">'+esc(L.modalTestiTitle)+'</p><p>'+esc(L.modalTestiNote)+'</p></div>'
          + L.modalFaq.map(function(f){ return '<details class="modal-acc"><summary>'+esc(f.q)+'</summary><div class="acc-in"><p>'+esc(f.a)+'</p></div></details>'; }).join('')
          + '</div>'
          + '<div class="modal-foot"><span class="price"><small>'+esc(L.detailPriceLabel)+'</small>'+esc(p.price)+'</span>'
          + '<button class="btn btn-brass" id="modalPick">'+esc(L.orderBtn)+'</button></div>'
          + '<div class="modal-sticky"><div class="ms-info"><strong>'+esc(p.name)+'</strong><span class="price">'+esc(p.price)+'</span></div>'
          + '<button class="btn btn-brass" id="modalPickSticky">'+esc(L.orderBtn)+'</button></div>';
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        var modalMock = modalContent.querySelector('.mock');
        if(modalMock){
          modalMock.classList.add('mock-click');
          modalMock.setAttribute('role','button'); modalMock.setAttribute('tabindex','0');
          modalMock.setAttribute('aria-label', L.previewBtn);
          var mmv = modalMock.querySelector('.mock-view');
          if(mmv){ var mh = document.createElement('span'); mh.className = 'mock-tap'; mh.textContent = L.tapImgHint; modalMock.appendChild(mh); }
          modalMock.addEventListener('click', function(){ openPreview(p, kind); });
          modalMock.addEventListener('keydown', function(e){ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); openPreview(p, kind); } });
        }
        var pvBtn = document.getElementById('modalPreview');
        if(pvBtn) pvBtn.addEventListener('click', function(){ openPreview(p, kind); });
        modalContent.querySelectorAll('.ver').forEach(function(btn){
          btn.addEventListener('click', function(){
            modalContent.querySelectorAll('.ver').forEach(function(b){ b.setAttribute('aria-pressed','false'); });
            btn.setAttribute('aria-pressed','true');
            var v = p.versions[parseInt(btn.getAttribute('data-ver'),10)];
            document.getElementById('verNote').textContent = v.note;
            document.getElementById('modalPick').textContent = L.orderPrefix + v.n;
            var topBtn = document.getElementById('modalPickTop');
            if(topBtn) topBtn.textContent = L.orderPrefix + v.n;
            var stickyBtn = document.getElementById('modalPickSticky');
            if(stickyBtn) stickyBtn.textContent = L.orderPrefix + v.n;
            current.pickedVersion = v.n;
          });
        });
        function doPick(){
          var label = L.templatePrefix + p.name + ' (' + (current.pickedVersion || p.versions[0].n) + ')';
          pickProduct(label);
          closeModal();
        }
        document.getElementById('modalPick').addEventListener('click', doPick);
        document.getElementById('modalPickTop').addEventListener('click', doPick);
        document.getElementById('modalPickSticky').addEventListener('click', doPick);
      }
      function closeModal(){ overlay.classList.remove('open'); document.body.style.overflow=''; }
      document.getElementById('modalClose').addEventListener('click', closeModal);
      overlay.addEventListener('click', function(e){ if(e.target===overlay) closeModal(); });
      grid.addEventListener('click', function(e){
        var btn = e.target.closest('[data-detail]');
        if(!btn) return;
        var p = prods().find(function(x){ return x.id===btn.getAttribute('data-detail'); });
        if(p) openModal(p);
      });
      grid.addEventListener('keydown', function(e){
        if(e.key!=='Enter' && e.key!==' ') return;
        var el = e.target.closest('[data-detail]');
        if(!el) return;
        e.preventDefault();
        var p = prods().find(function(x){ return x.id===el.getAttribute('data-detail'); });
        if(p) openModal(p);
      });

      /* ---------- Pratinjau penuh: tampilan besar + isi di dalam desain ---------- */
      var previewOverlay = document.getElementById('previewOverlay');
      var previewContent = document.getElementById('previewContent');
      function structFor(kind, p){
        var html = kind==='mp' ? mpStructureHtml() : kind==='cp' ? cpStructureHtml() : kind==='lp' ? lpStructureHtml() : kind==='fs' ? fsStructureHtml() : kind==='rt' ? rtStructureHtml() : kind==='cl' ? clStructureHtml() : kind==='pr' ? prStructureHtml() : kind==='pf' ? pfStructureHtml() : kind==='di' ? diStructureHtml() : kind==='db' ? dbStructureHtml() : kind==='bl' ? blStructureHtml() : kind==='ss' ? ssStructureHtml() : kind==='tv' ? tvStructureHtml() : kind==='ed' ? edStructureHtml() : kind==='nw' ? nwStructureHtml() : kind==='ag' ? agStructureHtml() : '';
        if(html) return html.replace(/^<p class="ver-label">.*?<\/p>/, '');
        if(typeof STRUCTURE !== 'undefined' && STRUCTURE[LANG] && STRUCTURE[LANG][p.id]){
          return '<ul>' + STRUCTURE[LANG][p.id].map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul>';
        }
        return '';
      }
      function fullSiteInner(p, kind){
        var L = t();
        var v = (p.versions && p.versions[0]) ? p.versions[0] : { c:['#1D1912','#C9AE6E','#EFE8D8'] };
        var C = [safeColor(v.c[0]), safeColor(v.c[1]), safeColor(v.c[2])];
        var c0 = C[0], c1 = C[1], c2 = C[2];
        kind = kind || SVKIND[p.id] || 'mp';
        var nav = (L.svNav && L.svNav.length) ? L.svNav : ['Beranda','Produk','Tentang','Kontak'];
        var cta = L.svCta || 'Mulai Sekarang';
        var feats = (p.includes || []);
        var cardBg = 'color-mix(in srgb, ' + c2 + ' 13%, ' + c0 + ')';
        var cardBd = '1px solid color-mix(in srgb, ' + c2 + ' 34%, ' + c0 + ')';
        function cards(list){
          return '<div class="sv-row">' + list.map(function(f){ return '<span class="sv-card" style="background:'+cardBg+';border:'+cardBd+'"><b>✓ '+esc(f)+'</b></span>'; }).join('') + '</div>';
        }
        var search = (L.svSearch && L.svSearch[kind]) || '';
        var h = svHash(p.id + '|' + p.name);
        var rate = (4.6 + (h % 4) / 10).toFixed(1); if(LANG !== 'en') rate = rate.replace('.', ',');
        var imgHtml = p.img ? '<div class="sv-img"><img src="'+esc(p.img)+'" alt="'+esc(p.alt)+'" loading="lazy" /><span class="sv-img-badge">★ '+rate+' · '+esc(p.niche || p.catLabel || '')+'</span></div>' : '';
        return '<div class="pv-site" style="background:'+c0+';color:'+c2+'">'
          + '<div class="sv-nav"><span class="sv-brand"><i style="background:'+c1+'"></i><span class="sv-brand-t">'+esc(p.name)+'</span></span>'
          + '<span class="sv-links">'+nav.slice(-3).map(function(x){ return '<span>'+esc(x)+'</span>'; }).join('')+'</span>'
          + '<span class="sv-cta" style="background:'+c1+';color:'+c0+'">'+esc(cta)+'</span></div>'
          + (search ? '<div class="sv-search" style="background:color-mix(in srgb, '+c2+' 12%, '+c0+');border:1px solid color-mix(in srgb, '+c2+' 32%, '+c0+')">'+esc(search)+'</div>' : '')
          + '<div class="sv-hero"'+(p.img ? '' : ' style="grid-template-columns:1fr"')+'><div class="sv-txt"><span class="sv-kick" style="color:'+c1+'">'+esc(p.niche || p.catLabel || '')+'</span>'
          + '<b class="sv-h">'+esc(p.name)+'</b>'
          + '<span class="sv-sub">'+esc(p.desc)+'</span>'
          + '<span class="sv-btn" style="background:'+c2+';color:'+c0+'">'+esc(cta)+'</span></div>'
          + imgHtml + '</div>'
          + svStrip(p, kind, C, true)
          + (feats.length ? '<p class="pv-sec-h">'+esc(L.pointsTitle)+'</p>' + cards(feats.slice(0,3)) : '')
          + (feats.length > 3 ? cards(feats.slice(3,6)) : '')
          + ((p.versions && p.versions.length > 1) ? '<p class="pv-sec-h">'+esc(L.detailVersions)+'</p><div class="sv-row">'
            + p.versions.map(function(vv){ return '<span class="sv-card" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(vv.n)+'</b></span>'; }).join('') + '</div>' : '')
          + '<div class="pv-band" style="background:'+cardBg+';border:'+cardBd+'"><b>'+esc(p.price)+'</b><span class="sv-btn" style="background:'+c1+';color:'+c0+';margin-top:0">'+esc(cta)+'</span></div>'
          + '<div class="pv-foot-row"><span>'+esc(p.name)+'</span><span>'+nav.map(function(x){ return esc(x); }).join(' · ')+'</span></div>'
          + '</div>';
      }
      /* ---------- Peta slide: struktur lengkap per kategori ---------- */
      var PVGROUPS = {
        mp:[['mpBuyerTitle','structBuyer','front'],['mpSellerTitle','structSeller','panel'],['mpAdminTitle','structAdmin','panel']],
        cp:[['cpPublicTitle','structCpPublic','front'],['cpAdminTitle','structCpAdmin','panel']],
        lp:[['lpFlowTitle','structLpFlow','front'],['lpPanelTitle','structLpPanel','panel']],
        fs:[['fsFrontTitle','structFsFront','front'],['fsAdminTitle','structFsAdmin','panel']],
        rt:[['rtFrontTitle','structRtFront','front'],['rtAdminTitle','structRtAdmin','panel']],
        cl:[['clFrontTitle','structClFront','front'],['clAdminTitle','structClAdmin','panel']],
        pr:[['prFrontTitle','structPrFront','front'],['prAdminTitle','structPrAdmin','panel'],['prAgentTitle','structPrAgent','panel'],['prOwnerTitle','structPrOwner','panel'],['prBuyerTitle','structPrBuyer','panel']],
        pf:[['pfFrontTitle','structPfFront','front'],['pfAdminTitle','structPfAdmin','panel']],
        di:[['diFrontTitle','structDiFront','front'],['diAdminTitle','structDiAdmin','panel']],
        db:[['dbShellTitle','structDbShell','panel'],['dbDataTitle','structDbData','panel'],['dbSystemTitle','structDbSystem','panel'],['dbAuthTitle','structDbAuth','panel']],
        bl:[['blFrontTitle','structBlFront','front'],['blAdminTitle','structBlAdmin','panel']],
        ss:[['ssPagesTitle','structSsPages','front'],['ssDashTitle','structSsDash','panel'],['ssPanelTitle','structSsPanel','panel']],
        tv:[['tvFrontTitle','structTvFront','front'],['tvCustTitle','structTvCust','front'],['tvPanelTitle','structTvPanel','panel']],
        ed:[['edCatalogTitle','structEdCatalog','front'],['edTeacherTitle','structEdTeacher','front'],['edPanelTitle','structEdPanel','panel']],
        nw:[['nwHeadTitle','structNwHead','front'],['nwSectionTitle','structNwSection','front'],['nwPanelTitle','structNwPanel','panel']],
        ag:[['agCaseTitle','structAgCase','front'],['agPackTitle','structAgPack','front'],['agPanelTitle','structAgPanel','panel']]
      };
      var PVIDKIND = { marketplace:'mp', company:'cp', landing:'lp', fashion:'fs', resto:'rt', klinik:'cl', properti:'pr', portofolio:'pf', wedding:'di', dashboard:'db', blog:'bl', saas:'ss', travel:'tv', education:'ed', news:'nw', agency:'ag' };
      function pvColors(p){
        var v = (p.versions && p.versions[0]) ? p.versions[0] : { c:['#1D1912','#C9AE6E','#EFE8D8'] };
        return [safeColor(v.c[0]), safeColor(v.c[1]), safeColor(v.c[2])];
      }
      function pvSplit(item){
        var s = String(item);
        var cut = -1;
        ['(', ':', '—'].forEach(function(ch){ var i = s.indexOf(ch); if(i > 1 && (cut < 0 || i < cut)) cut = i; });
        if(cut < 0) return { name:s.trim(), detail:'' };
        var name = s.slice(0, cut).trim();
        var detail = s.slice(cut).replace(/^\(/, '').replace(/\)\s*$/, '').replace(/^:\s*/, '').replace(/^—\s*/, '').trim();
        if(name.length < 2) return { name:s.trim(), detail:'' };
        return { name:name, detail:detail };
      }
      function pvSlug(name){
        return String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'halaman';
      }
      function pvFrame(url, inner){
        return '<div class="pv-frame"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(url)+'</span></div>' + inner + '</div>';
      }
      function pvPageMock(p, C, item, imgs, seed){
        var L = t();
        var nav = (L.svNav && L.svNav.length) ? L.svNav : ['Beranda','Produk','Tentang','Kontak'];
        var cta = L.svCta || 'Mulai Sekarang';
        var low = (item.name + ' ' + item.detail).toLowerCase();
        var body = '';
        var cardBg2 = 'color-mix(in srgb, ' + C[2] + ' 13%, ' + C[0] + ')';
        var cardBd2 = '1px solid color-mix(in srgb, ' + C[2] + ' 34%, ' + C[0] + ')';
        if(/detail|galeri|gallery|profil|profile/.test(low) && p.img){
          body = '<div class="pg-split"><div class="sv-img"><img src="'+esc(p.img)+'" alt="'+esc(p.alt || '')+'" loading="lazy" /></div>'
            + '<div class="pg-textcol"><p class="pg-text">'+esc(p.desc)+'</p>'
            + ((p.includes && p.includes.length) ? '<ul class="pg-points">' + p.includes.slice(0, 3).map(function(f){ return '<li>✓ '+esc(f)+'</li>'; }).join('') + '</ul>' : '')
            + '<span class="sv-btn" style="background:'+C[1]+';color:'+C[0]+'">'+esc(cta)+'</span></div></div>';
        } else if(/keranjang|cart|checkout|booking|reservasi|reservation|formulir|form|rsvp|pendaftaran|enroll|janji|appointment|kontak|contact|brief/.test(low)){
          body = '<div class="pg-form">'
            + '<span class="pg-field" style="background:'+cardBg2+';border:'+cardBd2+'">'+esc(item.name)+'</span>'
            + '<span class="pg-field" style="background:'+cardBg2+';border:'+cardBd2+'">'+esc(p.niche || p.catLabel || item.name)+'</span>'
            + '<span class="pg-field" style="background:'+cardBg2+';border:'+cardBd2+'">'+esc(item.detail ? item.detail.split(',')[0] : cta)+'</span></div>'
            + '<span class="sv-btn" style="background:'+C[1]+';color:'+C[0]+'">'+esc(cta)+'</span>';
        } else if(/kategori|category|pencarian|search|listing|katalog|catalog|indeks|index|daftar|list|arsip|archive|hasil|results|karya|works|artikel|article|berita|news|properti|properties|paket|package|layanan|service|menu/.test(low) && imgs.length){
          body = '<div class="pg-tiles">' + imgs.slice(0, 4).map(function(im, i){
            return '<span class="pg-tile" style="background:'+cardBg2+';border:'+cardBd2+'"><img src="'+esc(smSrc(im.img))+'" alt="'+esc(im.alt || '')+'" loading="lazy" /><b>'+esc(im.name)+'</b></span>';
          }).join('') + '</div>';
        } else {
          var feats = (p.includes || []).slice(seed % 3, (seed % 3) + 3);
          if(feats.length < 2) feats = (p.includes || []).slice(0, 3);
          body = '<p class="pg-text">'+esc(p.desc)+'</p>'
            + (feats.length ? '<div class="pg-cards">' + feats.map(function(f){ return '<span class="sv-card" style="background:'+cardBg2+';border:'+cardBd2+'"><b>✓ '+esc(f)+'</b></span>'; }).join('') + '</div>' : '');
        }
        return '<div class="pg" style="background:'+C[0]+';color:'+C[2]+'">'
          + '<div class="sv-nav"><span class="sv-brand"><i style="background:'+C[1]+'"></i>'+esc(p.name)+'</span>'
          + '<span class="sv-links">'+nav.map(function(x){ return '<span>'+esc(x)+'</span>'; }).join('')+'</span>'
          + '<span class="sv-cta" style="background:'+C[1]+';color:'+C[0]+'">'+esc(cta)+'</span></div>'
          + '<div><div class="pg-h">'+esc(item.name)+'</div>'
          + (item.detail ? '<div class="pg-sub">'+esc(item.detail)+'</div>' : '') + '</div>'
          + body + '</div>';
      }
      function pvPanelMock(p, C, groupTitle, items){
        var L = t();
        var sts = L.pvStatus || ['Aktif','Selesai','Menunggu'];
        var menu = items.map(function(it, i){
          var sp = pvSplit(it);
          return '<span class="pn-mi'+(i===0 ? ' on' : '')+'"'+(i===0 ? ' style="background:'+C[1]+';color:'+C[0]+'"' : '')+'>'+esc(sp.name)+'</span>';
        }).join('');
        var rows = items.map(function(it, i){
          var sp = pvSplit(it);
          return '<div class="pn-row" style="border-bottom:1px dashed '+C[2]+'30"><span>'+esc(sp.name)+'</span><span class="pn-chip" style="background:'+C[1]+'26;color:'+C[2]+'">'+esc(sts[i % sts.length])+'</span></div>';
        }).join('');
        var bars = [38, 55, 44, 70, 62, 88, 76].map(function(h, i){
          return '<i style="height:'+h+'%;background:'+(i % 2 ? C[1] : C[2]+'59')+'"></i>';
        }).join('');
        return '<div class="pn" style="background:'+C[0]+';color:'+C[2]+'">'
          + '<div class="pn-side" style="background:'+C[2]+'0D;border-right:1px solid '+C[2]+'24"><span class="pn-brand"><i style="background:'+C[1]+'"></i>'+esc(p.name)+'</span>' + menu + '</div>'
          + '<div class="pn-main"><div class="pn-h">'+esc(groupTitle)+'</div>'
          + '<div class="pn-kpis"><span class="pn-kpi" style="background:'+C[2]+'14;border:1px solid '+C[2]+'30"><b>1.284</b><span>'+esc(L.dashK1)+'</span></span>'
          + '<span class="pn-kpi" style="background:'+C[2]+'14;border:1px solid '+C[2]+'30"><b>$86K</b><span>'+esc(L.dashK2)+'</span></span>'
          + '<span class="pn-kpi" style="background:'+C[2]+'14;border:1px solid '+C[2]+'30"><b>312</b><span>'+esc(L.dashK3)+'</span></span></div>'
          + '<div class="pn-chart" style="background:'+C[2]+'0D;border:1px solid '+C[2]+'24">' + bars + '</div>'
          + '<div>' + rows + '</div></div></div>';
      }
      function pvSamplesMock(p, C, kind, sibImgs){
        var L = t();
        var names = (L.pvSamplesData && L.pvSamplesData[kind]) || [];
        var imgs = [];
        if(p.img) imgs.push({ img:p.img, alt:p.alt });
        sibImgs.forEach(function(s){ if(s.img && s.img !== p.img) imgs.push(s); });
        if(!names.length || !imgs.length) return '';
        var tiles = names.map(function(nm, i){
          var im = imgs[i % imgs.length];
          return '<span class="pg-tile" style="background:color-mix(in srgb, '+C[2]+' 13%, '+C[0]+');border:1px solid color-mix(in srgb, '+C[2]+' 34%, '+C[0]+')"><img src="'+esc(smSrc(im.img))+'" alt="'+esc(im.alt || '')+'" loading="lazy" /><b>'+esc(nm)+'</b></span>';
        }).join('');
        return '<div class="pg" style="background:'+C[0]+';color:'+C[2]+'">'
          + '<div class="sv-nav"><span class="sv-brand"><i style="background:'+C[1]+'"></i>'+esc(p.name)+'</span>'
          + '<span class="sv-links"><span>'+esc(L.pvSamples)+'</span></span></div>'
          + '<div class="pg-h">'+esc(L.pvSamples)+'</div>'
          + '<div class="pg-tiles">' + tiles + '</div></div>';
      }
      function pvAdvMock(p, C){
        var L = t();
        var feats = (p.includes || []);
        var bgA = 'color-mix(in srgb, ' + C[2] + ' 13%, ' + C[0] + ')';
        var bdA = '1px solid color-mix(in srgb, ' + C[2] + ' 34%, ' + C[0] + ')';
        var cards = feats.map(function(f){ return '<span class="sv-card" style="background:'+bgA+';border:'+bdA+'"><b>✓ '+esc(f)+'</b></span>'; }).join('');
        var vers = (p.versions && p.versions.length > 1)
          ? '<div class="sv-row">' + p.versions.map(function(vv){ return '<span class="sv-card" style="background:'+bgA+';border:'+bdA+'"><b>'+esc(vv.n)+'</b></span>'; }).join('') + '</div>' : '';
        return '<div class="pg" style="background:'+C[0]+';color:'+C[2]+'">'
          + '<div class="sv-nav"><span class="sv-brand"><i style="background:'+C[1]+'"></i>'+esc(p.name)+'</span>'
          + '<span class="sv-links"><span>'+esc(L.pointsTitle)+'</span></span></div>'
          + '<div class="pg-h">'+esc(L.pointsTitle)+'</div>'
          + (cards ? '<div class="pg-cards">' + cards + '</div>' : '')
          + vers
          + '<div class="pv-band" style="background:'+bgA+';border:'+bdA+'"><b>'+esc(p.price)+'</b><span class="sv-btn" style="background:'+C[1]+';color:'+C[0]+';margin-top:0">'+esc(L.svCta || 'Mulai Sekarang')+'</span></div>'
          + '</div>';
      }
      function openPreview(p, kind){
        var L = t();
        kind = kind || null;
        var ek = kind || PVIDKIND[p.id] || null;
        var title = kind ? designTitle(p, KINDPT[kind], collList(kind).indexOf(p)) : p.name;
        var catText = (kind && L[KINDPT[kind]]) || L[PTKEY[p.id]] || p.catLabel || '';
        var struct = structFor(kind, p);
        var C = pvColors(p);
        var sibs = ek ? collList(ek) : [];
        var sibImgs = sibs.filter(function(s){ return s && s.img; }).map(function(s){ return { img:s.img, alt:s.alt, name:s.name }; });
        var slides = [];
        slides.push({ label:L.pvHome, tag:L.pvTagPage, html: fullSiteInner(p, ek) });
        var groups = ek ? (PVGROUPS[ek] || []) : [];
        if(groups.length){
          groups.forEach(function(g){
            var gTitle = L[g[0]] || '';
            var items = L[g[1]] || [];
            if(!items.length) return;
            if(g[2] === 'panel'){
              slides.push({ label:gTitle, tag:L.pvTagPanel, group:gTitle, html: pvFrame(p.url + '/panel', pvPanelMock(p, C, gTitle, items)) });
            } else {
              items.forEach(function(it, ii){
                var sp = pvSplit(it);
                slides.push({ label:sp.name, tag:L.pvTagPage, group:gTitle, html: pvFrame(p.url + '/' + pvSlug(sp.name), pvPageMock(p, C, sp, sibImgs, ii)) });
              });
            }
          });
        } else if(typeof STRUCTURE !== 'undefined' && STRUCTURE[LANG] && STRUCTURE[LANG][p.id]){
          STRUCTURE[LANG][p.id].forEach(function(it, ii){
            var sp = pvSplit(it);
            slides.push({ label:sp.name, tag:L.pvTagPage, group:L.detailStructure, html: pvFrame(p.url + '/' + pvSlug(sp.name), pvPageMock(p, C, sp, sibImgs, ii)) });
          });
        }
        var smp = pvSamplesMock(p, C, ek, sibImgs);
        if(smp) slides.push({ label:L.pvSamples, tag:L.pvTagSample, html: pvFrame(p.url, smp) });
        if(p.includes && p.includes.length) slides.push({ label:L.pointsTitle, tag:L.pvTagAdv, html: pvFrame(p.url, pvAdvMock(p, C)) });
        var deck = '<div class="pv-deck"><div class="pv-map"><h4>'+esc(L.pvMapTitle)+'</h4><p>'+esc(L.pvMapNote)+'</p><div class="pv-chips">'
          + slides.map(function(s, i){ return '<button type="button" class="pv-chip" data-pv-go="pvS'+i+'">'+(i + 1)+' · '+esc(s.label)+'</button>'; }).join('')
          + '</div></div>';
        var lastGroup = null;
        slides.forEach(function(s, i){
          if(s.group && s.group !== lastGroup){ deck += '<div class="pv-div"><b>'+esc(s.group)+'</b></div>'; lastGroup = s.group; }
          deck += '<section class="pv-slide" id="pvS'+i+'"><div class="pv-slide-head"><span class="pv-num">'+esc(L.pvSlide)+' '+(i + 1)+' / '+slides.length+'</span><strong>'+esc(s.label)+'</strong><span class="pv-tag">'+esc(s.tag)+'</span></div>'
            + (i === 0
              ? '<div class="pv-frame"><div class="mock-bar"><i></i><i></i><i></i><span class="mock-url">'+esc(p.url)+'</span><span class="mock-num">'+esc(L.pvTitle)+'</span></div><div class="pv-view">'+s.html+'</div></div>'
              : s.html)
            + '</section>';
        });
        deck += '</div>';
        previewContent.innerHTML = deck
          + '<div class="modal-body"><span class="file-badge" style="margin-bottom:10px">'+esc(L.fileBadge)+'</span><span class="qa-badge" style="margin-left:8px">'+esc(L.qaBadge)+'</span><br /><span class="card-cat">'+esc(catText)+'</span>'
          + '<h3 id="pvTitle">'+esc(title)+'</h3>'
          + (kind ? '<p class="mp-niche" style="margin:0 0 10px">'+esc(L.egLabel)+': '+esc(p.name)+(p.niche ? ' · '+esc(p.niche) : '')+'</p>' : '')
          + '<p>'+esc(p.desc)+'</p>'
          + (p.img ? '<p class="ver-label">'+esc(L.pvPhotoTitle)+'</p><div class="pv-photo" style="margin:0 0 18px"><img src="'+esc(p.img)+'" alt="'+esc(p.alt)+'" loading="lazy" /></div>' : '')
          + '<div class="pv-cols"><div>'
          + ((p.includes && p.includes.length) ? '<div class="points-block"><p class="ver-label">'+esc(L.pointsTitle)+'</p><ul>'
            + p.includes.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div>' : '')
          + '</div><div>'
          + (struct ? '<p class="ver-label">'+esc(L.detailStructure)+'</p>' + struct : '')
          + '<div class="pack-block"><p class="ver-label">'+esc(L.packTitle)+'</p><ul>'
          + L.packItems.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div>'
          + '</div></div></div>'
          + '<div class="pv-foot"><span class="price"><small>'+esc(L.detailPriceLabel)+'</small>'+esc(p.price)+'</span>'
          + '<button class="btn btn-brass" id="pvPick">'+esc(L.orderBtn)+'</button></div>';
        previewOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        var sheet = previewOverlay.querySelector('.pv-sheet');
        if(sheet) sheet.scrollTop = 0;
        previewContent.querySelectorAll('[data-pv-go]').forEach(function(chip){
          chip.addEventListener('click', function(){
            var target = document.getElementById(chip.getAttribute('data-pv-go'));
            if(target) target.scrollIntoView({ block:'start', behavior:'smooth' });
          });
        });
        document.getElementById('pvPick').addEventListener('click', function(){
          var ver = (current && current.id===p.id && current.pickedVersion) ? current.pickedVersion : p.versions[0].n;
          var label = L.templatePrefix + p.name + ' (' + ver + ')';
          closePreview(); closeModal(); pickProduct(label);
        });
      }
      function openPreviewDp(d){
        var L = t();
        previewContent.innerHTML =
            '<div style="padding:14px 14px 0"><div class="pv-photo"><img src="'+esc(d.img)+'" alt="'+esc(d.alt)+'" /></div></div>'
          + '<div class="modal-body"><span class="card-cat">'+esc(d.cat)+'</span>'
          + '<h3 id="pvTitle">'+esc(d.name)+'</h3><p>'+esc(d.desc)+'</p>'
          + '<div class="points-block"><p class="ver-label">'+esc(L.pointsTitle)+'</p><ul>'
          + d.feats.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('') + '</ul></div></div>'
          + '<div class="pv-foot"><span class="price"><small>'+esc(L.samplePrice)+'</small>'+esc(d.price)+'</span>'
          + '<button class="btn btn-brass" id="pvPick">'+esc(d.btn)+'</button></div>';
        previewOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        var sheet = previewOverlay.querySelector('.pv-sheet');
        if(sheet) sheet.scrollTop = 0;
        document.getElementById('pvPick').addEventListener('click', function(){ closePreview(); pickProduct(d.pick); });
      }
      function closePreview(){
        previewOverlay.classList.remove('open');
        if(!overlay.classList.contains('open')) document.body.style.overflow = '';
      }
      document.getElementById('previewClose').addEventListener('click', closePreview);
      previewOverlay.addEventListener('click', function(e){ if(e.target===previewOverlay) closePreview(); });
      document.getElementById('dpGrid').addEventListener('click', function(e){
        if(e.target.closest('button')) return;
        var art = e.target.closest('[data-dp]');
        if(!art) return;
        var d = t().dpItems[parseInt(art.getAttribute('data-dp'), 10)];
        if(d) openPreviewDp(d);
      });

      /* ---------- Tiers & addons ---------- */
      function renderTiers(){
        var L = t();
        document.getElementById('tiers').innerHTML = L.tiers.map(function(tr){
          return '<div class="tier'+(tr.featured?' featured':'')+'"><span style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="file-badge">'+esc(L.fileBadge)+'</span><span class="qa-badge">'+esc(L.qaBadge)+'</span></span><h3>'+esc(tr.name)+'</h3>'
            + '<p class="for">'+esc(tr.for)+'</p>'
            + '<div class="amount"><small>'+esc(L.fromLabel)+' · '+esc(L.samplePrice)+'</small>'+esc(tr.amount)+'</div>'
            + '<ul>' + tr.feats.map(function(f){ return '<li>'+esc(f)+'</li>'; }).join('') + '</ul>'
            + '<p class="crypto-note">'+esc(L.cryptoNote)+'</p>'
            + '<button class="btn '+(tr.featured?'':'btn-line')+'" data-pick="'+esc(tr.pick)+'">'+esc(tr.btn)+'</button></div>';
        }).join('');
        document.getElementById('addonsList').innerHTML = L.addons.map(function(a){
          return '<div class="addon-row"><strong>'+esc(a.name)+'</strong><p>'+esc(a.desc)+'</p>'
            + '<span class="price"><small>'+esc(L.fromLabel)+'</small>'+esc(a.price)+'</span>'
            + '<button class="btn btn-line btn-small" data-pick="'+esc(a.name)+'">'+esc(L.pickBtn)+'</button></div>';
        }).join('');
        bindPicks();
      }

      /* ---------- Digital products ---------- */
      function renderDigital(){
        var L = t();
        document.getElementById('dpGrid').innerHTML = L.dpItems.map(function(d, di){
          return '<article class="prod" data-dp="'+di+'"><img src="'+esc(d.img)+'" alt="'+esc(d.alt)+'" loading="lazy" />'
            + '<div class="prod-body"><span style="display:flex;gap:8px;flex-wrap:wrap"><span class="file-badge">'+esc(L.fileBadge)+'</span><span class="qa-badge">'+esc(L.qaBadge)+'</span></span><p class="card-cat">'+esc(d.cat)+'</p><h3>'+esc(d.name)+'</h3>'
            + '<p>'+esc(d.desc)+'</p><ul>'
            + d.feats.map(function(f){ return '<li>'+esc(f)+'</li>'; }).join('') + '</ul>'
            + '<div class="prod-foot"><span class="price"><small>'+esc(L.samplePrice)+'</small>'+esc(d.price)+'</span>'
            + '<button class="btn btn-solid btn-small" data-pick="'+esc(d.pick)+'">'+esc(d.btn)+'</button></div></div></article>';
        }).join('');
        bindPicks();
      }

      /* ---------- Payment ---------- */
      var COINS = [
        { s:'USDC', n:'USD Coin' }, { s:'USDT', n:'Tether' }, { s:'ETH', n:'Ethereum' }, { s:'BNB', n:'BNB Chain' }
      ];
      function renderPayment(){
        var L = t();
        var coinsHtml = COINS.map(function(c){
          return '<span class="coin"><i>'+c.s.slice(0,2)+'</i>'+c.s+' <small>'+c.n+'</small></span>';
        }).join('') + '<span class="coin"><i>◈</i><small>'+esc(L.payCoinsNote)+'</small></span>';
        var crypto = L.payMethods[0];
        var cryptoHtml = '<div class="method crypto"><div class="m-badges">'
          + '<span class="m-primary">'+esc(L.payPrimary)+'</span>'
          + '<span class="m-status live">'+esc(L.payActive)+'</span></div>'
          + '<h4>'+esc(crypto.n)+'</h4><p>'+esc(crypto.d)+'</p>'
          + '<div class="fc-coins">'+coinsHtml+'</div></div>';
        document.getElementById('payMethods').innerHTML = cryptoHtml;
        document.getElementById('paySteps').innerHTML = L.paySteps.map(function(s,i){
          return '<div class="pay-step"><div class="n">'+(i+1)+'</div><div><h3>'+esc(s.t.replace(/^\d+\.\s*/,''))+'</h3><p>'+esc(s.d)+'</p></div></div>';
        }).join('');
        var addrValid = /^0x[0-9a-fA-F]{40}$/.test(String(CONFIG.walletAddress || ''));
        document.getElementById('walletAddr').textContent = addrValid ? CONFIG.walletAddress : L.payWalletPlaceholder;
        document.getElementById('copyWalletBtn').style.display = addrValid ? '' : 'none';
        document.getElementById('walletCopyOk').textContent = addrValid ? '' : L.payWalletNotSet;
      }
      document.getElementById('copyWalletBtn').addEventListener('click', function(){
        var L = t();
        var ok = document.getElementById('walletCopyOk');
        if(!/^0x[0-9a-fA-F]{40}$/.test(String(CONFIG.walletAddress || ''))){ ok.textContent = L.payWalletNotSet; return; }
        var addr = CONFIG.walletAddress;
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(addr).then(function(){ ok.textContent = L.payCopied; },
            function(){ ok.textContent = L.payCopyFail; });
        } else { ok.textContent = L.payCopyFail; }
      });

      /* ---------- Affiliate program & publishing notes ---------- */
      function renderAffiliate(){
        var L = t();
        document.getElementById('affSteps').innerHTML = L.affSteps.map(function(s,i){
          return '<div class="step"><div class="num">0'+(i+1)+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p></div>';
        }).join('');
        document.getElementById('affTiers').innerHTML = L.affTiers.map(function(tr){
          return '<div class="tier'+(tr.featured?' featured':'')+'"><h3>'+esc(tr.name)+'</h3>'
            + '<p class="for">'+esc(tr.for)+'</p>'
            + '<div class="amount"><small>'+esc(L.samplePrice)+'</small>'+esc(tr.amount)+'</div>'
            + '<ul>' + tr.feats.map(function(f){ return '<li>'+esc(f)+'</li>'; }).join('') + '</ul>'
            + '<button class="btn '+(tr.featured?'':'btn-line')+'" data-pick="'+esc(tr.pick)+'">'+esc(tr.btn)+'</button></div>';
        }).join('');
        document.getElementById('affVideos').innerHTML = L.affVideos.map(function(v){
          return '<div class="vslot"><span class="vplat">'+esc(v.plat)+'</span><span class="vdur">'+esc(v.dur)+'</span>'
            + '<div class="vplay" aria-hidden="true"></div><strong>'+esc(v.title)+'</strong>'
            + '<span class="vtag">'+esc(v.tag)+'</span><span class="vsoon">'+esc(L.affSoon)+'</span></div>';
        }).join('');
        bindPicks();
      }
      function renderPublish(){
        var L = t();
        document.getElementById('pubSteps').innerHTML = L.pubSteps.map(function(s,i){
          return '<div class="gstep"><div class="gn">'+(i+1)+'</div><div><h3>'+esc(s.t.replace(/^\d+\.\s*/,''))+'</h3><p>'+esc(s.d)+'</p></div></div>';
        }).join('');
        document.getElementById('pubCosts').innerHTML = L.pubCosts.map(function(c){
          return '<li>'+esc(c)+'</li>';
        }).join('');
      }

      /* ---------- Brand kit ---------- */
      function renderBrand(){
        var L = t();
        document.getElementById('bkPalette').innerHTML = L.bkColors.map(function(c){
          return '<div class="swatch"><i style="background:'+safeColor(c.h)+'"></i><b>'+esc(c.n)+'</b><span>'+esc(c.h)+'</span></div>';
        }).join('');
        document.getElementById('bkKit').innerHTML = L.bkKit.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
        document.getElementById('bkRules').innerHTML = L.bkRules.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
        document.getElementById('bkLogoLic').innerHTML = L.bkLogoLic.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
        document.getElementById('bkFileLic').innerHTML = L.bkFileLic.map(function(x){ return '<li>'+esc(x)+'</li>'; }).join('');
      }

      /* ---------- Security line & testimonials ---------- */
      function renderSecurity(){
        var L = t();
        document.getElementById('secGrid').innerHTML = L.secItems.map(function(s){
          return '<div class="sec-item"><span style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px"><span class="file-badge">'+esc(L.fileBadge)+'</span><span class="qa-badge">'+esc(L.qaBadge)+'</span></span><h3>'+esc(s.name)+'</h3><p>'+esc(s.desc)+'</p>'
            + '<span class="price"><small>'+esc(L.samplePrice)+'</small>'+esc(s.price)+'</span>'
            + '<div style="margin-top:16px"><button class="btn btn-line btn-small" style="border-color:var(--brass-soft);color:var(--band-text)" data-pick="'+esc(s.pick)+'">'+esc(L.secPickBtn)+'</button></div></div>';
        }).join('');
        document.getElementById('testiGrid').innerHTML = [1,2,3].map(function(n){
          return '<div class="tslot"><div class="play" aria-hidden="true"></div><strong>'+esc(L.testiSlot)+' 0'+n+'</strong><span>'+esc(L.testiSoon)+'</span></div>';
        }).join('');
        bindPicks();
      }

      /* ---------- Process, guide, FAQ ---------- */
      function renderSteps(){
        var L = t();
        document.getElementById('procSteps').innerHTML = L.procSteps.map(function(s,i){
          return '<div class="step"><div class="num">0'+(i+1)+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p></div>';
        }).join('');
        document.getElementById('guideSteps').innerHTML = L.guideSteps.map(function(s,i){
          return '<div class="gstep"><div class="gn">'+(i+1)+'</div><div><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p></div></div>';
        }).join('');
        document.getElementById('hardList').innerHTML = L.hardItems.map(function(h){
          return '<li>'+esc(h)+'</li>';
        }).join('');
        document.getElementById('faqList').innerHTML = L.faq.map(function(f){
          var d = document.createElement('details');
          var sum = document.createElement('summary'); sum.textContent = f.q;
          var p = document.createElement('p'); p.textContent = f.a;
          d.appendChild(sum); d.appendChild(p);
          return d.outerHTML;
        }).join('');
      }

      /* ---------- Brief form ---------- */
      var produkSelect = document.getElementById('fProduk');
      var budgetSelect = document.getElementById('fBudget');
      function buildOptions(){
        var L = t();
        var prev = produkSelect.value;
        var options = [L.optSelect]
          .concat(prods().map(function(p){ return L.templatePrefix + p.name; }))
          .concat(L.tiers.map(function(tr){ return tr.pick; }))
          .concat(L.addons.map(function(a){ return a.name; }))
          .concat(L.dpItems.map(function(d){ return d.pick; }))
          .concat(L.secItems.map(function(s){ return s.pick; }))
          .concat([L.optOther]);
        produkSelect.innerHTML = options.map(function(o){ return '<option>'+esc(o)+'</option>'; }).join('');
        if(prev && options.indexOf(prev) > -1) produkSelect.value = prev;
        var prevB = budgetSelect.value;
        budgetSelect.innerHTML = L.budgetOpts.map(function(o){ return '<option>'+esc(o)+'</option>'; }).join('');
        if(prevB && L.budgetOpts.indexOf(prevB) > -1) budgetSelect.value = prevB;
      }
      function pickProduct(label){
        var found = false;
        for(var i=0;i<produkSelect.options.length;i++){
          if(produkSelect.options[i].text===label){ produkSelect.selectedIndex=i; found=true; break; }
        }
        if(!found){
          var opt = document.createElement('option'); opt.textContent = label; produkSelect.add(opt); produkSelect.selectedIndex = produkSelect.options.length-1;
        }
        document.getElementById('kontak').scrollIntoView({ behavior:'smooth' });
        document.getElementById('fNama').focus({ preventScroll:true });
      }
      function bindPicks(){
        document.querySelectorAll('[data-pick]').forEach(function(btn){
          if(btn.dataset.bound) return;
          btn.dataset.bound = '1';
          btn.addEventListener('click', function(){ pickProduct(btn.getAttribute('data-pick')); });
        });
      }
      var briefText = document.getElementById('briefText');
      document.getElementById('briefForm').addEventListener('submit', function(e){
        e.preventDefault();
        var L = t();
        var nama = document.getElementById('fNama').value.trim() || L.bEmpty;
        var kontak = document.getElementById('fKontak').value.trim() || L.bEmpty;
        var produk = produkSelect.value;
        var budget = budgetSelect.value;
        var pesan = document.getElementById('fPesan').value.trim() || L.bEmpty;
        briefText.textContent =
          L.briefHead + '\n'
          + L.bName + ' : ' + nama + '\n'
          + L.bContact + ' : ' + kontak + '\n'
          + L.bNeed + ' : ' + produk + '\n'
          + L.bBudget + ' : ' + budget + '\n'
          + L.bDetail + ' : ' + pesan + '\n\n'
          + L.briefClosing;
        document.getElementById('copyOk').textContent = '';
        briefText.scrollIntoView({ behavior:'smooth', block:'center' });
      });
      document.getElementById('copyBtn').addEventListener('click', function(){
        var L = t();
        var txt = briefText.textContent;
        var ok = document.getElementById('copyOk');
        if(txt === L.outEmpty){ ok.textContent = L.needFirstMsg; return; }
        if(navigator.clipboard && navigator.clipboard.writeText){
          navigator.clipboard.writeText(txt).then(function(){ ok.textContent = L.copyOkMsg; },
            function(){ ok.textContent = L.copyFailMsg; });
        } else { ok.textContent = L.copyFailMsg; }
      });

      /* ---------- Hash format check & My Access (verification backend not connected, access stays locked) ---------- */
      function renderAccess(){
        var L = t();
        document.getElementById('accessGrid').innerHTML = L.accessItems.map(function(a){
          return '<div class="access-item"><span class="lock-badge">'+esc(L.accessLocked)+'</span>'
            + '<h4>'+esc(a.name)+'</h4><p>'+esc(a.desc)+'</p></div>';
        }).join('');
      }
      function buildVerifyOptions(){
        var L = t();
        var sel = document.getElementById('verifyProduct');
        var prev = sel.value;
        sel.setAttribute('aria-label', L.verifyProdLabel);
        sel.innerHTML = L.accessItems.map(function(a,i){ return '<option value="'+i+'">'+esc(a.name)+'</option>'; }).join('');
        if(prev !== '' && L.accessItems[parseInt(prev,10)]) sel.value = prev;
      }
      document.getElementById('verifyBtn').addEventListener('click', function(){
        var L = t();
        var status = document.getElementById('verifyStatus');
        var hash = document.getElementById('verifyHash').value.trim();
        status.className = 'verify-status';
        if(!hash){ status.textContent = L.verifyEmpty; status.classList.add('err'); return; }
        if(!/^0x[0-9a-fA-F]{64}$/.test(hash)){ status.textContent = L.verifyInvalid; status.classList.add('err'); return; }
        status.textContent = L.verifyPending;
      });

      /* ---------- Auth modal (Privy / Google, preview until configured) ---------- */
      var authOverlay = document.getElementById('authOverlay');
      var authNote = document.getElementById('authNote');
      function openAuth(){ authOverlay.classList.add('open'); document.body.style.overflow='hidden'; authNote.classList.remove('show'); }
      function closeAuth(){ authOverlay.classList.remove('open'); document.body.style.overflow=''; }
      function authAttempt(){
        var L = t();
        authNote.textContent = CONFIG.privyAppId ? L.authNoteReady : L.authNoteDemo;
        authNote.classList.add('show');
      }
      document.getElementById('signInBtn').addEventListener('click', openAuth);
      document.getElementById('authClose').addEventListener('click', closeAuth);
      authOverlay.addEventListener('click', function(e){ if(e.target===authOverlay) closeAuth(); });
      document.getElementById('googleBtn').addEventListener('click', authAttempt);
      document.getElementById('walletBtn').addEventListener('click', authAttempt);
      document.addEventListener('keydown', function(e){ if(e.key==='Escape'){ closePreview(); closeModal(); closeAuth(); } });

      /* ---------- Language ---------- */
      function applyLang(){
        var L = t();
        document.documentElement.lang = LANG;
        document.querySelectorAll('[data-i18n]').forEach(function(el){
          var k = el.getAttribute('data-i18n'); if(L[k] != null) el.textContent = L[k];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function(el){
          var k = el.getAttribute('data-i18n-html'); if(L[k] != null) el.innerHTML = L[k];
        });
        document.querySelectorAll('[data-i18n-ph]').forEach(function(el){
          var k = el.getAttribute('data-i18n-ph'); if(L[k] != null) el.setAttribute('placeholder', L[k]);
        });
        document.getElementById('langId').setAttribute('aria-pressed', LANG==='id' ? 'true' : 'false');
        document.getElementById('langEn').setAttribute('aria-pressed', LANG==='en' ? 'true' : 'false');
        document.getElementById('langIdM').setAttribute('aria-pressed', LANG==='id' ? 'true' : 'false');
        document.getElementById('langEnM').setAttribute('aria-pressed', LANG==='en' ? 'true' : 'false');
        document.getElementById('langIdT').setAttribute('aria-pressed', LANG==='id' ? 'true' : 'false');
        document.getElementById('langEnT').setAttribute('aria-pressed', LANG==='en' ? 'true' : 'false');
        briefText.textContent = L.outEmpty;
        document.getElementById('copyOk').textContent = '';
        renderMarquee(); renderHero(); renderCatalog(); renderMp(); renderCp(); renderLp(); renderFs(); renderRt(); renderCl(); renderPr(); renderPf(); renderDi(); renderDb(); renderBl(); renderSs(); renderTv(); renderEd(); renderNw(); renderAg(); renderTiers(); renderDigital();
        renderAffiliate(); renderPublish(); renderBrand();
        renderPayment(); renderSecurity(); renderSteps(); buildOptions();
        renderAccess(); buildVerifyOptions();
        syncThemeButtons(); updateWpLabels();
      }
      document.getElementById('langId').addEventListener('click', function(){ if(LANG!=='id'){ LANG='id'; applyLang(); } });
      document.getElementById('langEn').addEventListener('click', function(){ if(LANG!=='en'){ LANG='en'; applyLang(); } });
      document.getElementById('langIdM').addEventListener('click', function(){ if(LANG!=='id'){ LANG='id'; applyLang(); } });
      document.getElementById('langEnM').addEventListener('click', function(){ if(LANG!=='en'){ LANG='en'; applyLang(); } });
      document.getElementById('langIdT').addEventListener('click', function(){ if(LANG!=='id'){ LANG='id'; applyLang(); } });
      document.getElementById('langEnT').addEventListener('click', function(){ if(LANG!=='en'){ LANG='en'; applyLang(); } });

      /* ---------- Theme & wallpaper (manual override, session-only) ---------- */
      var themeChoice = null, wpChoice = 'default';
      function effectiveTheme(){
        if(themeChoice) return themeChoice;
        return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
      }
      function syncThemeButtons(){
        var th = effectiveTheme();
        document.documentElement.setAttribute('data-theme', th);
        document.documentElement.style.colorScheme = th;
        document.getElementById('themeLight').setAttribute('aria-pressed', th==='light' ? 'true' : 'false');
        document.getElementById('themeDark').setAttribute('aria-pressed', th==='dark' ? 'true' : 'false');
      }
      document.getElementById('themeLight').addEventListener('click', function(){ themeChoice = 'light'; syncThemeButtons(); });
      document.getElementById('themeDark').addEventListener('click', function(){ themeChoice = 'dark'; syncThemeButtons(); });
      if(window.matchMedia){
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', function(){ if(!themeChoice) syncThemeButtons(); });
      }
      var wpDots = document.querySelectorAll('.wp-dot');
      function updateWpLabels(){
        var L = t();
        var names = { default:L.wpDefault, krem:L.wpKrem, sage:L.wpSage, langit:L.wpLangit, mawar:L.wpMawar };
        wpDots.forEach(function(d){ d.setAttribute('aria-label', L.wpLabel + ': ' + (names[d.getAttribute('data-wp')] || '')); });
      }
      wpDots.forEach(function(d){
        d.addEventListener('click', function(){
          wpChoice = d.getAttribute('data-wp');
          wpDots.forEach(function(x){ x.setAttribute('aria-pressed','false'); });
          d.setAttribute('aria-pressed','true');
          if(wpChoice === 'default') document.documentElement.removeAttribute('data-wallpaper');
          else document.documentElement.setAttribute('data-wallpaper', wpChoice);
        });
      });

      /* ---------- Mobile drawer, bottom bar & header shrink ---------- */
      var drawer = document.getElementById('drawer');
      var drawerOverlay = document.getElementById('drawerOverlay');
      var menuBtn = document.getElementById('menuBtn');
      function openDrawer(){
        drawer.classList.add('open'); drawerOverlay.classList.add('open');
        menuBtn.setAttribute('aria-expanded','true');
        document.body.style.overflow = 'hidden';
        document.getElementById('drawerClose').focus();
      }
      function closeDrawer(backToBtn){
        if(!drawer.classList.contains('open')) return;
        drawer.classList.remove('open'); drawerOverlay.classList.remove('open');
        menuBtn.setAttribute('aria-expanded','false');
        document.body.style.overflow = '';
        if(backToBtn) menuBtn.focus();
      }
      menuBtn.addEventListener('click', openDrawer);
      document.getElementById('drawerClose').addEventListener('click', function(){ closeDrawer(true); });
      drawerOverlay.addEventListener('click', function(){ closeDrawer(true); });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeDrawer(true); });
      drawer.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ closeDrawer(false); }); });
      document.getElementById('signInBtnM').addEventListener('click', function(){ closeDrawer(false); openAuth(); });
      document.getElementById('bbCat').addEventListener('click', function(){ openDrawer(); });
      document.getElementById('bbSignIn').addEventListener('click', openAuth);
      var navHeader = document.querySelector('header.nav');
      window.addEventListener('scroll', function(){
        navHeader.classList.toggle('shrunk', window.scrollY > 40);
      }, { passive:true });

      /* ---------- Category system: one category per view ---------- */
      var CATS = [
        { key:'mp', pt:'ptMp', kind:'mp', list:mpList }, { key:'cp', pt:'ptCp', kind:'cp', list:cpList },
        { key:'lp', pt:'ptLp', kind:'lp', list:lpList }, { key:'fs', pt:'ptFs', kind:'fs', list:fsList },
        { key:'rt', pt:'ptRt', kind:'rt', list:rtList }, { key:'cl', pt:'ptCl', kind:'cl', list:clList },
        { key:'pr', pt:'ptPr', kind:'pr', list:prList }, { key:'pf', pt:'ptPf', kind:'pf', list:pfList },
        { key:'di', pt:'ptDi', kind:'di', list:diList }, { key:'db', pt:'ptDb', kind:'db', list:dbList },
        { key:'bl', pt:'ptBl', kind:'bl', list:blList },
        { key:'ss', pt:'ptSs', kind:'ss', list:ssList }, { key:'tv', pt:'ptTv', kind:'tv', list:tvList },
        { key:'ed', pt:'ptEd', kind:'ed', list:edList }, { key:'nw', pt:'ptNw', kind:'nw', list:nwList },
        { key:'ag', pt:'ptAg', kind:'ag', list:agList }
      ];
      var CURCAT = 'mp';
      function catByKey(key){ return CATS.find(function(c){ return c.key === key; }); }
      function selectCategory(key, scroll){
        if(!catByKey(key)) key = 'mp';
        CURCAT = key;
        document.querySelectorAll('.collection-sec').forEach(function(sec){
          sec.classList.toggle('active', sec.getAttribute('data-cat') === key);
        });
        document.querySelectorAll('[data-cat-tab]').forEach(function(b){
          b.setAttribute('aria-pressed', b.getAttribute('data-cat-tab') === key ? 'true' : 'false');
        });
        if(scroll){
          var el = document.querySelector('.collection-sec[data-cat="'+key+'"]') || document.getElementById('koleksi');
          if(el) el.scrollIntoView({ behavior:'smooth', block:'start' });
        }
      }
      function buildCatTabs(){
        var L = t(); var host = document.getElementById('catTabs'); if(!host) return;
        host.innerHTML = CATS.map(function(c){
          return '<button class="chip cat-tab" type="button" data-cat-tab="'+c.key+'" aria-pressed="'+(c.key === CURCAT)+'">'+esc(L[c.pt])+'</button>';
        }).join('');
      }
      function buildCatDrop(){
        var L = t(); var host = document.getElementById('catDrop'); if(!host) return;
        host.innerHTML = CATS.map(function(c){
          return '<button type="button" data-cat-link="'+c.key+'">'+esc(L[c.pt])+'<small>20 '+esc(L.modelsWord)+'</small></button>';
        }).join('');
      }
      function buildDrawerCats(){
        var L = t(); var host = document.getElementById('drawerCatsAcc'); if(!host) return;
        host.innerHTML = CATS.map(function(c){
          var rows = c.list().map(function(p, i){
            return '<button class="drawer-model" type="button" data-cat-model="'+c.key+'" data-design-id="'+p.id+'"><img src="'+esc(smSrc(p.img))+'" alt="" loading="lazy" /><span>'+esc(designTitle(p, c.pt, i))+'</span></button>';
          }).join('');
          return '<div class="drawer-row"><button class="drawer-link drawer-cat-main" type="button" data-cat-link="'+c.key+'">'+esc(L[c.pt])+'</button>'
            + '<button class="drawer-chev" type="button" data-cat-chev="'+c.key+'" aria-expanded="false" aria-controls="dsub-'+c.key+'" aria-label="'+esc(L[c.pt])+'">▾</button></div>'
            + '<div class="drawer-sub" id="dsub-'+c.key+'" data-cat-sub="'+c.key+'">'+rows+'</div>';
        }).join('');
      }
      var catDropBtn = document.getElementById('catDropBtn');
      var catDrop = document.getElementById('catDrop');
      function closeDrop(){ catDrop.classList.remove('open'); catDropBtn.setAttribute('aria-expanded','false'); }
      catDropBtn.addEventListener('click', function(e){
        e.stopPropagation();
        var open = catDrop.classList.toggle('open');
        catDropBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('click', function(e){ if(!e.target.closest('.nav-drop')) closeDrop(); });
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape') closeDrop(); });
      document.addEventListener('click', function(e){
        var tab = e.target.closest('[data-cat-tab]');
        if(tab){ selectCategory(tab.getAttribute('data-cat-tab'), false); return; }
        var link = e.target.closest('[data-cat-link]');
        if(link){ selectCategory(link.getAttribute('data-cat-link'), true); closeDrop(); closeDrawer(false); return; }
        var chev = e.target.closest('[data-cat-chev]');
        if(chev){
          var sub = document.querySelector('[data-cat-sub="'+chev.getAttribute('data-cat-chev')+'"]');
          if(sub){ var open = sub.classList.toggle('open'); chev.setAttribute('aria-expanded', open ? 'true' : 'false'); }
          return;
        }
        var model = e.target.closest('[data-cat-model]');
        if(model){
          var c = catByKey(model.getAttribute('data-cat-model'));
          if(c){
            var p = c.list().find(function(x){ return x.id === model.getAttribute('data-design-id'); });
            if(p){ closeDrawer(false); openModal(p, c.kind); }
          }
          return;
        }
        var a = e.target.closest('a[href^="#"]');
        if(a){
          var map = { '#marketplace':'mp', '#perusahaan':'cp', '#landingpage':'lp', '#fashionstore':'fs', '#restaurant':'rt', '#klinik':'cl', '#properti':'pr', '#portofolio':'pf', '#undangan':'di', '#dashboard':'db', '#blog':'bl', '#saas':'ss', '#travel':'tv', '#education':'ed', '#berita':'nw', '#agensi':'ag' };
          var k = map[a.getAttribute('href')];
          if(k){ e.preventDefault(); selectCategory(k, true); }
        }
      });
      /* ---------- Keunggulan: interactive mockup ---------- */
      var ADV_CUR = 0;
      function renderAdv(){
        var L = t();
        var list = document.getElementById('advList');
        var view = document.getElementById('advView');
        if(!list || !view || !L.advItems || !L.advItems.length) return;
        if(ADV_CUR >= L.advItems.length) ADV_CUR = 0;
        list.innerHTML = L.advItems.map(function(it, i){
          return '<button type="button" class="adv-btn" data-adv="'+i+'" aria-pressed="'+(i===ADV_CUR)+'"><b>'+esc(it.t)+'</b><span>'+esc(it.d)+'</span></button>';
        }).join('');
        var cur = L.advItems[ADV_CUR];
        view.innerHTML = '<span class="adv-stat">'+esc(cur.stat)+'</span><h4>'+esc(cur.t)+'</h4>'
          + cur.rows.map(function(r){ return '<div class="adv-row"><i></i><span>'+esc(r)+'</span></div>'; }).join('');
      }
      var advSec = document.getElementById('keunggulan');
      if(advSec) advSec.addEventListener('click', function(e){
        var b = e.target.closest('[data-adv]');
        if(!b) return;
        ADV_CUR = parseInt(b.getAttribute('data-adv'), 10) || 0;
        renderAdv();
      });

      var _applyLangOrig = applyLang;
      applyLang = function(){
        _applyLangOrig();
        buildCatTabs(); buildCatDrop(); buildDrawerCats();
        renderAdv();
        selectCategory(CURCAT, false);
      };

      applyLang();
    