// Bank Soal CAT Bagian 3: Paket 6 (Drill TIU Kilat Jalan Tikus + 8 Soal Figural Bergambar SVG — 25 Soal / 25 Menit)
(function () {
  window.BPK_DATA = window.BPK_DATA || {};
  window.BPK_DATA.packages = window.BPK_DATA.packages || [];

  // === SVG VISUAL BUILDER HELPERS (Presisi Geometris & Tajam di HP/Laptop) ===
  const box = (inner, size = 80) =>
    `<svg viewBox="0 0 80 80" width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect x="3" y="3" width="74" height="74" rx="8" fill="#ffffff" stroke="#173664" stroke-width="2.5"/>
      ${inner}
    </svg>`;

  const strip = (cells, label = "?") => {
    const w = cells.length * 96 + 88;
    const items = cells
      .map(
        (c, i) => `
      <g transform="translate(${i * 96 + 4}, 6)">
        <rect x="0" y="0" width="80" height="80" rx="8" fill="#ffffff" stroke="#173664" stroke-width="2.5"/>
        ${c}
      </g>
      <text x="${i * 96 + 90}" y="52" text-anchor="middle" font-size="18" font-weight="700" fill="#5a6a82">→</text>`
      )
      .join("");
    const qx = cells.length * 96 + 4;
    return `<svg viewBox="0 0 ${w} 92" width="${w}" height="92" xmlns="http://www.w3.org/2000/svg">
      ${items}
      <g transform="translate(${qx}, 6)">
        <rect x="0" y="0" width="80" height="80" rx="8" fill="#fbf4e2" stroke="#c89b3c" stroke-width="2.5" stroke-dasharray="5,4"/>
        <text x="40" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="#b28326">${label}</text>
      </g>
    </svg>`;
  };

  const analogyStrip = (a, b, c) =>
    `<svg viewBox="0 0 396 92" width="396" height="92" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(4,6)"><rect width="80" height="80" rx="8" fill="#fff" stroke="#173664" stroke-width="2.5"/>${a}</g>
      <text x="95" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="#173664">:</text>
      <g transform="translate(106,6)"><rect width="80" height="80" rx="8" fill="#fff" stroke="#173664" stroke-width="2.5"/>${b}</g>
      <text x="199" y="52" text-anchor="middle" font-size="22" font-weight="800" fill="#c89b3c">=</text>
      <g transform="translate(212,6)"><rect width="80" height="80" rx="8" fill="#fff" stroke="#173664" stroke-width="2.5"/>${c}</g>
      <text x="303" y="52" text-anchor="middle" font-size="20" font-weight="800" fill="#173664">:</text>
      <g transform="translate(314,6)">
        <rect width="80" height="80" rx="8" fill="#fbf4e2" stroke="#c89b3c" stroke-width="2.5" stroke-dasharray="5,4"/>
        <text x="40" y="50" text-anchor="middle" font-size="30" font-weight="800" fill="#b28326">?</text>
      </g>
    </svg>`;

  // Bentuk reusable
  const arrowCell = (deg, filledDot) =>
    `<g transform="rotate(${deg} 40 40)">
      <line x1="40" y1="62" x2="40" y2="20" stroke="#0f2547" stroke-width="4" stroke-linecap="round"/>
      <polygon points="40,12 29,28 51,28" fill="#0f2547"/>
      <circle cx="40" cy="60" r="6" fill="${filledDot ? "#0f2547" : "#ffffff"}" stroke="#0f2547" stroke-width="2.5"/>
    </g>`;

  const quadCell = (dotPos, triPos) => {
    const coords = [
      [22, 22], // 0: kiri atas
      [58, 22], // 1: kanan atas
      [58, 58], // 2: kanan bawah
      [22, 58]  // 3: kiri bawah
    ];
    const [dx, dy] = coords[dotPos];
    const [tx, ty] = coords[triPos];
    return `<line x1="40" y1="6" x2="40" y2="74" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="6" y1="40" x2="74" y2="40" stroke="#cbd5e1" stroke-width="1.8"/>
      <circle cx="${dx}" cy="${dy}" r="9" fill="#0f2547"/>
      <polygon points="${tx},${ty - 9} ${tx - 9},${ty + 7} ${tx + 9},${ty + 7}" fill="#c89b3c" stroke="#0f2547" stroke-width="1.5"/>`;
  };

  const polyPoints = (sides, r = 25, rot = -90) => {
    const pts = [];
    for (let i = 0; i < sides; i++) {
      const rad = ((rot + (360 / sides) * i) * Math.PI) / 180;
      pts.push(`${(40 + r * Math.cos(rad)).toFixed(1)},${(40 + r * Math.sin(rad)).toFixed(1)}`);
    }
    return pts.join(" ");
  };

  const polyCell = (sides, dots = 0) => {
    let dotSvg = "";
    for (let i = 0; i < dots; i++) {
      const rad = ((-90 + (360 / Math.max(1, dots)) * i) * Math.PI) / 180;
      const cx = dots === 1 ? 40 : 40 + 10 * Math.cos(rad);
      const cy = dots === 1 ? 40 : 40 + 10 * Math.sin(rad);
      dotSvg += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="2.7" fill="#0f2547"/>`;
    }
    return `<polygon points="${polyPoints(sides)}" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.8"/>${dotSvg}`;
  };

  const triShape = (deg, filled) =>
    `<g transform="rotate(${deg} 40 40)">
      <polygon points="40,14 16,60 64,60" fill="${filled ? "#0f2547" : "#ffffff"}" stroke="#0f2547" stroke-width="3"/>
    </g>`;

  const thickArrow = (deg, filled) =>
    `<g transform="rotate(${deg} 40 40)">
      <polygon points="40,12 62,36 49,36 49,66 31,66 31,36 18,36" fill="${filled ? "#0f2547" : "#ffffff"}" stroke="#0f2547" stroke-width="2.8"/>
    </g>`;

  const flagShape = (deg, mirror = false) =>
    `<g transform="translate(40,40) ${mirror ? "scale(-1,1)" : ""} rotate(${deg}) translate(-40,-40)">
      <line x1="26" y1="64" x2="26" y2="16" stroke="#0f2547" stroke-width="4" stroke-linecap="round"/>
      <polygon points="26,16 58,25 26,35" fill="#c89b3c" stroke="#0f2547" stroke-width="2.2"/>
      <circle cx="52" cy="54" r="5" fill="#0f2547"/>
    </g>`;

  const clockDualCell = (handDeg, dotDeg) =>
    `<circle cx="40" cy="40" r="28" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
     <g transform="rotate(${handDeg} 40 40)">
       <line x1="40" y1="40" x2="40" y2="16" stroke="#0f2547" stroke-width="4" stroke-linecap="round"/>
       <circle cx="40" cy="40" r="3.5" fill="#0f2547"/>
     </g>
     <g transform="rotate(${dotDeg} 40 40)">
       <circle cx="40" cy="12" r="5.5" fill="#c89b3c" stroke="#0f2547" stroke-width="1.8"/>
     </g>`;

  window.BPK_DATA.packages.push({
    id: "pkg-tiu-kilat",
    badge: "⚡ JALAN TIKUS + FIGURAL SVG",
    category: "TIU Kilat",
    title: "Paket 6: Drill TIU Kilat & Figural Bergambar (Gaya Drilling Cepat)",
    description: "25 soal TIU lengkap (8 Soal Figural Bergambar SVG + 17 Silogisme, Numerik & Analitis) disertai kotak ⚡ Jalan Tikus < 30 detik di setiap pembahasan.",
    durationMinutes: 25,
    type: "clinic",
    questions: [
      // === 8 SOAL FIGURAL BERGAMBAR SVG ===
      {
        id: "tk-01",
        subtest: "TIU Figural",
        topic: "Figural - Serial Rotasi & Warna",
        prompt: "Perhatikan urutan gambar berikut! Tentukan gambar yang tepat untuk mengisi kotak bertanda tanya (?):",
        svg: strip([arrowCell(0, true), arrowCell(90, false), arrowCell(180, true)]),
        options: ["Panah Kiri (Titik Putih)", "Panah Kiri (Titik Hitam)", "Panah Atas (Titik Putih)", "Panah Kanan (Titik Putih)", "Panah Bawah (Titik Putih)"],
        optionSvgs: [
          box(arrowCell(270, false)),
          box(arrowCell(270, true)),
          box(arrowCell(0, false)),
          box(arrowCell(90, false)),
          box(arrowCell(180, false))
        ],
        answer: 0,
        shortcut: "Fokus 1 elemen dulu: Panah berputar 90° searah jarum jam (Atas → Kanan → Bawah → pasti KIRI! Langsung coret C, D, E!). Lalu cek pola titik: Hitam → Putih → Hitam → pasti PUTIH! Jawab A dalam 6 detik!",
        explanation: "Pola ganda: (1) Panah berotasi 90° searah jarum jam setiap langkah (0° → 90° → 180° → 270°/kiri). (2) Lingkaran di pangkal bergantian Hitam–Putih–Hitam–Putih. Maka gambar ke-4 adalah Panah Kiri dengan Titik Putih (Opsi A)."
      },
      {
        id: "tk-02",
        subtest: "TIU Figural",
        topic: "Figural - Serial Pergerakan Kuadran",
        prompt: "Amati pergerakan dua objek di dalam kotak 4 kuadran berikut. Gambar selanjutnya yang benar adalah...",
        svg: strip([quadCell(0, 2), quadCell(1, 3), quadCell(2, 0)]),
        options: ["Titik Kiri Bawah, Segitiga Kanan Atas", "Titik Kiri Atas, Segitiga Kanan Bawah", "Titik Kanan Atas, Segitiga Kiri Bawah", "Titik Kiri Bawah, Segitiga Kiri Atas", "Titik Kanan Bawah, Segitiga Kiri Atas"],
        optionSvgs: [
          box(quadCell(3, 1)),
          box(quadCell(0, 2)),
          box(quadCell(1, 3)),
          box(quadCell(3, 0)),
          box(quadCell(2, 0))
        ],
        answer: 0,
        shortcut: "Fokus ke TITIK HITAM saja: Kiri Atas → Kanan Atas → Kanan Bawah → pasti KIRI BAWAH (tinggal A atau D!). Cek hubungan: segitiga selalu berseberangan diagonal dengan titik → Kanan Atas! Klik A!",
        explanation: "Baik titik hitam maupun segitiga emas sama-sama berpindah 1 kuadran searah jarum jam pada setiap langkah dan selalu berada pada kuadran diagonal yang berlawanan. Pada langkah ke-4, titik berada di Kiri Bawah dan segitiga di Kanan Atas (Opsi A)."
      },
      {
        id: "tk-03",
        subtest: "TIU Figural",
        topic: "Figural - Serial Jumlah Sisi",
        prompt: "Perhatikan perubahan bentuk poligon pada serial berikut. Gambar yang tepat untuk melengkapi urutan adalah...",
        svg: strip([polyCell(3, 0), polyCell(4, 0), polyCell(5, 0)]),
        options: ["Segilima", "Segienam", "Segitujuh", "Segidelapan", "Segiempat"],
        optionSvgs: [
          box(polyCell(5, 0)),
          box(polyCell(6, 0)),
          box(polyCell(7, 0)),
          box(polyCell(8, 0)),
          box(polyCell(4, 0))
        ],
        answer: 1,
        shortcut: "Hitung jumlah sisi: 3 → 4 → 5 → pasti 6 (Segienam)! Selesai 4 detik!",
        explanation: "Jumlah sisi bangun datar bertambah +1 di setiap kotak: segitiga (3 sisi) → persegi (4 sisi) → segilima (5 sisi) → segienam (6 sisi, Opsi B)."
      },
      {
        id: "tk-04",
        subtest: "TIU Figural",
        topic: "Figural - Analogi Gambar (Rotasi & Warna)",
        prompt: "Carilah gambar yang memiliki hubungan analogi yang sama dengan pasangan gambar di sebelah kiri:",
        svg: analogyStrip(triShape(0, false), triShape(180, true), thickArrow(90, true)),
        options: ["Panah Kiri (Putih)", "Panah Kiri (Hitam)", "Panah Kanan (Putih)", "Panah Atas (Putih)", "Panah Bawah (Putih)"],
        optionSvgs: [
          box(thickArrow(270, false)),
          box(thickArrow(270, true)),
          box(thickArrow(90, false)),
          box(thickArrow(0, false)),
          box(thickArrow(180, false))
        ],
        answer: 0,
        shortcut: "Rumuskan perubahan kiri dalam 4 kata: 'BALIK 180° + TUKAR WARNA'. Terapkan pada Panah Kanan Hitam → jadi Panah Kiri Putih (Opsi A)!",
        explanation: "Pasangan kiri: Segitiga Putih menghadap Atas berputar 180° (jadi menghadap Bawah) dan warnanya dibalik (Putih → Hitam). Diterapkan pada Panah Hitam menghadap Kanan → berputar 180° (jadi menghadap Kiri) dan warnanya dibalik (Hitam → Putih, Opsi A)."
      },
      {
        id: "tk-05",
        subtest: "TIU Figural",
        topic: "Figural - Analogi Tukar Luar-Dalam",
        prompt: "Tentukan gambar pengganti tanda tanya (?) yang sesuai dengan pola analogi berikut:",
        svg: analogyStrip(
          `<circle cx="40" cy="40" r="28" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><rect x="29" y="29" width="22" height="22" fill="#0f2547"/>`,
          `<rect x="14" y="14" width="52" height="52" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><circle cx="40" cy="40" r="12" fill="#0f2547"/>`,
          `<polygon points="40,10 12,64 68,64" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><circle cx="40" cy="46" r="11" fill="#0f2547"/>`
        ),
        options: ["Lingkaran Luar, Segitiga Dalam", "Persegi Luar, Segitiga Dalam", "Segitiga Luar, Persegi Dalam", "Lingkaran Luar, Persegi Dalam", "Segitiga Luar, Lingkaran Dalam"],
        optionSvgs: [
          box(`<circle cx="40" cy="40" r="28" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><polygon points="40,26 27,50 53,50" fill="#0f2547"/>`),
          box(`<rect x="14" y="14" width="52" height="52" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><polygon points="40,26 27,50 53,50" fill="#0f2547"/>`),
          box(`<polygon points="40,10 12,64 68,64" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><rect x="30" y="36" width="20" height="20" fill="#0f2547"/>`),
          box(`<circle cx="40" cy="40" r="28" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><rect x="29" y="29" width="22" height="22" fill="#0f2547"/>`),
          box(`<polygon points="40,10 12,64 68,64" fill="#eaf2ff" stroke="#0f2547" stroke-width="2.5"/><circle cx="40" cy="46" r="11" fill="#0f2547"/>`)
        ],
        answer: 0,
        shortcut: "Aturan 2 kata: 'TUKAR POSISI (Luar ↔ Dalam)'! Segitiga di luar + Lingkaran di dalam → tukar menjadi Lingkaran di luar + Segitiga di dalam (Opsi A)!",
        explanation: "Pada pasangan pertama, bangun luar (lingkaran) dan bangun dalam (persegi) bertukar tempat dan ukuran. Maka pada pasangan kedua, segitiga besar + lingkaran kecil bertukar menjadi lingkaran besar + segitiga kecil hitam di dalam (Opsi A)."
      },
      {
        id: "tk-06",
        subtest: "TIU Figural",
        topic: "Figural - Ketidaksamaan (Rotasi vs Pencerminan)",
        prompt: "Empat gambar di bawah ini adalah objek yang SAMA yang hanya diputar (rotasi), sedangkan SATU gambar berbeda karena dicerminkan (terbalik). Pilihlah 1 gambar yang BERBEDA tersebut!",
        options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
        optionSvgs: [
          box(flagShape(0, false)),
          box(flagShape(90, false)),
          box(flagShape(180, false)),
          box(flagShape(90, true)),
          box(flagShape(270, false))
        ],
        answer: 3,
        shortcut: "Trik 'Berdiri di Pangkal Tiang': Bayangkan Anda berdiri di ujung tiang tanpa bendera sambil menghadap ke bendera emas. Di A, B, C, E bendera emas SELALU mengarah ke KANAN tiang! Hanya di D bendera emas mengarah ke KIRI tiang (hasil cermin)!",
        explanation: "Soal klasik rotasi vs pencerminan! Gambar A (0°), B (90°), C (180°), dan E (270°) semuanya memiliki arah bendera segitiga emas yang berada di sisi kanan tiang bila diputar tegak. Hanya Gambar D yang merupakan hasil pencerminan (flip) sehingga benderanya terbalik ke kiri."
      },
      {
        id: "tk-07",
        subtest: "TIU Figural",
        topic: "Figural - Ketidaksamaan (Relasi Sisi & Titik)",
        prompt: "Temukan SATU gambar yang tidak mengikuti pola kesamaan keempat gambar lainnya:",
        options: ["Gambar A", "Gambar B", "Gambar C", "Gambar D", "Gambar E"],
        optionSvgs: [
          box(polyCell(3, 3)),
          box(polyCell(4, 4)),
          box(polyCell(5, 5)),
          box(polyCell(4, 3)),
          box(polyCell(6, 6))
        ],
        answer: 3,
        shortcut: "Cek cepat: Jumlah Sisi = Jumlah Titik! A (3=3), B (4=4), C (5=5), E (6=6). Cuma D yang Persegi (4 sisi) tapi titiknya cuma 3! Klik D dalam 7 detik!",
        explanation: "Keempat gambar lainnya memiliki jumlah titik di dalam bangun yang sama persis dengan jumlah sisi poligonnya (3-3, 4-4, 5-5, 6-6). Hanya Gambar D yang memiliki 4 sisi tetapi berisi 3 titik."
      },
      {
        id: "tk-08",
        subtest: "TIU Figural",
        topic: "Figural - Dual Rotasi (Fokus 1 Elemen)",
        prompt: "Perhatikan gerak jarum hitam dan lingkaran emas pada lingkaran berikut. Tentukan gambar ke-4 yang paling tepat!",
        svg: strip([clockDualCell(0, 0), clockDualCell(45, 270), clockDualCell(90, 180)]),
        options: ["Jarum 4:30, Titik Kanan", "Jarum 4:30, Titik Atas", "Jarum 6:00, Titik Kanan", "Jarum 3:00, Titik Kanan", "Jarum 4:30, Titik Bawah"],
        optionSvgs: [
          box(clockDualCell(135, 90)),
          box(clockDualCell(135, 0)),
          box(clockDualCell(180, 90)),
          box(clockDualCell(90, 90)),
          box(clockDualCell(135, 180))
        ],
        answer: 0,
        shortcut: "Fokus 1 elemen dulu! Jarum hitam maju +45° searah jam: 12:00 → 1:30 → 3:00 → pasti 4:30 (coret C & D!). Lalu lacak titik emas mundur 90° (CCW): Atas → Kiri → Bawah → pasti KANAN! Klik A!",
        explanation: "Dua pola simultan: (1) Jarum hitam berputar +45° searah jarum jam (0° → 45° → 90° → 135°/arah 4:30). (2) Lingkaran emas berputar 90° berlawanan arah jarum jam (Atas → Kiri → Bawah → Kanan). Hasil gabungan adalah Opsi A."
      },

      // === 5 SOAL SILOGISME & LOGIKA KILAT ===
      {
        id: "tk-09",
        subtest: "TIU Silogisme",
        topic: "Jalan Tikus - Kontraposisi",
        prompt: "Pernyataan: 'Jika bukti audit lengkap, maka laporan hasil pemeriksaan terbit tepat waktu.' Pernyataan yang EKUIVALEN (sama artinya) adalah...",
        options: [
          "Jika bukti audit tidak lengkap, maka laporan tidak terbit tepat waktu",
          "Jika laporan hasil pemeriksaan tidak terbit tepat waktu, maka bukti audit tidak lengkap",
          "Jika laporan terbit tepat waktu, maka bukti audit pasti lengkap",
          "Bukti audit lengkap dan laporan tidak terbit tepat waktu",
          "Bukti audit tidak lengkap atau laporan tidak terbit tepat waktu"
        ],
        answer: 1,
        shortcut: "Kontraposisi 5 Detik: (P → Q) ≡ (~Q → ~P). Tukar depan-belakang lalu tambahkan kata TIDAK di keduanya → 'Jika laporan TIDAK terbit tepat waktu, maka bukti audit TIDAK lengkap' (Opsi B)!",
        explanation: "Hukum Kontraposisi: Implikasi P → Q hanya ekuivalen dengan ~Q → ~P (dan ~P ∨ Q). Hati-hati jebakan Opsi A (~P → ~Q, invers) dan Opsi C (Q → P, konvers) — keduanya TIDAK ekuivalen secara logika!"
      },
      {
        id: "tk-10",
        subtest: "TIU Silogisme",
        topic: "Jalan Tikus - Metode Coret Berantai",
        prompt: "Semua ASN wajib netral dalam pemilu. Semua Pemeriksa BPK adalah ASN. Sebagian warga Desa Sukamaju adalah Pemeriksa BPK. Kesimpulan yang paling tepat adalah...",
        options: [
          "Semua warga Desa Sukamaju wajib netral dalam pemilu",
          "Sebagian warga Desa Sukamaju wajib netral dalam pemilu",
          "Semua yang netral dalam pemilu adalah warga Desa Sukamaju",
          "Sebagian ASN bukan Pemeriksa BPK dan tinggal di Desa Sukamaju",
          "Tidak dapat ditarik kesimpulan"
        ],
        answer: 1,
        shortcut: "Coret kata kembar berantai! 'ASN' dicoret → Semua Pemeriksa wajib netral. 'Pemeriksa BPK' dicoret + ada kata 'Sebagian' → hasilnya PASTI 'Sebagian warga Desa Sukamaju wajib netral dalam pemilu' (Opsi B)!",
        explanation: "Silogisme 3 premis: (Pemeriksa → ASN) + (ASN → Netral) = Semua Pemeriksa wajib netral. Digabung dengan 'Sebagian warga Desa Sukamaju adalah Pemeriksa', maka kesimpulan sah adalah 'Sebagian warga Desa Sukamaju wajib netral dalam pemilu'."
      },
      {
        id: "tk-11",
        subtest: "TIU Silogisme",
        topic: "Jalan Tikus - Negasi Implikasi",
        prompt: "Ingkaran (negasi) yang tepat dari kalimat: 'Jika bendahara lalai menyetor kas, maka BPK menerbitkan penetapan ganti kerugian' adalah...",
        options: [
          "Jika bendahara tidak lalai, maka BPK tidak menerbitkan penetapan ganti kerugian",
          "Bendahara lalai menyetor kas dan BPK tidak menerbitkan penetapan ganti kerugian",
          "Bendahara tidak lalai menyetor kas dan BPK menerbitkan penetapan ganti kerugian",
          "Jika BPK menerbitkan penetapan ganti kerugian, maka bendahara lalai",
          "Bendahara tidak lalai atau BPK tidak menerbitkan penetapan ganti kerugian"
        ],
        answer: 1,
        shortcut: "Hapus 'Jika...maka...', ganti tengahnya jadi 'DAN TIDAK' (P ∧ ~Q)! Hasil instan: 'Bendahara lalai menyetor kas DAN BPK TIDAK menerbitkan penetapan ganti kerugian' (Opsi B)!",
        explanation: "Rumus Negasi Implikasi: ~(P → Q) ≡ P ∧ ~Q. Opsi B satu-satunya yang tepat."
      },
      {
        id: "tk-12",
        subtest: "TIU Silogisme",
        topic: "Jalan Tikus - Modus Tollens",
        prompt: "Jika seorang pelamar lulus SKB BPK, maka nilai Psikologi Lanjutannya minimal 51,00 dan nilai Psikiatrinya minimal 51,00. Nilai Psikiatri Andi adalah 48,00. Kesimpulan yang PASTI benar adalah...",
        options: [
          "Nilai Psikologi Lanjutan Andi pasti di bawah 51,00",
          "Andi tidak lulus SKB BPK",
          "Andi masih bisa lulus SKB jika nilai SKB CAT-nya 100",
          "Andi tidak mengikuti tes wawancara",
          "Tidak dapat disimpulkan apakah Andi lulus atau tidak"
        ],
        answer: 1,
        shortcut: "Syarat pakai kata 'DAN' → gagal 1 saja = gagal syarat! Karena syarat akibat (~Q) tidak terpenuhi, pakai Modus Tollens: pasti ~P ('Andi tidak lulus SKB BPK')!",
        explanation: "Sekaligus pengingat aturan resmi BPK TA 2026: Tes Psikiatri bersifat menggugurkan (min 51,00). Secara logika: P → (Q ∧ R). Fakta ~R membuat ~(Q ∧ R), maka dengan Modus Tollens kesimpulan sah adalah ~P (Andi tidak lulus SKB BPK)."
      },
      {
        id: "tk-13",
        subtest: "TIU Silogisme",
        topic: "Jalan Tikus - Penarikan Premis Negatif",
        prompt: "Tidak ada satu pun pemeriksa independen yang menerima gratifikasi. Sebagian peserta seminar hari ini menerima gratifikasi. Kesimpulan yang sah adalah...",
        options: [
          "Sebagian peserta seminar hari ini bukan pemeriksa independen",
          "Semua peserta seminar hari ini bukan pemeriksa independen",
          "Sebagian pemeriksa independen adalah peserta seminar",
          "Semua pemeriksa independen tidak mengikuti seminar",
          "Tidak dapat disimpulkan"
        ],
        answer: 0,
        shortcut: "Aturan Emas: Premis Negatif ('Tidak ada') + Premis Partikular ('Sebagian') → Kesimpulan PASTI 'Sebagian... BUKAN...'! Langsung ketemu Opsi A dalam 8 detik!",
        explanation: "Karena tidak ada pemeriksa independen yang menerima gratifikasi, maka 'sebagian peserta seminar' yang menerima gratifikasi itu PASTI bukan pemeriksa independen (Opsi A)."
      },

      // === 6 SOAL NUMERIK JALAN TIKUS ===
      {
        id: "tk-14",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Proyek Berhenti 3 Detik",
        prompt: "Pembangunan kantor perwakilan ditargetkan selesai 30 hari oleh 15 pekerja. Setelah berjalan 6 hari, pekerjaan terhenti 4 hari karena banjir. Agar selesai tepat waktu, berapa TAMBAHAN pekerja yang dibutuhkan?",
        options: ["2 orang", "3 orang", "4 orang", "5 orang", "6 orang"],
        answer: 1,
        shortcut: "RUMUS 3 DETIK: Tambahan = (Pekerja Awal × Hari Berhenti) ÷ Sisa Hari Aktual! Sisa aktual = 30 - 6 - 4 = 20 hari. Maka (15 × 4) ÷ 20 = 60 ÷ 20 = 3 orang! Selesai 3 detik!",
        explanation: "Verifikasi manual: sisa pekerjaan = 24 hari × 15 pekerja = 360 orang-hari. Sisa waktu tinggal 20 hari → butuh 360 ÷ 20 = 18 pekerja total → tambahan = 18 - 15 = 3 orang. Pakai rumus jalan tikus jauh lebih cepat dan anti-salah!"
      },
      {
        id: "tk-15",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Trik Angka Ekor (Satuan)",
        prompt: "Berapakah hasil dari 348 × 17 + 259 × 14?",
        options: ["9.538", "9.540", "9.542", "9.544", "9.546"],
        answer: 2,
        shortcut: "JANGAN HITUNG SEMUA! Ambil ekornya saja: (8 × 7 = 56 → ekor 6) + (9 × 4 = 36 → ekor 6). Lalu 6 + 6 = 12 → EKOR 2! Cuma Opsi C (9.542) yang berakhiran 2! Selesai 5 detik!",
        explanation: "Cek penuh untuk pembuktian: 348 × 17 = 5.916; 259 × 14 = 3.626; 5.916 + 3.626 = 9.542. Di ujian CAT yang waktunya ketat, teknik angka satuan menyelamatkan 40 detik!"
      },
      {
        id: "tk-16",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Pecahan Istimewa Perdelapan",
        prompt: "Hasil dari 62,5% × 48 − 16,67% × 36 adalah...",
        options: ["18", "20", "22", "24", "26"],
        answer: 3,
        shortcut: "Ubah ke pecahan sakti: 62,5% = 5/8 dan 16,67% = 1/6! Maka (5/8 × 48) − (1/6 × 36) = (5 × 6) − 6 = 30 − 6 = 24! Selesai 8 detik!",
        explanation: "Dengan menghafal pecahan perdelapan (1/8=12,5%, 3/8=37,5%, 5/8=62,5%, 7/8=87,5%) dan perenam (1/6=16,67%), soal desimal panjang langsung berubah jadi perkalian SD."
      },
      {
        id: "tk-17",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Diskon Bertingkat",
        prompt: "Sebuah laptop dinas seharga Rp10.000.000 mendapat diskon 20% dan tambahan diskon 15% untuk pembelian pengadaan instansi. Berapa total diskon sebenarnya (dalam persen) dan harga akhirnya?",
        options: [
          "35% dan Rp6.500.000",
          "32% dan Rp6.800.000",
          "30% dan Rp7.000.000",
          "33% dan Rp6.700.000",
          "28% dan Rp7.200.000"
        ],
        answer: 1,
        shortcut: "Rumus Diskon Bertingkat: a + b − (a×b)/100 = 20 + 15 − (300/100) = 35 − 3 = 32%! Harga bayar = 68% × Rp10 juta = Rp6.800.000 (Opsi B)!",
        explanation: "Ingat: diskon 20% + 15% TIDAK sama dengan 35%. Setelah diskon 20% jadi Rp8.000.000; diskon lagi 15% (Rp1.200.000) → harga akhir Rp6.800.000 (total potongan 32%)."
      },
      {
        id: "tk-18",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Kerja Bersama 2 Orang",
        prompt: "Sari mampu mereviu laporan keuangan dalam 12 hari, sedangkan Dewi mampu menyelesaikannya dalam 4 hari. Jika keduanya bekerja bersama-sama, berapa hari laporan tersebut selesai?",
        options: ["2 hari", "3 hari", "4 hari", "6 hari", "8 hari"],
        answer: 1,
        shortcut: "Rumus 'Kali dibagi Tambah': (12 × 4) ÷ (12 + 4) = 48 ÷ 16 = 3 hari! Langsung klik B dalam 4 detik!",
        explanation: "Kecepatan gabungan = 1/12 + 1/4 = 4/12 = 1/3 pekerjaan per hari → selesai dalam 3 hari."
      },
      {
        id: "tk-19",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Perbandingan Kuantitatif (Coret Sama)",
        prompt: "Diketahui X = (14/25) × 75% dan Y = (21/50) × 100%. Hubungan yang tepat antara X dan Y adalah...",
        options: ["X > Y", "X < Y", "X = Y", "X = 2Y", "Hubungan tidak dapat ditentukan"],
        answer: 2,
        shortcut: "Ubah persen jadi pecahan dan sederhanakan! X = (14/25) × (3/4) = 42/100. Y = (21/50) × 1 = 42/100! Ternyata X = Y (Opsi C)!",
        explanation: "Dengan menyamakan penyebut ke /100 tanpa mengubah ke desimal rumit, langsung terlihat X = 42/100 dan Y = 42/100 sehingga X = Y."
      },

      // === 6 SOAL DERET & ANALITIS CEPAT ===
      {
        id: "tk-20",
        subtest: "TIU Deret",
        topic: "Jalan Tikus - Deret 2 Larik",
        prompt: "Tentukan dua angka berikutnya pada deret: 80, 12, 72, 18, 64, 24, 56, ...",
        options: ["30, 48", "30, 50", "32, 48", "28, 48", "30, 46"],
        answer: 0,
        shortcut: "Angka naik-turun tajam → PASTI 2 Larik! Larik ganjil: 80, 72, 64, 56 (-8 → 48). Larik genap: 12, 18, 24 (+6 → 30). Urutan berikutnya: 30, 48 (Opsi A)!",
        explanation: "Setiap kali melihat deret meloncat tinggi lalu rendah secara bergantian, langsung pisahkan posisi ganjil dan genap. Ganjil: -8 tiap langkah; Genap: +6 tiap langkah."
      },
      {
        id: "tk-21",
        subtest: "TIU Deret",
        topic: "Jalan Tikus - Deret Fibonacci",
        prompt: "Tentukan angka berikutnya: 3, 4, 7, 11, 18, 29, ...",
        options: ["40", "45", "47", "48", "51"],
        answer: 2,
        shortcut: "Selisihnya aneh (+1, +3, +4, +7, +11)? Lihat angka itu sendiri: 3+4=7, 4+7=11, 7+11=18, 11+18=29 → PASTI FIBONACCI! Berikutnya 18 + 29 = 47 (Opsi C)!",
        explanation: "Pola Fibonacci (setiap suku adalah jumlah dari dua suku sebelumnya) sangat sering muncul di TIU BKN. 18 + 29 = 47."
      },
      {
        id: "tk-22",
        subtest: "TIU Deret",
        topic: "Jalan Tikus - Deret Huruf",
        prompt: "Tentukan dua huruf selanjutnya pada deret: C, F, I, L, O, ...",
        options: ["Q, T", "R, U", "R, V", "S, V", "Q, U"],
        answer: 1,
        shortcut: "Trik Jari / Angka (+3): C(3), F(6), I(9), L(12), O(15) → kelipatan 3! Selanjutnya 18 = R, 21 = U! (Hafal patokan EJOTY = 5, 10, 15, 20, 25!). Klik B!",
        explanation: "Hafalkan jangkar alfabet 'E-J-O-T-Y' = 5-10-15-20-25 agar mengubah huruf ke angka butuh < 2 detik! O=15 → +3 = 18 (R) → +3 = 21 (U)."
      },
      {
        id: "tk-23",
        subtest: "TIU Analitis",
        topic: "Jalan Tikus - Urutan Skor Cepat",
        prompt: "Dalam tryout SKD, skor Lina lebih tinggi dari Maya. Skor Nina lebih rendah dari Maya tetapi lebih tinggi dari Oki. Skor Putri lebih tinggi dari Lina. Siapakah dua orang dengan skor TERENDAH?",
        options: ["Maya dan Nina", "Nina dan Oki", "Lina dan Maya", "Oki dan Maya", "Putri dan Oki"],
        answer: 1,
        shortcut: "Gambar rantai cepat '>' (5 detik): Putri > Lina > Maya > Nina > Oki. Dua terbawah langsung kelihatan: Nina dan Oki (Opsi B)!",
        explanation: "Menuliskan simbol '>' pada kertas buram jauh lebih cepat dan bebas salah dibanding mengingat di kepala."
      },
      {
        id: "tk-24",
        subtest: "TIU Analitis",
        topic: "Jalan Tikus - Meja Bundar (Sirkuler)",
        prompt: "Empat pemeriksa (A, B, C, D) duduk mengelilingi meja bundar dengan 4 kursi. A duduk tepat berhadapan dengan C. B duduk di sebelah kanan A. Di sebelah manakah D duduk terhadap A?",
        options: [
          "Di hadapan A",
          "Di sebelah kiri A",
          "Di sebelah kanan A",
          "Di antara A dan B",
          "Tidak dapat ditentukan"
        ],
        answer: 1,
        shortcut: "Gambar tanda tambah '+' (4 posisi: Bawah=A, Atas=C). Kanan A = B (posisi kanan). Cuma tersisa 1 kursi yaitu KIRI A → pasti D! Selesai 6 detik!",
        explanation: "Untuk soal duduk melingkar 4 atau 6 orang, langsung gambar lingkaran dengan titik berhadapan. Letakkan patokan A di posisi jam 6 (bawah) agar arah kanan-kiri sama persis dengan tangan Anda!"
      },
      {
        id: "tk-25",
        subtest: "TIU Numerik",
        topic: "Jalan Tikus - Perbandingan Senilai Cepat",
        prompt: "Sebuah printer kantor mampu mencetak 45 lembar Kertas Kerja Pemeriksaan dalam 3 menit. Berapa menit waktu yang diperlukan untuk mencetak 180 lembar dengan kecepatan sama?",
        options: ["9 menit", "10 menit", "12 menit", "15 menit", "18 menit"],
        answer: 2,
        shortcut: "Lihat kelipatannya! 180 itu berapa kalinya 45? 45 × 4 = 180! Karena senilai, tinggal kalikan waktunya dengan 4: 3 menit × 4 = 12 menit! Selesai 4 detik!",
        explanation: "Sebelum melakukan perkalian silang, selalu cek dulu apakah angka baru merupakan kelipatan bulat dari angka lama (180 ÷ 45 = 4 → 3 × 4 = 12 menit)."
      }
    ]
  });
})();
