// Kurikulum 12 Minggu Terkalibrasi Jadwal Resmi Pengumuman CPNS BPK TA 2026 (Pelaksanaan Jan–Apr 2027)
window.BPK_DATA = window.BPK_DATA || {};

window.BPK_DATA.profile = {
  target: "CPNS BPK RI TA 2026/2027 — Pemeriksa Ahli Pertama",
  background: "Sarjana Hukum (S.H.)",
  dailyBudget: "30–60 Menit / Hari (Micro-Learning Terfokus)",
  formula: "Nilai Akhir = 40% SKD + 60% SKB",
  skbBreakdown: [
    { name: "SKB CAT BKN", weight: "50%", note: "Kemampuan Umum & Khusus Pemeriksa Ahli Pertama" },
    { name: "Tes Psikologi Lanjutan", weight: "25%", note: "MENGGUGURKAN (Ambang batas min. 51,00)" },
    { name: "Tes Psikiatri (Kesehatan Jiwa)", weight: "15%", note: "MENGGUGURKAN (Ambang batas min. 51,00)" },
    { name: "Wawancara Pengguna (User)", weight: "10%", note: "Tidak menggugurkan — penentu ranking akhir" }
  ],
  schedule: [
    { stage: "Pengumuman Hasil Administrasi", date: "5 – 8 Januari 2027", targetDate: "2027-01-05" },
    { stage: "Pelaksanaan SKD CAT BKN", date: "2 – 21 Februari 2027", targetDate: "2027-02-02" },
    { stage: "Pengumuman Hasil SKD", date: "1 – 7 Maret 2027", targetDate: "2027-03-01" },
    { stage: "Pelaksanaan SKB CAT BKN", date: "30 Maret – 6 April 2027", targetDate: "2027-03-30" },
    { stage: "SKB Tambahan (Psikologi, Psikiatri, Wawancara)", date: "April 2027 (sesuai jadwal BPK)", targetDate: "2027-04-10" }
  ],
  passingGrade: {
    TWK: { min: 65, max: 150, count: 30 },
    TIU: { min: 80, max: 175, count: 35 },
    TKP: { min: 166, max: 225, count: 45 },
    totalMin: 311,
    totalMax: 550,
    durationMinutes: 100
  }
};

window.BPK_DATA.dailyRoutine = [
  { phase: "1. Pemanasan & Hafalan Aktif", duration: "10 menit", desc: "Buka menu Flashcard (10–15 kartu) saat pagi/senggang untuk mengunci rumus TIU, pilar TWK, pasal UU, & SPKN." },
  { phase: "2. Micro-Learning Modul", duration: "15 menit", desc: "Baca 1 sub-bab modul sesuai jadwal minggu berjalan. Catat poin penting dengan bahasa sendiri." },
  { phase: "3. Latihan Soal / Drill", duration: "20 menit", desc: "Kerjakan 10–15 soal ber-timer (atau 1 paket mini di akhir pekan) lalu wajib baca pembahasan mentor." },
  { phase: "4. Evaluasi & Catatan Salah", duration: "5–10 menit", desc: "Tandai soal yang keliru atau ragu-ragu. Setiap Minggu kirim Rapor ke AI Mentor untuk bedah kelemahan." }
];

window.BPK_DATA.roadmap = [
  {
    week: 1,
    phase: "FASE 1 (JAN–FEB): SPRINT SKD CAT BKN (Target: 2–21 Feb 2027)",
    title: "Minggu 1 (1–7 Jan): Tes Diagnostik, Administrasi & Fondasi TWK",
    focus: "Pemetaan skor awal, pantau pengumuman administrasi (5–8 Jan), dan kuasai TWK Penalaran",
    color: "navy",
    tasks: [
      { id: "w1t1", day: "Hari 1", text: "Baca Modul 1: Peta Medan CPNS BPK TA 2026/2027 & Strategi Lulusan Hukum" },
      { id: "w1t2", day: "Hari 2", text: "Kerjakan Paket 1: Tes Diagnostik Awal (30 Soal / 30 Menit) tanpa buka catatan" },
      { id: "w1t3", day: "Hari 3", text: "Salin Rapor Diagnostik & kirim ke AI Mentor untuk kalibrasi target skor" },
      { id: "w1t4", day: "Hari 4–5", text: "Baca Modul 2 bagian TWK Penalaran + latihan Flashcard TWK/UUD" },
      { id: "w1t5", day: "Hari 6–7", text: "Pantau Pengumuman Administrasi (5–8 Jan) & review semua soal salah Diagnostik" }
    ]
  },
  {
    week: 2,
    phase: "FASE 1 (JAN–FEB): SPRINT SKD CAT BKN (Target: 2–21 Feb 2027)",
    title: "Minggu 2 (8–14 Jan): Klinik Anti-Panik TIU Verbal & Logika",
    focus: "Mengunci poin mudah TIU: Analogi, Silogisme Venn, dan Penalaran Analitis",
    color: "navy",
    tasks: [
      { id: "w2t1", day: "Hari 1–2", text: "Pelajari Modul 2 bagian TIU: trik eliminasi silogisme & urutan taktis CAT" },
      { id: "w2t2", day: "Hari 3–4", text: "Hafalkan Flashcard Rumus Cepat TIU & pecahan istimewa (1/8, 1/3, 3/8, dst.)" },
      { id: "w2t3", day: "Hari 5", text: "Kerjakan Paket 4 (Klinik Penguat Anak Hukum) untuk melatih ketenangan berhitung" },
      { id: "w2t4", day: "Hari 6–7", text: "Bedah pola jebakan silogisme & targetkan kecepatan < 45 detik per soal verbal" }
    ]
  },
  {
    week: 3,
    phase: "FASE 1 (JAN–FEB): SPRINT SKD CAT BKN (Target: 2–21 Feb 2027)",
    title: "Minggu 3 (15–21 Jan): TIU Numerik Taktis & Pola TKP Skor 5",
    focus: "Perbandingan senilai/berbalik nilai, deret, persentase + 6 aspek TKP bernilai 5",
    color: "navy",
    tasks: [
      { id: "w3t1", day: "Hari 1–2", text: "Latihan soal perbandingan berbalik nilai (pekerja × hari) & persentase diskon" },
      { id: "w3t2", day: "Hari 3–4", text: "Baca Modul 2 bagian TKP: kuasai kata kunci skor 5 (Anti-Radikalisme & Profesionalisme)" },
      { id: "w3t3", day: "Hari 5", text: "Kerjakan Paket 2: Mini Tryout CAT SKD (35 Soal / 35 Menit)" },
      { id: "w3t4", day: "Hari 6–7", text: "Evaluasi ambang batas proporsional & kirim Rapor SKD ke AI Mentor" }
    ]
  },
  {
    week: 4,
    phase: "FASE 1 (JAN–FEB): SPRINT SKD CAT BKN (Target: 2–21 Feb 2027)",
    title: "Minggu 4 (22–28 Jan): Drill Kecepatan & Manajemen Waktu 100 Menit",
    focus: "Menjaga akurasi di bawah tekanan waktu agar aman masuk ranking 3x formasi",
    color: "navy",
    tasks: [
      { id: "w4t1", day: "Hari 1–3", text: "Ulangi seluruh soal TWK/TIU/TKP yang pernah salah hingga akurasi ≥ 85%" },
      { id: "w4t2", day: "Hari 4–5", text: "Minta paket soal drill tambahan SKD HOTS ke AI Mentor & latih teknik 'Skip 45 Detik'" },
      { id: "w4t3", day: "Hari 6–7", text: "Simulasi ulang Paket 2 (target kenaikan skor minimal +15% dari percobaan pertama)" }
    ]
  },
  {
    week: 5,
    phase: "FASE 1 (JAN–FEB): SPRINT SKD CAT BKN (Target: 2–21 Feb 2027)",
    title: "Minggu 5 (29 Jan – Hari H SKD Feb): Finalisasi SKD & Stamina Ujian",
    focus: "Review ringan, kunci mental tenang, cetak kartu ujian, dan eksekusi SKD CAT BKN",
    color: "navy",
    tasks: [
      { id: "w5t1", day: "H-7 s.d. H-4", text: "Review Flashcard SKD & catatan salah; jangan menumpuk materi baru yang bikin panik" },
      { id: "w5t2", day: "H-3 s.d. H-2", text: "Cek jadwal sesi, lokasi titik CAT BKN, KTP asli, kartu peserta, & aturan pakaian" },
      { id: "w5t3", day: "H-1 & Hari H", text: "Tidur cukup 7–8 jam, sarapan ringan, dan terapkan urutan TKP → TWK → TIU!" }
    ]
  },
  {
    week: 6,
    phase: "FASE 2 (FEB–MAR): SPRINT SKB CAT BPK (Target: 30 Mar–6 Apr 2027)",
    title: "Minggu 6 (Pasca SKD): Kelembagaan BPK, Budaya IIP & Trilogi UU",
    focus: "Langsung tancap gas SKB tanpa menunggu pengumuman SKD! Kuasai zona kekuatan Hukum",
    color: "gold",
    tasks: [
      { id: "w6t1", day: "Hari 1–2", text: "Baca Modul 3: Sejarah BPK (1947), UUD 1945 Pasal 23E–23G, UU 15/2006, Kode Etik IIP" },
      { id: "w6t2", day: "Hari 3–5", text: "Baca Modul 4: Trilogi UU Keuangan Negara (UU 17/2003, UU 1/2004, UU 15/2004)" },
      { id: "w6t3", day: "Hari 6–7", text: "Hafalkan Flashcard Kelembagaan BPK & Trilogi UU sampai 100% zona hijau" }
    ]
  },
  {
    week: 7,
    phase: "FASE 2 (FEB–MAR): SPRINT SKB CAT BPK (Target: 30 Mar–6 Apr 2027)",
    title: "Minggu 7 (Awal Mar): SPKN Terbaru (PerBPK 1/2026) & 4 Opini BPK",
    focus: "Pengumuman SKD (1–7 Mar) + penguasaan SPKN 2026 (Umum/Pelaksanaan/Pelaporan & 4 standar khusus) + 4 Kriteria Opini",
    color: "gold",
    tasks: [
      { id: "w7t1", day: "Hari 1–2", text: "Baca Modul 5: SPKN Terbaru (PerBPK 1/2026), Komite SPKN, 4 Standar Khusus, & esensi PSP 100/200/300" },
      { id: "w7t2", day: "Hari 3–4", text: "Kuasai 4 Kriteria Opini (SAP, Pengungkapan, Kepatuhan, SPI) & bedakan WTP/WDP/TW/TMP" },
      { id: "w7t3", day: "Hari 5–7", text: "Review Flashcard SPKN & minta kuis studi kasus opini kepada AI Mentor" }
    ]
  },
  {
    week: 8,
    phase: "FASE 2 (FEB–MAR): SPRINT SKB CAT BPK (Target: 30 Mar–6 Apr 2027)",
    title: "Minggu 8 (Pertengahan Mar): Jembatan Akuntansi (SAP), SPIP & Audit",
    focus: "Menaklukkan SAP Berbasis Akrual (PP 71/2010), 7 LK, 5 Unsur SPIP, & Dasar Audit",
    color: "teal",
    tasks: [
      { id: "w8t1", day: "Hari 1–3", text: "Baca Modul 6: Analogi Hukum untuk Basis Akrual, 7 Laporan Keuangan, & 5 Unsur SPIP (PP 60/2008)" },
      { id: "w8t2", day: "Hari 4–5", text: "Pahami konsep Bukti Audit (Cukup & Tepat), Risiko Audit (IR/CR/DR), & Unsur Temuan (KKSA)" },
      { id: "w8t3", day: "Hari 6–7", text: "Kerjakan Paket 4 (Klinik Penguat Anak Hukum) bagian Akuntansi & Audit Dasar" }
    ]
  },
  {
    week: 9,
    phase: "FASE 2 (FEB–MAR): SPRINT SKB CAT BPK (Target: 30 Mar–6 Apr 2027)",
    title: "Minggu 9 (Akhir Mar): Aspek Hukum, PBJ & Tryout Penuh SKB CAT",
    focus: "PP 38/2016 (TGR), UU 12/2011, PBJ, Bahasa LHP + Simulasi Akhir menuju 30 Mar–6 Apr",
    color: "teal",
    tasks: [
      { id: "w9t1", day: "Hari 1–2", text: "Baca Modul 7: Tuntutan Ganti Kerugian (PP 38/2016), Advokasi Pemeriksaan, & PBJ" },
      { id: "w9t2", day: "Hari 3–4", text: "Kerjakan Paket 3: Simulasi CAT SKB BPK (40 Soal / 40 Menit) & bedah seluruh pembahasan" },
      { id: "w9t3", day: "Hari 5–7", text: "Kirim Rapor SKB ke AI Mentor untuk remedial akhir menjelang SKB CAT (30 Mar–6 Apr)" }
    ]
  },
  {
    week: 10,
    phase: "FASE 3 (APRIL): SKB TAMBAHAN BPK (50% Bobot SKB — 2 Tes Menggugurkan!)",
    title: "Minggu 10: Persiapan Tes Psikologi Lanjutan (Bobot 25% — PG 51,00)",
    focus: "Wajib lulus ambang batas 51,00! Latihan kognitif lanjutan, ketelitian, & LGD",
    color: "emerald",
    tasks: [
      { id: "w10t1", day: "Hari 1–2", text: "Baca Modul 8 bagian Tes Psikologi Lanjutan (stabilitas Kraepelin/Pauli & konsistensi)" },
      { id: "w10t2", day: "Hari 3–5", text: "Latihan fokus 15 menit/hari: hitung cepat beruntun dengan ritme stabil (anti-drop)" },
      { id: "w10t3", day: "Hari 6–7", text: "Pelajari peran konstruktif pada Leaderless Group Discussion (LGD)" }
    ]
  },
  {
    week: 11,
    phase: "FASE 3 (APRIL): SKB TAMBAHAN BPK (50% Bobot SKB — 2 Tes Menggugurkan!)",
    title: "Minggu 11: Persiapan Tes Psikiatri / Kesehatan Jiwa (Bobot 15% — PG 51,00)",
    focus: "Wajib lulus ambang batas 51,00! Memahami pola MMPI, kejujuran wajar & konsistensi",
    color: "emerald",
    tasks: [
      { id: "w11t1", day: "Hari 1–3", text: "Baca Modul 8 bagian Tes Psikiatri (MMPI): hindari jebakan 'Faking Good' (terlalu sempurna)" },
      { id: "w11t2", day: "Hari 4–5", text: "Latih ketelitian membaca kalimat negasi ('tidak pernah', 'jarang', 'selalu')" },
      { id: "w11t3", day: "Hari 6–7", text: "Jaga pola tidur, manajemen stres, dan kesiapan mental sebelum jadwal Psikiatri" }
    ]
  },
  {
    week: 12,
    phase: "FASE 3 (APRIL): SKB TAMBAHAN BPK (50% Bobot SKB — 2 Tes Menggugurkan!)",
    title: "Minggu 12: Mock Interview User BPK (Bobot 10% — Penentu Ranking)",
    focus: "Mematangkan 12 Skenario Wawancara STAR + Nilai IIP + Komitmen Penempatan",
    color: "emerald",
    tasks: [
      { id: "w12t1", day: "Hari 1–3", text: "Latih seluruh 12 Skenario di menu Simulator Wawancara (metode STAR + IIP)" },
      { id: "w12t2", day: "Hari 4–5", text: "Salin draf jawaban ke AI Mentor untuk simulasi tanya-jawab panelis penguji BPK" },
      { id: "w12t3", day: "Hari 6–7", text: "Latihan presentasi diri 2 menit di depan pasangan (kontak mata, gestur tenang, lugas)" }
    ]
  }
];
