// BPK Mentor AI 2027 — Core Application & CAT BKN Simulation Engine
(function () {
  const STORAGE_KEY = "bpk_mentor_2027_state_v1";
  const DATA = window.BPK_DATA;

  const defaultState = {
    completedTasks: {},      // { w1t1: true }
    completedModules: {},    // { "mod-1": true }
    flashcardStatus: {},     // { "fc-01": "mastered" | "unsure" | "again" }
    interviewDrafts: {},     // { "iv-01": "text..." }
    attempts: [],            // [{ id, pkgId, pkgTitle, date, durationSec, totalQ, correct, score, maxScore, breakdown, answers }]
    lastActiveDate: null
  };

  let state = loadState();
  let currentView = "dashboard";
  let activeModuleId = null;
  let activeModuleFilter = "Semua";
  let activeFcFilter = "Semua";
  let fcIndex = 0;
  let fcFlipped = false;

  // Exam Engine State
  let examSession = null; // { pkg, currentIdx, answers: {}, flagged: {}, remainingSec, timerId, startedAt }
  let activeResultAttempt = null;
  let reviewOnlyWrong = false;

  // === STORAGE HELPERS ===
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      return Object.assign(structuredClone(defaultState), JSON.parse(raw));
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    state.lastActiveDate = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Gagal menyimpan ke localStorage:", e);
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._t);
    el._t = setTimeout(() => el.classList.remove("show"), 3000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatRichText(text) {
    const lines = escapeHtml(text).split("\n");
    let html = "";
    let inUl = false;
    let inOl = false;

    const closeLists = () => {
      if (inUl) { html += "</ul>"; inUl = false; }
      if (inOl) { html += "</ol>"; inOl = false; }
    };

    const inlineFmt = (s) =>
      s
        .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.+?)\*/g, "<em>$1</em>")
        .replace(/`(.+?)`/g, "<code>$1</code>");

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) {
        closeLists();
        continue;
      }
      if (/^[-•]\s+/.test(line)) {
        if (inOl) { html += "</ol>"; inOl = false; }
        if (!inUl) { html += "<ul>"; inUl = true; }
        html += `<li>${inlineFmt(line.replace(/^[-•]\s+/, ""))}</li>`;
      } else if (/^\d+\.\s+/.test(line)) {
        if (inUl) { html += "</ul>"; inUl = false; }
        if (!inOl) { html += "<ol>"; inOl = true; }
        html += `<li>${inlineFmt(line.replace(/^\d+\.\s+/, ""))}</li>`;
      } else {
        closeLists();
        html += `<p style="margin-bottom:10px;">${inlineFmt(line)}</p>`;
      }
    }
    closeLists();
    return html;
  }

  function daysUntil(dateStr) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const target = new Date(dateStr + "T00:00:00");
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
  }

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  // === NAVIGATION ===
  const viewMeta = {
    dashboard: ["Beranda & Analitik Persiapan", "Terkalibrasi Pengumuman Resmi CPNS Pelaksana BPK TA 2026 (Pelaksanaan Jan–Apr 2027)"],
    roadmap: ["Roadmap 12 Minggu (30–60 Menit/Hari)", "Jadwal Sprint SKD (Feb 2027) → SKB CAT (Mar–Apr 2027) → SKB Tambahan BPK"],
    modules: ["Perpustakaan Modul Micro-Learning", "9 Modul Padat Khusus Sarjana Hukum + Kitab Jalan Tikus SKD"],
    tryout: ["Simulasi CAT BKN & Klinik Soal", "Latihan Ber-Timer Autentik BKN + Figural SVG + Cara Kilat Mentor Senior"],
    flashcards: ["Flashcard Hafalan Aktif (Spaced Repetition)", "48 Kartu Inti: UU Keuangan, SPKN 2026, PBJ 2025, & Jalan Tikus SKD"],
    interview: ["Simulator Wawancara User & Dilema Etika IIP", "12 Skenario Wajib Keluar + Kerangka STAR & Red Flags Penguji BPK"]
  };

  function navigate(view) {
    if (examSession && view !== "tryout") {
      if (!confirm("Sesi Tryout CAT sedang berlangsung. Yakin ingin keluar? Jawaban sementara akan dibatalkan.")) {
        return;
      }
      stopExamTimer();
      examSession = null;
    }
    currentView = view;
    activeModuleId = null;
    document.querySelectorAll(".nav-btn, .mb-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    document.getElementById("sidebar").classList.remove("open");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (backdrop) backdrop.classList.remove("show");
    document.getElementById("pageTitle").textContent = viewMeta[view][0];
    document.getElementById("pageSubtitle").textContent = viewMeta[view][1];
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // === COMPUTE ANALYTICS ===
  function computeAnalytics() {
    const allTasks = DATA.roadmap.flatMap((w) => w.tasks);
    const doneTasks = allTasks.filter((t) => state.completedTasks[t.id]).length;
    const doneModules = DATA.modules.filter((m) => state.completedModules[m.id]).length;
    const masteredFc = DATA.flashcards.filter((f) => state.flashcardStatus[f.id] === "mastered").length;

    const subtestMap = {};
    let totalQ = 0;
    let totalEarned = 0;
    let totalMax = 0;

    for (const att of state.attempts) {
      totalQ += att.totalQ;
      totalEarned += att.score;
      totalMax += att.maxScore;
      for (const [sub, val] of Object.entries(att.breakdown || {})) {
        if (!subtestMap[sub]) subtestMap[sub] = { earned: 0, max: 0, count: 0 };
        subtestMap[sub].earned += val.earned;
        subtestMap[sub].max += val.max;
        subtestMap[sub].count += val.count;
      }
    }

    const avgPct = totalMax > 0 ? Math.round((totalEarned / totalMax) * 100) : 0;
    return {
      doneTasks,
      totalTasks: allTasks.length,
      doneModules,
      totalModules: DATA.modules.length,
      masteredFc,
      totalFc: DATA.flashcards.length,
      totalAttempts: state.attempts.length,
      totalQ,
      avgPct,
      subtestMap
    };
  }

  // === AI MENTOR PROMPT GENERATOR ===
  function buildMentorReport(specificAttempt = null) {
    const stats = computeAnalytics();
    let lines = [
      "Halo Mentor Senior CPNS BPK! Berikut laporan progres belajar terbaru saya (Profil: S-1 Hukum, Target: Pemeriksa Ahli Pertama BPK TA 2026/2027):",
      "",
      `• Progres Roadmap: ${stats.doneTasks}/${stats.totalTasks} tugas selesai`,
      `• Modul Selesai: ${stats.doneModules}/${stats.totalModules} modul`,
      `• Flashcard Dikuasai: ${stats.masteredFc}/${stats.totalFc} kartu`,
      `• Total Tryout Dikerjakan: ${stats.totalAttempts} kali (Rata-rata akurasi skor: ${stats.avgPct}%)`
    ];

    const targetAttempt = specificAttempt || state.attempts[state.attempts.length - 1];
    if (targetAttempt) {
      const pct = Math.round((targetAttempt.score / targetAttempt.maxScore) * 100);
      lines.push(
        "",
        `=== HASIL TRYOUT TERAKHIR: ${targetAttempt.pkgTitle} ===`,
        `Skor: ${targetAttempt.score}/${targetAttempt.maxScore} (${pct}%) | Waktu: ${formatTime(targetAttempt.durationSec)}`,
        "Rincian per Subtes:"
      );
      for (const [sub, v] of Object.entries(targetAttempt.breakdown || {})) {
        const sp = Math.round((v.earned / v.max) * 100);
        const zone = sp >= 75 ? "HIJAU (Kuat)" : sp >= 55 ? "KUNING (Perlu Poles)" : "MERAH (Prioritas Remedial)";
        lines.push(`- ${sub}: ${v.earned}/${v.max} (${sp}%) — ${zone}`);
      }

      if (targetAttempt.wrongTopics && targetAttempt.wrongTopics.length > 0) {
        lines.push("", "Daftar Topik Soal yang Masih Salah / Belum Optimal:");
        targetAttempt.wrongTopics.slice(0, 12).forEach((wt, i) => {
          lines.push(`${i + 1}. [${wt.subtest}] ${wt.topic}`);
        });
      }
    } else {
      lines.push("", "Catatan: Saya belum mengerjakan Tes Diagnostik Awal. Mohon arahkan langkah hari pertama saya!");
    }

    lines.push(
      "",
      "Mohon analisis kelemahan saya sebagai Mentor Senior CPNS BPK, jelaskan materi yang masih lemah dengan analogi yang mudah dipahami Sarjana Hukum, dan buatkan 5–10 soal drill tambahan sesuai titik lemah saya!"
    );

    return lines.join("\n");
  }

  function shareViaWhatsApp(text) {
    const url = "https://wa.me/?text=" + encodeURIComponent(text);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(successMsg);
  }

  // === RENDER DISPATCHER ===
  function render() {
    const container = document.getElementById("viewContainer");
    if (currentView === "dashboard") renderDashboard(container);
    else if (currentView === "roadmap") renderRoadmap(container);
    else if (currentView === "modules") renderModules(container);
    else if (currentView === "tryout") renderTryout(container);
    else if (currentView === "flashcards") renderFlashcards(container);
    else if (currentView === "interview") renderInterview(container);
  }

  // =========================================================================
  // VIEW 1: DASHBOARD
  // =========================================================================
  function renderDashboard(el) {
    const s = computeAnalytics();
    const dAdmin = daysUntil("2027-01-05");
    const dSkd = daysUntil("2027-02-02");
    const dSkb = daysUntil("2027-03-30");

    const dayLabel = (d) => (d > 0 ? `H-${d} Hari` : d === 0 ? "HARI INI!" : "Sedang/Sudah Berjalan");

    const subEntries = Object.entries(s.subtestMap);
    const analyticsHtml =
      subEntries.length === 0
        ? `<div style="padding:18px;background:var(--bg);border-radius:10px;text-align:center;">
            <p style="font-size:14px;color:var(--text-muted);margin-bottom:12px;">Belum ada data skor tryout. Mulai dengan <strong>Paket 1: Tes Diagnostik Awal (30 Menit)</strong> untuk memetakan kekuatan & kelemahan awal Anda!</p>
            <button class="btn btn-primary btn-sm" id="btnStartDiagFromAnalytics">Mulai Tes Diagnostik Awal</button>
          </div>`
        : subEntries
            .map(([sub, val]) => {
              const pct = Math.round((val.earned / val.max) * 100);
              const cls = pct >= 75 ? "fill-green" : pct >= 55 ? "fill-amber" : "fill-red";
              const tag = pct >= 75 ? "Zona Hijau" : pct >= 55 ? "Zona Kuning" : "Prioritas Remedial";
              return `
                <div class="bar-row">
                  <div class="bar-header">
                    <span>${escapeHtml(sub)} <span style="font-weight:400;color:var(--text-muted);">(${val.count} soal)</span></span>
                    <span>${pct}% — ${tag}</span>
                  </div>
                  <div class="bar-track"><div class="bar-fill ${cls}" style="width:${pct}%"></div></div>
                </div>`;
            })
            .join("");

    el.innerHTML = `
      <div class="hero-banner">
        <div>
          <span class="hero-badge">SISTEM MENTORING PERSONAL • PEMERIKSA AHLI PERTAMA (S.H.)</span>
          <h2>Selamat Datang di Pusat Persiapan CPNS BPK 2027!</h2>
          <p>Dirancang khusus untuk <strong>Sarjana Hukum</strong> dengan ritme santai tapi tajam <strong>30–60 menit/hari</strong>. Mulai dengan Tes Diagnostik Awal 30 menit agar saya sebagai Mentor bisa mengkalibrasi latihan tepat sasaran.</p>
        </div>
        <div class="hero-actions">
          <button class="btn btn-gold" id="btnHeroDiag">🚀 Mulai Tes Diagnostik (30 mnt)</button>
          <button class="btn btn-outline" id="btnHeroRoadmap" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.28);">🗺️ Lihat Jadwal Hari Ini</button>
        </div>
      </div>

      <div class="countdown-strip">
        <div class="countdown-box">
          <div class="countdown-stage">Hasil Administrasi</div>
          <div class="countdown-days">${dayLabel(dAdmin)}</div>
          <div class="countdown-date">Jadwal resmi: 5 – 8 Januari 2027</div>
        </div>
        <div class="countdown-box urgent">
          <div class="countdown-stage">🔥 Target Sprint 1: SKD CAT BKN</div>
          <div class="countdown-days">${dayLabel(dSkd)}</div>
          <div class="countdown-date">Jadwal resmi: 2 – 21 Februari 2027</div>
        </div>
        <div class="countdown-box">
          <div class="countdown-stage">Target Sprint 2: SKB CAT BKN</div>
          <div class="countdown-days">${dayLabel(dSkb)}</div>
          <div class="countdown-date">Jadwal resmi: 30 Maret – 6 April 2027</div>
        </div>
      </div>

      <div class="grid-4">
        <div class="stat-card">
          <div class="stat-label">Progres Roadmap 12 Minggu</div>
          <div class="stat-value">${Math.round((s.doneTasks / s.totalTasks) * 100)}%</div>
          <div class="stat-sub">${s.doneTasks} dari ${s.totalTasks} misi harian selesai</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Modul Micro-Learning</div>
          <div class="stat-value">${s.doneModules} / ${s.totalModules}</div>
          <div class="stat-sub">Materi khusus lulusan Hukum</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Flashcard Dikuasai</div>
          <div class="stat-value">${s.masteredFc} / ${s.totalFc}</div>
          <div class="stat-sub">Pasal UU, SPKN, Opini & TIU</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">Rata-Rata Skor Tryout</div>
          <div class="stat-value">${s.totalAttempts > 0 ? s.avgPct + "%" : "—"}</div>
          <div class="stat-sub">${s.totalAttempts} sesi selesai (${s.totalQ} soal)</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="section-title">
            <span>📈 Peta Kekuatan & Kelemahan Otomatis</span>
            <button class="btn btn-outline btn-sm" id="btnDashCopyReport">Kirim ke AI Mentor</button>
          </div>
          ${analyticsHtml}
        </div>

        <div class="card">
          <div class="section-title">
            <span>⚖️ Bobot Resmi Pengumuman BPK TA 2026</span>
          </div>
          <p style="font-size:13px;color:var(--text-muted);margin-bottom:12px;">
            <strong>Nilai Akhir = 40% SKD + 60% SKB.</strong> Perhatikan dua komponen SKB Tambahan yang <strong>menggugurkan</strong>:
          </p>
          <div class="weight-list">
            ${DATA.profile.skbBreakdown
              .map(
                (item) => `
              <div class="weight-item">
                <div>
                  <div style="font-size:13.5px;font-weight:700;color:var(--navy-900);">
                    ${escapeHtml(item.name)}
                    ${item.note.includes("MENGGUGURKAN") ? '<span class="tag-gugur">MENGGUGURKAN • Min 51,00</span>' : ""}
                  </div>
                  <div style="font-size:12px;color:var(--text-muted);">${escapeHtml(item.note)}</div>
                </div>
                <span class="weight-badge">${item.weight}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="card">
        <div class="section-title">
          <span>🎯 Ambang Batas Resmi SKD (KepmenPANRB No. 674/2026) vs Target Aman BPK</span>
        </div>
        <div class="grid-3" style="margin-bottom:0;">
          <div style="padding:14px;background:var(--bg);border-radius:10px;">
            <div style="font-weight:700;color:var(--navy-900);">TWK (30 Soal • Maks 150)</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Ambang batas: <strong>65</strong> | Target Aman BPK: <strong style="color:var(--green);">≥ 105</strong></div>
            <div style="font-size:12px;margin-top:4px;color:var(--navy-700);">✨ Zona Unggul Sarjana Hukum!</div>
          </div>
          <div style="padding:14px;background:var(--bg);border-radius:10px;">
            <div style="font-weight:700;color:var(--navy-900);">TIU (35 Soal • Maks 175)</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Ambang batas: <strong>80</strong> | Target Aman BPK: <strong style="color:var(--green);">≥ 125</strong></div>
            <div style="font-size:12px;margin-top:4px;color:var(--amber);">⚡ Wajib latih rutin pakai Klinik TIU!</div>
          </div>
          <div style="padding:14px;background:var(--bg);border-radius:10px;">
            <div style="font-weight:700;color:var(--navy-900);">TKP (45 Soal • Maks 225)</div>
            <div style="font-size:13px;color:var(--text-muted);margin-top:4px;">Ambang batas: <strong>166</strong> | Target Aman BPK: <strong style="color:var(--green);">≥ 190</strong></div>
            <div style="font-size:12px;margin-top:4px;color:var(--green);">💎 Lumbung poin terbesar — jangan ada soal kosong!</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btnHeroDiag").onclick = () => {
      navigate("tryout");
      startExam("pkg-diagnostik");
    };
    document.getElementById("btnHeroRoadmap").onclick = () => navigate("roadmap");
    document.getElementById("btnDashCopyReport").onclick = () =>
      copyText(buildMentorReport(), "Rapor disalin! Tempelkan di chat AI Mentor untuk evaluasi.");
    const diagBtn = document.getElementById("btnStartDiagFromAnalytics");
    if (diagBtn) {
      diagBtn.onclick = () => {
        navigate("tryout");
        startExam("pkg-diagnostik");
      };
    }
  }

  // =========================================================================
  // VIEW 2: ROADMAP 12 MINGGU
  // =========================================================================
  function renderRoadmap(el) {
    const s = computeAnalytics();
    const pct = Math.round((s.doneTasks / s.totalTasks) * 100);

    el.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="section-title">
          <span>⏱️ Pola Belajar Harian 30–60 Menit (Anti-Burnout: 10-15-20-5)</span>
          <span style="font-size:13px;color:var(--green);">${s.doneTasks}/${s.totalTasks} Tugas (${pct}%)</span>
        </div>
        <div class="bar-track" style="margin-bottom:16px;"><div class="bar-fill fill-green" style="width:${pct}%"></div></div>
        <div class="routine-grid" style="margin-bottom:0;">
          ${DATA.dailyRoutine
            .map(
              (r) => `
            <div class="routine-card">
              <div class="routine-time">${escapeHtml(r.duration)}</div>
              <h4>${escapeHtml(r.phase)}</h4>
              <p>${escapeHtml(r.desc)}</p>
            </div>`
            )
            .join("")}
        </div>
      </div>

      ${DATA.roadmap
        .map(
          (w) => `
        <div class="week-card ${w.color}">
          <div class="week-phase">${escapeHtml(w.phase)}</div>
          <div class="week-title">${escapeHtml(w.title)}</div>
          <div class="week-focus">Fokus: ${escapeHtml(w.focus)}</div>
          <div>
            ${w.tasks
              .map((t) => {
                const checked = !!state.completedTasks[t.id];
                return `
                  <label class="task-item ${checked ? "done" : ""}">
                    <input type="checkbox" data-task-id="${t.id}" ${checked ? "checked" : ""} />
                    <span class="task-day">${escapeHtml(t.day)}</span>
                    <span class="task-text">${escapeHtml(t.text)}</span>
                  </label>`;
              })
              .join("")}
          </div>
        </div>`
        )
        .join("")}
    `;

    el.querySelectorAll("input[data-task-id]").forEach((cb) => {
      cb.onchange = () => {
        const id = cb.dataset.taskId;
        if (cb.checked) state.completedTasks[id] = true;
        else delete state.completedTasks[id];
        saveState();
        renderRoadmap(el);
      };
    });
  }

  // =========================================================================
  // VIEW 3: MODUL BELAJAR
  // =========================================================================
  function renderModules(el) {
    if (activeModuleId) {
      const mod = DATA.modules.find((m) => m.id === activeModuleId);
      if (!mod) { activeModuleId = null; renderModules(el); return; }
      const isDone = !!state.completedModules[mod.id];

      el.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
          <button class="btn btn-outline btn-sm" id="btnBackModules">← Kembali ke Daftar Modul</button>
          <button class="btn ${isDone ? "btn-success" : "btn-primary"} btn-sm" id="btnToggleModDone">
            ${isDone ? "✅ Sudah Selesai Dibaca" : "Tandai Selesai Dibaca"}
          </button>
        </div>

        <article class="module-reader">
          <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
            <span class="badge-cat">${escapeHtml(mod.code)} • ${escapeHtml(mod.category)}</span>
            <span style="font-size:12.5px;color:var(--text-muted);">⏱️ Estimasi baca: ${escapeHtml(mod.readTime)}</span>
          </div>
          <h2 style="font-size:23px;color:var(--navy-900);margin-bottom:6px;">${escapeHtml(mod.title)}</h2>
          <p style="font-size:14.5px;color:var(--text-muted);">${escapeHtml(mod.subtitle)}</p>

          <div class="takeaway-box">
            <h4>💡 Poin Kunci Mentor Senior (Wajib Diingat!)</h4>
            <ul>
              ${mod.keyTakeaways.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}
            </ul>
          </div>

          ${mod.sections
            .map(
              (sec) => `
            <section class="module-section">
              <h3>${escapeHtml(sec.heading)}</h3>
              <div class="module-body">${formatRichText(sec.body)}</div>
            </section>`
            )
            .join("")}

          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px;flex-wrap:wrap;gap:10px;">
            <button class="btn btn-outline" id="btnBackModulesBottom">← Daftar Modul</button>
            <button class="btn btn-gold" id="btnFinishModAndQuiz">${isDone ? "Lanjut Latihan Soal CAT →" : "✅ Selesai Baca & Lanjut Latihan"}</button>
          </div>
        </article>
      `;

      document.getElementById("btnBackModules").onclick = () => { activeModuleId = null; renderModules(el); };
      document.getElementById("btnBackModulesBottom").onclick = () => { activeModuleId = null; renderModules(el); };
      document.getElementById("btnToggleModDone").onclick = () => {
        if (state.completedModules[mod.id]) delete state.completedModules[mod.id];
        else state.completedModules[mod.id] = true;
        saveState();
        renderModules(el);
        showToast(state.completedModules[mod.id] ? "Modul ditandai selesai!" : "Status selesai dibatalkan.");
      };
      document.getElementById("btnFinishModAndQuiz").onclick = () => {
        state.completedModules[mod.id] = true;
        saveState();
        navigate("tryout");
      };
      return;
    }

    const cats = ["Semua", ...new Set(DATA.modules.map((m) => m.category))];
    const filtered = activeModuleFilter === "Semua" ? DATA.modules : DATA.modules.filter((m) => m.category === activeModuleFilter);

    el.innerHTML = `
      <div class="filter-pills">
        ${cats
          .map(
            (c) => `<button class="pill-btn ${activeModuleFilter === c ? "active" : ""}" data-mod-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`
          )
          .join("")}
      </div>

      <div class="grid-2">
        ${filtered
          .map((m) => {
            const done = !!state.completedModules[m.id];
            return `
              <div class="module-card">
                <div>
                  <div class="module-meta" style="margin-bottom:8px;">
                    <span class="badge-cat">${escapeHtml(m.code)} • ${escapeHtml(m.category)}</span>
                    ${done ? '<span class="badge-done">✓ Selesai</span>' : `<span style="color:var(--text-muted);">⏱️ ${escapeHtml(m.readTime)}</span>`}
                  </div>
                  <h3 style="font-size:16.5px;color:var(--navy-900);margin-bottom:6px;">${escapeHtml(m.title)}</h3>
                  <p style="font-size:13.5px;color:var(--text-muted);">${escapeHtml(m.subtitle)}</p>
                </div>
                <div style="display:flex;justify-content:flex-end;">
                  <button class="btn btn-primary btn-sm" data-open-mod="${m.id}">Baca Modul →</button>
                </div>
              </div>`;
          })
          .join("")}
      </div>
    `;

    el.querySelectorAll("[data-mod-filter]").forEach((b) => {
      b.onclick = () => { activeModuleFilter = b.dataset.modFilter; renderModules(el); };
    });
    el.querySelectorAll("[data-open-mod]").forEach((b) => {
      b.onclick = () => { activeModuleId = b.dataset.openMod; renderModules(el); window.scrollTo({ top: 0, behavior: "smooth" }); };
    });
  }

  // =========================================================================
  // VIEW 4: SIMULASI CAT BKN
  // =========================================================================
  function stopExamTimer() {
    if (examSession && examSession.timerId) {
      clearInterval(examSession.timerId);
      examSession.timerId = null;
    }
  }

  function startExam(pkgId) {
    const pkg = DATA.packages.find((p) => p.id === pkgId);
    if (!pkg) return;
    stopExamTimer();
    activeResultAttempt = null;
    reviewOnlyWrong = false;
    examSession = {
      pkg,
      currentIdx: 0,
      answers: {},
      flagged: {},
      remainingSec: pkg.durationMinutes * 60,
      startedAt: Date.now(),
      timerId: null
    };

    examSession.timerId = setInterval(() => {
      if (!examSession) return;
      examSession.remainingSec--;
      const timerEl = document.getElementById("catTimerDisplay");
      if (timerEl) {
        timerEl.textContent = formatTime(Math.max(0, examSession.remainingSec));
        timerEl.classList.toggle("warning", examSession.remainingSec <= 300);
      }
      if (examSession.remainingSec <= 0) {
        finishExam(true);
      }
    }, 1000);

    render();
  }

  function finishExam(auto = false) {
    if (!examSession) return;
    const { pkg, answers, startedAt } = examSession;
    const answeredCount = Object.keys(answers).length;

    if (!auto) {
      const unanswered = pkg.questions.length - answeredCount;
      const msg =
        unanswered > 0
          ? `Masih ada ${unanswered} soal belum dijawab. Yakin ingin mengakhiri ujian dan melihat hasil sekarang?`
          : "Semua soal sudah dijawab. Akhiri ujian dan hitung skor sekarang?";
      if (!confirm(msg)) return;
    }

    stopExamTimer();
    const durationSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));

    let totalScore = 0;
    let totalMax = 0;
    let exactCorrect = 0;
    const breakdown = {};
    const wrongTopics = [];

    pkg.questions.forEach((q) => {
      const picked = answers[q.id];
      const isTkp = Array.isArray(q.scores);
      const maxQ = 5;
      let earned = 0;

      if (picked !== undefined) {
        if (isTkp) {
          earned = q.scores[picked] || 0;
          if (earned === 5) exactCorrect++;
          else wrongTopics.push({ subtest: q.subtest, topic: `${q.topic} (skor ${earned}/5)` });
        } else {
          earned = picked === q.answer ? 5 : 0;
          if (earned === 5) exactCorrect++;
          else wrongTopics.push({ subtest: q.subtest, topic: q.topic });
        }
      } else {
        wrongTopics.push({ subtest: q.subtest, topic: `${q.topic} (kosong)` });
      }

      totalScore += earned;
      totalMax += maxQ;

      if (!breakdown[q.subtest]) breakdown[q.subtest] = { earned: 0, max: 0, count: 0 };
      breakdown[q.subtest].earned += earned;
      breakdown[q.subtest].max += maxQ;
      breakdown[q.subtest].count += 1;
    });

    const attempt = {
      id: "att-" + Date.now(),
      pkgId: pkg.id,
      pkgTitle: pkg.title,
      pkgType: pkg.type,
      date: new Date().toISOString(),
      durationSec,
      totalQ: pkg.questions.length,
      correct: exactCorrect,
      score: totalScore,
      maxScore: totalMax,
      breakdown,
      wrongTopics,
      answers: { ...answers }
    };

    state.attempts.push(attempt);
    saveState();
    examSession = null;
    activeResultAttempt = attempt;
    showToast(auto ? "Waktu habis! Ujian otomatis dinilai." : "Ujian selesai! Pembahasan Mentor siap dilihat.");
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderTryout(el) {
    if (examSession) {
      renderExamActive(el);
      return;
    }
    if (activeResultAttempt) {
      renderExamResult(el, activeResultAttempt);
      return;
    }

    const recentAttempts = [...state.attempts].reverse().slice(0, 8);

    el.innerHTML = `
      <div class="grid-2">
        ${DATA.packages
          .map((pkg) => {
            const pkgAttempts = state.attempts.filter((a) => a.pkgId === pkg.id);
            const best = pkgAttempts.length
              ? Math.max(...pkgAttempts.map((a) => Math.round((a.score / a.maxScore) * 100)))
              : null;
            return `
              <div class="pkg-card">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                    <span class="pkg-badge">${escapeHtml(pkg.badge)}</span>
                    ${best !== null ? `<span class="badge-done">Skor Terbaik: ${best}%</span>` : '<span style="font-size:12px;color:var(--text-muted);">Belum dikerjakan</span>'}
                  </div>
                  <h3 style="font-size:17px;color:var(--navy-900);margin-bottom:6px;">${escapeHtml(pkg.title)}</h3>
                  <p style="font-size:13.5px;color:var(--text-muted);margin-bottom:12px;">${escapeHtml(pkg.description)}</p>
                  <div class="pkg-stats">
                    <span>📝 ${pkg.questions.length} Soal</span>
                    <span>⏱️ ${pkg.durationMinutes} Menit</span>
                    <span>🔁 ${pkgAttempts.length}x dicoba</span>
                  </div>
                </div>
                <div style="display:flex;gap:10px;justify-content:flex-end;">
                  ${pkgAttempts.length ? `<button class="btn btn-outline btn-sm" data-view-last="${pkgAttempts[pkgAttempts.length - 1].id}">Lihat Pembahasan Terakhir</button>` : ""}
                  <button class="btn btn-primary btn-sm" data-start-pkg="${pkg.id}">Mulai Simulasi CAT →</button>
                </div>
              </div>`;
          })
          .join("")}
      </div>

      <div class="card">
        <div class="section-title"><span>📜 Riwayat Simulasi Tryout</span></div>
        ${
          recentAttempts.length === 0
            ? `<p style="font-size:13.5px;color:var(--text-muted);">Belum ada riwayat ujian. Disarankan memulai dari <strong>Paket 1: Tes Diagnostik Awal</strong>.</p>`
            : `<div style="display:flex;flex-direction:column;gap:8px;">
                ${recentAttempts
                  .map((a) => {
                    const pct = Math.round((a.score / a.maxScore) * 100);
                    const d = new Date(a.date).toLocaleString("id-ID", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
                    return `
                      <div class="weight-item">
                        <div>
                          <div style="font-size:14px;font-weight:700;color:var(--navy-900);">${escapeHtml(a.pkgTitle)}</div>
                          <div style="font-size:12px;color:var(--text-muted);">${d} • Durasi ${formatTime(a.durationSec)} • Skor ${a.score}/${a.maxScore} (${pct}%)</div>
                        </div>
                        <button class="btn btn-outline btn-sm" data-view-last="${a.id}">Bedah Soal</button>
                      </div>`;
                  })
                  .join("")}
              </div>`
        }
      </div>
    `;

    el.querySelectorAll("[data-start-pkg]").forEach((b) => {
      b.onclick = () => startExam(b.dataset.startPkg);
    });
    el.querySelectorAll("[data-view-last]").forEach((b) => {
      b.onclick = () => {
        const found = state.attempts.find((a) => a.id === b.dataset.viewLast);
        if (found) {
          activeResultAttempt = found;
          reviewOnlyWrong = false;
          render();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      };
    });
  }

  function renderExamActive(el) {
    const { pkg, currentIdx, answers, flagged, remainingSec } = examSession;
    const q = pkg.questions[currentIdx];
    const letters = ["A", "B", "C", "D", "E"];
    const answeredCount = Object.keys(answers).length;
    const isFlagged = !!flagged[q.id];

    el.innerHTML = `
      <div class="cat-header">
        <div>
          <div style="font-size:12px;color:#b7c8e2;font-weight:600;">SIMULASI CAT BKN • ${escapeHtml(pkg.category.toUpperCase())}</div>
          <div style="font-size:17px;font-weight:700;">${escapeHtml(pkg.title)}</div>
        </div>
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="cat-timer ${remainingSec <= 300 ? "warning" : ""}" id="catTimerDisplay">${formatTime(remainingSec)}</div>
          <button class="btn btn-danger btn-sm" id="btnFinishExam">Selesai Ujian</button>
        </div>
      </div>

      <div class="cat-layout">
        <div class="cat-question-box">
          <div class="q-meta">
            <span class="badge-cat">${escapeHtml(q.subtest)} • ${escapeHtml(q.topic)}</span>
            <span style="font-size:13px;font-weight:700;color:var(--navy-900);">Soal ${currentIdx + 1} dari ${pkg.questions.length}</span>
          </div>
          <div class="q-prompt">${escapeHtml(q.prompt)}</div>
          ${q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : ""}

          ${
            Array.isArray(q.optionSvgs)
              ? `<div class="option-grid-svg">
                  ${q.optionSvgs
                    .map((svgStr, idx) => {
                      const selected = answers[q.id] === idx;
                      return `
                        <button class="option-svg-item ${selected ? "selected" : ""}" data-opt-idx="${idx}">
                          <span class="option-letter">${letters[idx]}</span>
                          ${svgStr}
                          <span style="font-size:11.5px;color:var(--text-muted);text-align:center;">${escapeHtml(q.options[idx])}</span>
                        </button>`;
                    })
                    .join("")}
                </div>`
              : `<div class="option-list">
                  ${q.options
                    .map((opt, idx) => {
                      const selected = answers[q.id] === idx;
                      return `
                        <button class="option-item ${selected ? "selected" : ""}" data-opt-idx="${idx}">
                          <span class="option-letter">${letters[idx]}</span>
                          <span>${escapeHtml(opt)}</span>
                        </button>`;
                    })
                    .join("")}
                </div>`
          }

          <div class="cat-controls">
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-outline btn-sm" id="btnPrevQ" ${currentIdx === 0 ? "disabled" : ""}>← Sebelumnya</button>
              <button class="btn ${isFlagged ? "btn-amber" : "btn-outline"} btn-sm" id="btnFlagQ">
                ${isFlagged ? "🚩 Ragu-Ragu (Aktif)" : "🏳️ Tandai Ragu-Ragu"}
              </button>
            </div>
            <div style="display:flex;gap:8px;">
              ${
                currentIdx < pkg.questions.length - 1
                  ? `<button class="btn btn-primary" id="btnNextQ">Simpan & Lanjutkan →</button>`
                  : `<button class="btn btn-gold" id="btnFinishExamBottom">✅ Selesai & Lihat Nilai</button>`
              }
            </div>
          </div>
        </div>

        <aside class="cat-nav-panel">
          <div style="font-size:14px;font-weight:700;color:var(--navy-900);">Navigasi Nomor Soal</div>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">Dijawab: <strong>${answeredCount}/${pkg.questions.length}</strong></div>
          <div class="q-grid">
            ${pkg.questions
              .map((item, idx) => {
                const isCur = idx === currentIdx;
                const isFlg = !!flagged[item.id];
                const isAns = answers[item.id] !== undefined;
                const cls = `${isFlg ? "flagged" : isAns ? "answered" : ""} ${isCur ? "current" : ""}`;
                return `<button class="q-num-btn ${cls}" data-jump-q="${idx}">${idx + 1}</button>`;
              })
              .join("")}
          </div>
          <div class="legend-row">
            <span><i class="dot" style="background:var(--green);"></i>Dijawab</span>
            <span><i class="dot" style="background:var(--amber);"></i>Ragu</span>
            <span><i class="dot" style="background:#e2e8f0;border:1px solid #cbd5e1;"></i>Kosong</span>
          </div>
        </aside>
      </div>
    `;

    el.querySelectorAll("[data-opt-idx]").forEach((b) => {
      b.onclick = () => {
        examSession.answers[q.id] = Number(b.dataset.optIdx);
        renderExamActive(el);
      };
    });
    el.querySelectorAll("[data-jump-q]").forEach((b) => {
      b.onclick = () => {
        examSession.currentIdx = Number(b.dataset.jumpQ);
        renderExamActive(el);
      };
    });
    document.getElementById("btnPrevQ").onclick = () => {
      if (examSession.currentIdx > 0) { examSession.currentIdx--; renderExamActive(el); }
    };
    const nextBtn = document.getElementById("btnNextQ");
    if (nextBtn) {
      nextBtn.onclick = () => {
        if (examSession.currentIdx < pkg.questions.length - 1) { examSession.currentIdx++; renderExamActive(el); }
      };
    }
    document.getElementById("btnFlagQ").onclick = () => {
      if (examSession.flagged[q.id]) delete examSession.flagged[q.id];
      else examSession.flagged[q.id] = true;
      renderExamActive(el);
    };
    document.getElementById("btnFinishExam").onclick = () => finishExam(false);
    const finBottom = document.getElementById("btnFinishExamBottom");
    if (finBottom) finBottom.onclick = () => finishExam(false);
  }

  function renderExamResult(el, attempt) {
    const pkg = DATA.packages.find((p) => p.id === attempt.pkgId);
    if (!pkg) { activeResultAttempt = null; renderTryout(el); return; }

    const pct = Math.round((attempt.score / attempt.maxScore) * 100);
    const letters = ["A", "B", "C", "D", "E"];

    // Estimasi Passing Grade Khusus SKD Proporsional
    let skdEstimateHtml = "";
    if (pkg.type === "skd") {
      const twk = attempt.breakdown["TWK"] || { earned: 0, max: 50 };
      const tiu = attempt.breakdown["TIU"] || { earned: 0, max: 60 };
      const tkp = attempt.breakdown["TKP"] || { earned: 0, max: 65 };

      const estTwk = Math.round((twk.earned / twk.max) * 150);
      const estTiu = Math.round((tiu.earned / tiu.max) * 175);
      const estTkp = Math.round((tkp.earned / tkp.max) * 225);
      const estTotal = estTwk + estTiu + estTkp;

      const passAll = estTwk >= 65 && estTiu >= 80 && estTkp >= 166;
      skdEstimateHtml = `
        <div class="card" style="margin-bottom:18px;border-left:5px solid ${passAll ? "var(--green)" : "var(--red)"};">
          <div class="section-title">
            <span>🏛️ Konversi Proyeksi Skor SKD BKN (Skala 110 Soal / 550 Poin)</span>
            <span class="${passAll ? "tag-safe" : "tag-gugur"}">${passAll ? "LULUS AMBANG BATAS (PG)" : "BELUM TEMBUS PG"}</span>
          </div>
          <div class="grid-4" style="margin-bottom:0;">
            <div style="padding:10px;background:var(--bg);border-radius:8px;"><strong>TWK: ${estTwk}/150</strong><div style="font-size:12px;color:${estTwk >= 65 ? "var(--green)" : "var(--red)"};">PG: 65 (${estTwk >= 65 ? "Lulus" : "Kurang"})</div></div>
            <div style="padding:10px;background:var(--bg);border-radius:8px;"><strong>TIU: ${estTiu}/175</strong><div style="font-size:12px;color:${estTiu >= 80 ? "var(--green)" : "var(--red)"};">PG: 80 (${estTiu >= 80 ? "Lulus" : "Kurang"})</div></div>
            <div style="padding:10px;background:var(--bg);border-radius:8px;"><strong>TKP: ${estTkp}/225</strong><div style="font-size:12px;color:${estTkp >= 166 ? "var(--green)" : "var(--red)"};">PG: 166 (${estTkp >= 166 ? "Lulus" : "Kurang"})</div></div>
            <div style="padding:10px;background:var(--gold-100);border-radius:8px;"><strong>Total: ${estTotal}/550</strong><div style="font-size:12px;color:var(--navy-900);">Target Aman BPK: ≥ 420</div></div>
          </div>
        </div>`;
    }

    const questionsToReview = pkg.questions.filter((q) => {
      if (!reviewOnlyWrong) return true;
      const picked = attempt.answers[q.id];
      if (Array.isArray(q.scores)) return picked === undefined || q.scores[picked] < 5;
      return picked !== q.answer;
    });

    el.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;flex-wrap:wrap;gap:10px;">
        <button class="btn btn-outline btn-sm" id="btnBackPkgList">← Kembali ke Daftar Paket</button>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <button class="btn btn-success btn-sm" id="btnWaThisReport">📲 Kirim via WhatsApp</button>
          <button class="btn btn-gold btn-sm" id="btnCopyThisReport">📋 Salin Rapor ke AI Mentor</button>
          <button class="btn btn-primary btn-sm" id="btnRetryPkg">🔁 Ulangi Paket Ini</button>
        </div>
      </div>

      <div class="hero-banner" style="padding:22px 26px;">
        <div>
          <span class="hero-badge">RAPOR EVALUASI MENTOR</span>
          <h2>${escapeHtml(attempt.pkgTitle)}</h2>
          <p>Skor Diperoleh: <strong>${attempt.score} / ${attempt.maxScore} (${pct}%)</strong> • Jawaban Optimal: <strong>${attempt.correct}/${attempt.totalQ}</strong> • Durasi: <strong>${formatTime(attempt.durationSec)}</strong></p>
        </div>
        <div style="font-size:38px;font-weight:900;color:var(--gold-400);">${pct}%</div>
      </div>

      ${skdEstimateHtml}

      <div class="card" style="margin-bottom:18px;">
        <div class="section-title"><span>🎯 Analisis Per Subtes (Zona Kekuatan vs Remedial)</span></div>
        ${Object.entries(attempt.breakdown)
          .map(([sub, v]) => {
            const sp = Math.round((v.earned / v.max) * 100);
            const cls = sp >= 75 ? "fill-green" : sp >= 55 ? "fill-amber" : "fill-red";
            const advice = sp >= 75 ? "Pertahankan!" : sp >= 55 ? "Poles kecepatan & ketelitian" : "Prioritas remedial minggu ini!";
            return `
              <div class="bar-row">
                <div class="bar-header">
                  <span>${escapeHtml(sub)} (${v.earned}/${v.max} poin)</span>
                  <span>${sp}% — ${advice}</span>
                </div>
                <div class="bar-track"><div class="bar-fill ${cls}" style="width:${sp}%"></div></div>
              </div>`;
          })
          .join("")}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px;">
        <h3 style="font-size:17px;color:var(--navy-900);">📖 Pembahasan Lengkap Mentor Senior (${questionsToReview.length} Soal)</h3>
        <div style="display:flex;gap:8px;">
          <button class="pill-btn ${!reviewOnlyWrong ? "active" : ""}" id="btnRevAll">Semua Soal</button>
          <button class="pill-btn ${reviewOnlyWrong ? "active" : ""}" id="btnRevWrong">Fokus Salah / Belum Maksimal</button>
        </div>
      </div>

      ${
        questionsToReview.length === 0
          ? `<div class="card" style="text-align:center;color:var(--green);font-weight:700;">🎉 Luar biasa! Seluruh soal pada paket ini sudah terjawab dengan skor maksimal!</div>`
          : questionsToReview
              .map((q) => {
                const origIdx = pkg.questions.findIndex((x) => x.id === q.id);
                const picked = attempt.answers[q.id];
                const isTkp = Array.isArray(q.scores);
                const isOptimal = isTkp ? picked !== undefined && q.scores[picked] === 5 : picked === q.answer;
                const earned = picked === undefined ? 0 : isTkp ? q.scores[picked] : picked === q.answer ? 5 : 0;

                return `
                  <div class="review-card ${isTkp ? "tkp" : isOptimal ? "correct" : "wrong"}">
                    <div class="q-meta">
                      <span class="badge-cat">No. ${origIdx + 1} • ${escapeHtml(q.subtest)} — ${escapeHtml(q.topic)}</span>
                      <span style="font-size:13px;font-weight:800;color:${isOptimal ? "var(--green)" : "var(--red)"};">
                        ${isTkp ? `Skor Anda: ${earned}/5` : isOptimal ? "✓ BENAR (+5)" : picked === undefined ? "✗ KOSONG (0)" : "✗ KELIRU (0)"}
                      </span>
                    </div>
                    <p style="font-size:14.5px;font-weight:600;margin-bottom:10px;">${escapeHtml(q.prompt)}</p>
                    ${q.svg ? `<div class="q-svg-wrap">${q.svg}</div>` : ""}
                    ${
                      Array.isArray(q.optionSvgs)
                        ? `<div class="review-svg-grid">
                            ${q.optionSvgs
                              .map((svgStr, idx) => {
                                const isKey = idx === q.answer;
                                const isUser = idx === picked;
                                const cls = isKey ? "key" : isUser && !isKey ? "user-wrong" : "";
                                return `<div class="review-svg-cell ${cls}">
                                  <strong>${letters[idx]}${isKey ? " ✓" : isUser ? " ✗" : ""}</strong>
                                  ${svgStr}
                                  <span style="font-size:11px;text-align:center;">${escapeHtml(q.options[idx])}</span>
                                </div>`;
                              })
                              .join("")}
                          </div>`
                        : `<div style="display:flex;flex-direction:column;gap:5px;font-size:13.5px;">
                            ${q.options
                              .map((opt, idx) => {
                                const isKey = idx === q.answer;
                                const isUser = idx === picked;
                                let bg = "transparent";
                                if (isKey) bg = "var(--green-soft)";
                                else if (isUser && !isKey) bg = "var(--red-soft)";
                                const tkpTag = isTkp ? ` <strong>[Skor ${q.scores[idx]}]</strong>` : "";
                                return `<div style="padding:6px 10px;border-radius:6px;background:${bg};">
                                  <strong>${letters[idx]}.</strong> ${escapeHtml(opt)}${tkpTag}
                                  ${isKey ? ' <span style="color:var(--green);font-weight:700;">← Kunci Optimal</span>' : ""}
                                  ${isUser && !isKey ? ' <span style="color:var(--red);font-weight:700;">← Jawaban Anda</span>' : ""}
                                </div>`;
                              })
                              .join("")}
                          </div>`
                    }
                    ${
                      q.shortcut
                        ? `<div class="shortcut-note"><strong>⚡ Cara Kilat / Jalan Tikus:</strong> ${escapeHtml(q.shortcut)}</div>`
                        : ""
                    }
                    <div class="mentor-note">
                      <strong>💡 Pembahasan Mentor Senior:</strong> ${escapeHtml(q.explanation)}
                    </div>
                  </div>`;
              })
              .join("")
      }
    `;

    document.getElementById("btnBackPkgList").onclick = () => { activeResultAttempt = null; renderTryout(el); };
    document.getElementById("btnRetryPkg").onclick = () => startExam(pkg.id);
    document.getElementById("btnWaThisReport").onclick = () =>
      shareViaWhatsApp(buildMentorReport(attempt));
    document.getElementById("btnCopyThisReport").onclick = () =>
      copyText(buildMentorReport(attempt), "Rapor Tryout disalin! Tempelkan ke chat AI Mentor untuk bedah soal.");
    document.getElementById("btnRevAll").onclick = () => { reviewOnlyWrong = false; renderExamResult(el, attempt); };
    document.getElementById("btnRevWrong").onclick = () => { reviewOnlyWrong = true; renderExamResult(el, attempt); };
  }

  // =========================================================================
  // VIEW 5: FLASHCARDS SPACED REPETITION
  // =========================================================================
  function renderFlashcards(el) {
    const categories = ["Semua", "Belum Kuasai / Ragu", ...new Set(DATA.flashcards.map((f) => f.category))];

    const deck = DATA.flashcards.filter((f) => {
      if (activeFcFilter === "Semua") return true;
      if (activeFcFilter === "Belum Kuasai / Ragu") return state.flashcardStatus[f.id] !== "mastered";
      return f.category === activeFcFilter;
    });

    if (fcIndex >= deck.length) fcIndex = 0;
    const card = deck[fcIndex];
    const masteredCount = DATA.flashcards.filter((f) => state.flashcardStatus[f.id] === "mastered").length;

    el.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div class="section-title" style="margin-bottom:8px;">
          <span>⚡ Mode Hafalan Aktif 10 Menit/Hari</span>
          <span style="font-size:13px;color:var(--green);">Dikuasai: ${masteredCount}/${DATA.flashcards.length} Kartu</span>
        </div>
        <div class="filter-pills" style="margin-bottom:0;">
          ${categories
            .map(
              (c) => `<button class="pill-btn ${activeFcFilter === c ? "active" : ""}" data-fc-filter="${escapeHtml(c)}">${escapeHtml(c)}</button>`
            )
            .join("")}
        </div>
      </div>

      ${
        !card
          ? `<div class="card" style="text-align:center;padding:36px;">
              <h3 style="color:var(--green);margin-bottom:8px;">🎉 Semua kartu pada filter ini sudah dikuasai!</h3>
              <button class="btn btn-primary btn-sm" id="btnResetFcFilter">Tampilkan Semua Kartu</button>
            </div>`
          : `<div class="flashcard-stage">
              <div class="flashcard-box ${fcFlipped ? "flipped" : ""}" id="fcBox">
                <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:var(--text-muted);">
                  <span class="badge-cat">${escapeHtml(card.category)}</span>
                  <span>Kartu ${fcIndex + 1} / ${deck.length} • Status: ${
                    state.flashcardStatus[card.id] === "mastered"
                      ? "✅ Kuasai"
                      : state.flashcardStatus[card.id] === "unsure"
                      ? "🟡 Ragu"
                      : state.flashcardStatus[card.id] === "again"
                      ? "🔴 Ulangi"
                      : "⚪ Baru"
                  }</span>
                </div>

                ${
                  !fcFlipped
                    ? `<div class="fc-question">${escapeHtml(card.front)}</div>
                       <div style="text-align:center;font-size:12.5px;color:var(--text-muted);">Klik kartu untuk membuka kunci jawaban & dasar hukum 👇</div>`
                    : `<div style="margin:14px 0;">
                         <div style="font-size:13.5px;font-weight:700;color:var(--navy-900);margin-bottom:10px;">${escapeHtml(card.front)}</div>
                         <div class="fc-answer">${escapeHtml(card.back)}</div>
                       </div>
                       <div style="text-align:center;font-size:12px;color:var(--text-muted);">Evaluasi hafalan Anda dengan tombol di bawah:</div>`
                }
              </div>

              <div class="fc-actions">
                <button class="btn btn-outline btn-sm" id="btnFcPrev">← Sebelumnya</button>
                <button class="btn btn-danger btn-sm" data-fc-rate="again">🔴 Belum Hafal</button>
                <button class="btn btn-amber btn-sm" data-fc-rate="unsure">🟡 Masih Ragu</button>
                <button class="btn btn-success btn-sm" data-fc-rate="mastered">🟢 Sudah Kuasai</button>
                <button class="btn btn-outline btn-sm" id="btnFcNext">Lewati →</button>
              </div>
            </div>`
      }
    `;

    el.querySelectorAll("[data-fc-filter]").forEach((b) => {
      b.onclick = () => {
        activeFcFilter = b.dataset.fcFilter;
        fcIndex = 0;
        fcFlipped = false;
        renderFlashcards(el);
      };
    });

    const resetFilterBtn = document.getElementById("btnResetFcFilter");
    if (resetFilterBtn) {
      resetFilterBtn.onclick = () => { activeFcFilter = "Semua"; fcIndex = 0; renderFlashcards(el); };
    }

    const fcBox = document.getElementById("fcBox");
    if (fcBox) {
      fcBox.onclick = () => { fcFlipped = !fcFlipped; renderFlashcards(el); };
      document.getElementById("btnFcPrev").onclick = () => {
        fcIndex = (fcIndex - 1 + deck.length) % deck.length;
        fcFlipped = false;
        renderFlashcards(el);
      };
      document.getElementById("btnFcNext").onclick = () => {
        fcIndex = (fcIndex + 1) % deck.length;
        fcFlipped = false;
        renderFlashcards(el);
      };
      el.querySelectorAll("[data-fc-rate]").forEach((b) => {
        b.onclick = () => {
          state.flashcardStatus[card.id] = b.dataset.fcRate;
          saveState();
          fcFlipped = false;
          fcIndex = (fcIndex + 1) % Math.max(1, deck.length);
          renderFlashcards(el);
        };
      });
    }
  }

  // =========================================================================
  // VIEW 6: SIMULATOR WAWANCARA & ETIKA IIP
  // =========================================================================
  function renderInterview(el) {
    el.innerHTML = `
      <div class="card" style="margin-bottom:18px;background:var(--gold-100);border-color:#e8d39c;">
        <h3 style="font-size:15.5px;color:var(--navy-900);margin-bottom:6px;">🎙️ Panduan Latihan Wawancara User BPK (Bobot 10% SKB)</h3>
        <p style="font-size:13.5px;color:#473d29;">
          Latih jawaban Anda sendiri terlebih dahulu di kotak teks sebelum membuka <strong>Panduan STAR Mentor</strong>. Setelah menulis draf, klik <strong>"Salin untuk Review AI Mentor"</strong> agar saya bisa berperan menjadi <strong>Panelis Penguji BPK</strong>, menilai kekuatan jawaban Anda, dan melontarkan pertanyaan lanjutan (probing)!
        </p>
      </div>

      ${DATA.interviews
        .map((iv, idx) => {
          const draft = state.interviewDrafts[iv.id] || "";
          return `
            <div class="interview-card">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
                <span class="badge-cat">Skenario #${idx + 1} • ${escapeHtml(iv.category)}</span>
                <span style="font-size:12px;font-weight:700;color:var(--gold-600);">Prioritas: ${escapeHtml(iv.difficulty)}</span>
              </div>
              <h3 style="font-size:16px;color:var(--navy-900);line-height:1.5;">"${escapeHtml(iv.question)}"</h3>
              <p style="font-size:12.5px;color:var(--text-muted);margin-top:6px;"><strong>Yang Dinilai Panelis BPK:</strong> ${escapeHtml(iv.whatEvaluatorsLookFor)}</p>

              <textarea class="iv-textarea" data-iv-draft="${iv.id}" placeholder="Tulis poin atau skrip jawaban Anda di sini (otomatis tersimpan)...">${escapeHtml(draft)}</textarea>

              <div style="display:flex;gap:10px;flex-wrap:wrap;">
                <button class="btn btn-outline btn-sm" data-toggle-guide="${iv.id}">💡 Buka / Tutup Panduan STAR & Red Flags</button>
                <button class="btn btn-gold btn-sm" data-copy-iv="${iv.id}">📋 Salin untuk Review AI Mentor</button>
              </div>

              <div class="iv-guide" id="guide-${iv.id}" style="display:none;">
                <div style="font-weight:700;color:var(--navy-900);margin-bottom:6px;">✅ Kerangka Jawaban Unggul (STAR + Nilai IIP):</div>
                <ul style="padding-left:20px;">
                  ${iv.starGuide.map((g) => `<li style="margin-bottom:5px;">${escapeHtml(g)}</li>`).join("")}
                </ul>
                <div class="iv-redflag">
                  <strong>⚠️ Red Flags (Hindari Jawaban Ini!):</strong>
                  <ul style="padding-left:18px;margin-top:4px;">
                    ${iv.redFlags.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}
                  </ul>
                </div>
              </div>
            </div>`;
        })
        .join("")}
    `;

    el.querySelectorAll("[data-iv-draft]").forEach((ta) => {
      ta.oninput = () => {
        state.interviewDrafts[ta.dataset.ivDraft] = ta.value;
        saveState();
      };
    });

    el.querySelectorAll("[data-toggle-guide]").forEach((btn) => {
      btn.onclick = () => {
        const box = document.getElementById("guide-" + btn.dataset.toggleGuide);
        if (box) box.style.display = box.style.display === "none" ? "block" : "none";
      };
    });

    el.querySelectorAll("[data-copy-iv]").forEach((btn) => {
      btn.onclick = () => {
        const iv = DATA.interviews.find((x) => x.id === btn.dataset.copyIv);
        const ans = (state.interviewDrafts[iv.id] || "").trim();
        const prompt = [
          "Halo Mentor Senior CPNS BPK! Tolong berperan sebagai Panelis Pewawancara User BPK dan evaluasi draf jawaban saya berikut ini:",
          "",
          `Pertanyaan (${iv.category}):`,
          `"${iv.question}"`,
          "",
          "Jawaban Saya:",
          ans || "(Saya belum menulis draf, tolong bantu saya menyusun kerangka jawaban personal menggunakan metode STAR!)",
          "",
          "Mohon berikan: (1) Skor simulasi 1–100, (2) Poin kuat & celah/red flag yang harus diperbaiki sesuai nilai IIP BPK, dan (3) 1 pertanyaan susulan (probing) ala penguji BPK!"
        ].join("\n");
        copyText(prompt, "Draf wawancara disalin! Tempelkan di chat AI Mentor untuk simulasi panelis.");
      };
    });
  }

  // === GLOBAL EVENT BINDINGS ===
  document.querySelectorAll(".nav-btn, .mb-btn").forEach((btn) => {
    btn.onclick = () => navigate(btn.dataset.view);
  });

  document.getElementById("mobileMenuBtn").onclick = () => {
    const sb = document.getElementById("sidebar");
    const bd = document.getElementById("sidebarBackdrop");
    const isOpen = sb.classList.toggle("open");
    if (bd) bd.classList.toggle("show", isOpen);
  };

  const backdropEl = document.getElementById("sidebarBackdrop");
  if (backdropEl) {
    backdropEl.onclick = () => {
      document.getElementById("sidebar").classList.remove("open");
      backdropEl.classList.remove("show");
    };
  }

  document.getElementById("btnCopyMentorReport").onclick = () => {
    copyText(buildMentorReport(), "Rapor progres disalin! Silakan paste di chat AI Mentor.");
  };

  document.getElementById("btnExportData").onclick = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `backup-bpk-mentor-2027-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Backup progres berhasil diunduh (.json)!");
  };

  document.getElementById("btnImportData").onclick = () => {
    document.getElementById("importFileInput").click();
  };

  document.getElementById("importFileInput").onchange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        state = Object.assign(structuredClone(defaultState), parsed);
        saveState();
        render();
        showToast("Data progres berhasil dipulihkan!");
      } catch {
        showToast("Gagal membaca file backup JSON.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // Render awal
  render();
})();
