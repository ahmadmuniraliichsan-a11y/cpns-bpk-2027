// Bank Soal CAT Bagian 1: Paket 1 (Tes Diagnostik Awal - 30 Soal) & Paket 2 (Mini Tryout SKD - 35 Soal)
window.BPK_DATA = window.BPK_DATA || {};
window.BPK_DATA.packages = window.BPK_DATA.packages || [];

window.BPK_DATA.packages.push(
  {
    id: "pkg-diagnostik",
    badge: "MULAI DI SINI",
    category: "Diagnostik",
    title: "Paket 1: Tes Diagnostik Awal (Placement Test)",
    description: "Pemetaan kekuatan & kelemahan awal lintas SKD (TWK, TIU, TKP) dan SKB BPK (Umum & Khusus) khusus lulusan Hukum.",
    durationMinutes: 30,
    type: "diagnostic",
    questions: [
      // === TWK (5 Soal) ===
      {
        id: "d-01",
        subtest: "TWK",
        topic: "Integritas & Konstitusi",
        prompt: "Seorang pejabat daerah menawarkan kerja sama percepatan izin usaha kepada kerabat dekatnya dengan melewati prosedur verifikasi teknis agar investasi segera masuk dan mendongkrak PAD. Ditinjau dari nilai integritas dan negara hukum (Pasal 1 ayat 3 UUD NRI 1945), tindakan tersebut keliru karena...",
        options: [
          "Menghambat pertumbuhan ekonomi jangka panjang di daerah",
          "Mengutamakan tujuan finansial dengan mengabaikan prinsip kepastian hukum dan kesetaraan di hadapan hukum",
          "Melanggar kewenangan pemerintah pusat dalam menentukan besaran PAD",
          "Tidak melibatkan DPRD dalam penyusunan perizinan teknis",
          "Mengurangi daya saing investor asing yang taat prosedur"
        ],
        answer: 1,
        explanation: "Dalam konsep Negara Hukum (rechtsstaat — Pasal 1 ayat 3 UUD 1945) dan nilai Integritas, tujuan yang baik (meningkatkan PAD) tidak boleh ditempuh dengan melanggar aturan atau memberi perlakuan istimewa (nepotisme). Kepastian hukum dan persamaan kedudukan di hadapan hukum (equality before the law) wajib dijunjung tinggi."
      },
      {
        id: "d-02",
        subtest: "TWK",
        topic: "Pilar Negara (UUD 1945)",
        prompt: "Dalam sistem ketatanegaraan Indonesia pasca Amandemen UUD NRI Tahun 1945, hubungan antara DPR, DPD, dan Presiden dalam proses pengangkatan Anggota BPK mencerminkan prinsip checks and balances, yaitu...",
        options: [
          "Presiden mengusulkan calon, DPD menyetujui, dan DPR melantik",
          "DPR memilih anggota BPK dengan memperhatikan pertimbangan DPD, lalu diresmikan oleh Presiden",
          "DPD memilih anggota BPK, DPR mengesahkan, dan MA mengambil sumpah",
          "Presiden memilih bersama DPR tanpa melibatkan DPD karena BPK lembaga eksternal",
          "MPR memilih anggota BPK atas usul bersama DPR dan Presiden"
        ],
        answer: 1,
        explanation: "Sesuai Pasal 23F ayat (1) UUD NRI Tahun 1945: 'Anggota Badan Pemeriksa Keuangan dipilih oleh Dewan Perwakilan Rakyat dengan memperhatikan pertimbangan Dewan Perwakilan Daerah dan diresmikan oleh Presiden.' Ini sekaligus menjadi dasar kelembagaan BPK yang wajib dikuasai!"
      },
      {
        id: "d-03",
        subtest: "TWK",
        topic: "Bela Negara",
        prompt: "Sebagai ASN yang kelak bertugas mengelola dan memeriksa dokumen negara, bentuk implementasi paling relevan dari nilai Bela Negara sesuai profesi adalah...",
        options: [
          "Mengikuti pelatihan militer wajib di setiap akhir pekan",
          "Membagikan seluruh draf temuan awal pemeriksaan ke media sosial demi transparansi publik",
          "Menjaga kerahasiaan data negara dan melaksanakan pemeriksaan secara objektif sesuai peraturan",
          "Menolak seluruh kerja sama teknologi dengan vendor perangkat lunak luar negeri",
          "Hanya bersedia bertugas di wilayah ibu kota demi keamanan data"
        ],
        answer: 2,
        explanation: "Menurut UU No. 23 Tahun 2019 tentang Pengelolaan Sumber Daya Nasional untuk Pertahanan Negara, pengabdian sesuai profesi adalah bentuk Bela Negara. Bagi ASN/Pemeriksa BPK, menjaga kerahasiaan dokumen negara dan bekerja objektif sesuai aturan adalah wujud nyata bela negara."
      },
      {
        id: "d-04",
        subtest: "TWK",
        topic: "Nasionalisme & Bhinneka Tunggal Ika",
        prompt: "Ketika ditempatkan di kantor perwakilan di daerah yang adat dan budayanya sangat berbeda dengan daerah asal, sikap yang paling mencerminkan nilai nasionalisme dan persatuan adalah...",
        options: [
          "Mempertahankan kebiasaan daerah asal secara eksklusif agar jati diri tidak hilang",
          "Menghormati kearifan lokal masyarakat setempat sambil tetap berpegang pada kode etik dan profesionalisme ASN",
          "Menghindari interaksi sosial dengan warga setempat agar tetap independen",
          "Meminta penyesuaian aturan kerja nasional agar mengikuti hukum adat daerah tersebut",
          "Mengusulkan mutasi segera agar dapat bekerja lebih nyaman di daerah asal"
        ],
        answer: 1,
        explanation: "Nasionalisme dalam bingkai Bhinneka Tunggal Ika menuntut penghormatan terhadap keberagaman budaya lokal tanpa mengorbankan standar profesionalisme dan aturan hukum nasional."
      },
      {
        id: "d-05",
        subtest: "TWK",
        topic: "Bahasa Indonesia (Kalimat Efektif)",
        prompt: "Manakah di antara kalimat berikut yang merupakan kalimat efektif dan sesuai kaidah Bahasa Indonesia baku untuk laporan dinas?",
        options: [
          "Para pejabat-pejabat daerah wajib menindaklanjuti rekomendasi pemeriksaan.",
          "Dalam rapat evaluasi kemarin membahas mengenai kekurangan volume pekerjaan konstruksi.",
          "Agar supaya laporan selesai tepat waktu, tim pemeriksa melakukan rekonsiliasi data.",
          "Tim pemeriksa menyampaikan laporan hasil pemeriksaan kepada pimpinan entitas secara tepat waktu.",
          "Bagi seluruh pegawai yang belum menyerahkan bukti transaksi harap segera melapor."
        ],
        answer: 3,
        explanation: "Opsi D efektif (S-P-O-K jelas, tanpa pleonasme). Kesalahan opsi lain: (A) 'para pejabat-pejabat' jamak ganda; (B) tidak bersubjek karena kata depan 'Dalam'; (C) 'agar supaya' boros kata; (E) kata depan 'Bagi' menghilangkan fungsi subjek."
      },

      // === TIU (5 Soal) ===
      {
        id: "d-06",
        subtest: "TIU",
        topic: "Verbal - Analogi",
        prompt: "AUDITOR : TEMUAN = ...",
        options: [
          "DOKTER : RESEP",
          "DETEKTIF : PETUNJUK",
          "HAKIM : PENGADILAN",
          "GURU : SEKOLAH",
          "ARSITEK : GEDUNG"
        ],
        answer: 1,
        explanation: "Jembatan kalimat spesifik: 'Seorang AUDITOR bertugas mencari/mengungkap TEMUAN melalui penyelidikan bukti', sejajar dengan 'Seorang DETEKTIF bertugas mencari/mengungkap PETUNJUK'. (Hakim:Pengadilan & Guru:Sekolah adalah relasi profesi:tempat)."
      },
      {
        id: "d-07",
        subtest: "TIU",
        topic: "Verbal - Silogisme",
        prompt: "Semua Pemeriksa BPK wajib mematuhi Kode Etik IIP. Sebagian pegawai di Gedung A adalah Pemeriksa BPK. Kesimpulan yang paling tepat adalah...",
        options: [
          "Semua pegawai di Gedung A wajib mematuhi Kode Etik IIP",
          "Sebagian pegawai di Gedung A wajib mematuhi Kode Etik IIP",
          "Sebagian Pemeriksa BPK tidak bekerja di Gedung A",
          "Pegawai di Gedung A yang bukan Pemeriksa tidak memiliki kode etik",
          "Semua yang mematuhi Kode Etik IIP bekerja di Gedung A"
        ],
        answer: 1,
        explanation: "Aturan Silogisme: Premis universal (Semua P adalah Q) + Premis partikular (Sebagian R adalah P) → Kesimpulan partikular: 'Sebagian R adalah Q' (Sebagian pegawai di Gedung A wajib mematuhi Kode Etik IIP). Jangan menarik kesimpulan 'Semua' atau kesimpulan negatif yang tidak dinyatakan premis."
      },
      {
        id: "d-08",
        subtest: "TIU",
        topic: "Numerik - Deret Angka",
        prompt: "Tentukan angka selanjutnya pada deret berikut: 4, 7, 13, 25, 49, ...",
        options: ["73", "85", "97", "98", "101"],
        answer: 2,
        explanation: "Cek selisih berurutan: 7-4 = 3; 13-7 = 6; 25-13 = 12; 49-25 = 24. Pola selisihnya selalu dikali 2 (3, 6, 12, 24, 48). Jadi suku berikutnya = 49 + 48 = 97. (Atau pola ×2 - 1: 49×2 - 1 = 97)."
      },
      {
        id: "d-09",
        subtest: "TIU",
        topic: "Numerik - Perbandingan Berbalik Nilai",
        prompt: "Suatu pemeriksaan dokumen dapat diselesaikan oleh 6 orang pemeriksa dalam waktu 10 hari. Jika pimpinan ingin pemeriksaan selesai dalam 4 hari, berapa jumlah TOTAL pemeriksa yang dibutuhkan?",
        options: ["10 orang", "12 orang", "15 orang", "16 orang", "18 orang"],
        answer: 2,
        explanation: "Trik Anak Hukum: Makin CEPAT selesai (hari turun), pemeriksa harus makin BANYAK → Perbandingan Berbalik Nilai → Kalikan LURUS! 6 × 10 = X × 4 → 60 = 4X → X = 15 orang. (Perhatikan pertanyaan menanyakan 'jumlah TOTAL', bukan tambahan!)."
      },
      {
        id: "d-10",
        subtest: "TIU",
        topic: "Numerik - Persentase Cepat",
        prompt: "Sebuah kontrak pengadaan komputer bernilai Rp80.000.000 mengalami kekurangan pengiriman barang senilai 12,5% dari total kontrak. Berapakah nilai kekurangan tersebut?",
        options: ["Rp8.000.000", "Rp9.500.000", "Rp10.000.000", "Rp12.000.000", "Rp12.500.000"],
        answer: 2,
        explanation: "Trik Pecahan Istimewa: Hafalkan bahwa 12,5% = 1/8! Maka 12,5% × Rp80.000.000 = (1/8) × Rp80.000.000 = Rp10.000.000. Selesai dalam 5 detik tanpa coret-coret panjang!"
      },

      // === TKP (5 Soal - Skala 1 s.d. 5) ===
      {
        id: "d-11",
        subtest: "TKP",
        topic: "Profesionalisme",
        prompt: "Anda sedang menyusun ringkasan analisis hukum untuk tenggat waktu sore ini, tiba-tiba rekan kerja meminta bantuan Anda mencarikan berkas lama yang sebenarnya menjadi tanggung jawabnya sendiri. Sikap Anda adalah...",
        options: [
          "Menyelesaikan pekerjaan saya terlebih dahulu sesuai prioritas tenggat, lalu membantu mengarahkan rekan tersebut letak arsipnya jika waktu memungkinkan",
          "Langsung meninggalkan pekerjaan saya demi membantu rekan agar hubungan kerja tetap akrab",
          "Menolak secara tegas dan menyuruhnya mencari sendiri karena itu bukan tugas saya",
          "Meminta atasan memarahi rekan tersebut karena tidak tertib menyimpan arsip",
          "Mengerjakan kedua tugas bersamaan meski hasilnya berisiko kurang teliti"
        ],
        scores: [5, 2, 3, 1, 4],
        answer: 0,
        explanation: "Skor 5 (Opsi A): Menunjukkan profesionalisme (menjaga prioritas & tenggat kerja sendiri) sekaligus tetap kolaboratif secara proporsional. Skor 4 (Opsi E) berisiko menurunkan mutu, skor 3 (Opsi C) terlalu kaku, skor 2 (Opsi B) mengorbankan tanggung jawab utama."
      },
      {
        id: "d-12",
        subtest: "TKP",
        topic: "TIK (Teknologi Informasi)",
        prompt: "Instansi Anda meluncurkan aplikasi pengolahan data audit berbasis digital untuk menggantikan pencatatan manual, namun sebagian pegawai senior mengeluh aplikasinya rumit. Sikap Anda adalah...",
        options: [
          "Tetap memakai cara manual dulu sampai semua pegawai senior siap beralih",
          "Mempelajari aplikasi baru tersebut secara mandiri, menerapkannya dalam pekerjaan, serta menawarkan pendampingan kepada rekan senior yang kesulitan",
          "Menggunakan aplikasi baru untuk pekerjaan sendiri saja tanpa ikut campur urusan rekan lain",
          "Mengusulkan kepada pimpinan agar penggunaan aplikasi baru ditunda tahun depan",
          "Meminta bagian IT mengerjakan penginputan data untuk unit kami"
        ],
        scores: [2, 5, 4, 1, 3],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Adaptif pada TIK, proaktif belajar, sekaligus solutif membantu rekan lintas generasi agar transformasi digital unit berhasil."
      },
      {
        id: "d-13",
        subtest: "TKP",
        topic: "Pelayanan Publik",
        prompt: "Seorang warga datang ke loket layanan informasi publik menjelang jam tutup layanan dengan berkas permohonan yang belum lengkap, padahal ia menempuh perjalanan jauh. Sikap Anda...",
        options: [
          "Tetap meloloskan permohonannya karena kasihan ia sudah datang dari jauh",
          "Menjelaskan dengan ramah kekurangan berkasnya, membantu mengecek apakah kekurangan bisa dilengkapi secara daring/fotokopi terdekat, namun tetap berpegang pada persyaratan SOP",
          "Menyuruhnya pulang dan kembali minggu depan karena jam layanan hampir habis",
          "Meminta rekan lain yang menggantikan untuk menolaknya agar saya tidak merasa bersalah",
          "Menerima berkasnya dulu lalu menyimpannya di laci tanpa diproses"
        ],
        scores: [2, 5, 3, 1, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Keseimbangan emas Pelayanan Publik — empatik, ramah, dan mencarikan solusi cepat TANPA melanggar prosedur/SOP."
      },
      {
        id: "d-14",
        subtest: "TKP",
        topic: "Anti Radikalisme",
        prompt: "Di grup percakapan non-formal pegawai, seorang rekan membagikan artikel provokatif yang merendahkan kelompok agama tertentu dan mengajak menolak aturan negara. Tindakan Anda adalah...",
        options: [
          "Membiarkannya saja agar tidak menimbulkan keributan di grup kantor",
          "Membalas dengan kata-kata keras di grup agar rekan tersebut jera",
          "Mengingatkan secara santun dan objektif bahwa konten tersebut melanggar etika ASN serta nilai kebangsaan, dan melaporkannya kepada atasan/pejabat berwenang jika berulang",
          "Keluar diam-diam dari grup tanpa berkomentar apa pun",
          "Ikut berdiskusi panjang lebar untuk membuktikan siapa yang paling benar"
        ],
        scores: [2, 3, 5, 2, 1],
        answer: 2,
        explanation: "Skor 5 (Opsi C): Tegas menolak intoleransi/radikalisme dengan cara edukatif, tenang, proporsional, serta menempuh jalur resmi (eskalasi ke atasan/pihak berwenang) bila berlanjut."
      },
      {
        id: "d-15",
        subtest: "TKP",
        topic: "Jejaring Kerja",
        prompt: "Anda ditugaskan dalam tim audit gabungan yang beranggotakan sarjana Hukum, Akuntansi, dan Teknik Sipil. Terjadi perbedaan sudut pandang dalam menyimpulkan temuan proyek jalan. Sikap Anda...",
        options: [
          "Memaksakan sudut pandang hukum karena aturan perundang-undangan adalah yang tertinggi",
          "Mengalah sepenuhnya kepada anggota teknik sipil karena menyangkut konstruksi fisik",
          "Mengajak tim menyelaraskan bukti fisik teknik, pencatatan akuntansi, dan kriteria regulasi hukum secara objektif untuk menghasilkan simpulan yang komprehensif",
          "Membuat laporan terpisah sesuai bidang masing-masing agar tidak berdebat",
          "Menunggu keputusan Ketua Tim saja tanpa menyampaikan analisis hukum saya"
        ],
        scores: [2, 2, 5, 1, 3],
        answer: 2,
        explanation: "Skor 5 (Opsi C): Menggambarkan kolaborasi multidisiplin sejati di BPK — mensinergikan keahlian Hukum, Akuntansi, dan Teknik berbasis data/bukti objektif."
      },

      // === SKB KEMAMPUAN UMUM BPK (7 Soal) ===
      {
        id: "d-16",
        subtest: "SKB Umum",
        topic: "Sejarah & Kelembagaan BPK",
        prompt: "Badan Pemeriksa Keuangan (BPK) RI mulai beroperasi secara resmi pada tanggal 1 Januari 1947 di kota...",
        options: ["Jakarta", "Yogyakarta", "Magelang", "Bogor", "Surakarta"],
        answer: 2,
        explanation: "Berdasarkan Penetapan Pemerintah No. 11/OEM tanggal 28 Desember 1946, BPK mulai bekerja pada 1 Januari 1947 dengan kedudukan sementara di Magelang, dipimpin Ketua pertama R. Soerasno."
      },
      {
        id: "d-17",
        subtest: "SKB Umum",
        topic: "Kelembagaan BPK (UU 15/2006)",
        prompt: "Berdasarkan UU No. 15 Tahun 2006 tentang BPK, jumlah Anggota BPK beserta masa jabatannya adalah...",
        options: [
          "7 orang anggota dengan masa jabatan 5 tahun dan tidak dapat dipilih kembali",
          "9 orang anggota dengan masa jabatan 5 tahun dan dapat dipilih kembali untuk 1 kali masa jabatan",
          "9 orang anggota dengan masa jabatan 4 tahun dan dapat dipilih kembali 2 kali",
          "5 orang anggota dengan masa jabatan 5 tahun",
          "11 orang anggota dengan masa jabatan 5 tahun dan dapat dipilih kembali 1 kali"
        ],
        answer: 1,
        explanation: "Pasal 4 dan Pasal 5 UU No. 15 Tahun 2006: BPK mempunyai 9 (sembilan) orang anggota (1 Ketua, 1 Wakil Ketua, 7 Anggota) yang memegang jabatan selama 5 tahun dan sesudahnya dapat dipilih kembali untuk 1 kali masa jabatan."
      },
      {
        id: "d-18",
        subtest: "SKB Umum",
        topic: "Kode Etik & Budaya IIP",
        prompt: "Seorang pemeriksa BPK menolak ditugaskan memeriksa dinas yang dipimpin oleh kakak kandungnya sendiri demi menghindari konflik kepentingan. Sikap tersebut paling utama mencerminkan nilai dasar BPK yaitu...",
        options: ["Akuntabilitas", "Transparansi", "Independensi", "Efisiensi", "Responsivitas"],
        answer: 2,
        explanation: "Nilai Dasar BPK adalah IIP (Integritas, Independensi, Profesionalisme). Menghindari benturan kepentingan (conflict of interest) agar tidak memihak dan tidak dipengaruhi pihak mana pun adalah inti dari INDEPENDENSI (diatur dalam Kode Etik BPK terbaru: PerBPK No. 2 Tahun 2026 yang menggantikan PerBPK No. 4/2018)."
      },
      {
        id: "d-19",
        subtest: "SKB Umum",
        topic: "ASN & JF Pemeriksa",
        prompt: "Urutan jenjang Jabatan Fungsional Pemeriksa kategori keahlian dari tingkat paling awal hingga tertinggi adalah...",
        options: [
          "Terampil – Mahir – Penyelia – Utama",
          "Ahli Pertama – Ahli Muda – Ahli Madya – Ahli Utama",
          "Pratama – Muda – Madya – Senior",
          "Asisten Pemeriksa – Pemeriksa Muda – Pemeriksa Madya – Ketua Pemeriksa",
          "Ahli Pertama – Ahli Menengah – Ahli Madya – Ahli Utama"
        ],
        answer: 1,
        explanation: "Berdasarkan PermenPANRB terbaru tentang Jabatan Fungsional Pemeriksa (PermenPANRB No. 13 Tahun 2025, menggantikan PermenPANRB No. 49/2018), 4 jenjang kategori keahlian adalah: Pemeriksa Ahli Pertama, Pemeriksa Ahli Muda, Pemeriksa Ahli Madya, dan Pemeriksa Ahli Utama."
      },
      {
        id: "d-20",
        subtest: "SKB Umum",
        topic: "Pengadaan Barang/Jasa (PBJ)",
        prompt: "Dalam ketentuan Pengadaan Barang/Jasa Pemerintah terbaru (Perpres No. 46 Tahun 2025 tentang Perubahan Kedua Perpres 16/2018), batas nilai maksimal Pengadaan Langsung untuk pengadaan Barang dan Jasa Lainnya adalah...",
        options: ["Rp50.000.000", "Rp100.000.000", "Rp200.000.000", "Rp400.000.000", "Rp1.000.000.000"],
        answer: 2,
        explanation: "Hafalkan 3 batas Pengadaan Langsung terbaru (Perpres No. 46 Tahun 2025): Barang & Jasa Lainnya maks. Rp200 juta, Pekerjaan Konstruksi maks. Rp400 juta (dipisah/naik!), dan Jasa Konsultansi maks. Rp100 juta."
      },
      {
        id: "d-21",
        subtest: "SKB Umum",
        topic: "Matematika Dasar Audit",
        prompt: "Anggaran belanja barang sebuah dinas sebesar Rp500.000.000 dengan realisasi penyerapan sebesar 84%. Berapakah sisa anggaran yang tidak terserap?",
        options: ["Rp60.000.000", "Rp70.000.000", "Rp80.000.000", "Rp84.000.000", "Rp90.000.000"],
        answer: 2,
        explanation: "Sisa anggaran = 100% - 84% = 16%. Maka 16% × Rp500.000.000 = 16 × Rp5.000.000 = Rp80.000.000."
      },
      {
        id: "d-22",
        subtest: "SKB Umum",
        topic: "Bahasa Laporan LHP",
        prompt: "Penulisan kalimat temuan dalam Laporan Hasil Pemeriksaan (LHP) yang paling objektif dan sesuai prinsip pelaporan BPK adalah...",
        options: [
          "PPK sangat lalai dan tidak becus sehingga menyebabkan proyek jalan hancur.",
          "Diduga keras Kepala Dinas sengaja melakukan korupsi pada belanja alat tulis kantor.",
          "Berdasarkan pengujian fisik bersama PPK dan penyedia, terdapat kekurangan volume pekerjaan perkerasan jalan sebesar 120 m² senilai Rp48.000.000.",
          "Pekerjaan proyek tersebut terlihat kurang baik menurut pandangan tim kami.",
          "Pemerintah daerah seharusnya malu karena belanja modalnya bermasalah lagi."
        ],
        answer: 2,
        explanation: "Sesuai PSP 300 SPKN, bahasa LHP harus objektif, akurat, meyakinkan, tidak emosional/menghakimi, serta didukung fakta dan kuantifikasi yang terverifikasi."
      },

      // === SKB KEMAMPUAN KHUSUS BPK (8 Soal) ===
      {
        id: "d-23",
        subtest: "SKB Khusus",
        topic: "UU 17/2003 Keuangan Negara",
        prompt: "Menurut Pasal 6 UU No. 17 Tahun 2003 tentang Keuangan Negara, kekuasaan pengelolaan keuangan negara dipegang oleh Presiden dan dikuasakan kepada Menteri Keuangan selaku...",
        options: [
          "Chief Operational Officer (Pengguna Anggaran seluruh K/L)",
          "Pengelola Fiskal dan Wakil Pemerintah dalam kepemilikan kekayaan negara yang dipisahkan (CFO)",
          "Pemegang kewenangan kebijakan moneter nasional",
          "Pemeriksa eksternal APBN bersama BPK",
          "Kuasa Pengguna Barang daerah otonom"
        ],
        answer: 1,
        explanation: "Pasal 6 ayat (2) huruf a UU 17/2003: Presiden menguasakan kepada Menteri Keuangan selaku pengelola fiskal (CFO) dan Wakil Pemerintah dalam kepemilikan kekayaan negara yang dipisahkan. Menteri/Pimpinan Lembaga bertindak selaku Pengguna Anggaran/COO."
      },
      {
        id: "d-24",
        subtest: "SKB Khusus",
        topic: "UU 1/2004 Perbendaharaan Negara",
        prompt: "Menurut UU No. 1 Tahun 2004 tentang Perbendaharaan Negara, batas waktu maksimal Pemerintah Daerah (Gubernur/Bupati/Wali Kota) menyampaikan LKPD Unaudited kepada BPK adalah...",
        options: [
          "1 bulan setelah tahun anggaran berakhir",
          "2 bulan setelah tahun anggaran berakhir",
          "3 bulan setelah tahun anggaran berakhir",
          "6 bulan setelah tahun anggaran berakhir",
          "60 hari setelah tutup buku"
        ],
        answer: 2,
        explanation: "Pasal 56 ayat (3) UU 1/2004: LKPD Unaudited disampaikan kepada BPK paling lambat 3 bulan setelah tahun anggaran berakhir. (Ingat urutan: LKKL ke Menkeu = 2 bln; LKPP/LKPD ke BPK = 3 bln; BPK audit = 2 bln; LK Audited ke DPR/DPRD = 6 bln)."
      },
      {
        id: "d-25",
        subtest: "SKB Khusus",
        topic: "UU 15/2004 Pemeriksaan",
        prompt: "Pemeriksaan yang dilakukan BPK untuk menilai aspek Ekonomi, Efisiensi, dan Efektivitas (3E) atas pengelolaan keuangan negara disebut...",
        options: [
          "Pemeriksaan Keuangan",
          "Pemeriksaan Kinerja",
          "Pemeriksaan Investigatif",
          "Pemeriksaan Kepatuhan",
          "Pemeriksaan Rutin"
        ],
        answer: 1,
        explanation: "Pasal 4 ayat (3) UU No. 15 Tahun 2004: Pemeriksaan Kinerja adalah pemeriksaan atas pengelolaan keuangan negara yang terdiri atas pemeriksaan aspek ekonomi dan efisiensi serta pemeriksaan aspek efektivitas (3E)."
      },
      {
        id: "d-26",
        subtest: "SKB Khusus",
        topic: "SPKN (PerBPK 1/2017)",
        prompt: "Dalam Standar Pemeriksaan Keuangan Negara (SPKN — struktur PSP 100/200/300 serta diperbarui dalam Peraturan BPK No. 1 Tahun 2026), ketentuan mengenai independensi, kompetensi pemeriksa, dan pengendalian mutu merupakan bagian dari...",
        options: [
          "Standar Umum (PSP 100)",
          "Standar Pelaksanaan Pemeriksaan (PSP 200)",
          "Standar Pelaporan Pemeriksaan (PSP 300)",
          "Standar Tindak Lanjut (PSP 400)",
          "Kerangka Anggaran BPK"
        ],
        answer: 0,
        explanation: "Hafalkan 3 pilar SPKN (dikenal sebagai PSP 100/200/300 pada SPKN 2017 dan disempurnakan di SPKN terbaru PerBPK No. 1 Tahun 2026): Standar Umum (PSP 100) = etika, kompetensi, pengendalian mutu; Standar Pelaksanaan (PSP 200) = proses lapangan & bukti; Standar Pelaporan (PSP 300) = LHP."
      },
      {
        id: "d-27",
        subtest: "SKB Khusus",
        topic: "Opini BPK",
        prompt: "Apabila dalam Pemeriksaan Keuangan, tim pemeriksa mengalami pembatasan lingkup yang sangat luas (dokumen pertanggungjawaban tidak tersedia/tidak diberikan) sehingga tidak memperoleh bukti yang cukup dan tepat untuk menilai kewajaran laporan keuangan, maka opini yang diberikan BPK adalah...",
        options: [
          "Wajar Tanpa Pengecualian (WTP)",
          "Wajar Dengan Pengecualian (WDP)",
          "Tidak Wajar (TW)",
          "Tidak Memberikan Pendapat (TMP / Disclaimer)",
          "Wajar Dengan Catatan Hukum"
        ],
        answer: 3,
        explanation: "TMP (Disclaimer of Opinion) diberikan ketika pemeriksa tidak dapat memperoleh bukti pemeriksaan yang cukup dan tepat karena pembatasan lingkup yang sangat material dan pervasif, sehingga pemeriksa menyatakan tidak memberikan pendapat."
      },
      {
        id: "d-28",
        subtest: "SKB Khusus",
        topic: "SPIP (PP 60/2008)",
        prompt: "Manakah di bawah ini yang BUKAN merupakan bagian dari 5 unsur Sistem Pengendalian Intern Pemerintah (SPIP) menurut PP No. 60 Tahun 2008?",
        options: [
          "Lingkungan Pengendalian",
          "Penilaian Risiko",
          "Kegiatan Pengendalian",
          "Pemantauan Pengendalian Intern",
          "Penetapan Opini Keuangan"
        ],
        answer: 4,
        explanation: "5 Unsur SPIP (ingat L-P-K-I-P): Lingkungan Pengendalian, Penilaian Risiko, Kegiatan Pengendalian, Informasi & Komunikasi, dan Pemantauan Pengendalian Intern. Penetapan Opini Keuangan adalah kewenangan BPK (auditor eksternal), bukan unsur SPIP internal."
      },
      {
        id: "d-29",
        subtest: "SKB Khusus",
        topic: "Dasar Akuntansi Pemerintahan (SAP)",
        prompt: "Berdasarkan PP No. 71 Tahun 2010 tentang SAP Berbasis Akrual, apabila pekerjaan konstruksi telah selesai 100% dan diserahterimakan per 31 Desember namun pembayarannya baru dilakukan pada bulan Januari tahun berikutnya, maka pada Neraca per 31 Desember transaksi tersebut...",
        options: [
          "Belum dicatat sama sekali karena uang kas belum keluar",
          "Sudah diakui sebagai aset/beban dan kewajiban (utang belanja) karena hak & kewajiban telah timbul",
          "Hanya dicatat sebagai catatan kaki di LRA",
          "Dihapuskan karena melewati tahun anggaran",
          "Dicatat sebagai pendapatan ditangguhkan"
        ],
        answer: 1,
        explanation: "Inti Basis Akrual (analogi hukum!): pencatatan dilakukan pada saat HAK dan KEWAJIBAN timbul secara hukum (saat serah terima pekerjaan), tidak menunggu kas dibayarkan! Maka timbul Aset/Beban sekaligus Kewajiban (Utang Belanja) di Neraca."
      },
      {
        id: "d-30",
        subtest: "SKB Khusus",
        topic: "Aspek Hukum & PP 38/2016",
        prompt: "Berdasarkan PP No. 38 Tahun 2016 dan UU No. 15 Tahun 2006, lembaga yang berwenang menetapkan pembebanan ganti kerugian negara/daerah yang dilakukan oleh BENDAHARA adalah...",
        options: [
          "Inspektorat Jenderal",
          "BPKP",
          "Badan Pemeriksa Keuangan (BPK)",
          "Kejaksaan Negeri",
          "Pengadilan Tata Usaha Negara"
        ],
        answer: 2,
        explanation: "Kunci hafalan Anak Hukum (PP 38/2016 & Pasal 10 UU 15/2006): Kerugian negara oleh BENDAHARA ditetapkan oleh BPK (via SKTJM 40 hari / SKP2K). Sedangkan oleh Pegawai Negeri BUKAN Bendahara diselesaikan oleh Pimpinan K/L atau Kepala Daerah melalui TPKN/TPKD."
      }
    ]
  },

  // =========================================================================
  // PAKET 2: MINI TRYOUT CAT SKD BPK (35 SOAL / 35 MENIT)
  // =========================================================================
  {
    id: "pkg-skd",
    badge: "FASE 1: SKD",
    category: "SKD",
    title: "Paket 2: Simulasi Mini CAT SKD BPK (TWK, TIU, TKP)",
    description: "35 soal proporsional gaya CAT BKN (10 TWK, 12 TIU, 13 TKP skala 1–5) lengkap dengan estimasi ambang batas KepmenPANRB No. 674/2026.",
    durationMinutes: 35,
    type: "skd",
    questions: [
      // === TWK (10 Soal) ===
      {
        id: "skd-01",
        subtest: "TWK",
        topic: "Integritas",
        prompt: "Seorang panitia lelang mengetahui bahwa salah satu peserta tender adalah perusahaan milik teman kuliahnya yang menawarkan harga sedikit lebih mahal dari peserta lain dengan spesifikasi sama. Temannya meminta informasi harga penawaran pesaing secara rahasia. Tindakan yang mencerminkan integritas ASN adalah...",
        options: [
          "Memberikan kisaran harga saja tanpa menyebut nama pesaing demi menjaga pertemanan",
          "Menolak tegas permintaan tersebut, menjaga kerahasiaan dokumen penawaran, dan memproses evaluasi secara objektif",
          "Meminta temannya mundur saja supaya ia tidak serba salah",
          "Mengundurkan diri dari PNS karena tekanan pekerjaan terlalu berat",
          "Melaporkan temannya ke polisi sebelum ada penyerahan uang"
        ],
        answer: 1,
        explanation: "Integritas berarti konsisten menjunjung kejujuran dan aturan (kerahasiaan dokumen tender) tanpa kompromi terhadap hubungan pribadi."
      },
      {
        id: "skd-02",
        subtest: "TWK",
        topic: "Pilar Negara - UUD 1945",
        prompt: "Menurut Pasal 23 ayat (2) dan (3) UUD NRI Tahun 1945, apabila DPR tidak menyetujui Rancangan APBN yang diusulkan oleh Presiden, maka Pemerintah...",
        options: [
          "Membekukan seluruh belanja negara hingga DPR menyetujui RAPBN baru",
          "Menjalankan APBN tahun yang lalu",
          "Menerbitkan Perppu untuk mengesahkan RAPBN secara sepihak",
          "Meminta Mahkamah Konstitusi memutus sengketa anggaran",
          "Menggunakan dana cadangan Bank Indonesia"
        ],
        answer: 1,
        explanation: "Pasal 23 ayat (3) UUD NRI Tahun 1945 secara tegas mengatur: 'Apabila Dewan Perwakilan Rakyat tidak menyetujui rancangan anggaran pendapatan dan belanja negara yang diusulkan oleh Presiden, Pemerintah menjalankan Anggaran Pendapatan dan Belanja Negara tahun yang lalu.'"
      },
      {
        id: "skd-03",
        subtest: "TWK",
        topic: "Pilar Negara - Pancasila",
        prompt: "Kebijakan pemerintah menyalurkan Dana Alokasi Khusus (DAK) secara lebih besar ke daerah tertinggal, terdepan, dan terluar (3T) untuk mengejar ketertinggalan infrastruktur merupakan perwujudan nyata Pancasila terutama sila ke-...",
        options: ["Pertama", "Kedua", "Ketiga", "Keempat", "Kelima"],
        answer: 4,
        explanation: "Pemerataan pembangunan dan keadilan distributif untuk mengurangi kesenjangan antarwilayah adalah wujud konkret Sila ke-5: Keadilan Sosial bagi Seluruh Rakyat Indonesia."
      },
      {
        id: "skd-04",
        subtest: "TWK",
        topic: "Bela Negara",
        prompt: "Di era disinformasi digital, ancaman non-militer terhadap keutuhan NKRI sering muncul dalam bentuk adu domba berbasis SARA di media sosial. Wujud Bela Negara yang tepat bagi warga negara adalah...",
        options: [
          "Menghapus seluruh akun media sosial agar tidak terpapar informasi",
          "Melakukan verifikasi fakta (saring sebelum sharing) serta turut menyebarkan narasi persatuan",
          "Membalas setiap akun penyebar hoaks dengan hujatan serupa",
          "Menuntut pemerintah memutus akses internet secara nasional",
          "Acuh tak acuh selama tidak merugikan diri sendiri"
        ],
        answer: 1,
        explanation: "Literasi digital dan sikap verifikatif terhadap hoaks/SARA adalah bagian penting dari Bela Negara menghadapi ancaman non-militer terhadap persatuan bangsa."
      },
      {
        id: "skd-05",
        subtest: "TWK",
        topic: "Nasionalisme",
        prompt: "Sumpah Pemuda 28 Oktober 1928 menjadi tonggak penting nasionalisme Indonesia karena berhasil mentransformasikan perjuangan bangsa dari...",
        options: [
          "Perjuangan ekonomi menjadi perjuangan dagang internasional",
          "Perjuangan bersifat kedaerahan dan terpecah menjadi perjuangan persatuan nasional lintas suku",
          "Perjuangan bersenjata menjadi perjanjian bilateral dengan Belanda",
          "Sistem kerajaan menjadi sistem negara federal",
          "Gerakan mahasiswa luar negeri menjadi partai tunggal"
        ],
        answer: 1,
        explanation: "Sumpah Pemuda menyatukan organisasi pemuda kedaerahan (Jong Java, Jong Sumatranen Bond, Jong Celebes, dll.) ke dalam satu identitas: satu tanah air, satu bangsa, dan satu bahasa Indonesia."
      },
      {
        id: "skd-06",
        subtest: "TWK",
        topic: "Pilar Negara - Otonomi Daerah",
        prompt: "Berdasarkan UU Pemerintahan Daerah, urusan pemerintahan absolut yang sepenuhnya menjadi kewenangan Pemerintah Pusat dan TIDAK didesentralisasikan kepada Pemerintah Daerah meliputi...",
        options: [
          "Pendidikan, kesehatan, dan pekerjaan umum",
          "Politik luar negeri, pertahanan, keamanan, yustisi, moneter/fiskal nasional, dan agama",
          "Pertanian, kehutanan, dan kelautan",
          "Kependudukan, perhubungan, dan pariwisata",
          "Perdagangan daerah, koperasi, dan UMKM"
        ],
        answer: 1,
        explanation: "Hafalkan 6 Urusan Pemerintahan Absolut Pusat (Pasal 10 UU 23/2014): Politik luar negeri, Pertahanan, Keamanan, Yustisi, Moneter & Fiskal Nasional, serta Agama."
      },
      {
        id: "skd-07",
        subtest: "TWK",
        topic: "Bahasa Indonesia - EYD V",
        prompt: "Manakah penulisan kata baku yang seluruhnya BENAR menurut KBBI dan EYD V?",
        options: [
          "analisa, resiko, kwalitas, praktek",
          "analisis, risiko, kualitas, praktik",
          "analisis, resiko, kualitas, praktek",
          "analisa, risiko, kualitas, praktik",
          "analisis, risiko, kwalitas, praktik"
        ],
        answer: 1,
        explanation: "Bentuk baku yang tepat menurut KBBI adalah: analisis (bukan analisa), risiko (bukan resiko), kualitas (bukan kwalitas), dan praktik (bukan praktek). Keempat kata ini sangat sering dipakai dalam laporan audit BPK!"
      },
      {
        id: "skd-08",
        subtest: "TWK",
        topic: "Bahasa Indonesia - Ide Pokok",
        prompt: "Bacalah paragraf berikut: 'Digitalisasi pengelolaan keuangan negara mendorong transparansi pencatatan anggaran dari pusat hingga desa. Namun, kemudahan akses sistem informasi juga menghadirkan risiko baru berupa kebocoran data dan manipulasi siber. Oleh karena itu, penguatan keamanan informasi dan kompetensi audit berbasis data menjadi keharusan bagi setiap lembaga pengawas.' Gagasan utama paragraf tersebut adalah...",
        options: [
          "Digitalisasi keuangan hanya cocok diterapkan di pemerintah pusat",
          "Sistem informasi selalu menyebabkan kebocoran data negara",
          "Pentingnya penguatan keamanan informasi dan kompetensi audit berbasis data di era digitalisasi keuangan negara",
          "Lembaga pengawas harus kembali ke pencatatan manual",
          "Pengelolaan keuangan desa lebih rentan daripada pemerintah pusat"
        ],
        answer: 2,
        explanation: "Paragraf berpola induktif (simpulan di kalimat terakhir dengan penanda 'Oleh karena itu'): gagasan utamanya adalah keharusan memperkuat keamanan informasi dan kompetensi audit berbasis data."
      },
      {
        id: "skd-09",
        subtest: "TWK",
        topic: "Integritas & Antikorupsi",
        prompt: "Seorang pejabat menerima hadiah parcel hari raya bernilai Rp5.000.000 dari rekanan proyek pemerintah. Berdasarkan UU Tipikor (Pasal 12B UU 20/2001), agar tidak dianggap sebagai suap, pejabat tersebut wajib melaporkannya kepada KPK paling lambat...",
        options: [
          "7 hari kerja sejak diterimanya gratifikasi",
          "14 hari kerja sejak diterimanya gratifikasi",
          "30 hari kerja sejak diterimanya gratifikasi",
          "60 hari kerja sejak diterimanya gratifikasi",
          "90 hari kalender sejak diterimanya gratifikasi"
        ],
        answer: 2,
        explanation: "Pasal 12C ayat (2) UU No. 20 Tahun 2001 tentang Pemberantasan Tindak Pidana Korupsi: Pelaporan gratifikasi wajib dilakukan penerima paling lambat 30 (tiga puluh) hari kerja terhitung sejak tanggal gratifikasi tersebut diterima."
      },
      {
        id: "skd-10",
        subtest: "TWK",
        topic: "Pilar Negara - Hierarki Hukum",
        prompt: "Dalam sistem perundang-undangan Indonesia, pengujian peraturan perundang-undangan di bawah Undang-Undang terhadap Undang-Undang (misalnya PP atau Perda terhadap UU) merupakan kewenangan...",
        options: [
          "Mahkamah Konstitusi (MK)",
          "Mahkamah Agung (MA)",
          "Komisi Yudisial (KY)",
          "Dewan Perwakilan Rakyat (DPR)",
          "Kementerian Hukum"
        ],
        answer: 1,
        explanation: "Pasal 24A ayat (1) UUD 1945: Mahkamah Agung berwenang menguji peraturan perundang-undangan di bawah UU terhadap UU. Sedangkan Mahkamah Konstitusi (Pasal 24C) menguji UU terhadap UUD 1945."
      },

      // === TIU (12 Soal) ===
      {
        id: "skd-11",
        subtest: "TIU",
        topic: "Verbal - Analogi",
        prompt: "UNDANG-UNDANG : HAKIM = SPKN : ...",
        options: ["BENDAHARA", "PEMERIKSA", "REKANAN", "TERDAKWA", "NOTARIS"],
        answer: 1,
        explanation: "Relasi: Pedoman/standar kerja profesi. HAKIM berpedoman pada UNDANG-UNDANG; PEMERIKSA (BPK) berpedoman pada SPKN."
      },
      {
        id: "skd-12",
        subtest: "TIU",
        topic: "Verbal - Silogisme Jebakan",
        prompt: "Semua laporan keuangan yang disajikan sesuai SAP dan tidak memiliki salah saji material mendapat opini WTP. Laporan Keuangan Pemda X tidak mendapat opini WTP. Kesimpulan yang PASTI benar adalah...",
        options: [
          "Pemda X terbukti melakukan tindak pidana korupsi",
          "Laporan Keuangan Pemda X tidak disajikan sesuai SAP atau memiliki salah saji material",
          "Laporan Keuangan Pemda X pasti mendapat opini Tidak Wajar (TW)",
          "Semua pegawai Pemda X tidak kompeten",
          "Pemda X tidak menyerahkan laporan keuangan"
        ],
        answer: 1,
        explanation: "Logika Modus Tollens + Hukum De Morgan! Jika (A dan B) → C; fakta: ~C. Maka kesimpulan sah: ~(A dan B) = ~A ATAU ~B ('tidak sesuai SAP atau memiliki salah saji material'). Opsi lain terlalu jauh/tidak pasti."
      },
      {
        id: "skd-13",
        subtest: "TIU",
        topic: "Verbal - Silogisme Kuantor",
        prompt: "Jika seorang peserta lulus ambang batas TWK, TIU, dan TKP serta masuk peringkat 3 kali formasi, maka ia berhak mengikuti SKB. Rina tidak berhak mengikuti SKB. Kesimpulannya...",
        options: [
          "Rina pasti tidak lulus ambang batas TIU",
          "Rina tidak lulus salah satu ambang batas SKD atau tidak masuk peringkat 3 kali formasi",
          "Rina tidak hadir saat ujian SKD",
          "Rina lulus semua ambang batas tetapi terlambat mendaftar",
          "Tidak dapat ditarik kesimpulan"
        ],
        answer: 1,
        explanation: "Kembali ke Modus Tollens: syarat ikut SKB adalah (P ∧ Q). Karena Rina tidak berhak ikut SKB (~R), maka ~(P ∧ Q) = ~P ∨ ~Q (tidak lulus ambang batas ATAU tidak masuk peringkat 3x formasi)."
      },
      {
        id: "skd-14",
        subtest: "TIU",
        topic: "Verbal - Penalaran Analitis",
        prompt: "Lima pemeriksa (Ani, Budi, Citra, Doni, Eka) duduk berderet di 5 kursi (nomor 1 sampai 5 dari kiri ke kanan). Ketentuan: (1) Budi duduk di ujung paling kiri; (2) Citra duduk tepat di sebelah kanan Ani; (3) Eka duduk di kursi nomor 2; (4) Doni tidak duduk bersebelahan dengan Eka. Siapakah yang duduk di kursi nomor 5 (paling kanan)?",
        options: ["Ani", "Budi", "Citra", "Doni", "Eka"],
        answer: 3,
        explanation: "Susun langkah per langkah: Kursi 1 = Budi, Kursi 2 = Eka. Tersisa kursi 3, 4, 5 untuk Ani, Citra, Doni. Karena Doni tidak bersebelahan dengan Eka (kursi 2), maka Doni TIDAK boleh di kursi 3. Karena Ani dan Citra harus bersebelahan (A-C berurutan), pasangan A-C wajib menempati kursi 3 dan 4! Maka kursi nomor 5 PASTI ditempati Doni (urutan lengkap: Budi – Eka – Ani – Citra – Doni)."
      },
      {
        id: "skd-15",
        subtest: "TIU",
        topic: "Numerik - Deret Lompat",
        prompt: "Tentukan dua angka berikutnya pada deret: 3, 10, 6, 15, 12, 20, 24, ...",
        options: ["25, 48", "25, 36", "30, 48", "28, 48", "25, 40"],
        answer: 0,
        explanation: "Pola 2 larik (lompat satu angka)! Larik ganjil: 3, 6, 12, 24, ... (dikali 2 → selanjutnya 48). Larik genap: 10, 15, 20, ... (ditambah 5 → selanjutnya 25). Urutan berikutnya: 25, 48."
      },
      {
        id: "skd-16",
        subtest: "TIU",
        topic: "Numerik - Berhitung Cepat",
        prompt: "Hasil dari 37,5% × 64 + 25% × 40 adalah...",
        options: ["30", "32", "34", "36", "38"],
        answer: 2,
        explanation: "Trik Pecahan Istimewa: 37,5% = 3/8 dan 25% = 1/4. Maka (3/8 × 64) + (1/4 × 40) = (3 × 8) + 10 = 24 + 10 = 34."
      },
      {
        id: "skd-17",
        subtest: "TIU",
        topic: "Numerik - Perbandingan Senilai",
        prompt: "Seorang pemeriksa mampu memeriksa 18 berkas kontrak dalam waktu 45 menit. Dengan kecepatan yang sama, berapa berkas yang dapat diperiksa dalam waktu 2 jam?",
        options: ["36 berkas", "42 berkas", "45 berkas", "48 berkas", "54 berkas"],
        answer: 3,
        explanation: "Samakan satuan: 2 jam = 120 menit. Makin lama waktu, makin banyak berkas → Perbandingan Senilai! 18 / 45 = X / 120. Sederhanakan 18/45 (bagi 9) = 2/5. Maka X = (2/5) × 120 = 2 × 24 = 48 berkas."
      },
      {
        id: "skd-18",
        subtest: "TIU",
        topic: "Numerik - Perbandingan Kuantitatif",
        prompt: "Diketahui X = 2/3 dari 90 dan Y = 40% dari 150. Manakah hubungan yang benar antara X dan Y?",
        options: ["X > Y", "X < Y", "X = Y", "X = 2Y", "Hubungan X dan Y tidak dapat ditentukan"],
        answer: 2,
        explanation: "Hitung cepat: X = (2/3) × 90 = 60. Y = (40/100) × 150 = (2/5) × 150 = 60. Jadi X = Y!"
      },
      {
        id: "skd-19",
        subtest: "TIU",
        topic: "Numerik - Kecepatan & Berpapasan",
        prompt: "Tim A berangkat dari Kota P ke Kota Q berjarak 240 km dengan kecepatan 50 km/jam. Pada waktu yang sama, Tim B berangkat dari Kota Q ke Kota P dengan kecepatan 70 km/jam. Setelah berapa jam kedua tim berpapasan?",
        options: ["1,5 jam", "2 jam", "2,4 jam", "2,5 jam", "3 jam"],
        answer: 1,
        explanation: "Rumus Waktu Berpapasan (berangkat bersamaan) = Jarak Total ÷ (K1 + K2) = 240 ÷ (50 + 70) = 240 ÷ 120 = 2 jam."
      },
      {
        id: "skd-20",
        subtest: "TIU",
        topic: "Numerik - Rata-Rata Gabungan",
        prompt: "Rata-rata nilai 4 kali tryout SKD Sinta adalah 400. Setelah mengikuti tryout ke-5, rata-ratanya naik menjadi 410. Berapakah nilai tryout ke-5 Sinta?",
        options: ["420", "430", "440", "450", "460"],
        answer: 3,
        explanation: "Total 4 tryout = 4 × 400 = 1.600. Total 5 tryout = 5 × 410 = 2.050. Maka nilai tryout ke-5 = 2.050 - 1.600 = 450. (Trik cepat: 410 + 4×10 = 450!)."
      },
      {
        id: "skd-21",
        subtest: "TIU",
        topic: "Numerik - Persentase Diskon Bertingkat",
        prompt: "Harga sebuah buku referensi hukum adalah Rp200.000. Toko memberikan diskon 20%, lalu pemegang kartu anggota mendapat tambahan diskon 10% dari harga setelah diskon pertama. Berapa harga yang harus dibayar?",
        options: ["Rp140.000", "Rp144.000", "Rp150.000", "Rp160.000", "Rp170.000"],
        answer: 1,
        explanation: "Hati-hati jebakan! Diskon 20% + 10% BUKAN 30%. Setelah diskon 20%: Rp200.000 × 80% = Rp160.000. Diskon lagi 10%: Rp160.000 × 90% = Rp144.000."
      },
      {
        id: "skd-22",
        subtest: "TIU",
        topic: "Logika - Negasi Pernyataan",
        prompt: "Ingkaran (negasi) yang tepat dari pernyataan: 'Jika anggaran disetujui DPR, maka proyek segera dilaksanakan' adalah...",
        options: [
          "Jika anggaran tidak disetujui DPR, maka proyek tidak dilaksanakan",
          "Anggaran disetujui DPR dan proyek tidak segera dilaksanakan",
          "Anggaran tidak disetujui DPR atau proyek segera dilaksanakan",
          "Jika proyek dilaksanakan, maka anggaran disetujui DPR",
          "Anggaran tidak disetujui DPR dan proyek tidak dilaksanakan"
        ],
        answer: 1,
        explanation: "Rumus Wajib Logika: Negasi dari (P → Q) adalah (P ∧ ~Q). Jadi: 'Anggaran disetujui DPR DAN proyek tidak segera dilaksanakan'."
      },

      // === TKP (13 Soal - Skala 1 s.d. 5) ===
      {
        id: "skd-23",
        subtest: "TKP",
        topic: "Pelayanan Publik",
        prompt: "Seorang pemohon informasi publik mengeluh dengan nada tinggi karena merasa proses verifikasi terlalu lama. Padahal antrean sedang padat. Tindakan Anda...",
        options: [
          "Mendengarkan keluhannya dengan tenang, meminta maaf atas ketidaknyamanan antrean, menjelaskan estimasi waktu secara transparan, dan tetap melayani sesuai urutan antrean",
          "Mendahulukan permohonannya agar ia segera diam dan tidak mengganggu warga lain",
          "Memintanya menunggu di luar sampai emosinya reda",
          "Menjelaskan dengan suara lebih keras agar ia paham bahwa petugas sedang sibuk",
          "Mengabaikannya dan fokus memanggil nomor antrean berikutnya"
        ],
        scores: [5, 2, 3, 1, 2],
        answer: 0,
        explanation: "Skor 5 (Opsi A): Menunjukkan ketenangan emosional, empati, transparansi informasi, dan keadilan antrean (tidak diskriminatif)."
      },
      {
        id: "skd-24",
        subtest: "TKP",
        topic: "Profesionalisme",
        prompt: "Anda baru menyadari ada kesalahan kecil pada angka lampiran dokumen yang sudah Anda kirim ke atasan 10 menit lalu, namun atasan tampaknya belum menyadarinya. Sikap Anda...",
        options: [
          "Diam saja berharap atasan tidak memeriksa bagian lampiran",
          "Segera menghubungi atasan, mengakui kesalahan secara terbuka, dan langsung menyerahkan dokumen revisi yang sudah diperbaiki",
          "Menunggu sampai atasan menegur baru memperbaikinya",
          "Menyalahkan rekan yang memberi data mentah kepada saya",
          "Mengedit file di server diam-diam tanpa memberi tahu atasan"
        ],
        scores: [1, 5, 2, 1, 3],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Mengakui kesalahan secara jujur + langsung hadir membawa solusi (dokumen revisi). Ini mencerminkan akuntabilitas dan profesionalisme tinggi."
      },
      {
        id: "skd-25",
        subtest: "TKP",
        topic: "Jejaring Kerja",
        prompt: "Anda dipindahkan ke tim baru yang sebagian besar anggotanya sudah lama bekerja sama dan terlihat kurang terbuka kepada anggota baru. Sikap Anda...",
        options: [
          "Menjaga jarak dan bekerja sendiri saja agar tidak dianggap mengganggu",
          "Berinisiatif memperkenalkan diri, aktif mempelajari ritme kerja tim, dan menawarkan bantuan pada tugas yang sesuai kapasitas saya",
          "Melaporkan ke pimpinan bahwa tim baru tidak ramah",
          "Menunggu mereka mengajak bicara terlebih dahulu",
          "Berusaha mengkritik cara kerja lama mereka agar terlihat kompeten"
        ],
        scores: [2, 5, 1, 3, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Proaktif membangun relasi kerja yang hangat dan menunjukkan nilai tambah melalui kontribusi nyata."
      },
      {
        id: "skd-26",
        subtest: "TKP",
        topic: "Sosial Budaya",
        prompt: "Saat dinas lapangan di daerah yang mayoritas warganya menjalankan tradisi setempat pada jam istirahat siang, sebagian anggota tim Anda merasa terganggu. Sikap Anda...",
        options: [
          "Mengajak tim memahami dan menghormati tradisi setempat serta menyesuaikan jadwal diskusi internal agar kedua pihak sama-sama nyaman",
          "Meminta pemerintah daerah melarang tradisi tersebut selama tim kami bertugas",
          "Ikut mengeluh bersama tim agar solidaritas terjaga",
          "Memisahkan diri dari tim dan memihak warga setempat",
          "Mempercepat kepulangan tim meskipun tugas belum tuntas"
        ],
        scores: [5, 1, 2, 2, 1],
        answer: 0,
        explanation: "Skor 5 (Opsi A): Adaptif terhadap keberagaman budaya, menengahi dengan bijak, dan tetap menjaga kelancaran tugas dinas."
      },
      {
        id: "skd-27",
        subtest: "TKP",
        topic: "TIK",
        prompt: "Anda menerima email mencurigakan mengatasnamakan admin kepegawaian yang meminta Anda mengklik tautan dan memasukkan kata sandi akun dinas. Sikap Anda...",
        options: [
          "Segera mengisi kata sandi agar akun dinas tidak terblokir",
          "Tidak mengklik tautan tersebut, memverifikasi keabsahannya lewat saluran resmi IT, dan mengingatkan rekan lain akan potensi phishing",
          "Menghapus email tersebut tanpa memberi tahu siapa pun",
          "Meneruskan email tersebut ke seluruh grup kantor untuk menanyakan apakah asli",
          "Mengklik tautannya dulu untuk melihat tampilannya"
        ],
        scores: [1, 5, 4, 2, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Kesadaran keamanan siber (cybersecurity awareness) + protektif terhadap organisasi dengan melapor ke IT resmi dan mencegah rekan lain menjadi korban."
      },
      {
        id: "skd-28",
        subtest: "TKP",
        topic: "Anti Radikalisme",
        prompt: "Seorang rekan kerja baru sering menolak mengikuti upacara bendera dengan alasan tidak sesuai keyakinan pribadinya. Sebagai rekan satu unit, sikap Anda...",
        options: [
          "Mengucilkannya dari seluruh pergaulan kantor",
          "Mengajak berdialog secara persuasif dan santun mengenai kewajiban ASN serta nilai kebangsaan, lalu melaporkan kepada atasan untuk pembinaan sesuai aturan kepegawaian",
          "Membiarkannya karena itu hak pribadi masing-masing",
          "Memviralkan perilakunya di media sosial agar ditindak publik",
          "Ikut-ikutan tidak mengikuti upacara agar tidak repot"
        ],
        scores: [2, 5, 2, 1, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Kombinasi pendekatan dialogis/persuasif sekaligus kepatuhan pada mekanisme pembinaan resmi ASN."
      },
      {
        id: "skd-29",
        subtest: "TKP",
        topic: "Profesionalisme",
        prompt: "Atasan memberikan tugas mendadak di hari Jumat sore yang harus selesai Senin pagi, padahal Anda sudah merencanakan acara keluarga pada Sabtu pagi. Sikap Anda...",
        options: [
          "Menolak tugas tersebut karena di luar jam kerja reguler",
          "Mengerjakan sebagian besar tugas dengan fokus pada Jumat malam/Sabtu subuh atau berkoordinasi membagi porsi tim agar tugas tuntas tepat waktu tanpa mengorbankan kualitas",
          "Menerima tugas tetapi mengerjakannya asal-asalan Senin pagi",
          "Meminta rekan lajang menggantikan tugas saya seluruhnya",
          "Mengajukan izin sakit pada hari Senin"
        ],
        scores: [2, 5, 1, 2, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Komitmen tinggi pada target organisasi dengan manajemen waktu yang cerdas dan solutif."
      },
      {
        id: "skd-30",
        subtest: "TKP",
        topic: "Pelayanan Publik",
        prompt: "Instansi Anda membuka kanal pengaduan masyarakat secara daring, namun banyak pengaduan yang masuk berupa kritik tajam terhadap lambannya layanan unit Anda. Sikap Anda...",
        options: [
          "Menghapus komentar kritik yang bernada negatif agar citra instansi tetap baik",
          "Mengklasifikasikan kritik tersebut secara objektif sebagai bahan evaluasi perbaikan SOP layanan dan memberikan tanggapan yang konstruktif",
          "Menjelaskan bahwa keterlambatan adalah kesalahan pemohon sendiri",
          "Menutup sementara kanal pengaduan daring",
          "Membaca saja tanpa menindaklanjuti karena bukan tugas saya"
        ],
        scores: [1, 5, 2, 1, 2],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Keterbukaan terhadap umpan balik publik dan orientasi perbaikan berkelanjutan (continuous improvement)."
      },
      {
        id: "skd-31",
        subtest: "TKP",
        topic: "Jejaring Kerja",
        prompt: "Unit Anda memerlukan data realisasi proyek dari instansi eksternal yang terkenal sulit dihubungi. Langkah terbaik Anda...",
        options: [
          "Mengirim surat formal satu kali lalu menunggu sampai mereka membalas sendiri",
          "Membangun komunikasi resmi dan proaktif melalui surat dinas, tindak lanjut telepon/pertemuan koordinasi, serta menjelaskan manfaat data tersebut bagi akuntabilitas bersama",
          "Melaporkan langsung instansi tersebut sebagai pihak tidak kooperatif di hari pertama",
          "Menggunakan perkiraan angka sendiri agar laporan cepat selesai",
          "Meminta atasan saja yang menghubungi mereka karena jabatan saya masih staf"
        ],
        scores: [2, 5, 2, 1, 2],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Menunjukkan kemampuan koordinasi lintas instansi yang proaktif, persuasif, dan tetap berada dalam koridor formal."
      },
      {
        id: "skd-32",
        subtest: "TKP",
        topic: "Sosial Budaya",
        prompt: "Dalam sebuah rapat lintas daerah, dua peserta mulai berdebat emosional karena perbedaan istilah dan latar belakang budaya komunikasi (satu bernada keras tapi ramah, satu lagi merasa dibentak). Sikap Anda sebagai moderator/rekan...",
        options: [
          "Memihak peserta yang berbicara lebih pelan dan sopan",
          "Menenangkan suasana secara netral, meluruskan bahwa perbedaan intonasi adalah bagian dari gaya komunikasi budaya, dan mengarahkan diskusi kembali pada pokok masalah",
          "Menghentikan rapat selamanya karena situasi tidak kondusif",
          "Diam saja menonton karena bukan konflik saya",
          "Meminta peserta yang bersuara keras keluar dari ruangan"
        ],
        scores: [2, 5, 1, 2, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Kepekaan lintas budaya (cultural intelligence) dan kemampuan meredam konflik secara netral & produktif."
      },
      {
        id: "skd-33",
        subtest: "TKP",
        topic: "TIK",
        prompt: "Unit kerja Anda memiliki ribuan file peraturan perundang-undangan yang tersimpan acak di berbagai folder komputer sehingga tim sering kesulitan saat mencari dasar hukum temuan. Inisiatif Anda...",
        options: [
          "Membuat katalog digital terstruktur berdasarkan kategori & tahun (dengan fitur pencarian mudah) lalu membagikannya kepada seluruh tim",
          "Menyimpan salinan rapi hanya untuk komputer pribadi saya sendiri",
          "Mengeluhkan buruknya sistem arsip kepada rekan kerja",
          "Menunggu kantor membeli aplikasi mahal dari pihak ketiga",
          "Mencetak semua ribuan peraturan tersebut ke dalam map kertas"
        ],
        scores: [5, 3, 1, 2, 1],
        answer: 0,
        explanation: "Skor 5 (Opsi A): Inisiatif nyata memanfaatkan TIK untuk memecahkan masalah kerja bersama dan meningkatkan produktivitas tim."
      },
      {
        id: "skd-34",
        subtest: "TKP",
        topic: "Anti Radikalisme",
        prompt: "Saat melakukan verifikasi berkas pengadaan atau kegiatan masyarakat, Anda melihat logo organisasi yang telah resmi dilarang pemerintah karena bertentangan dengan Pancasila tercantum pada proposal salah satu pihak. Sikap Anda...",
        options: [
          "Tetap memprosesnya selama administrasi keuangannya rapi",
          "Menghentikan proses verifikasi berkas tersebut, mendokumentasikan temuan secara objektif, dan melaporkannya kepada pimpinan sesuai ketentuan hukum yang berlaku",
          "Menyobek proposal tersebut di hadapan pemohon",
          "Menasihati pemohon lalu meloloskan berkasnya setelah logonya dicoret",
          "Menyerahkan berkas ke rekan lain agar saya tidak terlibat"
        ],
        scores: [1, 5, 2, 2, 1],
        answer: 1,
        explanation: "Skor 5 (Opsi B): Tegas terhadap organisasi terlarang yang bertentangan dengan ideologi negara, namun tetap bertindak prosedural, terdokumentasi, dan melapor berjenjang."
      },
      {
        id: "skd-35",
        subtest: "TKP",
        topic: "Profesionalisme",
        prompt: "Anda mendapatkan penugasan ke luar kota untuk mengaudit selama 3 minggu. Di minggu kedua, Anda merasa kelelahan fisik karena ritme kerja padat. Sikap Anda...",
        options: [
          "Mengatur ulang manajemen waktu kerja & istirahat, menjaga asupan kesehatan, serta berkomunikasi terbuka dengan Ketua Tim untuk pembagian beban kerja yang realistis agar kualitas pemeriksaan tetap terjaga",
          "Mengurangi ketelitian pengujian bukti agar bisa pulang lebih cepat",
          "Memaksakan begadang setiap malam hingga akhirnya jatuh sakit",
          "Meminta izin pulang ke rumah di tengah penugasan tanpa alasan darurat",
          "Menyerahkan bagian pekerjaan saya kepada anggota tim paling junior"
        ],
        scores: [5, 1, 3, 1, 2],
        answer: 0,
        explanation: "Skor 5 (Opsi A): Menunjukkan manajemen diri yang sehat, komunikasi profesional dengan Ketua Tim, dan menjaga mutu hasil kerja."
      }
    ]
  }
);
