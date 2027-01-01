/* ============================================================================
 * examStatsAndTimer.js
 * 1) ระบบนับสถิติจริง: ยอดคนกดดูข้อสอบ (Views) & ยอดทำข้อสอบเสร็จ (Completions)
 *    - Version 1.0: นับยอดจริงเริ่มต้นที่ 0 (เก็บใน localStorage)
 *    - อัปเดต badge บนหน้าเว็บแบบเรียลไทม์ทุกจุดที่มี data-stat-views / data-stat-done
 * 2) โหมดจับเวลาพร้อมเลือกข้อสอบ + คำนวณแบ่งเวลาแนะนำ (ข้อกา / ข้อเขียน)
 *    - ตัวอย่าง: 60 นาที 60 ข้อ -> แนะนำทำข้อกาเสร็จใน 40 นาที และข้อเขียน 20 นาที
 *    - ปรับแต่งเวลา/จำนวนข้อ/น้ำหนักเวลาเองได้ พร้อมเสียงเตือนเมื่อถึงเวลาเปลี่ยนช่วง
 * ============================================================================ */

(function () {
  const STATS_STORAGE_KEY = 'punplook_exam_stats_v1';
  const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('punplook_stats_v1') : null;

  let statsCache = null;

  function loadExamStats() {
    if (statsCache) return statsCache;
    try {
      const raw = localStorage.getItem(STATS_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      statsCache = parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      statsCache = {};
    }
    return statsCache;
  }

  function saveExamStats(changedId) {
    try {
      localStorage.setItem(STATS_STORAGE_KEY, JSON.stringify(loadExamStats()));
      if (changedId) bc?.postMessage({ type: 'stat', examId: changedId });
    } catch {
      // ignore storage quota errors
    }
  }

  bc?.addEventListener('message', (e) => {
    statsCache = null;
    if (e?.data?.examId) updateDomStatBadges(e.data.examId);
  });

  function ensureEntry(examId) {
    const store = loadExamStats();
    const id = String(examId || '').trim();
    if (!id) return null;
    if (!store[id] || typeof store[id] !== 'object') {
      store[id] = {
        views: 0,
        completions: 0,
        totalTimeSpentSec: 0,
        lastViewedAt: null,
        lastCompletedAt: null,
      };
    }
    return store[id];
  }

  function getExamStats(examId) {
    const id = String(examId || '').trim();
    const store = loadExamStats();
    const entry = store[id] || {};
    const remote = firestoreStatsMap[getDocKey(id)] || {};
    return {
      views: Math.max(Number(entry.views) || 0, Number(remote.views) || 0),
      completions: Math.max(Number(entry.completions) || 0, Number(remote.completions) || 0),
      totalTimeSpentSec: Math.max(Number(entry.totalTimeSpentSec) || 0, Number(remote.totalTimeSpentSec) || 0),
      lastViewedAt: entry.lastViewedAt || remote.lastViewedAt || null,
      lastCompletedAt: entry.lastCompletedAt || remote.lastCompletedAt || null,
    };
  }

  function updateDomStatBadges(examId) {
    const id = String(examId || '').trim();
    if (!id) return;
    const s = getExamStats(id);
    const esc = (v) => (window.CSS && typeof window.CSS.escape === 'function' ? window.CSS.escape(v) : v.replace(/"/g, '\\"'));

    document.querySelectorAll(`[data-stat-views="${esc(id)}"]`).forEach((el) => {
      el.textContent = `ดู ${s.views}`;
      el.title = `ยอดคนกดดูข้อสอบนี้: ${s.views} ครั้ง`;
    });
    document.querySelectorAll(`[data-stat-done="${esc(id)}"]`).forEach((el) => {
      el.textContent = `เสร็จ ${s.completions}`;
      el.title = `ยอดทำข้อสอบนี้เสร็จ: ${s.completions} ครั้ง`;
      el.classList.toggle('is-has-done', s.completions > 0);
    });

    const modalStats = document.getElementById('pdfModalStatsBadge');
    if (modalStats && modalStats.dataset.examId === id) {
      modalStats.innerHTML = renderExamStatsBadgesHtml(id, true);
    }

    const activeStats = document.getElementById('teSelectedStats');
    if (activeStats && activeStats.dataset.examId === id) {
      activeStats.innerHTML = renderExamStatsBadgesHtml(id, false);
    }
  }

  function getDocKey(examId) {
    if (window.FirebaseService?.sanitizeDocId) {
      return window.FirebaseService.sanitizeDocId(examId, 120);
    }
    return String(examId || '').trim().replace(/[\/\\?#%]/g, '_').slice(0, 120);
  }

  let firestoreStatsMap = {};
  let firestoreHydrated = false;

  async function hydrateStatsFromFirestore() {
    if (!window.FirebaseService?.isFirestoreReady || !window.FirebaseService.isFirestoreReady()) return;
    try {
      const remote = await window.FirebaseService.fetchAllExamStats();
      if (remote && typeof remote === 'object') {
        firestoreStatsMap = remote;
        firestoreHydrated = true;
        // Refresh all visible stat badges in DOM
        document.querySelectorAll('[data-stat-views]').forEach((el) => {
          const id = el.getAttribute('data-stat-views');
          if (id) updateDomStatBadges(id);
        });
      }
    } catch { /* ignore */ }
  }

  function recordExamView(examId) {
    const entry = ensureEntry(examId);
    if (!entry) return null;
    entry.views = (Number(entry.views) || 0) + 1;
    entry.lastViewedAt = Date.now();
    saveExamStats(examId);
    if (window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
      const dk = getDocKey(examId);
      if (firestoreStatsMap[dk]) {
        firestoreStatsMap[dk].views = (Number(firestoreStatsMap[dk].views) || 0) + 1;
      } else {
        firestoreStatsMap[dk] = { views: entry.views, completions: entry.completions || 0 };
      }
      window.FirebaseService.incrementExamStat(examId, 'view');
    }
    updateDomStatBadges(examId);
    document.dispatchEvent(new CustomEvent('punplook:examstatschange', { detail: { examId, type: 'view', stats: { ...entry } } }));
    return getExamStats(examId);
  }

  function recordExamCompletion(examId, opts = {}) {
    const entry = ensureEntry(examId);
    if (!entry) return null;
    entry.completions = (Number(entry.completions) || 0) + 1;
    if (Number(opts.timeSpentSec) > 0) {
      entry.totalTimeSpentSec = (Number(entry.totalTimeSpentSec) || 0) + Math.round(Number(opts.timeSpentSec));
    }
    entry.lastCompletedAt = Date.now();
    saveExamStats(examId);
    if (window.FirebaseService?.isUsingFirestore && window.FirebaseService.isUsingFirestore()) {
      const dk = getDocKey(examId);
      if (firestoreStatsMap[dk]) {
        firestoreStatsMap[dk].completions = (Number(firestoreStatsMap[dk].completions) || 0) + 1;
      } else {
        firestoreStatsMap[dk] = { views: entry.views || 0, completions: entry.completions };
      }
      window.FirebaseService.incrementExamStat(examId, 'complete', opts.timeSpentSec || 0);
    }
    updateDomStatBadges(examId);
    document.dispatchEvent(new CustomEvent('punplook:examstatschange', { detail: { examId, type: 'complete', stats: { ...entry } } }));
    return getExamStats(examId);
  }

  // Trigger Firestore hydration shortly after startup & whenever auth settles
  setTimeout(hydrateStatsFromFirestore, 1500);
  setTimeout(() => { if (!firestoreHydrated) hydrateStatsFromFirestore(); }, 4000);
  document.addEventListener('punplook:authchange', () => { hydrateStatsFromFirestore(); });

  function getTotalSiteExamStats() {
    const store = loadExamStats();
    let totalViews = 0;
    let totalCompletions = 0;
    let uniqueViewed = 0;
    let uniqueCompleted = 0;
    for (const key of Object.keys(store)) {
      const e = store[key];
      const v = Number(e?.views) || 0;
      const c = Number(e?.completions) || 0;
      totalViews += v;
      totalCompletions += c;
      if (v > 0) uniqueViewed += 1;
      if (c > 0) uniqueCompleted += 1;
    }
    return { totalViews, totalCompletions, uniqueViewed, uniqueCompleted };
  }

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderExamStatsBadgesHtml(examId, compact = false) {
    const s = getExamStats(examId);
    const idAttr = escapeAttr(examId);
    const sizeCls = compact
      ? 'text-[10px] px-1.5 py-0.5'
      : 'text-[11px] px-2 py-0.5';
    const doneCls = s.completions > 0
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : 'bg-slate-100 text-slate-600 border-slate-200/80';

    return `
      <span class="inline-flex items-center gap-1 rounded-full border bg-sky-50/90 text-sky-700 border-sky-200/80 font-heading font-medium whitespace-nowrap ${sizeCls}"
        data-stat-views="${idAttr}" title="ยอดคนกดดูข้อสอบนี้: ${s.views} ครั้ง">👁 ดู ${s.views}</span>
      <span class="inline-flex items-center gap-1 rounded-full border font-heading font-medium whitespace-nowrap ${doneCls} ${sizeCls}"
        data-stat-done="${idAttr}" title="ยอดทำข้อสอบนี้เสร็จ: ${s.completions} ครั้ง">✅ เสร็จ ${s.completions}</span>
    `.trim();
  }

  function makeChapterExamId(subjectKey, chNum, kind, fileName) {
    return `${subjectKey}_${chNum}_${kind}_${fileName}`;
  }

  // ==========================================================================
  // TIMED EXAM MODE (เลือกข้อสอบ + แบ่งเวลาแนะนำ ข้อกา / ข้อเขียน + จับเวลา)
  // ==========================================================================
  const timedState = {
    catalog: null,
    selectedId: '',
    category: 'all',
    searchQuery: '',
    totalMinutes: 60,
    mcqCount: 40,
    writtenCount: 20,
    mcqMinutes: 40,
    writtenMinutes: 20,
    manualSplit: true, // default exact example: 60m -> 40m MCQ + 20m written
    // runtime
    running: false,
    intervalId: null,
    elapsedSeconds: 0,
    phaseNotified: false,
    finished: false,
  };

  function buildUnifiedExamCatalog() {
    if (timedState.catalog) return timedState.catalog;
    const list = [];

    // 1. Interactive Mock Exams
    if (typeof MOCK_EXAMS !== 'undefined' && Array.isArray(MOCK_EXAMS)) {
      for (const e of MOCK_EXAMS) {
        list.push({
          id: e.id,
          category: 'mock',
          catLabel: `ข้อสอบจำลอง • ${e.subject}`,
          title: e.title,
          defaultMinutes: e.timeLimitMinutes || 60,
          defaultTotalQ: Array.isArray(e.questionIds) ? e.questionIds.length : 20,
          openAction: () => {
            closeTimedExamModal();
            if (typeof startExam === 'function') startExam(e.id);
          },
          openLabel: 'เริ่มทำบนเว็บ',
        });
      }
    }

    // 2. Chapter-based subjects (5 subjects)
    const chapterSources = [
      { key: 'p20', cat: 'physics20', label: 'ฟิสิกส์ 20 บท', arr: typeof PHYSICS_20_CHAPTERS !== 'undefined' ? PHYSICS_20_CHAPTERS : [] },
      { key: 'b25', cat: 'biology25', label: 'ชีววิทยา 25 บท', arr: typeof BIOLOGY_25_CHAPTERS !== 'undefined' ? BIOLOGY_25_CHAPTERS : [] },
      { key: 'c14', cat: 'chemistry14', label: 'เคมี 14 บท', arr: typeof CHEMISTRY_14_CHAPTERS !== 'undefined' ? CHEMISTRY_14_CHAPTERS : [] },
      { key: 'm15', cat: 'math15', label: 'คณิตศาสตร์ 15 บท', arr: typeof MATH_15_CHAPTERS !== 'undefined' ? MATH_15_CHAPTERS : [] },
      { key: 'e10', cat: 'english10', label: 'ภาษาอังกฤษ 10 บท', arr: typeof ENGLISH_10_CHAPTERS !== 'undefined' ? ENGLISH_10_CHAPTERS : [] },
      { key: 'th6', cat: 'thai6', label: 'ภาษาไทย 6 บท', arr: typeof THAI_6_CHAPTERS !== 'undefined' ? THAI_6_CHAPTERS : [] },
      { key: 'so5', cat: 'social5', label: 'สังคมศึกษา 5 บท', arr: typeof SOCIAL_5_CHAPTERS !== 'undefined' ? SOCIAL_5_CHAPTERS : [] },
      { key: 'oc6', cat: 'otherCore6', label: 'TGAT/TPAT3/คอมฯ/ดารา', arr: typeof OTHER_CORE_6_CHAPTERS !== 'undefined' ? OTHER_CORE_6_CHAPTERS : [] },
    ];

    for (const src of chapterSources) {
      for (const ch of src.arr) {
        for (const f of (ch.exams || [])) {
          const id = makeChapterExamId(src.key, ch.ch, 'exam', f.fileName);
          list.push({
            id,
            category: src.cat,
            catLabel: `${src.label} • ${ch.book || ''}`,
            title: `${f.title} (${ch.title})`,
            defaultMinutes: f.isHtml ? 20 : 60,
            defaultTotalQ: f.isHtml ? 10 : 30,
            isHtml: Boolean(f.isHtml),
            relPath: f.relPath || '',
            onlineUrl: f.onlineUrl || '',
            fileRef: f,
            chRef: ch,
            openAction: () => {
              recordExamView(id);
              if (f.isHtml && f.relPath) {
                window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
              } else if (typeof openPhysics20PdfDirect === 'function') {
                openPhysics20PdfDirect(ch, 'exam', f);
              } else if (f.relPath) {
                window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
              }
            },
            openLabel: f.isHtml ? 'เปิดข้อสอบแท็บใหม่ ↗' : 'เปิดไฟล์ PDF ↗',
          });
        }
      }
    }

    // 3. TCAS Vault (limit to exams & solutions first)
    if (typeof TCAS_VAULT_FILES !== 'undefined' && Array.isArray(TCAS_VAULT_FILES)) {
      for (const f of TCAS_VAULT_FILES) {
        if (f.kind === 'summary') continue;
        list.push({
          id: f.id,
          category: 'tcas',
          catLabel: f.catLabel || 'คลัง TCAS',
          title: f.title,
          defaultMinutes: 90,
          defaultTotalQ: 30,
          relPath: f.relPath || '',
          onlineUrl: f.url || '',
          openAction: () => {
            if (typeof openTcasVaultPdf === 'function') openTcasVaultPdf(f.id);
          },
          openLabel: 'เปิดไฟล์ PDF ↗',
        });
      }
    }

    timedState.catalog = list;
    return list;
  }

  function findCatalogItem(id) {
    if (!id) return null;
    const all = buildUnifiedExamCatalog();
    return all.find((x) => x.id === id) || null;
  }

  function playPhaseChime(type = 'phase') {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const freqs = type === 'end' ? [660, 523, 392] : [523, 659];
      freqs.forEach((hz, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = hz;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.38);
      });
    } catch {
      // audio blocked or unavailable
    }
  }

  function formatMMSS(totalSec) {
    const s = Math.max(0, Math.floor(totalSec));
    const hrs = Math.floor(s / 3600);
    const mins = Math.floor((s % 3600) / 60);
    const secs = s % 60;
    if (hrs > 0) {
      return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }

  function formatPerQuestionPace(minutes, count) {
    if (!count || count <= 0) return '—';
    const secPerQ = (minutes * 60) / count;
    if (secPerQ < 60) return `${Math.round(secPerQ)} วินาที/ข้อ`;
    const m = Math.floor(secPerQ / 60);
    const s = Math.round(secPerQ % 60);
    return s > 0 ? `${m} นาที ${s} วิ/ข้อ` : `${m} นาที/ข้อ`;
  }

  function recalculateAutoSplit(weightRatio = 2) {
    const total = Math.max(1, Number(timedState.totalMinutes) || 60);
    const mcq = Math.max(0, Number(timedState.mcqCount) || 0);
    const written = Math.max(0, Number(timedState.writtenCount) || 0);

    if (mcq === 0 && written === 0) {
      timedState.mcqMinutes = total;
      timedState.writtenMinutes = 0;
      return;
    }
    if (written === 0) {
      timedState.mcqMinutes = total;
      timedState.writtenMinutes = 0;
      return;
    }
    if (mcq === 0) {
      timedState.mcqMinutes = 0;
      timedState.writtenMinutes = total;
      return;
    }

    // Standard weighted ratio: 40 MCQ (x1) vs 20 Written (x1) -> 40m / 20m,
    // or if user chooses weightRatio (e.g. 1x, 1.5x, 2x)
    const wMcq = mcq;
    const wWri = written * weightRatio;
    const rawMcqMin = (total * wMcq) / (wMcq + wWri);
    timedState.mcqMinutes = Math.max(1, Math.min(total - 1, Math.round(rawMcqMin)));
    timedState.writtenMinutes = Math.max(0, total - timedState.mcqMinutes);
  }

  function syncPacingInputsToUI() {
    const setVal = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.value = String(v);
    };
    setVal('teTotalMinutes', timedState.totalMinutes);
    setVal('teMcqCount', timedState.mcqCount);
    setVal('teWrittenCount', timedState.writtenCount);
    setVal('teMcqMinutes', timedState.mcqMinutes);
    setVal('teWrittenMinutes', timedState.writtenMinutes);

    const totalQ = (Number(timedState.mcqCount) || 0) + (Number(timedState.writtenCount) || 0);
    const totalEl = document.getElementById('teTotalQSummary');
    if (totalEl) totalEl.textContent = `${totalQ} ข้อ`;

    const adviceEl = document.getElementById('tePacingAdvice');
    if (adviceEl) {
      const mcqMin = Math.max(0, Number(timedState.mcqMinutes) || 0);
      const wriMin = Math.max(0, Number(timedState.writtenMinutes) || 0);
      const mcqPace = formatPerQuestionPace(mcqMin, timedState.mcqCount);
      const wriPace = formatPerQuestionPace(wriMin, timedState.writtenCount);

      if (wriMin > 0 && mcqMin > 0) {
        adviceEl.innerHTML = `
          <p class="font-heading text-sm font-semibold text-ink">
            💡 แผนแนะนำ: ควรทำข้อกาให้เสร็จภายใน <span class="text-[#681F7A]">${mcqMin} นาที</span> และเผื่อเวลาข้อเขียน <span class="text-amber-700">${wriMin} นาที</span>
          </p>
          <p class="text-xs text-slate-600 mt-1">
            ข้อกา ${timedState.mcqCount} ข้อ (เฉลี่ย <strong>${mcqPace}</strong>) • ข้อเขียน ${timedState.writtenCount} ข้อ (เฉลี่ย <strong>${wriPace}</strong>) • รวมเวลา ${timedState.totalMinutes} นาที / ${totalQ} ข้อ
          </p>
        `;
      } else {
        const onlyLabel = mcqMin > 0 ? 'ข้อกา (ปรนัย)' : 'ข้อเขียน (อัตนัย)';
        const onlyMin = mcqMin > 0 ? mcqMin : wriMin;
        const onlyCount = mcqMin > 0 ? timedState.mcqCount : timedState.writtenCount;
        adviceEl.innerHTML = `
          <p class="font-heading text-sm font-semibold text-ink">
            💡 แผนแนะนำ: ทำ${onlyLabel}ทั้งหมดภายใน <span class="text-[#681F7A]">${onlyMin} นาที</span>
          </p>
          <p class="text-xs text-slate-600 mt-1">
            จำนวน ${onlyCount} ข้อ (เฉลี่ย <strong>${formatPerQuestionPace(onlyMin, onlyCount)}</strong>)
          </p>
        `;
      }
    }

    // Update static split preview bar
    const total = Math.max(1, (Number(timedState.mcqMinutes) || 0) + (Number(timedState.writtenMinutes) || 0));
    const mcqPct = Math.round(((Number(timedState.mcqMinutes) || 0) / total) * 100);
    const barMcq = document.getElementById('tePlanBarMcq');
    const barWri = document.getElementById('tePlanBarWritten');
    const marker = document.getElementById('teLivePhaseMarker');
    if (barMcq) barMcq.style.width = `${mcqPct}%`;
    if (barWri) barWri.style.width = `${100 - mcqPct}%`;
    if (marker) {
      marker.style.left = `${mcqPct}%`;
      marker.classList.toggle('hidden', mcqPct <= 0 || mcqPct >= 100);
    }

    updateLiveTimerDisplay();
  }

  function updateLiveTimerDisplay() {
    const totalSec = Math.max(60, (Number(timedState.totalMinutes) || 60) * 60);
    const mcqSec = Math.max(0, (Number(timedState.mcqMinutes) || 0) * 60);
    const elapsed = Math.min(totalSec, timedState.elapsedSeconds);
    const remaining = Math.max(0, totalSec - elapsed);

    const isMcqPhase = mcqSec > 0 && elapsed < mcqSec && remaining > 0;
    const isWrittenPhase = remaining > 0 && !isMcqPhase && (Number(timedState.writtenMinutes) || 0) > 0;
    const isTimeUp = remaining <= 0;

    const totalClock = document.getElementById('teTotalCountdown');
    if (totalClock) {
      totalClock.textContent = formatMMSS(remaining);
      totalClock.classList.toggle('text-rose-600', remaining <= 120);
    }

    const phaseClock = document.getElementById('tePhaseCountdown');
    const phaseBadge = document.getElementById('teActivePhaseBadge');
    const phaseHint = document.getElementById('tePhaseHintText');
    const progressFill = document.getElementById('teLiveProgressFill');
    const toggleBtn = document.getElementById('teTimerToggleBtn');

    if (isTimeUp) {
      if (phaseBadge) {
        phaseBadge.textContent = '⏰ หมดเวลาแล้ว!';
        phaseBadge.className = 'badge bg-rose-100 text-rose-800 border border-rose-200';
      }
      if (phaseClock) phaseClock.textContent = '00:00';
      if (phaseHint) phaseHint.textContent = 'กดปุ่ม "ทำข้อสอบเสร็จแล้ว" เพื่อบันทึกยอดการทำข้อสอบของคุณ';
      if (progressFill) {
        progressFill.style.width = '100%';
        progressFill.className = 'h-full bg-rose-500 transition-all duration-500';
      }
    } else if (isMcqPhase) {
      const phaseRem = Math.max(0, mcqSec - elapsed);
      if (phaseBadge) {
        phaseBadge.textContent = 'ช่วงที่ 1: ข้อกา (ปรนัย)';
        phaseBadge.className = 'badge bg-[#F3ECFA] text-[#681F7A] border border-[#681F7A]/25';
      }
      if (phaseClock) phaseClock.textContent = formatMMSS(phaseRem);
      if (phaseHint) {
        phaseHint.textContent = timedState.writtenMinutes > 0
          ? `ควรจบข้อกาภายใน ${formatMMSS(phaseRem)} เพื่อเหลือเวลาทำข้อเขียน ${timedState.writtenMinutes} นาที`
          : `เวลาที่เหลือสำหรับทำข้อกา ${timedState.mcqCount} ข้อ`;
      }
      if (progressFill) {
        progressFill.style.width = `${Math.min(100, (elapsed / totalSec) * 100)}%`;
        progressFill.className = 'h-full bg-[#681F7A] transition-all duration-500';
      }
    } else if (isWrittenPhase) {
      if (phaseBadge) {
        phaseBadge.textContent = 'ช่วงที่ 2: ข้อเขียน (อัตนัย)';
        phaseBadge.className = 'badge bg-amber-100 text-amber-800 border border-amber-200';
      }
      if (phaseClock) phaseClock.textContent = formatMMSS(remaining);
      if (phaseHint) {
        phaseHint.textContent = `เข้าสู่ช่วงข้อเขียนแล้ว! เหลือเวลาทบทวนและเขียนคำตอบ ${formatMMSS(remaining)}`;
      }
      if (progressFill) {
        progressFill.style.width = `${Math.min(100, (elapsed / totalSec) * 100)}%`;
        progressFill.className = 'h-full bg-amber-500 transition-all duration-500';
      }
    } else {
      if (phaseBadge) {
        phaseBadge.textContent = 'กำลังจับเวลา';
        phaseBadge.className = 'badge badge-sky';
      }
      if (phaseClock) phaseClock.textContent = formatMMSS(remaining);
      if (phaseHint) phaseHint.textContent = 'ตั้งสมาธิแล้วลุยได้เลย!';
      if (progressFill) {
        progressFill.style.width = `${Math.min(100, (elapsed / totalSec) * 100)}%`;
        progressFill.className = 'h-full bg-[#681F7A] transition-all duration-500';
      }
    }

    if (toggleBtn) {
      if (timedState.running) {
        toggleBtn.textContent = '⏸ พักเวลา';
        toggleBtn.className = 'btn btn-ghost flex-1 !min-h-[44px]';
      } else if (elapsed > 0 && remaining > 0) {
        toggleBtn.textContent = '▶ ทำต่อ';
        toggleBtn.className = 'btn btn-primary flex-1 !min-h-[44px]';
      } else {
        toggleBtn.textContent = '▶ เริ่มจับเวลา';
        toggleBtn.className = 'btn btn-primary flex-1 !min-h-[44px]';
      }
    }

    const skipBtn = document.getElementById('teSkipToWrittenBtn');
    if (skipBtn) {
      skipBtn.classList.toggle('hidden', !isMcqPhase || (Number(timedState.writtenMinutes) || 0) <= 0);
    }
  }

  function stopTimedExamTimer() {
    if (timedState.intervalId) {
      clearInterval(timedState.intervalId);
      timedState.intervalId = null;
    }
    timedState.running = false;
    updateLiveTimerDisplay();
  }

  function startTimedExamTimer() {
    if (timedState.running) return;
    const totalSec = Math.max(60, (Number(timedState.totalMinutes) || 60) * 60);
    if (timedState.elapsedSeconds >= totalSec) {
      timedState.elapsedSeconds = 0;
      timedState.phaseNotified = false;
    }
    timedState.finished = false;
    const summaryEl = document.getElementById('teCompletionSummary');
    if (summaryEl) summaryEl.classList.add('hidden');

    timedState.running = true;
    updateLiveTimerDisplay();

    timedState.intervalId = setInterval(() => {
      const limitSec = Math.max(60, (Number(timedState.totalMinutes) || 60) * 60);
      const mcqSec = Math.max(0, (Number(timedState.mcqMinutes) || 0) * 60);
      timedState.elapsedSeconds += 1;

      if (!timedState.phaseNotified && mcqSec > 0 && timedState.writtenMinutes > 0 && timedState.elapsedSeconds >= mcqSec && timedState.elapsedSeconds < limitSec) {
        timedState.phaseNotified = true;
        playPhaseChime('phase');
        if (typeof showToast === 'function') {
          showToast(`ครบ ${timedState.mcqMinutes} นาทีแล้ว! ควรเปลี่ยนไปทำข้อเขียน (${timedState.writtenMinutes} นาทีที่เหลือ)`, 'info');
        }
      }

      if (timedState.elapsedSeconds >= limitSec) {
        timedState.elapsedSeconds = limitSec;
        stopTimedExamTimer();
        playPhaseChime('end');
        if (typeof showToast === 'function') {
          showToast('หมดเวลาทำข้อสอบแล้ว! กด "ทำข้อสอบเสร็จแล้ว" เพื่อบันทึกผล', 'warn');
        }
        return;
      }

      updateLiveTimerDisplay();
    }, 1000);
  }

  function renderSelectedExamBanner() {
    const titleEl = document.getElementById('teSelectedTitle');
    const catEl = document.getElementById('teSelectedCat');
    const statsEl = document.getElementById('teSelectedStats');
    const openBtn = document.getElementById('teOpenSelectedExamBtn');
    const item = findCatalogItem(timedState.selectedId);

    if (!item) {
      if (titleEl) titleEl.textContent = 'ยังไม่ได้เลือกข้อสอบ (จับเวลาอิสระได้ทันที)';
      if (catEl) catEl.textContent = 'เลือกข้อสอบด้านซ้ายเพื่อบันทึกยอดดู/ยอดทำเสร็จ';
      if (statsEl) {
        statsEl.dataset.examId = '';
        statsEl.innerHTML = '';
      }
      if (openBtn) openBtn.classList.add('hidden');
      return;
    }

    if (titleEl) titleEl.textContent = item.title;
    if (catEl) catEl.textContent = item.catLabel;
    if (statsEl) {
      statsEl.dataset.examId = item.id;
      statsEl.innerHTML = renderExamStatsBadgesHtml(item.id, false);
    }
    if (openBtn) {
      openBtn.classList.remove('hidden');
      openBtn.textContent = item.openLabel || 'เปิดข้อสอบ ↗';
    }
  }

  function renderExamPickerList() {
    const listEl = document.getElementById('teExamPickerList');
    const countEl = document.getElementById('tePickerCount');
    if (!listEl) return;

    const all = buildUnifiedExamCatalog();
    const q = (timedState.searchQuery || '').trim().toLowerCase();
    const filtered = all.filter((item) => {
      if (timedState.category !== 'all' && item.category !== timedState.category) return false;
      if (q && !item.title.toLowerCase().includes(q) && !item.catLabel.toLowerCase().includes(q)) return false;
      return true;
    });

    if (countEl) countEl.textContent = `พบ ${filtered.length} ชุด`;

    const shown = filtered.slice(0, 60);
    if (!shown.length) {
      listEl.innerHTML = '<p class="text-xs text-slate-500 text-center py-6">ไม่พบข้อสอบที่ตรงกับคำค้นหา</p>';
      return;
    }

    listEl.innerHTML = shown.map((item) => {
      const active = item.id === timedState.selectedId;
      return `
        <button type="button" data-te-pick="${escapeAttr(item.id)}"
          class="w-full text-left p-2.5 rounded-lg border transition cursor-pointer ${
            active
              ? 'bg-[#F3ECFA] border-[#681F7A] ring-1 ring-[#681F7A]/20'
              : 'bg-white border-slate-200 hover:border-[#681F7A]/60 hover:bg-surface'
          }">
          <p class="font-heading text-xs font-semibold text-ink leading-snug line-clamp-2">${escapeAttr(item.title)}</p>
          <p class="text-[11px] text-slate-500 mt-0.5 truncate">${escapeAttr(item.catLabel)}</p>
          <div class="flex flex-wrap items-center gap-1 mt-1.5">
            ${window.ItemTags ? window.ItemTags.renderHtml({ title: item.title, catLabel: item.catLabel, grade: item.chRef?.grade || '' }, true) : ''}
            ${renderExamStatsBadgesHtml(item.id, true)}
          </div>
        </button>
      `;
    }).join('');
  }

  function selectExamInTimer(examId, metaOverride = null) {
    let item = findCatalogItem(examId);
    if (!item && metaOverride && examId) {
      const all = buildUnifiedExamCatalog();
      item = {
        id: examId,
        category: metaOverride.category || 'archive',
        catLabel: metaOverride.catLabel || 'คลังข้อสอบ',
        title: metaOverride.title || examId,
        defaultMinutes: metaOverride.defaultMinutes || 60,
        defaultTotalQ: metaOverride.defaultTotalQ || 60,
        openAction: metaOverride.openAction || null,
        openLabel: metaOverride.openLabel || 'เปิดข้อสอบ ↗',
      };
      all.unshift(item);
    }

    timedState.selectedId = item ? item.id : '';
    if (item && item.id) {
      recordExamView(item.id);
    }
    renderSelectedExamBanner();
    renderExamPickerList();
  }

  function openTimedExamModal(examId = null, metaOverride = null) {
    const modal = document.getElementById('timedExamModal');
    if (!modal) return;
    buildUnifiedExamCatalog();

    if (examId) {
      selectExamInTimer(examId, metaOverride);
    } else {
      renderSelectedExamBanner();
      renderExamPickerList();
    }

    syncPacingInputsToUI();
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
  }

  function closeTimedExamModal() {
    const modal = document.getElementById('timedExamModal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function applyTimedPreset(totalMin, mcqCount, writtenCount, mcqMin, writtenMin) {
    stopTimedExamTimer();
    timedState.elapsedSeconds = 0;
    timedState.phaseNotified = false;
    timedState.totalMinutes = totalMin;
    timedState.mcqCount = mcqCount;
    timedState.writtenCount = writtenCount;
    timedState.mcqMinutes = mcqMin;
    timedState.writtenMinutes = writtenMin;
    const summaryEl = document.getElementById('teCompletionSummary');
    if (summaryEl) summaryEl.classList.add('hidden');
    syncPacingInputsToUI();
  }

  function handleMarkExamCompleted() {
    const spent = timedState.elapsedSeconds;
    stopTimedExamTimer();
    timedState.finished = true;

    const item = findCatalogItem(timedState.selectedId);
    const targetId = item ? item.id : '';
    let newStats = null;
    if (targetId) {
      newStats = recordExamCompletion(targetId, { timeSpentSec: spent });
    }

    const summaryEl = document.getElementById('teCompletionSummary');
    if (summaryEl) {
      const mcqSec = (Number(timedState.mcqMinutes) || 0) * 60;
      const paceNote = spent === 0
        ? 'บันทึกว่าทำเสร็จเรียบร้อยแล้ว'
        : spent <= mcqSec && timedState.writtenMinutes > 0
          ? `เยี่ยมมาก! ใช้เวลา ${formatMMSS(spent)} (เร็วกว่าเกณฑ์ช่วงข้อกา ${timedState.mcqMinutes} นาที)`
          : `ใช้เวลาทำทั้งหมด ${formatMMSS(spent)} จากแผน ${timedState.totalMinutes} นาที`;

      summaryEl.className = 'rounded-xl p-3.5 border bg-emerald-50 border-emerald-200 text-emerald-950 space-y-1';
      summaryEl.innerHTML = `
        <p class="font-heading text-sm font-semibold">🎉 บันทึกการทำข้อสอบเสร็จเรียบร้อย!</p>
        <p class="text-xs text-emerald-900">${paceNote}</p>
        ${newStats
          ? `<p class="text-xs text-emerald-800">สถิติข้อสอบนี้: ดู <strong>${newStats.views}</strong> ครั้ง • ทำเสร็จ <strong>${newStats.completions}</strong> ครั้ง</p>`
          : '<p class="text-xs text-amber-800">หมายเหตุ: คุณยังไม่ได้เลือกข้อสอบ หากเลือกข้อสอบด้านซ้ายระบบจะนับยอดเสร็จให้ชุดนั้นโดยตรง</p>'
        }
      `;
      summaryEl.classList.remove('hidden');
    }

    renderSelectedExamBanner();
    renderExamPickerList();
    if (typeof showToast === 'function') {
      showToast(targetId ? 'บันทึกยอดทำข้อสอบเสร็จแล้ว!' : 'จับเวลาเสร็จเรียบร้อยแล้ว', 'success');
    }
  }

  function initTimedExamMode() {
    const modal = document.getElementById('timedExamModal');
    if (!modal) return;

    // Open buttons
    document.getElementById('navTimedExamBtn')?.addEventListener('click', () => openTimedExamModal());
    document.getElementById('mobileTimedExamBtn')?.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.add('hidden');
      openTimedExamModal();
    });
    document.getElementById('heroTimedExamBtn')?.addEventListener('click', () => openTimedExamModal());
    document.getElementById('pdfOpenSplitTimerBtn')?.addEventListener('click', () => {
      const active = typeof archiveState !== 'undefined' ? archiveState.activePdfItem : null;
      if (active && active.id) {
        openTimedExamModal(active.id, {
          title: active.title,
          catLabel: active.catShort || 'PDF',
          openAction: () => closeTimedExamModal(),
          openLabel: 'กลับไปดูไฟล์ PDF',
        });
      } else {
        openTimedExamModal();
      }
    });

    // Close
    document.getElementById('closeTimedExamBtn')?.addEventListener('click', closeTimedExamModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeTimedExamModal();
    });

    // Presets
    document.querySelectorAll('.js-te-preset').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [t, mcqQ, wriQ, mcqM, wriM] = btn.dataset.tePreset.split(',').map(Number);
        applyTimedPreset(t, mcqQ, wriQ, mcqM, wriM);
        document.querySelectorAll('.js-te-preset').forEach((b) => b.classList.toggle('is-active', b === btn));
      });
    });

    // Input handlers
    const onTotalOrCountsChange = () => {
      timedState.totalMinutes = Math.max(1, Number(document.getElementById('teTotalMinutes')?.value) || 60);
      timedState.mcqCount = Math.max(0, Number(document.getElementById('teMcqCount')?.value) || 0);
      timedState.writtenCount = Math.max(0, Number(document.getElementById('teWrittenCount')?.value) || 0);
      const ratio = Number(document.getElementById('teWeightRatio')?.value) || 1;
      recalculateAutoSplit(ratio);
      syncPacingInputsToUI();
    };
    ['teTotalMinutes', 'teMcqCount', 'teWrittenCount', 'teWeightRatio'].forEach((id) => {
      document.getElementById(id)?.addEventListener('input', onTotalOrCountsChange);
      document.getElementById(id)?.addEventListener('change', onTotalOrCountsChange);
    });

    // Direct editable split minutes (always sums to totalMinutes)
    document.getElementById('teMcqMinutes')?.addEventListener('input', (e) => {
      const total = Math.max(1, Number(timedState.totalMinutes) || 60);
      const v = Math.max(0, Math.min(total, Number(e.target.value) || 0));
      timedState.mcqMinutes = v;
      timedState.writtenMinutes = Math.max(0, total - v);
      syncPacingInputsToUI();
    });
    document.getElementById('teWrittenMinutes')?.addEventListener('input', (e) => {
      const total = Math.max(1, Number(timedState.totalMinutes) || 60);
      const v = Math.max(0, Math.min(total, Number(e.target.value) || 0));
      timedState.writtenMinutes = v;
      timedState.mcqMinutes = Math.max(0, total - v);
      syncPacingInputsToUI();
    });

    // Picker search & category
    document.getElementById('tePickerSearch')?.addEventListener('input', (e) => {
      timedState.searchQuery = e.target.value || '';
      renderExamPickerList();
    });
    document.getElementById('tePickerCategory')?.addEventListener('change', (e) => {
      timedState.category = e.target.value || 'all';
      renderExamPickerList();
    });
    document.getElementById('teExamPickerList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-te-pick]');
      if (!btn) return;
      selectExamInTimer(btn.dataset.tePick);
    });

    // Open selected exam file
    document.getElementById('teOpenSelectedExamBtn')?.addEventListener('click', () => {
      const item = findCatalogItem(timedState.selectedId);
      if (item && typeof item.openAction === 'function') {
        item.openAction();
      }
    });

    // Timer controls
    document.getElementById('teTimerToggleBtn')?.addEventListener('click', () => {
      if (timedState.running) stopTimedExamTimer();
      else startTimedExamTimer();
    });
    document.getElementById('teTimerResetBtn')?.addEventListener('click', () => {
      stopTimedExamTimer();
      timedState.elapsedSeconds = 0;
      timedState.phaseNotified = false;
      timedState.finished = false;
      const summaryEl = document.getElementById('teCompletionSummary');
      if (summaryEl) summaryEl.classList.add('hidden');
      updateLiveTimerDisplay();
    });
    document.getElementById('teSkipToWrittenBtn')?.addEventListener('click', () => {
      const mcqSec = Math.max(0, (Number(timedState.mcqMinutes) || 0) * 60);
      timedState.elapsedSeconds = Math.max(timedState.elapsedSeconds, mcqSec);
      timedState.phaseNotified = true;
      updateLiveTimerDisplay();
      if (typeof showToast === 'function') {
        showToast(`ข้ามเข้าช่วงข้อเขียนแล้ว (${timedState.writtenMinutes} นาที)`, 'info');
      }
    });
    document.getElementById('teMarkDoneBtn')?.addEventListener('click', handleMarkExamCompleted);

    // PDF modal mark complete button
    document.getElementById('pdfModalMarkDoneBtn')?.addEventListener('click', () => {
      const active = typeof archiveState !== 'undefined' ? archiveState.activePdfItem : null;
      if (!active || !active.id) return;
      const s = recordExamCompletion(active.id);
      if (typeof showToast === 'function') {
        showToast(`บันทึกทำข้อสอบเสร็จแล้ว! (เสร็จรวม ${s?.completions || 1} ครั้ง)`, 'success');
      }
    });

    // Global delegation for any button with data-open-timer
    document.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-timer]');
      if (!btn) return;
      e.stopPropagation();
      const examId = btn.dataset.openTimer;
      const title = btn.dataset.timerTitle || '';
      const catLabel = btn.dataset.timerCat || '';
      openTimedExamModal(examId, title ? { title, catLabel } : null);
    });

    // Sync initial defaults (60 min / 60 Q: 40m MCQ + 20m written)
    syncPacingInputsToUI();
  }

  // Expose public API
  window.ExamStats = {
    get: getExamStats,
    recordView: recordExamView,
    recordCompletion: recordExamCompletion,
    getTotals: getTotalSiteExamStats,
    renderBadgesHtml: renderExamStatsBadgesHtml,
    makeChapterExamId,
    refreshDom: updateDomStatBadges,
  };
  window.openTimedExamModal = openTimedExamModal;
  window.closeTimedExamModal = closeTimedExamModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTimedExamMode);
  } else {
    initTimedExamMode();
  }
})();
