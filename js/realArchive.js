/**
 * PunPlookLoma (ปันปลูกโลมา) — Real 3,505 Past-Paper PDF Vault & In-App Reader
 *
 * ค้นหา กรองตาม 17 สนามสอบ เปิดอ่าน PDF ในหน้าเว็บทันที และกดบุ๊กมาร์กไฟล์ข้อสอบจริงเก็บเข้าโปรไฟล์ได้
 */

const ARCHIVE_PAGE_SIZE = 12;
const SOLUTION_KEYWORDS_RE = /(เฉลย|sol|solution|key|answer|mark[_\s-]?scheme|scoring[_\s-]?guideline|worked)/i;

const archiveState = {
  catalogMode: 'interactive', // 'interactive' | 'archive'
  items: null, // unpacked lazily once
  searchQuery: '',
  categoryFilter: 'all',
  typeFilter: 'all', // 'all' | 'exam' | 'solution'
  currentPage: 1,
  visibleCount: ARCHIVE_PAGE_SIZE,
  activePdfItem: null,
};

function encodeRelativeFileUrl(relPath) {
  return '../' + String(relPath).split('/').map((seg) => encodeURIComponent(seg)).join('/');
}

function ensureArchiveUnpacked() {
  if (archiveState.items) return archiveState.items;
  if (typeof REAL_ARCHIVE_RAW === 'undefined') {
    archiveState.items = [];
    return archiveState.items;
  }

  const catMap = new Map(
    (typeof REAL_ARCHIVE_CATEGORIES !== 'undefined' ? REAL_ARCHIVE_CATEGORIES : []).map((c) => [c.id, c])
  );

  archiveState.items = REAL_ARCHIVE_RAW.map(([relPath, sizeKB], idx) => {
    const parts = relPath.split('/');
    const topCat = parts[0] || '';
    const fileName = parts[parts.length - 1] || relPath;
    const subFolder = parts.slice(1, -1).join(' / ').replace(/_/g, ' ');
    const cleanTitle = fileName.replace(/\.(pdf|zip)$/i, '').replace(/_/g, ' ');
    const ext = (fileName.match(/\.(pdf|zip)$/i)?.[1] || 'pdf').toLowerCase();
    const isSolution = SOLUTION_KEYWORDS_RE.test(fileName) || SOLUTION_KEYWORDS_RE.test(subFolder);
    const catInfo = catMap.get(topCat);

    return {
      id: `realfile_${idx}`,
      relPath,
      url: encodeRelativeFileUrl(relPath),
      fileName,
      title: cleanTitle,
      topCat,
      catShort: catInfo?.short || topCat.replace(/^\d+_/, '').replace(/_/g, ' '),
      subFolder,
      ext,
      sizeKB: Number(sizeKB || 0),
      isSolution,
      searchHaystack: `${cleanTitle} ${subFolder} ${catInfo?.label || ''}`.toLowerCase(),
    };
  });

  return archiveState.items;
}

function formatFileSizeKB(kb) {
  if (!kb || kb < 1) return 'PDF';
  if (kb >= 1024) return `${(kb / 1024).toFixed(1)} MB`;
  return `${kb} KB`;
}

function buildArchiveBookmarkPayload(item) {
  return {
    itemId: item.id,
    itemType: 'pdf',
    title: item.title,
    subject: item.catShort,
    gradeLevel: item.isSolution ? 'ไฟล์ข้อสอบ + เฉลย' : `ไฟล์ ${item.ext.toUpperCase()}`,
    relPath: item.relPath,
  };
}

function setCatalogMode(mode) {
  archiveState.catalogMode = mode === 'archive' ? 'archive' : 'interactive';
  const isArchive = archiveState.catalogMode === 'archive';

  document.getElementById('interactiveExamsPanel')?.classList.toggle('hidden', isArchive);
  document.getElementById('realArchivePanel')?.classList.toggle('hidden', !isArchive);
  document.getElementById('subjectChips')?.classList.toggle('hidden', isArchive);

  const interCtrl = document.getElementById('interactiveFilterControls');
  const archCtrl = document.getElementById('archiveFilterControls');
  if (interCtrl) {
    interCtrl.classList.toggle('hidden', isArchive);
    interCtrl.classList.toggle('flex', !isArchive);
  }
  if (archCtrl) {
    archCtrl.classList.toggle('hidden', !isArchive);
    archCtrl.classList.toggle('flex', isArchive);
  }

  document.querySelectorAll('.js-catalog-mode').forEach((btn) => {
    const active = btn.dataset.catalogMode === archiveState.catalogMode;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const searchInput = document.getElementById('landingSearchInput');
  if (searchInput) {
    searchInput.placeholder = isArchive
      ? 'ค้นหาในข้อสอบจริง 3,505 ไฟล์ เช่น สอวน ฟิสิกส์ 2566, TPAT1, A-Level, BMAT, SAT…'
      : 'ค้นหาข้อสอบ... เช่น คณิตศาสตร์, ฟิสิกส์, สอวน., A-Level';
  }

  if (isArchive) {
    archiveState.searchQuery = searchInput?.value || '';
    archiveState.currentPage = 1;
    renderRealArchive();
  }
}

function populateArchiveCategoryControls() {
  const select = document.getElementById('realArchiveCatSelect');
  const chips = document.getElementById('realArchiveQuickChips');
  if (select && typeof REAL_ARCHIVE_CATEGORIES !== 'undefined') {
    select.innerHTML =
      '<option value="all">ทุกสนามสอบ (ครบ 17 หมวด • 3,505 ไฟล์)</option>' +
      REAL_ARCHIVE_CATEGORIES.map(
        (c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.label)}</option>`
      ).join('');
  }

  if (chips && typeof REAL_ARCHIVE_CATEGORIES !== 'undefined') {
    const featured = [
      { id: 'all', label: 'ทั้งหมด (3,505)' },
      ...REAL_ARCHIVE_CATEGORIES.slice(0, 8).map((c) => ({ id: c.id, label: c.short })),
      { id: '12_SAT_(Digital_SAT_&_Official_Practice_Tests)', label: 'Digital SAT' },
      { id: '13_NETSAT_ความฉลาดรู้_มข_ครบทุกวิชา_(2565-ปัจจุบัน)', label: 'NETSAT มข.' },
      { id: '14_BMAT_ความถนัดแพทย์อินเตอร์_(2003-2023)', label: 'BMAT' },
      { id: '17_AP_CollegeBoard_ครบทุกหมวดวิชา', label: 'AP (22 วิชา)' },
    ];
    chips.innerHTML = featured
      .map(
        (f) =>
          `<button type="button" data-archive-chip="${escapeHtml(f.id)}" class="pill !min-h-[38px] text-xs ${
            archiveState.categoryFilter === f.id ? 'is-active' : ''
          }">${escapeHtml(f.label)}</button>`
      )
      .join('');
  }
}

function getFilteredArchiveItems() {
  const all = ensureArchiveUnpacked();
  const terms = archiveState.searchQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);

  return all.filter((item) => {
    if (archiveState.categoryFilter !== 'all' && item.topCat !== archiveState.categoryFilter) return false;
    if (archiveState.typeFilter === 'solution' && !item.isSolution) return false;
    if (archiveState.typeFilter === 'exam' && item.isSolution) return false;
    if (terms.length && !terms.every((t) => item.searchHaystack.includes(t))) return false;
    return true;
  });
}

function renderRealArchive() {
  const grid = document.getElementById('realArchiveGrid');
  const countEl = document.getElementById('realArchiveCountText');
  const emptyEl = document.getElementById('realArchiveEmpty');
  const pagEl = document.getElementById('realArchivePagination');
  const moreWrap = document.getElementById('realArchiveLoadMoreWrap');
  if (!grid) return;

  const filtered = getFilteredArchiveItems();
  const totalPages = Math.max(1, Math.ceil(filtered.length / ARCHIVE_PAGE_SIZE));
  if (archiveState.currentPage > totalPages) archiveState.currentPage = totalPages;
  if (archiveState.currentPage < 1) archiveState.currentPage = 1;

  const startIdx = (archiveState.currentPage - 1) * ARCHIVE_PAGE_SIZE;
  const slice = filtered.slice(startIdx, startIdx + ARCHIVE_PAGE_SIZE);

  if (countEl) {
    countEl.textContent = `พบ ${formatNumber(filtered.length)} ไฟล์ • หน้า ${archiveState.currentPage}/${formatNumber(totalPages)}`;
  }

  document.querySelectorAll('[data-archive-chip]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.archiveChip === archiveState.categoryFilter);
  });
  const select = document.getElementById('realArchiveCatSelect');
  if (select && select.value !== archiveState.categoryFilter) {
    select.value = archiveState.categoryFilter;
  }

  moreWrap?.classList.add('hidden');

  if (!filtered.length) {
    grid.innerHTML = '';
    if (pagEl) pagEl.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  grid.innerHTML = slice
    .map((item) => {
      const saved = state.bookmarksMap.has(item.id);
      const typeBadge = item.isSolution
        ? '<span class="badge bg-emerald-50 text-emerald-700">มีเฉลย / Key</span>'
        : `<span class="badge bg-slate-100 text-slate-600">${item.ext.toUpperCase()}</span>`;

      return `
        <article class="exam-item">
          <div class="space-y-2">
            <div class="flex items-start justify-between gap-2">
              <h3 class="font-heading text-[15px] sm:text-base font-semibold leading-snug break-words">
                <span class="title-gradient">${escapeHtml(item.title)}</span>
              </h3>
              <button type="button" data-archive-bookmark="${escapeHtml(item.id)}" aria-pressed="${saved}"
                title="${saved ? 'นำออกจากรายการโปรด' : 'บันทึกไฟล์ข้อสอบนี้'}"
                class="bookmark-btn ${saved ? 'is-saved' : ''} w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition cursor-pointer">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="${saved ? '#FACC15' : 'none'}" stroke="${saved ? '#681F7A' : 'currentColor'}" stroke-width="1.9">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5 text-xs">
              <span class="badge badge-sky">${escapeHtml(item.catShort)}</span>
              ${typeBadge}
              <span class="text-slate-400">${formatFileSizeKB(item.sizeKB)}</span>
            </div>
            ${item.subFolder ? `<p class="text-xs text-slate-500 truncate" title="${escapeHtml(item.subFolder)}">${escapeHtml(item.subFolder)}</p>` : ''}
          </div>

          <div class="flex items-center gap-2 pt-1">
            ${
              item.ext === 'pdf'
                ? `<button type="button" data-open-pdf="${escapeHtml(item.id)}" class="posn-download-button">ดาวน์โหลด / เปิดอ่าน</button>`
                : `<a href="${escapeHtml(item.url)}" download class="posn-download-button">ดาวน์โหลด ZIP</a>`
            }
          </div>
        </article>
      `;
    })
    .join('');

  renderArchivePagination(pagEl, archiveState.currentPage, totalPages);
}

function renderArchivePagination(container, current, total) {
  if (!container) return;
  if (total <= 1) {
    container.innerHTML = '';
    return;
  }
  const pages = [];
  const addPage = (p) => { if (!pages.includes(p)) pages.push(p); };
  addPage(1);
  for (let p = Math.max(2, current - 2); p <= Math.min(total - 1, current + 2); p++) addPage(p);
  addPage(total);
  pages.sort((a, b) => a - b);

  let html = `<button type="button" class="page-numbers" data-archive-page="${current - 1}" ${current <= 1 ? 'disabled' : ''}>← ก่อนหน้า</button>`;
  let prev = 0;
  for (const p of pages) {
    if (prev && p - prev > 1) html += '<span class="px-1.5 text-slate-400">…</span>';
    html += `<button type="button" class="page-numbers ${p === current ? 'current' : ''}" data-archive-page="${p}" ${p === current ? 'aria-current="page"' : ''}>${p}</button>`;
    prev = p;
  }
  html += `<button type="button" class="page-numbers" data-archive-page="${current + 1}" ${current >= total ? 'disabled' : ''}>ถัดไป →</button>`;
  container.innerHTML = html;
}

function openRealPdfModal(itemOrId) {
  const all = ensureArchiveUnpacked();
  let item = typeof itemOrId === 'object' ? itemOrId : all.find((x) => x.id === itemOrId);

  // รองรับกรณีเปิดจากหน้า Bookmarks โดยค้นหาจาก relPath หรือ itemId
  if (!item && typeof itemOrId === 'string') {
    const saved = state.bookmarksMap.get(itemOrId);
    if (saved?.relPath) {
      item = all.find((x) => x.relPath === saved.relPath);
    }
  }
  if (!item) return;

  if (item.ext !== 'pdf') {
    window.open(item.url, '_blank', 'noopener');
    return;
  }

  archiveState.activePdfItem = item;
  document.getElementById('pdfModalCatBadge').textContent = item.catShort;
  document.getElementById('pdfModalTitle').textContent = item.title;
  document.getElementById('pdfModalSize').textContent = `${formatFileSizeKB(item.sizeKB)} • ${item.subFolder || 'คลังข้อสอบในเครื่อง'}`;

  const frame = document.getElementById('pdfReaderFrame');
  if (frame) frame.src = item.url;

  const newTabLink = document.getElementById('pdfModalOpenNewTab');
  if (newTabLink) newTabLink.href = item.url;

  const dlLink = document.getElementById('pdfModalDownloadLink');
  if (dlLink) {
    dlLink.href = item.url;
    dlLink.setAttribute('download', item.fileName);
  }

  syncPdfModalBookmarkUI();
  document.getElementById('pdfReaderModal')?.classList.remove('hidden');
}

function closeRealPdfModal() {
  const modal = document.getElementById('pdfReaderModal');
  if (!modal || modal.classList.contains('hidden')) return;
  modal.classList.add('hidden');
  const frame = document.getElementById('pdfReaderFrame');
  if (frame) frame.src = 'about:blank';
}

function syncPdfModalBookmarkUI() {
  const item = archiveState.activePdfItem;
  const icon = document.getElementById('pdfModalBookmarkIcon');
  const label = document.getElementById('pdfModalBookmarkLabel');
  if (!item || !icon || !label) return;
  const saved = state.bookmarksMap.has(item.id);
  icon.setAttribute('fill', saved ? '#FACC15' : 'none');
  icon.setAttribute('stroke', saved ? '#0284C7' : 'currentColor');
  label.textContent = saved ? 'บันทึกไว้แล้ว' : 'บันทึกไฟล์นี้';
}

function initRealArchiveEvents() {
  populateArchiveCategoryControls();

  document.querySelectorAll('.js-catalog-mode').forEach((btn) => {
    btn.addEventListener('click', () => setCatalogMode(btn.dataset.catalogMode));
  });

  document.getElementById('jumpToArchiveVaultBtn')?.addEventListener('click', () => {
    setCatalogMode('archive');
    document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth' });
  });

  document.getElementById('realArchiveCatSelect')?.addEventListener('change', (e) => {
    archiveState.categoryFilter = e.target.value;
    archiveState.currentPage = 1;
    renderRealArchive();
  });

  document.getElementById('realArchiveTypeSelect')?.addEventListener('change', (e) => {
    archiveState.typeFilter = e.target.value;
    archiveState.currentPage = 1;
    renderRealArchive();
  });

  document.getElementById('realArchiveQuickChips')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-archive-chip]');
    if (!chip) return;
    archiveState.categoryFilter = chip.dataset.archiveChip;
    archiveState.currentPage = 1;
    renderRealArchive();
  });

  document.getElementById('realArchivePagination')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-archive-page]');
    if (!btn || btn.disabled) return;
    archiveState.currentPage = Number(btn.dataset.archivePage) || 1;
    renderRealArchive();
    document.getElementById('realArchivePanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('realArchiveResetBtn')?.addEventListener('click', () => {
    archiveState.searchQuery = '';
    archiveState.categoryFilter = 'all';
    archiveState.typeFilter = 'all';
    archiveState.currentPage = 1;
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    const typeSel = document.getElementById('realArchiveTypeSelect');
    if (typeSel) typeSel.value = 'all';
    renderRealArchive();
  });

  // POSN Filter Bar: ปุ่มค้นหา / รีเซ็ต / รับการแจ้งเตือน
  document.getElementById('posnApplyFilterBtn')?.addEventListener('click', () => {
    const q = document.getElementById('landingSearchInput')?.value || '';
    if (archiveState.catalogMode === 'archive') {
      archiveState.searchQuery = q;
      archiveState.currentPage = 1;
      renderRealArchive();
    } else if (typeof renderExamList === 'function') {
      state.searchQuery = q;
      renderExamList();
    }
  });

  document.getElementById('posnResetFilterBtn')?.addEventListener('click', () => {
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    if (archiveState.catalogMode === 'archive') {
      document.getElementById('realArchiveResetBtn')?.click();
    } else {
      document.getElementById('examEmptyResetBtn')?.click();
    }
  });

  document.getElementById('posnNotifyBtn')?.addEventListener('click', () => {
    document.getElementById('navNotifBtn')?.click();
  });

  // POSN Category Card Collections: คลิกการ์ดหมวดหมู่ด้านล่างเพื่อกรองและเลื่อนขึ้นไปดูรายการทันที
  document.querySelectorAll('[data-posn-jump-subject]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const subj = btn.dataset.posnJumpSubject;
      setCatalogMode('interactive');
      if (typeof state !== 'undefined') {
        state.examSubjectFilter = subj;
        state.examLevelFilter = 'all';
        state.examDifficultyFilter = 'all';
        state.searchQuery = '';
      }
      document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
      const lvlSel = document.getElementById('examLevelFilter');
      if (lvlSel) lvlSel.value = 'all';
      const diffSel = document.getElementById('examDifficultyFilter');
      if (diffSel) diffSel.value = 'all';
      if (typeof renderSubjectChips === 'function') renderSubjectChips();
      if (typeof renderExamList === 'function') renderExamList();
      document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.querySelectorAll('[data-posn-jump-archive]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const catId = btn.dataset.posnJumpArchive;
      setCatalogMode('archive');
      archiveState.categoryFilter = catId;
      archiveState.currentPage = 1;
      renderRealArchive();
      document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  document.getElementById('realArchiveGrid')?.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-open-pdf]');
    if (openBtn) {
      openRealPdfModal(openBtn.dataset.openPdf);
      return;
    }
    const bmBtn = e.target.closest('[data-archive-bookmark]');
    if (bmBtn) {
      const item = ensureArchiveUnpacked().find((x) => x.id === bmBtn.dataset.archiveBookmark);
      if (item) handleToggleBookmark(buildArchiveBookmarkPayload(item));
    }
  });

  document.getElementById('closePdfModalBtn')?.addEventListener('click', closeRealPdfModal);
  document.getElementById('pdfReaderModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'pdfReaderModal') closeRealPdfModal();
  });
  document.getElementById('pdfModalBookmarkBtn')?.addEventListener('click', () => {
    if (archiveState.activePdfItem) {
      handleToggleBookmark(buildArchiveBookmarkPayload(archiveState.activePdfItem));
    }
  });

  // --- Built-in PDF Exam Timer & Digital OMR Answer Sheet + Auto-Grader ---
  initPdfTimerAndOmrTools();
}

const pdfToolsState = {
  totalSeconds: 60 * 60,
  remainingSeconds: 60 * 60,
  running: false,
  intervalId: null,
  questionCount: 30,
  answers: {}, // { [num]: 'ก' | 'ข' | 'ค' | 'ง' | 'จ' }
  gradedMap: null, // { [num]: { expected, isCorrect } }
};

const OMR_CHOICES = ['ก', 'ข', 'ค', 'ง', 'จ'];

function normalizeAnswerToken(raw) {
  const s = String(raw || '').trim().toUpperCase();
  if (!s) return null;
  if (s === 'ก' || s === 'A' || s === '1') return 'ก';
  if (s === 'ข' || s === 'B' || s === '2') return 'ข';
  if (s === 'ค' || s === 'C' || s === '3') return 'ค';
  if (s === 'ง' || s === 'D' || s === '4') return 'ง';
  if (s === 'จ' || s === 'E' || s === '5') return 'จ';
  return null;
}

function updatePdfTimerDisplay() {
  const el = document.getElementById('pdfTimerDisplay');
  const btn = document.getElementById('pdfTimerToggleBtn');
  if (el) {
    const mins = Math.floor(pdfToolsState.remainingSeconds / 60);
    const secs = pdfToolsState.remainingSeconds % 60;
    el.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    el.classList.toggle('text-rose-600', pdfToolsState.remainingSeconds <= 120);
  }
  if (btn) btn.textContent = pdfToolsState.running ? 'พักเวลา' : 'เริ่มจับเวลา';
}

function stopPdfTimer() {
  if (pdfToolsState.intervalId) {
    clearInterval(pdfToolsState.intervalId);
    pdfToolsState.intervalId = null;
  }
  pdfToolsState.running = false;
  updatePdfTimerDisplay();
}

function renderPdfOmrGrid() {
  const grid = document.getElementById('pdfOmrGrid');
  if (!grid) return;
  const rows = [];
  for (let i = 1; i <= pdfToolsState.questionCount; i++) {
    const picked = pdfToolsState.answers[i] || null;
    const grade = pdfToolsState.gradedMap?.[i] || null;
    const rowBg = grade
      ? (grade.isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200')
      : 'bg-white border-slate-200/80';

    const btns = OMR_CHOICES.map((ch) => {
      const isPicked = picked === ch;
      let cls = 'border-slate-200 bg-white text-slate-600 hover:border-[#681F7A]';
      if (grade && grade.expected === ch) {
        cls = 'border-emerald-600 bg-emerald-600 text-white font-semibold';
      } else if (isPicked && grade && !grade.isCorrect) {
        cls = 'border-rose-500 bg-rose-500 text-white font-semibold';
      } else if (isPicked) {
        cls = 'border-[#681F7A] bg-[#681F7A] text-white font-semibold';
      }
      return `<button type="button" data-omr-q="${i}" data-omr-val="${ch}" class="w-8 h-7 rounded border text-xs font-heading transition cursor-pointer ${cls}">${ch}</button>`;
    }).join('');

    const keyHint = grade && !grade.isCorrect ? `<span class="text-[10px] font-heading font-semibold text-emerald-700 ml-1">(${grade.expected})</span>` : '';
    rows.push(`
      <div class="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md border ${rowBg}">
        <span class="font-heading text-xs font-semibold text-slate-600 w-7 shrink-0">${i}.</span>
        <div class="flex items-center gap-1">${btns}</div>
        ${keyHint}
      </div>
    `);
  }
  grid.innerHTML = rows.join('');
}

function initPdfTimerAndOmrTools() {
  renderPdfOmrGrid();
  updatePdfTimerDisplay();

  document.getElementById('pdfToggleToolsBtn')?.addEventListener('click', () => {
    document.getElementById('pdfToolsPanel')?.classList.toggle('hidden');
  });

  document.querySelectorAll('.js-pdf-preset').forEach((btn) => {
    btn.addEventListener('click', () => {
      stopPdfTimer();
      const mins = Number(btn.dataset.pdfPreset) || 60;
      pdfToolsState.totalSeconds = mins * 60;
      pdfToolsState.remainingSeconds = mins * 60;
      document.querySelectorAll('.js-pdf-preset').forEach((b) => {
        const active = b === btn;
        b.classList.toggle('border-[#681F7A]', active);
        b.classList.toggle('bg-[#F3ECFA]', active);
        b.classList.toggle('text-[#681F7A]', active);
        b.classList.toggle('font-semibold', active);
      });
      updatePdfTimerDisplay();
    });
  });

  document.getElementById('pdfTimerToggleBtn')?.addEventListener('click', () => {
    if (pdfToolsState.running) {
      stopPdfTimer();
      return;
    }
    pdfToolsState.running = true;
    updatePdfTimerDisplay();
    pdfToolsState.intervalId = setInterval(() => {
      if (pdfToolsState.remainingSeconds > 0) {
        pdfToolsState.remainingSeconds -= 1;
        updatePdfTimerDisplay();
      } else {
        stopPdfTimer();
        if (typeof showToast === 'function') showToast('หมดเวลาทำข้อสอบ PDF แล้ว! กดวางเฉลยเพื่อตรวจคะแนนได้เลย', 'warn');
      }
    }, 1000);
  });

  document.getElementById('pdfTimerResetBtn')?.addEventListener('click', () => {
    stopPdfTimer();
    pdfToolsState.remainingSeconds = pdfToolsState.totalSeconds;
    updatePdfTimerDisplay();
  });

  document.getElementById('pdfOmrCountSelect')?.addEventListener('change', (e) => {
    pdfToolsState.questionCount = Number(e.target.value) || 30;
    pdfToolsState.gradedMap = null;
    renderPdfOmrGrid();
  });

  document.getElementById('pdfOmrGrid')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-omr-q]');
    if (!btn) return;
    const qNum = Number(btn.dataset.omrQ);
    const val = btn.dataset.omrVal;
    if (pdfToolsState.answers[qNum] === val) delete pdfToolsState.answers[qNum];
    else pdfToolsState.answers[qNum] = val;
    pdfToolsState.gradedMap = null;
    renderPdfOmrGrid();
  });

  document.getElementById('pdfClearOmrBtn')?.addEventListener('click', () => {
    pdfToolsState.answers = {};
    pdfToolsState.gradedMap = null;
    const resBox = document.getElementById('pdfGradeResultBox');
    if (resBox) resBox.classList.add('hidden');
    renderPdfOmrGrid();
  });

  document.getElementById('pdfGradeOmrBtn')?.addEventListener('click', () => {
    const raw = document.getElementById('pdfAnswerKeyInput')?.value || '';
    const tokens = raw
      .split(/[\s,;|/]+/)
      .map((t) => normalizeAnswerToken(t.replace(/^\d+[.):-]?/, '')))
      .filter(Boolean);

    const resBox = document.getElementById('pdfGradeResultBox');
    if (!tokens.length) {
      if (typeof showToast === 'function') showToast('กรุณาวางเฉลยคำตอบก่อน เช่น ก ข ค ง หรือ 1 2 3 4', 'warn');
      return;
    }

    stopPdfTimer();
    const total = Math.min(tokens.length, pdfToolsState.questionCount);
    let correct = 0;
    let wrong = 0;
    let blank = 0;
    const gradedMap = {};

    for (let i = 1; i <= total; i++) {
      const expected = tokens[i - 1];
      const picked = pdfToolsState.answers[i] || null;
      const isCorrect = picked === expected;
      if (!picked) blank += 1;
      else if (isCorrect) correct += 1;
      else wrong += 1;
      gradedMap[i] = { expected, isCorrect };
    }

    pdfToolsState.gradedMap = gradedMap;
    renderPdfOmrGrid();

    const pct = total ? Math.round((correct / total) * 100) : 0;
    const spent = Math.max(0, pdfToolsState.totalSeconds - pdfToolsState.remainingSeconds);
    if (resBox) {
      resBox.className = 'rounded-lg p-3 text-xs border bg-emerald-50 border-emerald-200 text-emerald-950 space-y-1';
      resBox.innerHTML = `
        <p class="font-heading text-sm font-semibold">คะแนนที่ได้: ${correct}/${total} (${pct}%)</p>
        <p>ถูก ${correct} • ผิด ${wrong} • ไม่ได้ตอบ ${blank}${spent > 0 ? ` • ใช้เวลา ${formatThaiDuration(spent)}` : ''}</p>
        <p class="text-[11px] text-emerald-800">ช่องสีเขียว = เฉลยที่ถูก, ช่องสีแดง = คำตอบที่เลือกผิด</p>
      `;
    }
  });
}
