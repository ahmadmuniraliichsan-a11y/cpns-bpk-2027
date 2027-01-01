// Bank Soal CAT Bagian 2: Paket 3 (Simulasi CAT SKB BPK - 40 Soal) & Paket 4 (Klinik Penguat Lulusan Hukum - 20 Soal)
window.BPK_DATA = window.BPK_DATA || {};
window.BPK_DATA.packages = window.BPK_DATA.packages || [];

window.BPK_DATA.packages.push(
  // =========================================================================
  // PAKET 3: SIMULASI CAT SKB PEMERIKSA AHLI PERTAMA BPK (40 SOAL / 40 MENIT)
  // =========================================================================
  {
    id: "pkg-skb",
    badge: "FASE 2: SKB BPK",
    category: "SKB",
    title: "Paket 3: Simulasi CAT SKB Pemeriksa Ahli Pertama BPK",
    description: "40 soal terkurasi sesuai kisi-kisi resmi KemenPANRB (15 Kemampuan Umum + 25 Kemampuan Khusus: UU Keuangan Negara, SPKN, Opini, SPIP, SAP, Audit, Hukum & PBJ).",
    durationMinutes: 40,
    type: "skb",
    questions: [
      // === KEMAMPUAN UMUM (15 Soal) ===
      {
        id: "skb-01",
        subtest: "SKB Umum",
        topic: "Sejarah & Konstitusi BPK",
        prompt: "Siapakah Ketua Badan Pemeriksa Keuangan (BPK) yang pertama saat BPK mulai beroperasi pada 1 Januari 1947 di Magelang?",
        options: ["Mr. Sjafruddin Prawiranegara", "R. Soerasno", "Drs. Mohammad Hatta", "R. Soepomo", "Prof. Dr. Sumitro Djojohadikusumo"],
        answer: 1,
        explanation: "Ketua BPK pertama adalah R. Soerasno (diangkat berdasarkan Penetapan Pemerintah No. 11/OEM tanggal 28 Desember 1946)."
      },
      {
        id: "skb-02",
        subtest: "SKB Umum",
        topic: "Kelembagaan BPK (UUD 1945)",
        prompt: "Berdasarkan Pasal 23E ayat (2) UUD NRI Tahun 1945, hasil pemeriksaan keuangan negara oleh BPK diserahkan kepada...",
        options: [
          "Presiden dan Menteri Keuangan saja",
          "DPR, DPD, dan DPRD sesuai dengan kewenangannya",
          "Mahkamah Agung dan Kejaksaan Agung",
          "MPR dan Presiden",
          "KPK dan Kepolisian Negara RI"
        ],
        answer: 1,
        explanation: "Pasal 23E ayat (2) UUD 1945: 'Hasil pemeriksaan keuangan negara diserahkan kepada Dewan Perwakilan Rakyat, Dewan Perwakilan Daerah, dan Dewan Perwakilan Rakyat Daerah, sesuai dengan kewenangannya.'"
      },
      {
        id: "skb-03",
        subtest: "SKB Umum",
        topic: "Kelembagaan BPK (UU 15/2006)",
        prompt: "Manakah di bawah ini yang merupakan kewenangan BPK menurut Pasal 9 UU No. 15 Tahun 2006?",
        options: [
          "Melakukan penangkapan dan penahanan terhadap tersangka korupsi keuangan negara",
          "Menentukan objek pemeriksaan, merencanakan dan melaksanakan pemeriksaan, serta meminta keterangan/dokumen yang wajib diberikan pengelola keuangan negara",
          "Menetapkan tarif pajak dan besaran APBN setiap tahun",
          "Memutus perkara pidana korupsi di tingkat pertama",
          "Menyusun laporan keuangan kementerian/lembaga atas nama pemerintah"
        ],
        answer: 1,
        explanation: "BPK adalah pemeriksa eksternal yang mandiri (bukan penyidik/penuntut pidana, dan bukan penyusun laporan keuangan pemerintah). Wewenangnya meliputi menentukan objek/metode pemeriksaan serta meminta keterangan/dokumen wajib dari entitas."
      },
      {
        id: "skb-04",
        subtest: "SKB Umum",
        topic: "Kelembagaan BPK (UUD 1945)",
        prompt: "Menurut Pasal 23G ayat (1) UUD NRI Tahun 1945, di manakah kedudukan Badan Pemeriksa Keuangan?",
        options: [
          "Hanya di ibu kota negara tanpa perwakilan daerah",
          "Di ibu kota negara dan memiliki perwakilan di setiap provinsi",
          "Di ibu kota negara dan memiliki perwakilan di setiap kabupaten/kota",
          "Di bawah koordinasi Kementerian Keuangan di tiap provinsi",
          "Di setiap wilayah pengadilan tinggi"
        ],
        answer: 1,
        explanation: "Pasal 23G ayat (1) UUD 1945: 'Badan Pemeriksa Keuangan berkedudukan di ibu kota negara, dan memiliki perwakilan di setiap provinsi.' (Inilah alasan penempatan CPNS BPK tersebar di seluruh provinsi di Indonesia!)."
      },
      {
        id: "skb-05",
        subtest: "SKB Umum",
        topic: "Kode Etik BPK & Budaya IIP",
        prompt: "Dalam Kode Etik BPK (diperbarui melalui Peraturan BPK No. 2 Tahun 2026, menggantikan PerBPK No. 4/2018), sikap melaksanakan pemeriksaan dengan kehati-hatian profesional (due professional care), ketelitian, dan berpedoman pada SPKN merupakan pengejawantahan dari nilai dasar...",
        options: ["Integritas", "Independensi", "Profesionalisme", "Loyalitas", "Kepatutan"],
        answer: 2,
        explanation: "Hafalkan pembedanya: Integritas = jujur, utuh, tolak gratifikasi; Independensi = tidak memihak & bebas benturan kepentingan; Profesionalisme = kompeten, cermat/kehati-hatian profesional (due professional care), dan taat SPKN."
      },
      {
        id: "skb-06",
        subtest: "SKB Umum",
        topic: "Penegakan Kode Etik BPK",
        prompt: "Untuk menegakkan Kode Etik bagi Anggota dan Pemeriksa BPK, BPK membentuk sebuah majelis yang disebut...",
        options: [
          "Dewan Pengawas Pemeriksa",
          "Majelis Kehormatan Kode Etik (MKKE) BPK",
          "Komisi Disiplin Keuangan Negara",
          "Mahkamah Pemeriksa Negara",
          "Inspektorat Etik Eksternal"
        ],
        answer: 1,
        explanation: "Pasal 29 UU No. 15 Tahun 2006 dan Peraturan BPK tentang Kode Etik mengatur bahwa penegakan kode etik dilaksanakan oleh Majelis Kehormatan Kode Etik (MKKE) BPK."
      },
      {
        id: "skb-07",
        subtest: "SKB Umum",
        topic: "ASN & JF Pemeriksa",
        prompt: "Berdasarkan UU ASN (UU No. 20 Tahun 2023) dan Core Values ASN BerAKHLAK, nilai yang menekankan kewajiban ASN untuk memegang teguh ideologi Pancasila, UUD 1945, setia pada NKRI, serta menjaga rahasia jabatan dan negara adalah...",
        options: ["Akuntabel", "Kompeten", "Harmonis", "Loyal", "Adaptif"],
        answer: 3,
        explanation: "Core Values ASN BerAKHLAK: Berorientasi Pelayanan, Akuntabel, Kompeten, Harmonis, Loyal (setia pada Pancasila/UUD/NKRI & jaga rahasia jabatan), Adaptif, Kolaboratif."
      },
      {
        id: "skb-08",
        subtest: "SKB Umum",
        topic: "ASN & JF Pemeriksa",
        prompt: "Tugas utama yang melekat pada jenjang Pemeriksa Ahli Pertama dalam sebuah tim pemeriksaan BPK adalah...",
        options: [
          "Menandatangani Laporan Hasil Pemeriksaan (LHP) akhir atas nama Anggota BPK",
          "Melaksanakan prosedur pemeriksaan sesuai Program Pemeriksaan (P2), mengumpulkan bukti, serta menyusun Kertas Kerja Pemeriksaan (KKP)",
          "Menetapkan kebijakan makro audit nasional",
          "Memimpin seluruh BPK Perwakilan di tingkat provinsi",
          "Menjadi Penanggung Jawab (PJ) seluruh pemeriksaan laporan keuangan pusat"
        ],
        answer: 1,
        explanation: "Pemeriksa Ahli Pertama berperan sebagai Anggota Tim pelaksana teknis di lapangan: menjalankan prosedur P2, menguji dokumen/fisik, mendokumentasikan KKP, dan membantu merumuskan konsep temuan di bawah supervisi Ketua Tim."
      },
      {
        id: "skb-09",
        subtest: "SKB Umum",
        topic: "Bahasa Indonesia dalam LHP",
        prompt: "Dalam penyusunan Laporan Hasil Pemeriksaan (LHP), penggunaan kata depan 'di' yang BENAR secara ejaan terdapat pada kalimat...",
        options: [
          "Bukti transaksi tidak ditemukan didalam brankas bendahara.",
          "Pekerjaan tersebut di laksanakan tanpa kontrak tertulis.",
          "Tim menemukan selisih kas di ruang bendahara yang belum disetor ke kas daerah.",
          "Dokumen pendukung di simpan ditempat yang tidak aman.",
          "Rekonsiliasi aset dilakukan diantara dua dinas terkait."
        ],
        answer: 2,
        explanation: "Aturan EYD V: 'di' sebagai kata depan (tempat) ditulis TERPISAH ('di ruang bendahara'); 'di-' sebagai awalan kata kerja pasif ditulis SERANGKAI ('dilaksanakan', 'disimpan'). Opsi C satu-satunya yang 100% tepat."
      },
      {
        id: "skb-10",
        subtest: "SKB Umum",
        topic: "Dasar Komunikasi Pemeriksaan",
        prompt: "Tahap komunikasi formal pertama antara tim pemeriksa BPK dan pimpinan entitas yang diperiksa untuk menyampaikan tujuan, lingkup, jadwal, serta permintaan dokumen awal disebut...",
        options: [
          "Exit Meeting",
          "Entry Meeting (Pertemuan Awal)",
          "Press Conference",
          "Focus Group Discussion",
          "Debriefing Internal"
        ],
        answer: 1,
        explanation: "Dalam siklus pemeriksaan BPK: Entry Meeting = pertemuan awal menyampaikan lingkup/jadwal pemeriksaan; Exit Meeting = pertemuan akhir membahas konsep temuan pemeriksaan dan meminta tanggapan resmi pimpinan entitas."
      },
      {
        id: "skb-11",
        subtest: "SKB Umum",
        topic: "Pengadaan Barang/Jasa (PBJ)",
        prompt: "Seorang penyedia jasa konstruksi terlambat menyelesaikan pekerjaan selama 15 hari kalender dari batas waktu kontrak senilai Rp2.000.000.000 (denda dihitung dari nilai keseluruhan kontrak sesuai syarat kontrak). Berapakah besaran denda keterlambatan sebesar 1‰ (satu permil) per hari yang wajib dikenakan?",
        options: ["Rp15.000.000", "Rp20.000.000", "Rp30.000.000", "Rp45.000.000", "Rp300.000.000"],
        answer: 2,
        explanation: "1‰ (satu permil) = 1/1.000 = 0,1% per hari. Per hari: (1/1.000) × Rp2.000.000.000 = Rp2.000.000. Selama 15 hari = 15 × Rp2.000.000 = Rp30.000.000. (Soal hitungan PBJ seperti ini sangat khas keluar di SKB BPK!)."
      },
      {
        id: "skb-12",
        subtest: "SKB Umum",
        topic: "Pengadaan Barang/Jasa (PBJ)",
        prompt: "Tindakan Pejabat Pembuat Komitmen (PPK) memecah satu paket pengadaan barang kantor senilai Rp550.000.000 menjadi tiga paket masing-masing di bawah Rp200.000.000 dengan spesifikasi dan lokasi sama agar dapat ditunjuk lewat Pengadaan Langsung melanggar larangan PBJ (Perpres 16/2018 jo. Perpres 46/2025) karena...",
        options: [
          "Memperlambat serapan anggaran akhir tahun",
          "Merupakan praktik pemecahan paket untuk menghindari tender/seleksi",
          "Menambah beban kerja penyedia lokal",
          "Tidak menggunakan e-katalog internasional",
          "Mengurangi jumlah pajak pertambahan nilai"
        ],
        answer: 1,
        explanation: "Dalam Perpres PBJ, PPK dilarang melakukan pemecahan paket pengadaan dengan maksud menghindari metode tender/seleksi. Ini adalah salah satu temuan kepatuhan klasik yang sering diungkap Pemeriksa BPK!"
      },
      {
        id: "skb-13",
        subtest: "SKB Umum",
        topic: "Matematika Dasar Audit",
        prompt: "Dari 250 dokumen kuitansi perjalanan dinas, tim pemeriksa mengambil sampel acak sebesar 20%. Dari sampel yang diperiksa, ditemukan 10% kuitansi fiktif. Berapa lembar kuitansi fiktif yang ditemukan dalam sampel tersebut?",
        options: ["2 lembar", "4 lembar", "5 lembar", "10 lembar", "25 lembar"],
        answer: 2,
        explanation: "Jumlah sampel = 20% × 250 = 50 lembar. Kuitansi fiktif dalam sampel = 10% × 50 = 5 lembar."
      },
      {
        id: "skb-14",
        subtest: "SKB Umum",
        topic: "Pengadaan Barang/Jasa (PBJ)",
        prompt: "Harga Perkiraan Sendiri (HPS) dalam pengadaan barang/jasa pemerintah ditetapkan oleh PPK dan bersifat...",
        options: [
          "Rahasia total bahkan nilai totalnya tidak boleh diumumkan",
          "Nilai total HPS terbuka dan tidak rahasia, sedangkan rincian perhitungannya bersifat rahasia",
          "Baik nilai total maupun rincian HPS wajib diumumkan secara terbuka kepada seluruh peserta",
          "Hanya boleh diketahui oleh auditor BPK setelah proyek selesai",
          "Ditentukan oleh penyedia barang pemenang tender"
        ],
        answer: 1,
        explanation: "Sesuai Pasal 26 Perpres 16/2018 jo. Perpres 12/2021: Nilai total HPS bersifat terbuka dan tidak bersifat rahasia, sedangkan rincian perhitungan HPS bersifat rahasia."
      },
      {
        id: "skb-15",
        subtest: "SKB Umum",
        topic: "Matematika Dasar Audit",
        prompt: "Pada Tahun 2025 belanja pegawai suatu dinas sebesar Rp12 miliar. Pada Tahun 2026 meningkat menjadi Rp15 miliar. Berapa persen kenaikan belanja pegawai tersebut?",
        options: ["15%", "20%", "25%", "30%", "33,3%"],
        answer: 2,
        explanation: "Persentase kenaikan = (Selisih ÷ Nilai Awal) × 100% = ((15 - 12) ÷ 12) × 100% = (3/12) × 100% = 1/4 × 100% = 25%."
      },

      // === KEMAMPUAN KHUSUS (25 Soal) ===
      {
        id: "skb-16",
        subtest: "SKB Khusus",
        topic: "UU 17/2003 Keuangan Negara",
        prompt: "Berdasarkan Pasal 12 Penjelasan UU No. 17 Tahun 2003 tentang Keuangan Negara, batas maksimal defisit APBN dan kumulatif pinjaman (utang) pemerintah terhadap Produk Domestik Bruto (PDB) adalah...",
        options: [
          "Defisit maksimal 2% PDB dan utang maksimal 50% PDB",
          "Defisit maksimal 3% PDB dan utang maksimal 60% PDB",
          "Defisit maksimal 5% PDB dan utang maksimal 60% PDB",
          "Defisit maksimal 3% PDB dan utang maksimal 75% PDB",
          "Defisit maksimal 4% PDB dan utang maksimal 50% PDB"
        ],
        answer: 1,
        explanation: "Angka sakti fiskal Indonesia (Penjelasan Pasal 12 ayat 3 UU 17/2003): Defisit APBN maksimal 3% dari PDB dan akumulasi utang maksimal 60% dari PDB."
      },
      {
        id: "skb-17",
        subtest: "SKB Khusus",
        topic: "UU 17/2003 Keuangan Negara",
        prompt: "Mengapa BPK berwenang memeriksa pengelolaan keuangan pada BUMN/BUMD meskipun bentuk badan hukumnya adalah Perseroan Terbatas (PT)?",
        options: [
          "Karena seluruh direksi BUMN berstatus PNS",
          "Karena menurut Pasal 2 huruf g UU No. 17 Tahun 2003, kekayaan negara/daerah yang dipisahkan pada perusahaan negara/daerah termasuk ruang lingkup Keuangan Negara",
          "Karena BUMN tidak boleh diaudit oleh Kantor Akuntan Publik",
          "Karena seluruh modal BUMN berasal dari pinjaman luar negeri",
          "Karena BPK merupakan pemegang saham mayoritas BUMN"
        ],
        answer: 1,
        explanation: "Ini titik hukum penting yang sering diperdebatkan di ranah Hukum Keuangan Negara (juga diperkuat Putusan MK No. 48/PUU-XI/2013 & 62/PUU-XI/2013): kekayaan negara yang dipisahkan pada BUMN/BUMD tetap merupakan bagian Keuangan Negara sehingga berada dalam mandat pemeriksaan BPK."
      },
      {
        id: "skb-18",
        subtest: "SKB Khusus",
        topic: "UU 1/2004 Perbendaharaan Negara",
        prompt: "Sesuai Pasal 10 ayat (3) UU No. 1 Tahun 2004 tentang Perbendaharaan Negara, Bendahara Penerimaan dan Bendahara Pengeluaran dilarang merangkap jabatan sebagai...",
        options: [
          "Pegawai Negeri Sipil tetap",
          "Pengguna Anggaran (PA) / Kuasa Pengguna Anggaran (KPA) atau Pejabat Pembuat Komitmen (PPK)",
          "Peserta pelatihan keuangan negara",
          "Anggota koperasi pegawai",
          "Penyusun arsip kuitansi kas"
        ],
        answer: 1,
        explanation: "Prinsip pemisahan fungsi (segregation of duties) di UU 1/2004: Bendahara (yang memegang kas) dilarang keras merangkap sebagai PA/KPA atau PPK (yang mengotorisasi kontrak/pengeluaran) untuk mencegah penyalahgunaan kas."
      },
      {
        id: "skb-19",
        subtest: "SKB Khusus",
        topic: "UU 1/2004 Perbendaharaan Negara",
        prompt: "Sebuah perusahaan swasta memenangkan gugatan perdata terhadap Pemda dan memohon pengadilan menyita gedung kantor dinas milik Pemda sebagai jaminan pelunasan. Ditinjau dari Pasal 50 UU No. 1 Tahun 2004, permohonan penyitaan barang milik daerah tersebut...",
        options: [
          "Dapat dikabulkan langsung oleh juru sita pengadilan",
          "Dilarang oleh undang-undang, karena pihak mana pun dilarang melakukan penyitaan terhadap uang/barang milik negara/daerah",
          "Diperbolehkan asalkan mendapat izin lisan dari Bendahara",
          "Diperbolehkan jika nilai gugatan di atas Rp1 miliar",
          "Hanya dilarang untuk aset pemerintah pusat, bukan pemerintah daerah"
        ],
        answer: 1,
        explanation: "Pasal 50 UU No. 1 Tahun 2004 melarang pihak mana pun melakukan penyitaan terhadap uang/surat berharga milik negara/daerah maupun barang bergerak/tidak bergerak milik negara/daerah. Pelunasan putusan pengadilan harus dianggarkan melalui mekanisme APBN/APBD."
      },
      {
        id: "skb-20",
        subtest: "SKB Khusus",
        topic: "UU 15/2004 Pemeriksaan",
        prompt: "Setelah menerima Laporan Hasil Pemeriksaan (LHP) dari BPK, pejabat entitas yang diperiksa wajib menindaklanjuti rekomendasi BPK dan memberikan jawaban/penjelasan selambat-lambatnya...",
        options: ["14 hari", "30 hari", "45 hari", "60 hari", "90 hari"],
        answer: 3,
        explanation: "Pasal 20 ayat (3) UU No. 15 Tahun 2004: Jawaban atau penjelasan kepada BPK tentang tindak lanjut atas rekomendasi dalam LHP disampaikan selambat-lambatnya 60 (enam puluh) hari setelah LHP diterima."
      },
      {
        id: "skb-21",
        subtest: "SKB Khusus",
        topic: "UU 15/2004 Pemeriksaan",
        prompt: "Berapa lama batas waktu BPK untuk menyampaikan Laporan Hasil Pemeriksaan (LHP) atas LKPP/LKPD sejak menerima laporan keuangan unaudited dari pemerintah?",
        options: [
          "1 bulan sejak laporan keuangan diterima",
          "2 bulan sejak laporan keuangan diterima",
          "3 bulan sejak laporan keuangan diterima",
          "6 bulan sejak laporan keuangan diterima",
          "60 hari kerja sejak tahun anggaran berakhir"
        ],
        answer: 1,
        explanation: "Pasal 17 ayat (2) & (3) UU No. 15 Tahun 2004: LHP atas LKPP dan LKPD disampaikan BPK selambat-lambatnya 2 (dua) bulan setelah menerima laporan keuangan dari Pemerintah Pusat/Daerah."
      },
      {
        id: "skb-22",
        subtest: "SKB Khusus",
        topic: "UU 15/2004 - Ketentuan Pidana",
        prompt: "Seorang kepala dinas secara sengaja menolak menyerahkan dokumen SPJ dan menghalang-halangi tim BPK memasuki gudang barang milik daerah. Berdasarkan Pasal 24 UU No. 15 Tahun 2004, ancaman pidana maksimal bagi perbuatan tersebut adalah...",
        options: [
          "Sanksi teguran tertulis saja tanpa ancaman pidana",
          "Penjara maksimal 6 bulan dan/atau denda Rp50 juta",
          "Penjara maksimal 1 tahun 6 bulan dan/atau denda paling banyak Rp500.000.000",
          "Penjara maksimal 5 tahun dan/atau denda Rp1 miliar",
          "Pemberhentian sementara dari jabatan selama 3 bulan"
        ],
        answer: 2,
        explanation: "Pasal 24 UU No. 15 Tahun 2004: Setiap orang yang dengan sengaja tidak memenuhi kewajiban menyerahkan dokumen/keterangan atau mencegah/menghalangi/menggagalkan pelaksanaan pemeriksaan dipidana penjara paling lama 1 tahun 6 bulan dan/atau denda paling banyak Rp500.000.000."
      },
      {
        id: "skb-23",
        subtest: "SKB Khusus",
        topic: "Jenis Pemeriksaan BPK",
        prompt: "BPK melakukan audit khusus untuk menghitung kerugian keuangan negara atas dugaan tindak pidana korupsi proyek pembangunan jembatan atas permintaan penyidik. Jenis pemeriksaan ini termasuk...",
        options: [
          "Pemeriksaan Keuangan",
          "Pemeriksaan Kinerja",
          "Pemeriksaan Dengan Tujuan Tertentu (PDTT) — Pemeriksaan Investigatif/PKN",
          "Pemeriksaan Rutin Semesteran",
          "Pemeriksaan Opini Wajar"
        ],
        answer: 2,
        explanation: "Pemeriksaan kepatuhan, pemeriksaan investigatif, dan penghitungan kerugian negara (PKN) termasuk kategori Pemeriksaan Dengan Tujuan Tertentu (PDTT) sesuai Pasal 4 ayat (4) UU 15/2004."
      },
      {
        id: "skb-24",
        subtest: "SKB Khusus",
        topic: "SPKN (PerBPK 1/2017)",
        prompt: "Ketentuan mengenai perencanaan pemeriksaan, pemahaman entitas, penilaian risiko, serta pengumpulan bukti pemeriksaan yang cukup dan tepat dalam Standar Pemeriksaan Keuangan Negara (SPKN — struktur PSP dan diperbarui dalam Peraturan BPK No. 1 Tahun 2026) termasuk bagian...",
        options: [
          "Standar Umum (PSP 100)",
          "Standar Pelaksanaan Pemeriksaan (PSP 200)",
          "Standar Pelaporan Pemeriksaan (PSP 300)",
          "Lampiran Kode Etik",
          "Pedoman Manajemen SDM"
        ],
        answer: 1,
        explanation: "Standar Pelaksanaan Pemeriksaan (PSP 200, tetap menjadi inti pelaksanaan pada SPKN terbaru PerBPK No. 1 Tahun 2026) mengatur perencanaan, perolehan bukti yang cukup & tepat, serta pengembangan temuan."
      },
      {
        id: "skb-25",
        subtest: "SKB Khusus",
        topic: "SPKN (PerBPK 1/2017)",
        prompt: "Sikap yang mencakup pikiran yang selalu mempertanyakan dan melakukan evaluasi secara kritis terhadap bukti pemeriksaan serta mewaspadai kondisi indikasi kecurangan dalam SPKN disebut...",
        options: [
          "Konflik Kepentingan",
          "Skeptisisme Profesional (Professional Skepticism)",
          "Opini Mutlak",
          "Asumsi Kepatuhan",
          "Kewenangan Diskresi"
        ],
        answer: 1,
        explanation: "Skeptisisme profesional (diatur dalam Kerangka Konseptual & PSP 100 SPKN) bukan berarti mencurigai auditee secara membabi buta, melainkan tidak langsung percaya begitu saja tanpa mengevaluasi bukti secara kritis."
      },
      {
        id: "skb-26",
        subtest: "SKB Khusus",
        topic: "Opini BPK",
        prompt: "Manakah yang merupakan 4 kriteria penetapan opini BPK berdasarkan Penjelasan Pasal 16 ayat (1) UU No. 15 Tahun 2004?",
        options: [
          "Kesesuaian SAP, Kecukupan Pengungkapan, Kepatuhan terhadap Perundang-undangan, dan Efektivitas SPI",
          "Besaran PAD, Jumlah Pegawai, Kepatuhan Pajak, dan Luas Wilayah",
          "Kesesuaian SAP, Tingkat Serapan Anggaran, Kepuasan Masyarakat, dan Kecepatan Laporan",
          "Independensi, Integritas, Profesionalisme, dan Transparansi",
          "Ekonomi, Efisiensi, Efektivitas, dan Kepatuhan"
        ],
        answer: 0,
        explanation: "Ingat akronim S-P-K-S: (1) Kesesuaian dengan SAP, (2) Kecukupan Pengungkapan, (3) Kepatuhan terhadap peraturan perundang-undangan, dan (4) Efektivitas SPI."
      },
      {
        id: "skb-27",
        subtest: "SKB Khusus",
        topic: "Opini BPK",
        prompt: "Dalam pemeriksaan laporan keuangan Pemda Y, ditemukan kesalahan pencatatan aset tetap senilai Rp15 miliar yang melampaui batas materialitas, namun pos-pos laporan keuangan lainnya (kas, pendapatan, belanja, kewajiban) telah disajikan wajar sesuai SAP sehingga dampaknya TIDAK pervasif. Opini yang tepat diberikan BPK adalah...",
        options: [
          "Wajar Tanpa Pengecualian (WTP)",
          "Wajar Dengan Pengecualian (WDP / Qualified Opinion)",
          "Tidak Wajar (TW / Adverse Opinion)",
          "Tidak Memberikan Pendapat (TMP / Disclaimer)",
          "Wajar Dengan Penekanan Suatu Hal"
        ],
        answer: 1,
        explanation: "Pembeda utama WDP vs TW: Salah saji material + TIDAK pervasif = WDP (Qualified). Salah saji material + PERVASIF (merusak kewajaran seluruh laporan) = TW (Adverse)."
      },
      {
        id: "skb-28",
        subtest: "SKB Khusus",
        topic: "Proses Bisnis Pemerintahan Pusat & Daerah",
        prompt: "Dokumen pelaksanaan anggaran yang menjadi dasar pengeluaran dana di tingkat Kementerian/Lembaga Pemerintah Pusat disebut..., sedangkan pada tingkat Pemerintah Daerah disebut...",
        options: [
          "DPA dan DIPA",
          "DIPA dan DPA-SKPD",
          "RKAKL dan RPJMD",
          "SPM dan SP2D",
          "LKPP dan LKPD"
        ],
        answer: 1,
        explanation: "Hafalkan pasangan istilah proses bisnis Pusat vs Daerah: Pusat = DIPA (Daftar Isian Pelaksanaan Anggaran); Daerah = DPA-SKPD (Dokumen Pelaksanaan Anggaran Satuan Kerja Perangkat Daerah)."
      },
      {
        id: "skb-29",
        subtest: "SKB Khusus",
        topic: "Proses Bisnis Keuangan (Belanja)",
        prompt: "Urutan dokumen pencairan dana belanja pada kas negara yang benar secara kronologis adalah...",
        options: [
          "SP2D → SPM → SPP",
          "SPP → SPM → SP2D",
          "SPM → SPP → SP2D",
          "DIPA → SP2D → SPP",
          "Kontrak → SP2D → SPM"
        ],
        answer: 1,
        explanation: "Alur pencairan dana: PPK menerbitkan SPP (Surat Permintaan Pembayaran) → PPSPM menguji dan menerbitkan SPM (Surat Perintah Membayar) → KPPN/BUD menerbitkan SP2D (Surat Perintah Pencairan Dana) untuk mencairkan uang dari kas."
      },
      {
        id: "skb-30",
        subtest: "SKB Khusus",
        topic: "SPIP (PP 60/2008)",
        prompt: "Kebijakan pimpinan instansi melakukan pemisahan fungsi antara pengelola kas dan pengotorisasi belanja, rekonsiliasi bank berkala, serta pengamanan fisik gudang persediaan termasuk ke dalam unsur SPIP...",
        options: [
          "Lingkungan Pengendalian",
          "Penilaian Risiko",
          "Kegiatan Pengendalian",
          "Informasi dan Komunikasi",
          "Pemantauan Pengendalian Intern"
        ],
        answer: 2,
        explanation: "Kegiatan Pengendalian (unsur ke-3 SPIP) mencakup tindakan konkret untuk mengurangi risiko: pemisahan fungsi, otorisasi transaksi, pengendalian fisik atas aset, dan rekonsiliasi."
      },
      {
        id: "skb-31",
        subtest: "SKB Khusus",
        topic: "Akuntansi Pemerintahan (SAP PP 71/2010)",
        prompt: "Di antara 7 komponen Laporan Keuangan Pemerintah berdasarkan PP No. 71 Tahun 2010, laporan yang disusun menggunakan BASIS KAS adalah...",
        options: [
          "Neraca dan Laporan Operasional (LO)",
          "Laporan Realisasi Anggaran (LRA)",
          "Laporan Perubahan Ekuitas (LPE)",
          "Laporan Operasional (LO) saja",
          "Neraca saja"
        ],
        answer: 1,
        explanation: "Ingat baik-baik: PP 71/2010 menggunakan Basis Akrual untuk laporan finansial (Neraca, LO, LPE), sedangkan Laporan Realisasi Anggaran (LRA) tetap menggunakan Basis Kas untuk membandingkan anggaran vs realisasi kas."
      },
      {
        id: "skb-32",
        subtest: "SKB Khusus",
        topic: "Akuntansi Pemerintahan (SAP PP 71/2010)",
        prompt: "Komponen laporan keuangan pemerintah yang berfungsi menyajikan penjelasan naratif atau rincian pos-pos angka yang tertera pada LRA, Neraca, LO, LAK, dan LPE disebut...",
        options: [
          "Laporan Perubahan SAL (LPSAL)",
          "Catatan atas Laporan Keuangan (CaLK)",
          "Kertas Kerja Pemeriksaan (KKP)",
          "Ringkasan Eksekutif LHP",
          "Berita Acara Rekonsiliasi"
        ],
        answer: 1,
        explanation: "CaLK (Catatan atas Laporan Keuangan) adalah komponen ke-7 laporan keuangan yang memberi penjelasan rinci dan pengungkapan memadai (memenuhi kriteria kecukupan pengungkapan dalam pemberian opini!)."
      },
      {
        id: "skb-33",
        subtest: "SKB Khusus",
        topic: "Aspek Hukum Pemeriksaan (UU 15/2006)",
        prompt: "Apabila dalam pelaksanaan pemeriksaan BPK menemukan adanya indikasi unsur tindak pidana, kewajiban BPK berdasarkan Pasal 8 ayat (3) UU No. 15 Tahun 2006 adalah...",
        options: [
          "Menyimpan temuan tersebut sebagai rahasia internal selamanya",
          "Melaporkan hal tersebut kepada instansi yang berwenang (Kepolisian, Kejaksaan, atau KPK) sesuai ketentuan perundang-undangan",
          "Langsung menjatuhkan putusan pidana kepada pejabat auditee",
          "Menyelesaikan perkara pidana tersebut lewat musyawarah tertutup",
          "Menunggu persetujuan Presiden terlebih dahulu sebelum melapor"
        ],
        answer: 1,
        explanation: "Pasal 8 ayat (3) UU 15/2006: Apabila dalam pemeriksaan ditemukan unsur pidana, BPK melaporkan hal tersebut kepada instansi yang berwenang sesuai ketentuan peraturan perundang-undangan."
      },
      {
        id: "skb-34",
        subtest: "SKB Khusus",
        topic: "Tuntutan Ganti Kerugian (PP 38/2016)",
        prompt: "Dalam penyelesaian kerugian negara/daerah oleh BENDAHARA menurut PP No. 38 Tahun 2016, apabila bendahara bersedia mengganti kerugian secara sukarela dengan menandatangani Surat Keterangan Tanggung Jawab Mutlak (SKTJM), jangka waktu maksimal pelunasannya adalah...",
        options: ["14 hari", "30 hari", "40 hari", "60 hari", "24 bulan"],
        answer: 2,
        explanation: "Hafalkan pembedanya (PP 38/2016): SKTJM untuk BENDAHARA batas pelunasan maksimal 40 hari (wajib menyerahkan jaminan). Sedangkan SKTJM untuk Pegawai Negeri BUKAN Bendahara paling lama 24 bulan."
      },
      {
        id: "skb-35",
        subtest: "SKB Khusus",
        topic: "Aspek Hukum (UU 12/2011)",
        prompt: "Berdasarkan Pasal 8 UU No. 12 Tahun 2011 tentang Pembentukan Peraturan Perundang-undangan, kedudukan Peraturan BPK dalam tata hukum Indonesia adalah...",
        options: [
          "Tidak memiliki kekuatan hukum mengikat karena tidak tercantum di Pasal 7",
          "Diakui keberadaannya dan mempunyai kekuatan hukum mengikat sepanjang diperintahkan oleh Peraturan Perundang-undangan lebih tinggi atau dibentuk berdasarkan kewenangan",
          "Berkedudukan lebih tinggi daripada Undang-Undang",
          "Hanya berlaku secara sukarela sebagai imbauan moral",
          "Setara dengan Ketetapan MPR"
        ],
        answer: 1,
        explanation: "Pasal 8 ayat (1) & (2) UU 12/2011 secara eksplisit mencantumkan peraturan yang ditetapkan oleh BPK diakui keberadaannya dan berkekuatan hukum mengikat sepanjang diperintahkan peraturan lebih tinggi atau berdasarkan kewenangan."
      },
      {
        id: "skb-36",
        subtest: "SKB Khusus",
        topic: "Teknik Auditing - Bukti Pemeriksaan",
        prompt: "Di antara jenis bukti pemeriksaan berikut, manakah yang memiliki tingkat keandalan (reliabilitas) PALING TINGGI menurut standar audit?",
        options: [
          "Penjelasan lisan dari bendahara pengeluaran tanpa dokumen",
          "Fotokopi kuitansi internal yang tidak bertanda tangan",
          "Surat konfirmasi saldo langsung dari bank eksternal dan hasil pemeriksaan fisik bersama",
          "Catatan pribadi staf yang belum diverifikasi atasan",
          "Perkiraan lisan dari rekanan proyek"
        ],
        answer: 2,
        explanation: "Hierarki keandalan bukti audit (PSP 200 SPKN): Bukti dari pihak eksternal independen (seperti konfirmasi bank langsung ke auditor) dan inspeksi fisik langsung oleh auditor jauh lebih andal daripada bukti internal atau pernyataan lisan semata."
      },
      {
        id: "skb-37",
        subtest: "SKB Khusus",
        topic: "Teknik Auditing - Unsur Temuan",
        prompt: "Dalam penyusunan temuan pemeriksaan (unsur Kondisi, Kriteria, Sebab, Akibat), pernyataan 'Peraturan Presiden tentang PBJ mewajibkan penyedia menyerahkan barang sesuai spesifikasi teknis dalam kontrak' merupakan unsur...",
        options: ["Kondisi", "Kriteria", "Sebab", "Akibat", "Rekomendasi"],
        answer: 1,
        explanation: "Ingat 4 unsur temuan (KKSA): Kondisi = apa yang senyatanya terjadi; KRITERIA = aturan/standar/kontrak yang SEHARUSNYA dipatuhi; Sebab = mengapa melanggar; Akibat = dampak/kerugian."
      },
      {
        id: "skb-38",
        subtest: "SKB Khusus",
        topic: "Teknik Auditing - Risiko Audit",
        prompt: "Jika hasil pemahaman SPI menunjukkan bahwa pengendalian intern suatu dinas sangat lemah (Risiko Pengendalian / Control Risk TINGGI), maka respons yang tepat oleh tim pemeriksa BPK adalah...",
        options: [
          "Mengurangi jumlah sampel bukti yang diuji agar audit lebih cepat selesai",
          "Menetapkan Risiko Deteksi (Detection Risk) yang lebih RENDAH dengan memperluas pengujian substantif dan menambah jumlah sampel bukti",
          "Langsung memberikan opini WTP tanpa pengujian lanjutan",
          "Menghentikan pemeriksaan dan langsung melimpahkan ke pengadilan",
          "Mengandalkan sepenuhnya pernyataan lisan pimpinan dinas"
        ],
        answer: 1,
        explanation: "Hubungan terbalik pada Rumus Risiko Audit (AR = IR × CR × DR): Ketika IR & CR tinggi (entitas rawan & SPI lemah), auditor HARUS menekan Detection Risk (DR) serendah mungkin → caranya dengan memperbanyak sampel & memperketat pengujian bukti substantif!"
      },
      {
        id: "skb-39",
        subtest: "SKB Khusus",
        topic: "Pelaporan & Tindak Lanjut",
        prompt: "Manakah di bawah ini yang BUKAN merupakan status pemantauan tindak lanjut rekomendasi hasil pemeriksaan BPK?",
        options: [
          "Telah sesuai dengan rekomendasi",
          "Belum sesuai dengan rekomendasi / dalam proses",
          "Belum ditindaklanjuti",
          "Tidak dapat ditindaklanjuti dengan alasan yang sah",
          "Dibatalkan secara sepihak oleh entitas terperiksa"
        ],
        answer: 4,
        explanation: "4 kategori resmi status tindak lanjut rekomendasi BPK (PerBPK 2/2017): (1) Sesuai rekomendasi, (2) Belum sesuai/dalam proses, (3) Belum ditindaklanjuti, dan (4) Tidak dapat ditindaklanjuti dengan alasan sah. Entitas tidak boleh membatalkan rekomendasi BPK secara sepihak."
      },
      {
        id: "skb-40",
        subtest: "SKB Khusus",
        topic: "Advokasi Pemeriksaan",
        prompt: "Tujuan utama layanan Advokasi Pemeriksaan di lingkungan BPK RI adalah...",
        options: [
          "Membela pejabat auditee yang diduga melakukan korupsi",
          "Memberikan bantuan dan pendampingan hukum kepada pemeriksa BPK yang menghadapi permasalahan hukum (gugatan/panggilan saksi) akibat pelaksanaan tugas pemeriksaan sesuai standar",
          "Menggantikan peran jaksa penuntut umum di pengadilan tipikor",
          "Menyusun kontrak pengadaan untuk kementerian lain",
          "Menghapus kewajiban ganti kerugian negara bagi bendahara"
        ],
        answer: 1,
        explanation: "Advokasi Pemeriksaan melindungi independensi dan keamanan hukum pemeriksa BPK ketika digugat secara perdata/TUN atau dimintai keterangan hukum terkait pelaksanaan tugas audit yang dilakukan secara profesional sesuai SPKN."
      }
    ]
  },

  // =========================================================================
  // PAKET 4: KLINIK PENGUAT KHUSUS LULUSAN HUKUM (20 SOAL / 25 MENIT)
  // =========================================================================
  {
    id: "pkg-klinik-hukum",
    badge: "KHUSUS SARJANA HUKUM",
    category: "Klinik",
    title: "Paket 4: Klinik Penguat TIU Numerik + Akuntansi & Audit Dasar",
    description: "20 soal dirancang khusus untuk menaklukkan titik rawan lulusan Hukum: hitungan cepat anti-panik, logika jebakan, SAP akrual, dan hitungan temuan audit.",
    durationMinutes: 25,
    type: "clinic",
    questions: [
      // === 10 SOAL TIU NUMERIK & LOGIKA ANTI-PANIK ===
      {
        id: "kh-01",
        subtest: "TIU Klinik",
        topic: "Pecahan Istimewa",
        prompt: "Tanpa kalkulator, berapakah hasil dari 66,67% × 45 + 12,5% × 72?",
        options: ["35", "37", "39", "41", "43"],
        answer: 2,
        explanation: "Ingat tabel pecahan sakti: 66,67% = 2/3 dan 12,5% = 1/8. Jadi: (2/3 × 45) + (1/8 × 72) = (2 × 15) + 9 = 30 + 9 = 39!"
      },
      {
        id: "kh-02",
        subtest: "TIU Klinik",
        topic: "Perbandingan Berbalik Nilai",
        prompt: "Sebuah proyek renovasi gedung direncanakan selesai dalam 20 hari oleh 12 pekerja. Setelah berjalan 5 hari, proyek terhenti selama 3 hari karena cuaca ekstrem. Agar proyek selesai TEPAT WAKTU sesuai jadwal awal, berapa TAMBAHAN pekerja yang dibutuhkan?",
        options: ["2 orang", "3 orang", "4 orang", "6 orang", "15 orang"],
        answer: 1,
        explanation: "Trik Anti-Panik soal 'proyek berhenti': Fokus pada SISA HARI! Sisa hari normal = 20 - 5 = 15 hari (dikerjakan 12 pekerja). Karena berhenti 3 hari, sisa hari tinggal 15 - 3 = 12 hari. Kalikan lurus: 15 × 12 = 12 × X → X = 15 orang total. Karena ditanya TAMBAHAN pekerja: 15 - 12 = 3 orang!"
      },
      {
        id: "kh-03",
        subtest: "TIU Klinik",
        topic: "Rasio / Perbandingan",
        prompt: "Perbandingan jumlah formasi Pemeriksa S-1 Akuntansi dan S-1 Hukum di sebuah unit adalah 5 : 3. Jika selisih formasi keduanya adalah 16 orang, berapakah jumlah formasi S-1 Hukum?",
        options: ["18 orang", "24 orang", "30 orang", "40 orang", "48 orang"],
        answer: 1,
        explanation: "Trik Rasio: Yang diketahui SELISIH → kurangkan angka rasio (5 - 3 = 2 bagian). 2 bagian = 16 orang → 1 bagian = 8 orang. Formasi Hukum = 3 bagian × 8 = 24 orang."
      },
      {
        id: "kh-04",
        subtest: "TIU Klinik",
        topic: "Deret Fibonacci & Bertingkat",
        prompt: "Tentukan angka selanjutnya dari deret: 2, 5, 11, 20, 32, ...",
        options: ["44", "45", "47", "48", "50"],
        answer: 2,
        explanation: "Cek selisih tingkat 1: +3, +6, +9, +12 (kelipatan 3!). Maka selisih berikutnya adalah +15. Jadi 32 + 15 = 47."
      },
      {
        id: "kh-05",
        subtest: "TIU Klinik",
        topic: "Keuntungan / Persentase Balik",
        prompt: "Harga sebuah barang sudah termasuk PPN 11% (misal dalam contoh soal sederhana pajak 10%) — jika suatu barang dijual seharga Rp220.000 sudah termasuk pajak 10%, berapakah harga dasar barang SEBELUM pajak?",
        options: ["Rp198.000", "Rp200.000", "Rp205.000", "Rp210.000", "Rp212.000"],
        answer: 1,
        explanation: "Jebakan klasik! Jangan langsung kurangi 10% dari Rp220.000 (itu Rp198.000, SALAH!). Karena Rp220.000 = 110% dari harga awal. Jadi Harga Awal = (100/110) × Rp220.000 = Rp200.000. (Ini juga sering keluar saat menghitung DPP PPN di audit PBJ!)."
      },
      {
        id: "kh-06",
        subtest: "TIU Klinik",
        topic: "Silogisme Jebakan Tengah",
        prompt: "Semua anggota tim audit membawa laptop. Sebagian orang yang membawa laptop adalah sarjana hukum. Kesimpulan yang PASTI benar adalah...",
        options: [
          "Sebagian anggota tim audit adalah sarjana hukum",
          "Semua sarjana hukum adalah anggota tim audit",
          "Semua yang membawa laptop adalah anggota tim audit",
          "Sebagian sarjana hukum bukan anggota tim audit",
          "Tidak dapat ditarik kesimpulan hubungan pasti antara anggota tim audit dan sarjana hukum"
        ],
        answer: 4,
        explanation: "Jebakan #1 di TIU BKN! Semua A adalah B; Sebagian B adalah C → Himpunan C bisa saja berada sepenuhnya di luar A! Jadi TIDAK DAPAT disimpulkan hubungan pasti antara A dan C."
      },
      {
        id: "kh-07",
        subtest: "TIU Klinik",
        topic: "Waktu Kerja Bersama",
        prompt: "Rina dapat menelaah satu bundel berkas kontrak dalam 6 jam, sedangkan Budi dapat menelaah bundel yang sama dalam 3 jam. Jika mereka bekerja sama menelaah bundel tersebut, berapa jam waktu yang dibutuhkan?",
        options: ["1,5 jam", "2 jam", "2,5 jam", "4 jam", "4,5 jam"],
        answer: 1,
        explanation: "Rumus Cepat Kerja Bersama 2 Orang: (A × B) ÷ (A + B) = (6 × 3) ÷ (6 + 3) = 18 ÷ 9 = 2 jam! Sangat cepat tanpa perlu repot samakan penyebut."
      },
      {
        id: "kh-08",
        subtest: "TIU Klinik",
        topic: "Perbandingan Kuantitatif",
        prompt: "Jika a = 3 dan b = -2, manakah nilai yang lebih besar antara P = a² - b² dan Q = (a - b)²?",
        options: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Tidak dapat ditentukan"],
        answer: 1,
        explanation: "Hati-hati tanda minus! b² = (-2)² = 4. Jadi P = 3² - 4 = 9 - 4 = 5. Sedangkan (a - b) = 3 - (-2) = 5 → Q = 5² = 25. Jadi P < Q."
      },
      {
        id: "kh-09",
        subtest: "TIU Klinik",
        topic: "Urutan Analitis",
        prompt: "Nilai SKD Dini lebih tinggi dari Sari tetapi lebih rendah dari Tika. Nilai Rani lebih tinggi dari Tika. Nilai Wati lebih rendah dari Sari. Siapakah yang berada di peringkat KEDUA tertinggi?",
        options: ["Rani", "Tika", "Dini", "Sari", "Wati"],
        answer: 1,
        explanation: "Susun rantai dari tertinggi ke terendah: Rani > Tika > Dini > Sari > Wati. Peringkat kedua tertinggi adalah Tika."
      },
      {
        id: "kh-10",
        subtest: "TIU Klinik",
        topic: "Kecepatan Rata-Rata",
        prompt: "Sebuah mobil dinas menempuh jarak 120 km dari kantor ke lokasi pemeriksaan dalam 2 jam, kemudian menempuh jarak lanjutan 180 km dalam 3 jam. Berapakah kecepatan rata-rata seluruh perjalanan?",
        options: ["55 km/jam", "58 km/jam", "60 km/jam", "62 km/jam", "65 km/jam"],
        answer: 2,
        explanation: "Kecepatan Rata-Rata = Jarak Total ÷ Waktu Total = (120 + 180) ÷ (2 + 3) = 300 ÷ 5 = 60 km/jam."
      },

      // === 10 SOAL JEMBATAN AKUNTANSI PEMERINTAHAN, AUDIT & HITUNGAN TEMUAN ===
      {
        id: "kh-11",
        subtest: "Akuntansi & Audit",
        topic: "Persamaan Dasar Neraca",
        prompt: "Pada Neraca Pemda Z per 31 Desember, tercatat Total Aset sebesar Rp4,5 triliun dan Total Kewajiban (Utang) sebesar Rp300 miliar. Berapakah nilai Ekuitas Pemda Z?",
        options: ["Rp4,8 triliun", "Rp4,2 triliun", "Rp4,0 triliun", "Rp3,8 triliun", "Rp1,5 triliun"],
        answer: 1,
        explanation: "Persamaan Wajib Neraca: Aset = Kewajiban + Ekuitas → Ekuitas = Aset - Kewajiban = Rp4,5 T - Rp0,3 T = Rp4,2 triliun."
      },
      {
        id: "kh-12",
        subtest: "Akuntansi & Audit",
        topic: "Membedakan LRA vs LO",
        prompt: "Perbedaan mendasar antara Laporan Realisasi Anggaran (LRA) dan Laporan Operasional (LO) dalam SAP (PP 71/2010) adalah...",
        options: [
          "LRA disusun berbasis kas untuk membandingkan anggaran vs realisasi; LO disusun berbasis akrual untuk menyajikan pendapatan-LO dan beban",
          "LRA hanya dibuat pemerintah pusat, sedangkan LO hanya dibuat pemerintah daerah",
          "LRA mencatat aset tetap, sedangkan LO mencatat utang jangka panjang",
          "LRA disusun oleh BPK, sedangkan LO disusun oleh DPR",
          "Tidak ada perbedaan, keduanya memiliki angka yang selalu identik"
        ],
        answer: 0,
        explanation: "Kunci pembeda mudah bagi Anak Hukum: LRA = Basis Kas (menguji kepatuhan pelaksanaan APBN/APBD — apakah belanja melebihi pagu?). LO = Basis Akrual (mengukur kinerja operasional: Pendapatan-LO dikurangi Beban, termasuk beban penyusutan yang tidak ada keluar uang kasnya)."
      },
      {
        id: "kh-13",
        subtest: "Akuntansi & Audit",
        topic: "Jenis Belanja (Operasi vs Modal)",
        prompt: "Pembelian 10 unit mobil ambulans dengan masa manfaat lebih dari 12 bulan untuk menambah aset tetap Dinas Kesehatan diklasifikasikan dalam APBD sebagai...",
        options: ["Belanja Pegawai", "Belanja Barang Habis Pakai", "Belanja Modal", "Belanja Hibah", "Belanja Tidak Terduga"],
        answer: 2,
        explanation: "Belanja Modal adalah pengeluaran anggaran untuk perolehan aset tetap/aset lainnya yang memberi manfaat lebih dari 1 periode akuntansi (> 12 bulan), seperti tanah, gedung, peralatan/mesin, jalan, dan irigasi."
      },
      {
        id: "kh-14",
        subtest: "Akuntansi & Audit",
        topic: "Hitungan Temuan Kekurangan Volume",
        prompt: "Dalam kontrak pembangunan saluran drainase, volume terpasang sesuai kontrak seharusnya 400 meter dengan harga satuan Rp500.000/meter. Hasil pemeriksaan fisik tim BPK menunjukkan volume yang terpasang hanya 365 meter, namun pembayaran telah dilakukan 100%. Berapakah indikasi kelebihan pembayaran (kerugian negara)?",
        options: ["Rp15.000.000", "Rp17.500.000", "Rp18.500.000", "Rp20.000.000", "Rp35.000.000"],
        answer: 1,
        explanation: "Kekurangan volume = 400 m - 365 m = 35 meter. Nilai kelebihan pembayaran = 35 × Rp500.000 = Rp17.500.000. (Ini adalah contoh paling nyata temuan kekurangan volume yang sering dihitung tim BPK!)."
      },
      {
        id: "kh-15",
        subtest: "Akuntansi & Audit",
        topic: "Konsep Penyusutan Aset Tetap",
        prompt: "Sebuah peralatan medis dibeli seharga Rp100.000.000 dengan masa manfaat 5 tahun menggunakan metode garis lurus (tanpa nilai residu). Berapakah beban penyusutan per tahun yang muncul di Laporan Operasional (LO)?",
        options: ["Rp10.000.000", "Rp15.000.000", "Rp20.000.000", "Rp25.000.000", "Rp50.000.000"],
        answer: 2,
        explanation: "Metode Garis Lurus (paling lazim di akuntansi pemerintahan) = Harga Perolehan ÷ Masa Manfaat = Rp100.000.000 ÷ 5 tahun = Rp20.000.000/tahun. Catatan penting: penyusutan muncul di LO & mengurangi nilai buku di Neraca, tapi TIDAK muncul di LRA (karena bukan pengeluaran kas)."
      },
      {
        id: "kh-16",
        subtest: "Akuntansi & Audit",
        topic: "Materialitas Pemeriksaan",
        prompt: "Mengapa pemeriksa BPK menetapkan tingkat 'Materialitas' pada tahap perencanaan pemeriksaan keuangan (PSP 200 SPKN)?",
        options: [
          "Agar pemeriksa boleh mengabaikan seluruh tindak pidana korupsi bernilai kecil",
          "Sebagai tolok ukur seberapa besar salah saji yang dapat memengaruhi pengambilan keputusan pengguna laporan keuangan dan menentukan luasnya pengujian",
          "Untuk menentukan besaran honorarium tim pemeriksa",
          "Untuk membatasi jumlah halaman Laporan Hasil Pemeriksaan",
          "Agar auditee mengetahui transaksi mana yang tidak akan diperiksa"
        ],
        answer: 1,
        explanation: "Materialitas adalah besaran nilai (kuantitatif) dan/atau sifat (kualitatif) salah saji yang jika dihilangkan atau salah disajikan dapat memengaruhi keputusan pengguna laporan keuangan. (Catatan: kecurangan/fraud tetap dinilai secara kualitatif meskipun nominalnya kecil!)."
      },
      {
        id: "kh-17",
        subtest: "Akuntansi & Audit",
        topic: "Prosedur Pemeriksaan - Vouching vs Tracing",
        prompt: "Seorang pemeriksa mengambil sampel angka belanja perjalanan dinas yang tercatat pada buku besar laporan keuangan, lalu menelusuri mundur ke dokumen sumber (surat tugas, tiket pesawat, kuitansi hotel) untuk memastikan belanja tersebut benar-benar terjadi (tidak fiktif). Prosedur ini disebut...",
        options: ["Tracing", "Vouching", "Observasi", "Rekonsiliasi Bank", "Prosedur Analitis"],
        answer: 1,
        explanation: "Ingat arah panahnya! VOUCHING = dari Catatan/Laporan → mundur ke Bukti Sumber (menguji KETERJADIAN/mencegah belanja fiktif). TRACING = dari Bukti Sumber → maju ke Catatan/Laporan (menguji KELENGKAPAN/mencegah pendapatan tidak dicatat)."
      },
      {
        id: "kh-18",
        subtest: "Akuntansi & Audit",
        topic: "Kertas Kerja Pemeriksaan (KKP)",
        prompt: "Fungsi utama Kertas Kerja Pemeriksaan (KKP) yang wajib disusun oleh Pemeriksa Ahli Pertama menurut SPKN adalah...",
        options: [
          "Sebagai dokumen publik yang langsung dibagikan ke media massa sebelum LHP terbit",
          "Sebagai bukti bahwa pemeriksaan telah dilaksanakan sesuai SPKN serta dasar pendukung seluruh temuan, simpulan, dan opini dalam LHP",
          "Sebagai pengganti laporan keuangan yang belum dibuat oleh bendahara",
          "Sebagai arsip sementara yang langsung dimusnahkan setelah rapat akhir",
          "Sebagai catatan pribadi pemeriksa yang tidak perlu direviu Ketua Tim"
        ],
        answer: 1,
        explanation: "KKP adalah 'rekam jejak pembuktian' utama auditor (dianalogikan sebagai berkas perkara yang lengkap di hukum!). KKP membuktikan audit patuh SPKN dan direviu berjenjang oleh Ketua Tim hingga Penanggung Jawab."
      },
      {
        id: "kh-19",
        subtest: "Akuntansi & Audit",
        topic: "Hitungan Kemahalan Harga (Mark-Up)",
        prompt: "Sebuah dinas membeli 200 unit kursi rapat dengan harga kontrak Rp850.000/unit. Berdasarkan survei pembanding resmi ke distributor utama untuk spesifikasi identik, harga wajar pasar termasuk keuntungan wajar & pajak adalah Rp700.000/unit. Berapakah potensi kemahalan harga seluruh paket?",
        options: ["Rp15.000.000", "Rp25.000.000", "Rp30.000.000", "Rp35.000.000", "Rp40.000.000"],
        answer: 2,
        explanation: "Selisih harga per unit = Rp850.000 - Rp700.000 = Rp150.000. Untuk 200 unit = 200 × Rp150.000 = Rp30.000.000."
      },
      {
        id: "kh-20",
        subtest: "Akuntansi & Audit",
        topic: "Perbedaan BPK vs BPKP/Inspektorat (APIP)",
        prompt: "Perbedaan fundamental kedudukan BPK RI dibandingkan dengan BPKP maupun Inspektorat Jenderal/Daerah (APIP) dalam sistem pengawasan keuangan negara adalah...",
        options: [
          "BPK berada di bawah Presiden, sedangkan BPKP berada di bawah DPR",
          "BPK merupakan lembaga pemeriksa EKSTERNAL yang bebas dan mandiri (sejajar Presiden), sedangkan BPKP & Inspektorat adalah aparat pengawasan INTERN pemerintah di bawah eksekutif",
          "BPK hanya memeriksa BUMN, sedangkan BPKP memeriksa APBN",
          "Inspektorat berwenang memberikan Opini WTP atas LKPD, sedangkan BPK tidak",
          "Tidak ada perbedaan kedudukan, keduanya sama-sama di bawah Kementerian Keuangan"
        ],
        answer: 1,
        explanation: "Pembedaan klasik yang wajib luar kepala di CAT & Wawancara: BPK = Auditor Eksternal independen (mandat konstitusi UUD 1945 Pasal 23E), melapor ke DPR/DPD/DPRD. BPKP & Inspektorat (APIP) = Auditor Internal Pemerintah di bawah Presiden/Kepala Daerah."
      }
    ]
  },

  // =========================================================================
  // PAKET 5: DRILL REMEDIAL PERSONAL #1 (BERDASARKAN RAPOR DIAGNOSTIK AWAL)
  // =========================================================================
  {
    id: "pkg-remedial-1",
    badge: "REMEDIAL PERSONAL #1",
    category: "Remedial",
    title: "Paket 5: Drill Remedial Khusus (Hasil Diagnostik #1)",
    description: "12 soal terfokus untuk menambal seluruh titik lemah Rapor Diagnostik Awal: Pasal 23E–23F UUD 1945, TIU Silogisme & Berbalik Nilai, BPK & IIP, PBJ, UU 1 & 15/2004, SPKN, Opini, dan SAP Akrual.",
    durationMinutes: 15,
    type: "clinic",
    questions: [
      {
        id: "rem1-01",
        subtest: "TWK",
        topic: "Pilar Negara (UUD 1945)",
        prompt: "Dalam sistem ketatanegaraan Indonesia, setelah BPK menyelesaikan pemeriksaan atas pengelolaan dan tanggung jawab keuangan negara, Pasal 23E ayat (2) UUD NRI Tahun 1945 mewajibkan hasil pemeriksaan tersebut diserahkan kepada...",
        options: [
          "Presiden dan Menteri Keuangan",
          "DPR, DPD, dan DPRD sesuai kewenangannya",
          "Mahkamah Agung dan Kejaksaan Agung",
          "Presiden, DPR, dan KPK",
          "MPR dan Mahkamah Konstitusi"
        ],
        answer: 1,
        explanation: "Pasal 23E ayat (2) UUD NRI 1945: Hasil pemeriksaan keuangan negara diserahkan kepada DPR, DPD, dan DPRD sesuai kewenangannya. Ingat juga Pasal 23F: Anggota BPK dipilih DPR, dengan pertimbangan DPD, dan diresmikan Presiden!"
      },
      {
        id: "rem1-02",
        subtest: "TIU",
        topic: "Verbal - Silogisme",
        prompt: "Semua peraturan menteri tidak boleh bertentangan dengan undang-undang. Sebagian aturan teknis pengadaan adalah peraturan menteri. Kesimpulan yang paling tepat adalah...",
        options: [
          "Semua aturan teknis pengadaan tidak boleh bertentangan dengan undang-undang",
          "Sebagian aturan teknis pengadaan tidak boleh bertentangan dengan undang-undang",
          "Sebagian undang-undang adalah peraturan menteri",
          "Aturan teknis pengadaan yang bukan peraturan menteri boleh bertentangan dengan undang-undang",
          "Semua peraturan menteri adalah aturan teknis pengadaan"
        ],
        answer: 1,
        explanation: "Aturan emas Silogisme: Premis Universal (Semua) + Premis Partikular (Sebagian) → Kesimpulan Partikular (Sebagian). Jadi: 'Sebagian aturan teknis pengadaan tidak boleh bertentangan dengan undang-undang'."
      },
      {
        id: "rem1-03",
        subtest: "TIU",
        topic: "Verbal - Silogisme (Jebakan Tengah)",
        prompt: "Semua Pemeriksa BPK telah lulus pelatihan SPKN. Sebagian peserta pelatihan SPKN adalah akuntan publik. Kesimpulan yang PASTI benar adalah...",
        options: [
          "Sebagian Pemeriksa BPK adalah akuntan publik",
          "Semua akuntan publik adalah Pemeriksa BPK",
          "Sebagian akuntan publik bukan Pemeriksa BPK",
          "Semua yang lulus pelatihan SPKN adalah Pemeriksa BPK",
          "Tidak dapat disimpulkan hubungan pasti antara Pemeriksa BPK dan akuntan publik"
        ],
        answer: 4,
        explanation: "Waspadai jebakan paling sering keluar di BKN! Semua A adalah B; Sebagian B adalah C → Himpunan C (akuntan publik) bisa saja seluruhnya berada di luar himpunan A (Pemeriksa BPK). Maka TIDAK DAPAT disimpulkan hubungan pasti antara A dan C!"
      },
      {
        id: "rem1-04",
        subtest: "TIU",
        topic: "Numerik - Perbandingan Berbalik Nilai",
        prompt: "Sebuah tim beranggotakan 8 orang pemeriksa dapat menyelesaikan telaah dokumen kontrak dalam waktu 9 hari. Jika pimpinan meminta telaah tersebut selesai dalam 6 hari, berapa orang TOTAL pemeriksa yang diperlukan?",
        options: ["10 orang", "11 orang", "12 orang", "14 orang", "16 orang"],
        answer: 2,
        explanation: "Perbandingan Berbalik Nilai (hari turun → pemeriksa naik) → Kalikan LURUS! 8 × 9 = X × 6 → 72 = 6X → X = 12 orang total."
      },
      {
        id: "rem1-05",
        subtest: "TIU",
        topic: "Numerik - Berbalik Nilai (Variasi Tambahan)",
        prompt: "Audit arsip direncanakan selesai dalam 12 hari oleh 5 orang pemeriksa. Agar audit selesai dalam 10 hari, berapa orang TAMBAHAN pemeriksa yang harus ditugaskan?",
        options: ["1 orang", "2 orang", "3 orang", "5 orang", "6 orang"],
        answer: 0,
        explanation: "Kalikan lurus dulu: 12 × 5 = 10 × X → 60 = 10X → X = 6 orang total. BACA TELITI pertanyaannya: yang ditanya adalah TAMBAHAN orang! Maka 6 - 5 = 1 orang tambahan."
      },
      {
        id: "rem1-06",
        subtest: "SKB Umum",
        topic: "Sejarah & Kelembagaan BPK",
        prompt: "Manakah pernyataan yang 100% BENAR mengenai sejarah kelahiran dan struktur BPK RI?",
        options: [
          "Mulai bekerja 17 Agustus 1945 di Jakarta dengan 7 orang anggota",
          "Mulai bekerja 1 Januari 1947 di Magelang (Ketua pertama R. Soerasno) dan kini beranggotakan 9 orang dengan masa jabatan 5 tahun",
          "Mulai bekerja 1 Januari 1947 di Yogyakarta dengan 5 orang anggota yang diangkat langsung Presiden",
          "Dibentuk berdasarkan UU 17/2003 dengan perwakilan hanya di tingkat pusat",
          "Anggota BPK dipilih oleh Presiden dengan persetujuan Mahkamah Agung"
        ],
        answer: 1,
        explanation: "Kunci hafalan paket lengkap Kelembagaan BPK: Lahir lewat Penetapan Pemerintah 11/OEM (28 Des 1946), beroperasi 1 Jan 1947 di Magelang, Ketua pertama R. Soerasno, kini 9 anggota (UU 15/2006) masa jabatan 5 tahun (dapat dipilih kembali 1 kali)."
      },
      {
        id: "rem1-07",
        subtest: "SKB Umum",
        topic: "Kode Etik & Budaya IIP",
        prompt: "Seorang Pemeriksa Ahli Pertama BPK selalu menerapkan kehati-hatian profesional (due professional care), menguji kecukupan bukti sesuai SPKN, dan rutin meningkatkan kompetensinya di bidang audit. Sikap tersebut paling spesifik mencerminkan nilai dasar BPK yaitu...",
        options: ["Integritas", "Independensi", "Profesionalisme", "Efisiensi", "Akuntabilitas Publik"],
        answer: 2,
        explanation: "Pembeda 3 nilai IIP (diatur terbaru dalam PerBPK No. 2 Tahun 2026 tentang Kode Etik BPK): Integritas = jujur & tolak suap/gratifikasi; Independensi = tidak memihak & bebas konflik kepentingan; PROFESIONALISME = kompeten, cermat (due professional care), & taat SPKN."
      },
      {
        id: "rem1-08",
        subtest: "SKB Umum",
        topic: "PBJ & Matematika Dasar Audit",
        prompt: "Suatu paket pengadaan alat kantor bernilai kontrak Rp400.000.000. Dalam audit fisik ditemukan 15% barang tidak dikirim oleh penyedia, namun pembayaran sudah cair 100%. Berapakah nilai kelebihan pembayaran dan batas maksimal metode Pengadaan Langsung barang dalam PBJ pemerintah?",
        options: [
          "Rp40.000.000 dan Rp100.000.000",
          "Rp50.000.000 dan Rp200.000.000",
          "Rp60.000.000 dan Rp200.000.000",
          "Rp60.000.000 dan Rp500.000.000",
          "Rp80.000.000 dan Rp200.000.000"
        ],
        answer: 2,
        explanation: "Hitung cepat 15%: 10% dari Rp400 jt = Rp40 jt; 5%-nya = Rp20 jt → Total 15% = Rp60.000.000. Sesuai Perpres No. 46 Tahun 2025 (update terbaru!), batas Pengadaan Langsung Barang/Jasa Lainnya maks. Rp200.000.000 (Pekerjaan Konstruksi maks. Rp400 juta; Jasa Konsultansi maks. Rp100 juta)."
      },
      {
        id: "rem1-09",
        subtest: "SKB Khusus",
        topic: "UU 1/2004 & UU 15/2004",
        prompt: "Sesuai UU No. 1 Tahun 2004 dan UU No. 15 Tahun 2004, batas waktu maksimal Pemerintah Pusat menyampaikan LKPP Unaudited kepada BPK adalah ... setelah tahun anggaran berakhir, dan batas waktu pejabat menindaklanjuti rekomendasi LHP BPK adalah ... setelah LHP diterima.",
        options: [
          "2 bulan dan 30 hari",
          "3 bulan dan 60 hari",
          "3 bulan dan 30 hari",
          "6 bulan dan 60 hari",
          "2 bulan dan 60 hari"
        ],
        answer: 1,
        explanation: "Hafalkan rantai waktunya: LKKL ke Menkeu (2 bln) → LKPP/LKPD Unaudited ke BPK (3 bln) → BPK audit & serahkan LHP (2 bln) → LK Audited ke DPR/DPRD (6 bln) → Tindak lanjut rekomendasi LHP (60 hari)!"
      },
      {
        id: "rem1-10",
        subtest: "SKB Khusus",
        topic: "UU 15/2004 - 3 Jenis Pemeriksaan",
        prompt: "BPK memeriksa program bantuan sosial di sebuah kementerian untuk menilai apakah pelaksanaannya telah ekonomis, efisien, dan mencapai sasaran secara efektif (3E). Jenis pemeriksaan ini beserta hasilnya menurut UU No. 15 Tahun 2004 adalah...",
        options: [
          "Pemeriksaan Keuangan — menghasilkan Opini WTP/WDP",
          "Pemeriksaan Kinerja — menghasilkan temuan, simpulan, dan rekomendasi",
          "Pemeriksaan Dengan Tujuan Tertentu — menghasilkan Opini",
          "Pemeriksaan Investigatif — menghasilkan putusan pidana",
          "Pemeriksaan Khusus — menghasilkan SKP2K"
        ],
        answer: 1,
        explanation: "Aspek 3E (Ekonomi, Efisiensi, Efektivitas) = Pemeriksaan Kinerja! Ingat: HANYA Pemeriksaan Keuangan yang menghasilkan Opini. Pemeriksaan Kinerja menghasilkan temuan, simpulan, dan rekomendasi."
      },
      {
        id: "rem1-11",
        subtest: "SKB Khusus",
        topic: "SPKN (PerBPK 1/2017) & Opini BPK",
        prompt: "Standar yang mengatur cara pemeriksa menyusun perencanaan, menilai risiko, dan mengumpulkan bukti pemeriksaan yang cukup dan tepat dalam SPKN (diperbarui melalui Peraturan BPK No. 1 Tahun 2026) adalah..., sedangkan opini yang diberikan bila terdapat salah saji material DAN pervasif (merusak kewajaran seluruh laporan keuangan) adalah...",
        options: [
          "Standar Umum (PSP 100) dan WDP",
          "Standar Pelaksanaan (PSP 200) dan Tidak Wajar (TW)",
          "Standar Pelaksanaan (PSP 200) dan TMP (Disclaimer)",
          "Standar Pelaporan (PSP 300) dan Tidak Wajar (TW)",
          "Standar Umum (PSP 100) dan TMP (Disclaimer)"
        ],
        answer: 1,
        explanation: "Analogi Hukum Acara SPKN (PerBPK No. 1 Tahun 2026 pengganti PerBPK 1/2017): Standar Umum (PSP 100) = syarat pemeriksanya; Standar Pelaksanaan (PSP 200) = pembuktian & pelaksanaan di lapangan; Standar Pelaporan (PSP 300) = pelaporan/LHP. Sedangkan salah saji material + PERVASIF = Tidak Wajar (TW / Adverse)."
      },
      {
        id: "rem1-12",
        subtest: "SKB Khusus",
        topic: "Dasar Akuntansi Pemerintahan (SAP PP 71/2010)",
        prompt: "Pada tanggal 28 Desember 2026, sebuah kementerian telah menerima 100% hasil pekerjaan jasa perbaikan gedung beserta Berita Acara Serah Terima (BAST), namun surat pencairan dana (SP2D) baru terbit dan dibayar kas negara pada 5 Januari 2027. Berdasarkan SAP Berbasis Akrual (PP 71/2010), perlakuan yang benar per 31 Desember 2026 adalah...",
        options: [
          "Tidak dicatat di Neraca maupun Laporan Operasional karena kas belum keluar",
          "Diakui sebagai Beban pada Laporan Operasional (LO) dan Utang/Kewajiban pada Neraca per 31 Desember 2026",
          "Dicatat langsung sebagai Realisasi Belanja pada LRA tahun 2026",
          "Dibatalkan karena melewati batas tahun anggaran",
          "Dicatat sebagai Piutang Negara pada Neraca 2026"
        ],
        answer: 1,
        explanation: "Analogi Hukum Perikatan untuk Basis Akrual: Begitu BAST diteken 28 Des 2026, hak penyedia & kewajiban negara SUDAH TIMBUL secara hukum meski kas baru cair Jan 2027! Maka per 31 Des 2026 wajib dicatat sebagai Beban (di LO) dan Utang Belanja/Kewajiban (di Neraca). (Di LRA belum dicatat karena LRA berbasis kas)."
      }
    ]
  }
);
