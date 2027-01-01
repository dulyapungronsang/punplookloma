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

function getArchiveOnlineUrl(idx) {
  if (typeof REAL_ARCHIVE_URLS === 'undefined' || typeof REAL_ARCHIVE_RELEASE_TAGS === 'undefined' || typeof REAL_ARCHIVE_RELEASE_BASE === 'undefined') {
    return '';
  }
  const pair = REAL_ARCHIVE_URLS[idx];
  if (!pair || !Array.isArray(pair)) return '';
  const tag = REAL_ARCHIVE_RELEASE_TAGS[pair[0]];
  if (!tag || !pair[1]) return '';
  return `${REAL_ARCHIVE_RELEASE_BASE}${tag}/${pair[1]}`;
}

function getPhysicsCdnUrl(relPath) {
  if (typeof PHYSICS_20_CDN_MAP === 'undefined' || typeof REAL_ARCHIVE_RELEASE_TAGS === 'undefined' || typeof REAL_ARCHIVE_RELEASE_BASE === 'undefined') {
    return '';
  }
  const pair = PHYSICS_20_CDN_MAP[relPath];
  if (!pair || !Array.isArray(pair)) return '';
  const tag = REAL_ARCHIVE_RELEASE_TAGS[pair[0]];
  if (!tag || !pair[1]) return '';
  return `${REAL_ARCHIVE_RELEASE_BASE}${tag}/${pair[1]}`;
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
    const onlineUrl = getArchiveOnlineUrl(idx);

    return {
      id: `realfile_${idx}`,
      relPath,
      url: encodeRelativeFileUrl(relPath),
      onlineUrl,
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
    gradeLevel: item.isSolution ? 'ไฟล์ข้อสอบ + เฉลย' : `ไฟล์ ${String(item.ext || 'pdf').toUpperCase()}`,
    relPath: item.relPath || '',
    onlineUrl: item.onlineUrl || '',
  };
}

const contentHubState = {
  subject: 'physics20', // 'physics20' | 'biology25' | 'chemistry14' | 'math15' | 'english10'
};

function setContentSubject(subj) {
  const allowed = ['physics20', 'biology25', 'chemistry14', 'math15', 'english10', 'thai6', 'social5', 'otherCore6'];
  const validSubj = allowed.includes(subj) ? subj : 'physics20';
  contentHubState.subject = validSubj;
  document.querySelectorAll('.js-content-subj').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.contentSubj === validSubj);
  });
  allowed.forEach((k) => {
    document.getElementById(`${k}Panel`)?.classList.toggle('hidden', validSubj !== k);
  });
  if (validSubj === 'physics20') renderPhysics20View();
  else if (validSubj === 'biology25') renderBiology25View();
  else if (validSubj === 'chemistry14') renderChemistry14View();
  else if (validSubj === 'math15') renderMath15View();
  else if (validSubj === 'english10') renderEnglish10View();
  else renderExtraSubjectView(validSubj);
}

function setCatalogMode(mode) {
  let valid = mode;
  if (['physics20', 'biology25', 'chemistry14', 'math15', 'english10', 'thai6', 'social5', 'otherCore6'].includes(mode)) {
    contentHubState.subject = mode;
    valid = 'content';
  } else if (mode !== 'archive' && mode !== 'tcas' && mode !== 'content') {
    valid = 'interactive';
  }
  archiveState.catalogMode = valid;
  const isInteractive = valid === 'interactive';
  const isTcas = valid === 'tcas';
  const isContent = valid === 'content';
  const isArchive = valid === 'archive';

  document.getElementById('interactiveExamsPanel')?.classList.toggle('hidden', !isInteractive);
  document.getElementById('tcasVaultPanel')?.classList.toggle('hidden', !isTcas);
  document.getElementById('contentHubPanel')?.classList.toggle('hidden', !isContent);
  document.getElementById('realArchivePanel')?.classList.toggle('hidden', !isArchive);
  document.getElementById('subjectChips')?.classList.toggle('hidden', !isInteractive);

  const archCtrl = document.getElementById('archiveFilterControls');
  if (archCtrl) {
    archCtrl.classList.toggle('hidden', !isArchive);
    archCtrl.classList.toggle('flex', isArchive);
  }

  document.querySelectorAll('.js-catalog-mode').forEach((btn) => {
    const active = btn.dataset.catalogMode === valid;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  const searchInput = document.getElementById('landingSearchInput');
  if (searchInput) {
    if (isArchive) {
      searchInput.placeholder = 'ค้นหาในข้อสอบจริง 3,505 ไฟล์ เช่น สอวน ฟิสิกส์ 2566, TPAT1, A-Level, BMAT, SAT…';
    } else if (isTcas) {
      searchInput.placeholder = 'ค้นหา TGAT, TPAT3, PAT3, A-Level คณิต 1/2, 9 วิชาสามัญ, PAT1 หรือปี เช่น 2568, เฉลย…';
    } else if (isContent) {
      searchInput.placeholder = 'ค้นหาบทเรียนฟิสิกส์ ชีววิทยา เคมี เช่น การเคลื่อนที่, เซลล์, พันธุศาสตร์, กรด-เบส, ไฟฟ้าเคมี…';
    } else {
      searchInput.placeholder = 'พิมพ์ชื่อวิชาหรือหัวข้อที่ต้องการค้นหา เช่น ฟิสิกส์, เคมี, ดาราศาสตร์, สอวน.';
    }
  }

  const archNotice = document.getElementById('realArchiveOnlineNotice');
  if (archNotice) {
    archNotice.classList.toggle('hidden', !(isArchive && isHostedOnline()));
    archNotice.classList.toggle('flex', isArchive && isHostedOnline());
  }

  if (isArchive) {
    archiveState.searchQuery = searchInput?.value || '';
    archiveState.currentPage = 1;
    renderRealArchive();
  } else if (isTcas) {
    archiveState.searchQuery = searchInput?.value || '';
    tcasVaultState.page = 1;
    renderTcasVaultView();
  } else if (isContent) {
    archiveState.searchQuery = searchInput?.value || '';
    setContentSubject(contentHubState.subject);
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
              <div class="flex flex-wrap items-center gap-1.5 text-xs">
                <span class="badge badge-sky">${escapeHtml(item.catShort)}</span>
                ${typeBadge}
                <span class="text-slate-400">${formatFileSizeKB(item.sizeKB)}</span>
              </div>
              <button type="button" data-archive-bookmark="${escapeHtml(item.id)}" aria-pressed="${saved}"
                title="${saved ? 'นำออกจากรายการโปรด' : 'บันทึกไฟล์ข้อสอบนี้'}"
                class="bookmark-btn ${saved ? 'is-saved' : ''} w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition cursor-pointer">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="${saved ? '#FACC15' : 'none'}" stroke="${saved ? '#681F7A' : 'currentColor'}" stroke-width="1.9">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </button>
            </div>
            <h3 class="font-heading text-[15px] sm:text-base font-semibold text-ink leading-snug break-words">
              ${escapeHtml(item.title)}
            </h3>
            ${item.subFolder ? `<p class="text-xs text-slate-500 truncate" title="${escapeHtml(item.subFolder)}">${escapeHtml(item.subFolder)}</p>` : ''}
            <div class="flex flex-wrap items-center gap-1 pt-0.5">
              ${window.ItemTags ? window.ItemTags.renderHtml({ title: item.title, catShort: item.catShort, topCat: item.topCat, subFolder: item.subFolder, fileName: item.fileName }, true) : ''}
              ${window.ExamStats ? window.ExamStats.renderBadgesHtml(item.id, true) : ''}
            </div>
          </div>

          <div class="flex items-center gap-2 pt-1">
            <button type="button" data-open-pdf="${escapeHtml(item.id)}" class="posn-download-button flex-1">${
              item.ext === 'pdf' ? 'ดาวน์โหลด / เปิดอ่าน' : 'ดาวน์โหลด ZIP'
            }</button>
            ${item.ext === 'pdf' ? `<button type="button" data-open-timer="${escapeHtml(item.id)}" data-timer-title="${escapeHtml(item.title)}" data-timer-cat="${escapeHtml(item.catShort)}" class="btn btn-ghost !min-h-[38px] !px-2.5 text-xs shrink-0" title="เปิดโหมดจับเวลาแบ่งช่วงข้อสอบนี้">⏱</button>` : ''}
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

function getOfficialPortalLinksForCategory(topCatOrShort) {
  const s = String(topCatOrShort || '');
  const links = [];
  if (s.includes('สอวน') || s.includes('POSN') || s.includes('IJSO')) {
    links.push({ label: 'เปิดคลังข้อสอบ สอวน. ทางการ', url: 'https://www.posn.or.th/examination/' });
  }
  if (s.includes('A-Level') || s.includes('9วิชา') || s.includes('TGAT') || s.includes('TPAT') || s.includes('TCAS')) {
    links.push({ label: 'เปิด MyTCAS ทางการ', url: 'https://www.mytcas.com/' });
  }
  if (s.includes('NETSAT')) {
    links.push({ label: 'เปิด NETSAT มข. ทางการ', url: 'https://netsat.kku.ac.th/' });
  }
  if (s.includes('SAT')) {
    links.push({ label: 'Digital SAT Practice (College Board)', url: 'https://satsuite.collegeboard.org/sat/practice/paper-practice-tests' });
  }
  if (s.includes('AP')) {
    links.push({ label: 'AP Central Past FRQs (College Board)', url: 'https://apcentral.collegeboard.org/free-response-questions' });
  }
  if (s.includes('UCAT')) {
    links.push({ label: 'Official UCAT Practice Tests', url: 'https://www.ucat.ac.uk/prepare/practice-tests-and-question-banks/' });
  }
  if (s.includes('MCAT')) {
    links.push({ label: 'Official AAMC MCAT Practice', url: 'https://students-residents.aamc.org/prepare-mcat-exam/free-planning-and-study-resources' });
  }
  links.push({ label: 'ไปฟิสิกส์ 20 บท (168 ไฟล์ออนไลน์)', action: 'physics20' });
  return links;
}

function showPdfFallbackView(messageHtml, links = []) {
  const frame = document.getElementById('pdfReaderFrame');
  const fb = document.getElementById('pdfLocalOnlyFallback');
  const desc = document.getElementById('pdfFallbackDesc');
  const linksWrap = document.getElementById('pdfFallbackLinks');
  frame?.classList.add('hidden');
  if (frame) frame.src = 'about:blank';
  fb?.classList.remove('hidden');
  if (desc) desc.innerHTML = messageHtml;
  if (linksWrap) {
    linksWrap.innerHTML = links.map((l) => (
      l.action === 'physics20'
        ? `<button type="button" data-fb-jump-p20 class="btn btn-accent !min-h-[38px] !px-4 text-xs">${escapeHtml(l.label)}</button>`
        : `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener" class="btn btn-primary !min-h-[38px] !px-4 text-xs">${escapeHtml(l.label)} ↗</a>`
    )).join('');
    linksWrap.querySelector('[data-fb-jump-p20]')?.addEventListener('click', () => {
      closeRealPdfModal();
      setCatalogMode('physics20');
      document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  }
}

function hidePdfFallbackView() {
  document.getElementById('pdfLocalOnlyFallback')?.classList.add('hidden');
  document.getElementById('pdfReaderFrame')?.classList.remove('hidden');
}

function findPhysics20ByBookmark(saved) {
  if (!saved || typeof PHYSICS_20_CHAPTERS === 'undefined') return null;
  for (const ch of PHYSICS_20_CHAPTERS) {
    for (const kind of ['summary', 'exam']) {
      const arr = kind === 'summary' ? ch.summaries : ch.exams;
      const idx = arr.findIndex((f) =>
        (saved.relPath && f.relPath === saved.relPath) ||
        `p20_${ch.ch}_${kind}_${f.fileName}` === saved.itemId
      );
      if (idx >= 0) return { ch, kind, idx, file: arr[idx] };
    }
  }
  return null;
}

async function openRealPdfModal(itemOrId) {
  const all = ensureArchiveUnpacked();
  let item = typeof itemOrId === 'object' ? itemOrId : all.find((x) => x.id === itemOrId);

  // รองรับกรณีเปิดจากหน้า Bookmarks (ทั้งไฟล์คลัง 3,505 ไฟล์, TGAT/TPAT3/คณิต 296 ไฟล์ และฟิสิกส์ 20 บท)
  if (!item && typeof itemOrId === 'string') {
    const saved = state.bookmarksMap.get(itemOrId);
    if (saved) {
      if (typeof TCAS_VAULT_FILES !== 'undefined') {
        const tvHit = TCAS_VAULT_FILES.find((x) => x.id === saved.itemId || (saved.relPath && x.relPath === saved.relPath));
        if (tvHit) {
          openTcasVaultPdf(tvHit.id);
          return;
        }
      }
      const p20Hit = findPhysics20ByBookmark(saved);
      if (p20Hit) {
        openPhysics20PdfDirect(p20Hit.ch, p20Hit.kind, p20Hit.file);
        return;
      }
      if (saved.relPath) {
        item = all.find((x) => x.relPath === saved.relPath);
      }
      if (!item && saved.onlineUrl) {
        openPhysics20PdfDirect(
          { ch: 0, book: saved.subject || 'ฟิสิกส์' },
          'summary',
          { fileName: saved.title + '.pdf', title: saved.title, relPath: saved.relPath || '', onlineUrl: saved.onlineUrl, source: 'Bookmark', sizeKB: 0 }
        );
        return;
      }
    }
  }
  if (!item) {
    if (typeof showToast === 'function') showToast('ไม่พบไฟล์ PDF รายการนี้ในคลัง', 'warn');
    return;
  }

  if (window.ExamStats && item.id) {
    window.ExamStats.recordView(item.id);
    const ms = document.getElementById('pdfModalStatsBadge');
    if (ms) {
      ms.dataset.examId = item.id;
      ms.innerHTML = window.ExamStats.renderBadgesHtml(item.id, true);
    }
  }

  // หากไฟล์นี้ถูกอัปโหลดไว้ใน TGAT/TPAT3/Math GitHub Releases แล้ว ให้เปิดออนไลน์ได้ทันทีแม้กดจากแท็บคลัง 3,505 ไฟล์
  if (item.relPath && typeof TCAS_VAULT_FILES !== 'undefined') {
    const tvMatch = TCAS_VAULT_FILES.find((x) => x.relPath === item.relPath);
    if (tvMatch && isHostedOnline()) {
      openTcasVaultPdf(tvMatch.id);
      return;
    }
  }

  if (item.ext !== 'pdf') {
    if (isHostedOnline()) {
      if (item.onlineUrl) {
        window.open(item.onlineUrl, '_blank', 'noopener');
        return;
      }
      archiveState.activePdfItem = item;
      document.getElementById('pdfModalCatBadge').textContent = item.catShort;
      document.getElementById('pdfModalTitle').textContent = item.title;
      document.getElementById('pdfModalSize').textContent = `${formatFileSizeKB(item.sizeKB)} • ${item.subFolder || 'คลังข้อสอบในเครื่อง'}`;
      document.getElementById('pdfModalOpenNewTab')?.classList.add('hidden');
      document.getElementById('pdfModalDownloadLink')?.classList.add('hidden');
      syncPdfModalBookmarkUI();
      document.getElementById('pdfReaderModal')?.classList.remove('hidden');
      showPdfFallbackView(
        `ไฟล์ <strong>${escapeHtml(item.title)}</strong> (${item.ext.toUpperCase()}) อยู่ในคลังออฟไลน์บนเครื่อง (<code>${escapeHtml(item.relPath)}</code>) จึงไม่สามารถดาวน์โหลดจาก GitHub Pages ได้โดยตรง — เปิดได้จากโฟลเดอร์ <code>c:\\Users\\Apple\\Desktop\\exam\\</code> หรือเข้าแหล่งทางการด้านล่างครับ`,
        getOfficialPortalLinksForCategory(item.topCat || item.catShort)
      );
      return;
    }
    window.open(item.url, '_blank', 'noopener');
    return;
  }

  archiveState.activePdfItem = item;
  document.getElementById('pdfModalCatBadge').textContent = item.catShort;
  document.getElementById('pdfModalTitle').textContent = item.title;
  document.getElementById('pdfModalSize').textContent = `${formatFileSizeKB(item.sizeKB)} • ${item.subFolder || 'คลังข้อสอบในเครื่อง'}`;

  const newTabLink = document.getElementById('pdfModalOpenNewTab');
  const dlLink = document.getElementById('pdfModalDownloadLink');
  syncPdfModalBookmarkUI();
  document.getElementById('pdfReaderModal')?.classList.remove('hidden');

  const showOnlineReleasePdf = () => {
    hidePdfFallbackView();
    const cdnUrl = item.onlineUrl;
    const gviewUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(cdnUrl)}`;
    if (newTabLink) { newTabLink.classList.remove('hidden'); newTabLink.href = cdnUrl; }
    if (dlLink) { dlLink.classList.remove('hidden'); dlLink.href = cdnUrl; dlLink.setAttribute('download', item.fileName); }
    const frame = document.getElementById('pdfReaderFrame');
    if (frame) frame.src = gviewUrl;
  };

  const showOfflineUnavailable = () => {
    if (item.onlineUrl) {
      showOnlineReleasePdf();
      return;
    }
    if (newTabLink) newTabLink.classList.add('hidden');
    if (dlLink) dlLink.classList.add('hidden');
    showPdfFallbackView(
      `ไฟล์ <strong>${escapeHtml(item.title)}</strong> อยู่ในโฟลเดอร์คลังออฟไลน์บนเครื่อง (<code>${escapeHtml(item.relPath)}</code>) ซึ่งไม่ได้อัปโหลดขึ้น GitHub Pages เพราะขนาดรวม 7.62 GB — เปิดอ่านได้โดยรันจากโฟลเดอร์ <code>c:\\Users\\Apple\\Desktop\\exam\\</code> หรือคลิกเปิดแหล่งข้อสอบทางการด้านล่างครับ`,
      getOfficialPortalLinksForCategory(item.topCat || item.catShort)
    );
  };

  if (isHostedOnline()) {
    showOfflineUnavailable();
    return;
  }

  // บน localhost ตรวจสอบก่อนว่าเซิร์ฟเวอร์เปิดที่โฟลเดอร์ exam (มี ../) หรือไม่
  try {
    const probe = await fetch(item.url, { method: 'HEAD' });
    if (!probe.ok) {
      showOfflineUnavailable();
      return;
    }
  } catch {
    // file:// protocol หรือบล็อก HEAD — ลองโหลด iframe ตรง
  }

  hidePdfFallbackView();
  if (newTabLink) {
    newTabLink.classList.remove('hidden');
    newTabLink.href = item.url;
  }
  if (dlLink) {
    dlLink.classList.remove('hidden');
    dlLink.href = item.url;
    dlLink.setAttribute('download', item.fileName);
  }
  const frame = document.getElementById('pdfReaderFrame');
  if (frame) frame.src = item.url;
}

function closeRealPdfModal() {
  const modal = document.getElementById('pdfReaderModal');
  if (!modal || modal.classList.contains('hidden')) return;
  stopPdfTimer();
  modal.classList.add('hidden');
  hidePdfFallbackView();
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

  document.getElementById('archiveNoticeGoPhysicsBtn')?.addEventListener('click', () => {
    setCatalogMode('physics20');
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
    } else if (archiveState.catalogMode === 'tcas') {
      archiveState.searchQuery = q;
      tcasVaultState.page = 1;
      renderTcasVaultView();
    } else if (archiveState.catalogMode === 'content') {
      archiveState.searchQuery = q;
      setContentSubject(contentHubState.subject);
    } else if (archiveState.catalogMode === 'physics20') {
      archiveState.searchQuery = q;
      renderPhysics20View();
    } else if (archiveState.catalogMode === 'biology25') {
      archiveState.searchQuery = q;
      renderBiology25View();
    } else if (archiveState.catalogMode === 'chemistry14') {
      archiveState.searchQuery = q;
      renderChemistry14View();
    } else if (typeof renderExamList === 'function') {
      state.searchQuery = q;
      renderExamList();
    }
  });

  document.getElementById('posnResetFilterBtn')?.addEventListener('click', () => {
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    if (archiveState.catalogMode === 'archive') {
      document.getElementById('realArchiveResetBtn')?.click();
    } else if (archiveState.catalogMode === 'tcas') {
      document.getElementById('tcasVaultResetBtn')?.click();
    } else if (archiveState.catalogMode === 'content') {
      archiveState.searchQuery = '';
      if (contentHubState.subject === 'physics20') document.getElementById('physics20ResetBtn')?.click();
      else if (contentHubState.subject === 'biology25') document.getElementById('biology25ResetBtn')?.click();
      else if (contentHubState.subject === 'chemistry14') document.getElementById('chemistry14ResetBtn')?.click();
      else if (contentHubState.subject === 'math15') document.getElementById('math15ResetBtn')?.click();
      else document.getElementById('english10ResetBtn')?.click();
    } else if (archiveState.catalogMode === 'physics20') {
      document.getElementById('physics20ResetBtn')?.click();
    } else if (archiveState.catalogMode === 'biology25') {
      document.getElementById('biology25ResetBtn')?.click();
    } else if (archiveState.catalogMode === 'chemistry14') {
      document.getElementById('chemistry14ResetBtn')?.click();
    } else {
      document.getElementById('examEmptyResetBtn')?.click();
    }
  });

  document.getElementById('posnNotifyBtn')?.addEventListener('click', () => {
    document.getElementById('navNotifBtn')?.click();
  });

  // POSN Category Card Collections: คลิกการ์ดหมวดหมู่ด้านล่างเพื่อกรองและเลื่อนขึ้นไปดูรายการทันที
  document.querySelectorAll('[data-posn-jump-physics20]').forEach((btn) => {
    btn.addEventListener('click', () => {
      physics20State.grade = btn.dataset.posnJumpPhysics20 || 'all';
      setCatalogMode('physics20');
      document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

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

  // --- TGAT • TPAT3 • A-Level Math 1 & 2 Online Vault (296 PDFs) ---
  initTcasVaultEvents();

  // --- Physics 20 Chapters (208 files: PDFs + Summaries + End-of-Chapter Quizzes) ---
  initPhysics20Events();

  // --- Biology 25 Chapters (81 files: PDFs + Summaries + End-of-Chapter Quizzes) ---
  initBiology25Events();

  // --- Chemistry 14 Chapters (60 files: PDFs + Summaries + End-of-Chapter Quizzes) ---
  initChemistry14Events();

  // --- Math 15 Chapters (62 files: PDFs + Summaries + End-of-Chapter Quizzes) ---
  initMath15Events();

  // --- English 10 Chapters (31 files: Real A-Level PDFs + Summaries + End-of-Chapter Quizzes) ---
  initEnglish10Events();
  initExtraSubjectEvents();

  // --- Unified Content Hub Subject Switcher ---
  document.querySelectorAll('.js-content-subj').forEach((btn) => {
    btn.addEventListener('click', () => {
      setContentSubject(btn.dataset.contentSubj);
    });
  });
}

// ============================================================================
// TGAT • TPAT3 • A-LEVEL MATH 1 & 2 ONLINE VAULT (296 PDFs on GitHub Releases)
// ============================================================================
const tcasVaultState = {
  group: 'all',
  kind: 'all', // 'all' | 'exam' | 'solution' | 'content'
  year: 'all',
  page: 1,
  pageSize: 12,
};

const TCAS_KIND_META = {
  exam: { label: 'ข้อสอบ', cls: 'badge-sky' },
  solution: { label: 'เฉลย', cls: 'bg-emerald-50 text-emerald-700' },
  content: { label: 'สรุปเนื้อหา', cls: 'bg-amber-50 text-amber-800' },
};

function getFilteredTcasFiles() {
  if (typeof TCAS_VAULT_FILES === 'undefined') return [];
  const terms = (archiveState.searchQuery || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  return TCAS_VAULT_FILES.filter((f) => {
    if (tcasVaultState.group !== 'all' && f.group !== tcasVaultState.group) return false;
    if (tcasVaultState.kind !== 'all' && f.kind !== tcasVaultState.kind) return false;
    if (tcasVaultState.year !== 'all') {
      if (tcasVaultState.year === '0') {
        if (f.year !== 0) return false;
      } else if (String(f.year) !== tcasVaultState.year) {
        return false;
      }
    }
    if (terms.length) {
      const hay = `${f.title} ${f.catLabel} ${f.year || ''} ${TCAS_KIND_META[f.kind]?.label || ''}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) return false;
    }
    return true;
  }).sort((a, b) => (b.year || 0) - (a.year || 0) || a.id.localeCompare(b.id));
}

function renderTcasBlueprint() {
  const el = document.getElementById('tcasBlueprintCard');
  if (!el || typeof TCAS_VAULT_BLUEPRINTS === 'undefined') return;
  const bp = TCAS_VAULT_BLUEPRINTS[tcasVaultState.group] || TCAS_VAULT_BLUEPRINTS.all;
  el.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2">
      <h3 class="font-heading text-base font-semibold text-ink">📘 ${escapeHtml(bp.title)}</h3>
      <span class="badge badge-sky">${escapeHtml(bp.meta)}</span>
    </div>
    <ul class="space-y-1.5 text-sm text-slate-700 list-disc pl-5 leading-relaxed">
      ${bp.topics.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}
    </ul>
    <p class="text-xs sm:text-sm text-slate-600 bg-surface border border-slate-200/80 rounded-lg px-3.5 py-2.5">
      <strong class="font-heading text-dolphin">เทคนิคเตรียมสอบ:</strong> ${escapeHtml(bp.tips)}
    </p>
  `;
}

function renderTcasVaultView() {
  const grid = document.getElementById('tcasVaultGrid');
  const countEl = document.getElementById('tcasVaultCountText');
  const emptyEl = document.getElementById('tcasVaultEmpty');
  const pagEl = document.getElementById('tcasVaultPagination');
  const chipsEl = document.getElementById('tcasGroupChips');
  const yearSel = document.getElementById('tcasYearSelect');
  if (!grid || typeof TCAS_VAULT_FILES === 'undefined') return;

  if (chipsEl && typeof TCAS_VAULT_GROUPS !== 'undefined' && !chipsEl.dataset.rendered) {
    chipsEl.dataset.rendered = '1';
    chipsEl.innerHTML = TCAS_VAULT_GROUPS.map((g) => `
      <button type="button" data-tcas-group="${escapeHtml(g.id)}" class="pill !min-h-[38px] text-xs ${tcasVaultState.group === g.id ? 'is-active' : ''}">
        ${escapeHtml(g.short)} <span class="pill-count">${g.count}</span>
      </button>
    `).join('');
  }

  if (yearSel && !yearSel.dataset.rendered) {
    yearSel.dataset.rendered = '1';
    const years = [...new Set(TCAS_VAULT_FILES.map((f) => f.year).filter((y) => y > 0))].sort((a, b) => b - a);
    yearSel.innerHTML =
      '<option value="all">ทุกปี (2551–2569)</option>' +
      years.map((y) => `<option value="${y}">ปี ${y}</option>`).join('') +
      '<option value="0">ชุดรวม / สรุป / ไม่ระบุปี</option>';
  }

  document.querySelectorAll('[data-tcas-group]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.tcasGroup === tcasVaultState.group);
  });
  document.querySelectorAll('.js-tcas-kind').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.tcasKind === tcasVaultState.kind);
  });
  if (yearSel) yearSel.value = tcasVaultState.year;

  renderTcasBlueprint();

  const filtered = getFilteredTcasFiles();
  const totalPages = Math.max(1, Math.ceil(filtered.length / tcasVaultState.pageSize));
  if (tcasVaultState.page > totalPages) tcasVaultState.page = totalPages;
  if (tcasVaultState.page < 1) tcasVaultState.page = 1;
  const start = (tcasVaultState.page - 1) * tcasVaultState.pageSize;
  const slice = filtered.slice(start, start + tcasVaultState.pageSize);

  const examCnt = filtered.filter((f) => f.kind === 'exam').length;
  const solCnt = filtered.filter((f) => f.kind === 'solution').length;
  const contCnt = filtered.filter((f) => f.kind === 'content').length;
  if (countEl) {
    countEl.textContent = `พบ ${filtered.length} ไฟล์ (ข้อสอบ ${examCnt} • เฉลย ${solCnt} • สรุปเนื้อหา ${contCnt}) • หน้า ${tcasVaultState.page}/${totalPages}`;
  }

  if (!filtered.length) {
    grid.innerHTML = '';
    if (pagEl) pagEl.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    return;
  }

  emptyEl?.classList.add('hidden');
  grid.innerHTML = slice.map((f) => {
    const km = TCAS_KIND_META[f.kind] || TCAS_KIND_META.exam;
    const saved = state.bookmarksMap.has(f.id);
    return `
      <article class="exam-item">
        <div class="space-y-2">
          <div class="flex items-start justify-between gap-2">
            <div class="flex flex-wrap items-center gap-1.5 text-xs">
              <span class="badge ${km.cls}">${km.label}</span>
              ${f.year ? `<span class="badge bg-slate-100 text-slate-700">ปี ${f.year}</span>` : ''}
              <span class="text-slate-400">${formatFileSizeKB(f.sizeKB)}</span>
            </div>
            <button type="button" data-tcas-bm="${escapeHtml(f.id)}" aria-pressed="${saved}"
              title="${saved ? 'นำออกจากรายการโปรด' : 'บันทึกไฟล์นี้'}"
              class="bookmark-btn ${saved ? 'is-saved' : ''} w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition cursor-pointer">
              <svg class="w-4 h-4" viewBox="0 0 24 24" fill="${saved ? '#FACC15' : 'none'}" stroke="${saved ? '#681F7A' : 'currentColor'}" stroke-width="1.9">
                <path stroke-linecap="round" stroke-linejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>
          <h3 class="font-heading text-[15px] font-semibold text-ink leading-snug break-words">${escapeHtml(f.title)}</h3>
          <p class="text-xs text-slate-500 truncate">${escapeHtml(f.catLabel)}</p>
          <div class="flex flex-wrap items-center gap-1 pt-0.5">
            ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, catLabel: f.catLabel, kind: f.kind, fileName: f.assetName }, true) : ''}
            ${window.ExamStats ? window.ExamStats.renderBadgesHtml(f.id, true) : ''}
          </div>
        </div>
        <div class="flex items-center gap-2 pt-1">
          <button type="button" data-tcas-open="${escapeHtml(f.id)}" class="btn btn-primary flex-1 !min-h-[40px] text-sm">เปิดอ่าน</button>
          <button type="button" data-open-timer="${escapeHtml(f.id)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(f.catLabel)}" class="btn btn-ghost !min-h-[40px] !px-2.5 text-xs shrink-0" title="จับเวลาแบ่งช่วงข้อสอบนี้">⏱</button>
          <a href="${escapeHtml(f.url)}" target="_blank" rel="noopener" class="btn btn-ghost !min-h-[40px] !px-3 text-xs" title="ดาวน์โหลดตรงจาก GitHub Releases CDN">⬇</a>
        </div>
      </article>
    `;
  }).join('');

  renderTcasPagination(pagEl, tcasVaultState.page, totalPages);
}

function renderTcasPagination(container, current, total) {
  if (!container) return;
  if (total <= 1) { container.innerHTML = ''; return; }
  const pages = [];
  const add = (p) => { if (!pages.includes(p)) pages.push(p); };
  add(1);
  for (let p = Math.max(2, current - 2); p <= Math.min(total - 1, current + 2); p++) add(p);
  add(total);
  pages.sort((a, b) => a - b);
  let html = `<button type="button" class="page-numbers" data-tcas-page="${current - 1}" ${current <= 1 ? 'disabled' : ''}>← ก่อนหน้า</button>`;
  let prev = 0;
  for (const p of pages) {
    if (prev && p - prev > 1) html += '<span class="px-1.5 text-slate-400">…</span>';
    html += `<button type="button" class="page-numbers ${p === current ? 'current' : ''}" data-tcas-page="${p}">${p}</button>`;
    prev = p;
  }
  html += `<button type="button" class="page-numbers" data-tcas-page="${current + 1}" ${current >= total ? 'disabled' : ''}>ถัดไป →</button>`;
  container.innerHTML = html;
}

async function openTcasVaultPdf(fileId) {
  if (typeof TCAS_VAULT_FILES === 'undefined') return;
  const f = TCAS_VAULT_FILES.find((x) => x.id === fileId);
  if (!f) return;

  const localUrl = encodeRelativeFileUrl(f.relPath || '');
  let viewUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(f.url)}`;
  let downloadUrl = f.url;
  let openUrl = f.url;
  let modeLabel = 'ออนไลน์';

  if (!isHostedOnline() && f.relPath) {
    try {
      const probe = await fetch(localUrl, { method: 'HEAD' });
      if (probe.ok) {
        viewUrl = localUrl;
        downloadUrl = localUrl;
        openUrl = localUrl;
        modeLabel = 'ออฟไลน์ในเครื่อง';
      }
    } catch {
      // keep online release URL
    }
  }

  hidePdfFallbackView();
  const km = TCAS_KIND_META[f.kind] || TCAS_KIND_META.exam;
  archiveState.activePdfItem = {
    id: f.id,
    relPath: f.relPath || '',
    onlineUrl: f.url,
    title: f.title,
    catShort: f.catLabel,
    ext: 'pdf',
    sizeKB: f.sizeKB || 0,
    isSolution: f.kind === 'solution',
  };

  document.getElementById('pdfModalCatBadge').textContent = `${f.catLabel} • ${km.label}`;
  document.getElementById('pdfModalTitle').textContent = f.title;
  document.getElementById('pdfModalSize').textContent = `${f.year ? `ปี ${f.year} • ` : ''}${formatFileSizeKB(f.sizeKB)} (${modeLabel})`;

  if (window.ExamStats && f.id) {
    window.ExamStats.recordView(f.id);
    const ms = document.getElementById('pdfModalStatsBadge');
    if (ms) {
      ms.dataset.examId = f.id;
      ms.innerHTML = window.ExamStats.renderBadgesHtml(f.id, true);
    }
  }

  const frame = document.getElementById('pdfReaderFrame');
  if (frame) frame.src = viewUrl;

  const newTabLink = document.getElementById('pdfModalOpenNewTab');
  if (newTabLink) { newTabLink.classList.remove('hidden'); newTabLink.href = openUrl; }
  const dlLink = document.getElementById('pdfModalDownloadLink');
  if (dlLink) { dlLink.classList.remove('hidden'); dlLink.href = downloadUrl; dlLink.setAttribute('download', f.assetName); }

  syncPdfModalBookmarkUI();
  document.getElementById('pdfReaderModal')?.classList.remove('hidden');
}

function initTcasVaultEvents() {
  document.getElementById('tcasGroupChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tcas-group]');
    if (!btn) return;
    tcasVaultState.group = btn.dataset.tcasGroup;
    tcasVaultState.page = 1;
    renderTcasVaultView();
  });

  document.querySelectorAll('.js-tcas-kind').forEach((btn) => {
    btn.addEventListener('click', () => {
      tcasVaultState.kind = btn.dataset.tcasKind;
      tcasVaultState.page = 1;
      renderTcasVaultView();
    });
  });

  document.getElementById('tcasYearSelect')?.addEventListener('change', (e) => {
    tcasVaultState.year = e.target.value;
    tcasVaultState.page = 1;
    renderTcasVaultView();
  });

  document.getElementById('tcasVaultPagination')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-tcas-page]');
    if (!btn || btn.disabled) return;
    tcasVaultState.page = Number(btn.dataset.tcasPage) || 1;
    renderTcasVaultView();
    document.getElementById('tcasVaultPanel')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('tcasVaultResetBtn')?.addEventListener('click', () => {
    tcasVaultState.group = 'all';
    tcasVaultState.kind = 'all';
    tcasVaultState.year = 'all';
    tcasVaultState.page = 1;
    archiveState.searchQuery = '';
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    renderTcasVaultView();
  });

  document.getElementById('tcasVaultGrid')?.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-tcas-open]');
    if (openBtn) {
      openTcasVaultPdf(openBtn.dataset.tcasOpen);
      return;
    }
    const bmBtn = e.target.closest('[data-tcas-bm]');
    if (bmBtn && typeof TCAS_VAULT_FILES !== 'undefined') {
      const f = TCAS_VAULT_FILES.find((x) => x.id === bmBtn.dataset.tcasBm);
      if (f) {
        handleToggleBookmark({
          itemId: f.id,
          itemType: 'pdf',
          title: f.title,
          subject: f.catLabel,
          gradeLevel: `${f.year ? `ปี ${f.year} • ` : ''}${TCAS_KIND_META[f.kind]?.label || 'PDF'}`,
          relPath: f.relPath || '',
          onlineUrl: f.url,
        });
      }
    }
  });

  document.querySelectorAll('[data-posn-jump-tcas]').forEach((btn) => {
    btn.addEventListener('click', () => {
      tcasVaultState.group = btn.dataset.posnJumpTcas || 'all';
      tcasVaultState.kind = 'all';
      tcasVaultState.year = 'all';
      tcasVaultState.page = 1;
      setCatalogMode('tcas');
      document.getElementById('examListSection')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

// ============================================================================
// PHYSICS 20 CHAPTERS VAULT (สรุปเนื้อหา + ข้อสอบแยกครบ 20 บท ม.4–ม.6)
// ============================================================================
const expandedChaptersSet = new Set();

function isChapterExpanded(key, hasSearchQuery) {
  if (hasSearchQuery) return true;
  return expandedChaptersSet.has(key);
}

function renderChapterToggleBtn(key, expanded) {
  return `<button type="button" data-ch-toggle="${escapeHtml(key)}" aria-expanded="${expanded ? 'true' : 'false'}" class="js-ch-toggle btn btn-ghost !min-h-[30px] !px-2.5 text-xs font-medium shrink-0 inline-flex items-center gap-1" title="${expanded ? 'ย่อรายละเอียดบทนี้' : 'ขยายดูเนื้อหาและข้อสอบในบทนี้'}">
    <span class="js-ch-toggle-label">${expanded ? 'ย่อ' : 'ขยาย'}</span>
    <span class="js-ch-toggle-icon inline-block transition-transform duration-150 ${expanded ? 'rotate-180' : ''}" aria-hidden="true">▾</span>
  </button>`;
}

function renderChapterBatchBar(prefix, count) {
  if (!count) return '';
  return `<div class="flex flex-wrap items-center justify-between gap-2 pb-1 text-xs text-slate-500">
    <span>กดปุ่ม <strong class="text-ink">ขยาย</strong> หรือคลิกที่ชื่อบทเพื่อดูรายการสรุปเนื้อหาและข้อสอบ</span>
    <div class="flex items-center gap-1.5 shrink-0">
      <button type="button" data-ch-batch="expand" data-ch-prefix="${escapeHtml(prefix)}" class="btn btn-ghost !min-h-[28px] !px-2.5 text-[11px]">ขยายทั้งหมด</button>
      <button type="button" data-ch-batch="collapse" data-ch-prefix="${escapeHtml(prefix)}" class="btn btn-ghost !min-h-[28px] !px-2.5 text-[11px]">ย่อทั้งหมด</button>
    </div>
  </div>`;
}

function setChapterCardExpanded(article, key, expand) {
  if (!article) return;
  const header = article.querySelector('[data-ch-header]');
  const body = article.querySelector('[data-ch-body]');
  const btn = article.querySelector('[data-ch-toggle]');
  const label = btn?.querySelector('.js-ch-toggle-label');
  const icon = btn?.querySelector('.js-ch-toggle-icon');

  if (expand) expandedChaptersSet.add(key);
  else expandedChaptersSet.delete(key);

  if (body) body.classList.toggle('hidden', !expand);
  if (header) {
    header.classList.toggle('border-b', expand);
    header.classList.toggle('border-slate-200', expand);
  }
  if (btn) {
    btn.setAttribute('aria-expanded', expand ? 'true' : 'false');
    btn.setAttribute('title', expand ? 'ย่อรายละเอียดบทนี้' : 'ขยายดูเนื้อหาและข้อสอบในบทนี้');
  }
  if (label) label.textContent = expand ? 'ย่อ' : 'ขยาย';
  if (icon) icon.classList.toggle('rotate-180', expand);
}

if (!window.__punplookChapterCollapseBound) {
  window.__punplookChapterCollapseBound = true;
  document.addEventListener('click', (e) => {
    const batchBtn = e.target.closest('[data-ch-batch]');
    if (batchBtn) {
      const expand = batchBtn.dataset.chBatch === 'expand';
      const container = batchBtn.closest('[id$="ChaptersList"]');
      if (container) {
        container.querySelectorAll('[data-ch-card]').forEach((card) => {
          const k = card.dataset.chCard;
          if (k) setChapterCardExpanded(card, k, expand);
        });
      }
      return;
    }

    const header = e.target.closest('[data-ch-header]');
    if (header) {
      // Allow interactive links/buttons inside header unless it's the toggle button itself
      const hitBtn = e.target.closest('button, a');
      if (hitBtn && !hitBtn.classList.contains('js-ch-toggle')) return;
      const key = header.dataset.chHeader;
      const card = header.closest('[data-ch-card]');
      if (!key || !card) return;
      const body = card.querySelector('[data-ch-body]');
      const isCurrentlyExpanded = body ? !body.classList.contains('hidden') : false;
      setChapterCardExpanded(card, key, !isCurrentlyExpanded);
    }
  });
}

const physics20State = {
  grade: 'all', // 'all' | 'ม.4' | 'ม.5' | 'ม.6' | 'รวม ม.4–ม.6'
  type: 'all',  // 'all' | 'summary' | 'exam'
};

function isHostedOnline() {
  const h = window.location.hostname || '';
  return Boolean(h && h !== 'localhost' && h !== '127.0.0.1' && !h.startsWith('192.168.'));
}

function getPhysicsPdfUrls(fileObj, forceOnline = false) {
  const localUrl = encodeRelativeFileUrl(fileObj.relPath || '');
  const cdnUrl = getPhysicsCdnUrl(fileObj.relPath || '');
  const online = cdnUrl || fileObj.onlineUrl || localUrl;
  if (!forceOnline && !isHostedOnline()) {
    return { viewUrl: localUrl, downloadUrl: localUrl, openUrl: localUrl, isOnline: false };
  }
  // เมื่อเปิดบน GitHub Pages หรือไม่พบไฟล์โลคอล ให้ใช้ GitHub Releases CDN (เร็วสุด) หรือ fallback เป็น Google Drive/Dropbox
  if (cdnUrl) {
    return {
      viewUrl: `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(cdnUrl)}`,
      downloadUrl: cdnUrl,
      openUrl: cdnUrl,
      isOnline: true,
    };
  }
  const driveMatch = online.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch) {
    const id = driveMatch[1];
    return {
      viewUrl: `https://drive.google.com/file/d/${id}/preview`,
      downloadUrl: `https://drive.usercontent.google.com/download?id=${id}&export=download&confirm=t`,
      openUrl: online,
      isOnline: true,
    };
  }
  const cleanDirect = online.replace(/\?dl=1$/, '?dl=0');
  const dlDirect = online.includes('dropbox.com') ? online.replace(/\?dl=0$/, '?dl=1') : online;
  return {
    viewUrl: online.includes('dropbox.com')
      ? `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(dlDirect)}`
      : `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(online)}`,
    downloadUrl: dlDirect,
    openUrl: cleanDirect,
    isOnline: true,
  };
}

function renderPhysics20View() {
  const listEl = document.getElementById('physics20ChaptersList');
  const booksEl = document.getElementById('physicsIpstBooksGrid');
  const emptyEl = document.getElementById('physics20Empty');
  const countEl = document.getElementById('physics20CountText');
  if (!listEl || typeof PHYSICS_20_CHAPTERS === 'undefined') return;

  // Render 6 IPST textbooks
  if (booksEl && typeof PHYSICS_IPST_BOOKS !== 'undefined' && !booksEl.dataset.rendered) {
    booksEl.dataset.rendered = '1';
    booksEl.innerHTML = PHYSICS_IPST_BOOKS.map((b, i) => `
      <a href="${escapeHtml(b.url)}" target="_blank" rel="noopener"
        class="btn btn-ghost !min-h-[42px] !px-2.5 text-xs flex-col !gap-0.5 text-center">
        <span class="font-semibold">ฟิสิกส์ เล่ม ${i + 1}</span>
        <span class="text-[11px] text-slate-500">${b.sizeMB} MB ↗</span>
      </a>
    `).join('');
  }

  document.querySelectorAll('.js-p20-grade').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.p20Grade === physics20State.grade);
  });
  document.querySelectorAll('.js-p20-type').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.p20Type === physics20State.type);
  });

  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const showSum = physics20State.type === 'all' || physics20State.type === 'summary';
  const showExam = physics20State.type === 'all' || physics20State.type === 'exam';

  let matchedFiles = 0;
  let matchedChapters = 0;
  const htmlBlocks = [];

  for (const ch of PHYSICS_20_CHAPTERS) {
    if (physics20State.grade !== 'all' && ch.grade !== physics20State.grade) continue;

    const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
    const sums = ch.summaries.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const exams = ch.exams.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));

    const visibleCount = (showSum ? sums.length : 0) + (showExam ? exams.length : 0);
    if (q && visibleCount === 0) continue;

    matchedChapters += 1;
    matchedFiles += visibleCount;

    const renderList = (arr, kind) => {
      if (!arr.length) return '<p class="text-xs text-slate-500 italic py-2">ไม่มีไฟล์ในหมวดนี้</p>';
      return `<ul class="divide-y divide-slate-200/70">${arr.map((f, idx) => {
        const urls = getPhysicsPdfUrls(f);
        const btnLabel = f.isHtml ? (kind === 'exam' ? 'ทำข้อสอบ' : 'เปิดอ่านสรุป') : 'เปิดอ่าน';
        const dlUrl = f.isHtml && f.relPath ? encodeURI(`./content/${f.relPath}`) : urls.downloadUrl;
        const statId = `p20_${ch.ch}_${kind}_${f.fileName}`;
        return `
          <li class="py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-ink leading-snug break-words">${escapeHtml(f.title)}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(f.source)} • ${formatFileSizeKB(f.sizeKB)}</p>
              <div class="flex flex-wrap items-center gap-1 mt-1">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind, fileName: f.fileName }, true) : ''}
                ${window.ExamStats ? window.ExamStats.renderBadgesHtml(statId, true) : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-p20-open="${ch.ch}:${kind}:${idx}" class="btn btn-primary !min-h-[34px] !px-3 text-xs">${btnLabel}</button>
              ${kind === 'exam' ? `<button type="button" data-open-timer="${escapeHtml(statId)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(ch.book)}" class="btn btn-ghost !min-h-[34px] !px-2 text-xs" title="จับเวลาข้อสอบนี้">⏱</button>` : ''}
              <a href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener" download="${escapeHtml(f.fileName)}" class="btn btn-ghost !min-h-[34px] !px-2.5 text-xs" title="ดาวน์โหลดไฟล์">⬇</a>
            </div>
          </li>`;
      }).join('')}</ul>`;
    };

    const chKey = `p20:${ch.ch}`;
    const isOpen = isChapterExpanded(chKey, Boolean(q));
    htmlBlocks.push(`
      <article class="card overflow-hidden" data-ch-card="${escapeHtml(chKey)}">
        <div data-ch-header="${escapeHtml(chKey)}" class="px-4 sm:px-5 py-3.5 bg-surface ${isOpen ? 'border-b border-slate-200' : ''} flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <h3 class="font-heading text-base sm:text-[17px] font-semibold text-ink">${escapeHtml(ch.title)}</h3>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(ch.book)}</span>
            <span class="badge bg-emerald-50 text-emerald-700">สรุป ${ch.summaries.length}</span>
            <span class="badge bg-amber-50 text-amber-800">ข้อสอบ ${ch.exams.length}</span>
            ${renderChapterToggleBtn(chKey, isOpen)}
          </div>
        </div>
        <div data-ch-body="${escapeHtml(chKey)}" class="${isOpen ? '' : 'hidden'} p-4 sm:p-5 grid ${showSum && showExam ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-5">
          ${showSum ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-dolphin uppercase tracking-wide">📄 01. สรุปเนื้อหาและเอกสารประกอบการเรียน (${sums.length} ไฟล์)</p>
              ${renderList(sums, 'summary')}
            </div>` : ''}
          ${showExam ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-amber-700 uppercase tracking-wide">📝 02. ข้อสอบแยกบท แบบฝึกหัด และเฉลย (${exams.length} ไฟล์)</p>
              ${renderList(exams, 'exam')}
            </div>` : ''}
        </div>
      </article>
    `);
  }

  if (countEl) {
    countEl.textContent = `แสดง ${matchedChapters} หมวด/บทเรียน • รวม ${matchedFiles} ไฟล์ PDF (เปิดอ่านพร้อมจับเวลาและกระดาษคำตอบได้ทุกไฟล์)`;
  }

  listEl.innerHTML = renderChapterBatchBar('p20', htmlBlocks.length) + htmlBlocks.join('');
  emptyEl?.classList.toggle('hidden', htmlBlocks.length > 0);
}

async function openPhysics20PdfDirect(ch, kind, f, statPrefix = 'p20') {
  if (f.isHtml && f.relPath) {
    if (window.ExamStats) window.ExamStats.recordView(`${statPrefix}_${ch.ch}_${kind}_${f.fileName}`);
    window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
    return;
  }
  let urls = getPhysicsPdfUrls(f, isHostedOnline());
  if (!isHostedOnline() && f.relPath && f.onlineUrl) {
    try {
      const probe = await fetch(urls.viewUrl, { method: 'HEAD' });
      if (!probe.ok) urls = getPhysicsPdfUrls(f, true);
    } catch {
      // keep local URL (e.g. file://)
    }
  }

  hidePdfFallbackView();
  archiveState.activePdfItem = {
    id: `${statPrefix}_${ch.ch}_${kind}_${f.fileName}`,
    relPath: f.relPath || '',
    onlineUrl: f.onlineUrl || '',
    title: f.title,
    catShort: ch.book,
    ext: 'pdf',
    sizeKB: f.sizeKB || 0,
    isSolution: kind === 'exam',
  };

  document.getElementById('pdfModalCatBadge').textContent = `${ch.book} • ${kind === 'summary' ? 'สรุปเนื้อหา' : 'ข้อสอบและเฉลย'}`;
  document.getElementById('pdfModalTitle').textContent = f.title;
  document.getElementById('pdfModalSize').textContent = `${formatFileSizeKB(f.sizeKB)} • ${f.source}${urls.isOnline ? ' (ออนไลน์)' : ' (ออฟไลน์)'}`;

  if (window.ExamStats && archiveState.activePdfItem?.id) {
    const eid = archiveState.activePdfItem.id;
    window.ExamStats.recordView(eid);
    const ms = document.getElementById('pdfModalStatsBadge');
    if (ms) {
      ms.dataset.examId = eid;
      ms.innerHTML = window.ExamStats.renderBadgesHtml(eid, true);
    }
  }

  const frame = document.getElementById('pdfReaderFrame');
  if (frame) frame.src = urls.viewUrl;

  const newTabLink = document.getElementById('pdfModalOpenNewTab');
  if (newTabLink) {
    newTabLink.classList.remove('hidden');
    newTabLink.href = urls.openUrl;
  }

  const dlLink = document.getElementById('pdfModalDownloadLink');
  if (dlLink) {
    dlLink.classList.remove('hidden');
    dlLink.href = urls.downloadUrl;
    dlLink.setAttribute('download', f.fileName);
  }

  syncPdfModalBookmarkUI();
  document.getElementById('pdfReaderModal')?.classList.remove('hidden');
}

function openPhysics20Pdf(chNum, kind, idx) {
  if (typeof PHYSICS_20_CHAPTERS === 'undefined') return;
  const ch = PHYSICS_20_CHAPTERS.find((c) => c.ch === Number(chNum));
  if (!ch) return;
  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
  const srcArr = kind === 'summary' ? ch.summaries : ch.exams;
  const filteredArr = srcArr.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
  const f = filteredArr[Number(idx)];
  if (!f) return;
  openPhysics20PdfDirect(ch, kind, f);
}

function initPhysics20Events() {
  document.getElementById('physics20GradeChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-p20-grade');
    if (!btn) return;
    physics20State.grade = btn.dataset.p20Grade;
    renderPhysics20View();
  });

  document.querySelectorAll('.js-p20-type').forEach((btn) => {
    btn.addEventListener('click', () => {
      physics20State.type = btn.dataset.p20Type;
      renderPhysics20View();
    });
  });

  document.getElementById('physics20ResetBtn')?.addEventListener('click', () => {
    physics20State.grade = 'all';
    physics20State.type = 'all';
    archiveState.searchQuery = '';
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    renderPhysics20View();
  });

  document.getElementById('physics20ChaptersList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-p20-open]');
    if (!btn) return;
    const [chNum, kind, idx] = btn.dataset.p20Open.split(':');
    openPhysics20Pdf(chNum, kind, idx);
  });
}

// ============================================================================
// BIOLOGY 25 CHAPTERS (สรุปเนื้อหา + PDF จริง + ข้อสอบท้ายบทเรียน Interactive)
// ============================================================================
const biology25State = {
  grade: 'all',
  type: 'all', // 'all' | 'summary' | 'exam'
};

function renderBiology25View() {
  const listEl = document.getElementById('biology25ChaptersList');
  const emptyEl = document.getElementById('biology25Empty');
  const countEl = document.getElementById('biology25CountText');
  if (!listEl || typeof BIOLOGY_25_CHAPTERS === 'undefined') return;

  document.querySelectorAll('.js-b25-grade').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.b25Grade === biology25State.grade);
  });
  document.querySelectorAll('.js-b25-type').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.b25Type === biology25State.type);
  });

  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const showSum = biology25State.type === 'all' || biology25State.type === 'summary';
  const showExam = biology25State.type === 'all' || biology25State.type === 'exam';

  let matchedFiles = 0;
  let matchedChapters = 0;
  const htmlBlocks = [];

  for (const ch of BIOLOGY_25_CHAPTERS) {
    if (biology25State.grade !== 'all' && ch.grade !== biology25State.grade) continue;

    const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
    const sums = ch.summaries.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const exams = ch.exams.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));

    const visibleCount = (showSum ? sums.length : 0) + (showExam ? exams.length : 0);
    if (q && visibleCount === 0) continue;

    matchedChapters += 1;
    matchedFiles += visibleCount;

    const renderList = (arr, kind) => {
      if (!arr.length) return '<p class="text-xs text-slate-500 italic py-2">ไม่มีไฟล์ในหมวดนี้</p>';
      return `<ul class="divide-y divide-slate-200/70">${arr.map((f, idx) => {
        const urls = getPhysicsPdfUrls(f);
        const btnLabel = f.isHtml ? (kind === 'exam' ? 'ทำข้อสอบ' : 'เปิดอ่านสรุป') : 'เปิดอ่าน';
        const dlUrl = f.isHtml && f.relPath ? encodeURI(`./content/${f.relPath}`) : urls.downloadUrl;
        const statId = `b25_${ch.ch}_${kind}_${f.fileName}`;
        return `
          <li class="py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-ink leading-snug break-words">${escapeHtml(f.title)}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(f.source)} • ${formatFileSizeKB(f.sizeKB)}</p>
              <div class="flex flex-wrap items-center gap-1 mt-1">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind, fileName: f.fileName }, true) : ''}
                ${window.ExamStats ? window.ExamStats.renderBadgesHtml(statId, true) : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-b25-open="${ch.ch}:${kind}:${idx}" class="btn btn-primary !min-h-[34px] !px-3 text-xs">${btnLabel}</button>
              ${kind === 'exam' ? `<button type="button" data-open-timer="${escapeHtml(statId)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(ch.book)}" class="btn btn-ghost !min-h-[34px] !px-2 text-xs" title="จับเวลาข้อสอบนี้">⏱</button>` : ''}
              <a href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener" download="${escapeHtml(f.fileName)}" class="btn btn-ghost !min-h-[34px] !px-2.5 text-xs" title="ดาวน์โหลดไฟล์">⬇</a>
            </div>
          </li>`;
      }).join('')}</ul>`;
    };

    const chKey = `b25:${ch.ch}`;
    const isOpen = isChapterExpanded(chKey, Boolean(q));
    htmlBlocks.push(`
      <article class="card overflow-hidden" data-ch-card="${escapeHtml(chKey)}">
        <div data-ch-header="${escapeHtml(chKey)}" class="px-4 sm:px-5 py-3.5 bg-surface ${isOpen ? 'border-b border-slate-200' : ''} flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <h3 class="font-heading text-base sm:text-[17px] font-semibold text-ink">${escapeHtml(ch.title)}</h3>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(ch.book)}</span>
            <span class="badge bg-emerald-50 text-emerald-700">สรุป ${ch.summaries.length}</span>
            <span class="badge bg-amber-50 text-amber-800">ข้อสอบ ${ch.exams.length}</span>
            ${renderChapterToggleBtn(chKey, isOpen)}
          </div>
        </div>
        <div data-ch-body="${escapeHtml(chKey)}" class="${isOpen ? '' : 'hidden'} p-4 sm:p-5 grid ${showSum && showExam ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-5">
          ${showSum ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-emerald-700 uppercase tracking-wide">📄 01. สรุปเนื้อหาและเอกสารประกอบการเรียน (${sums.length} ไฟล์)</p>
              ${renderList(sums, 'summary')}
            </div>` : ''}
          ${showExam ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-amber-700 uppercase tracking-wide">📝 02. ข้อสอบท้ายบทเรียน แบบฝึกหัด และเฉลย (${exams.length} ไฟล์)</p>
              ${renderList(exams, 'exam')}
            </div>` : ''}
        </div>
      </article>
    `);
  }

  if (countEl) {
    countEl.textContent = `แสดง ${matchedChapters} หมวด/บทเรียน • รวม ${matchedFiles} ไฟล์ (PDF จริง + สรุปเข้มพิมพ์ได้ + ข้อสอบท้ายบทเรียน Interactive)`;
  }

  listEl.innerHTML = renderChapterBatchBar('b25', htmlBlocks.length) + htmlBlocks.join('');
  emptyEl?.classList.toggle('hidden', htmlBlocks.length > 0);
}

function openBiology25File(chNum, kind, idx) {
  if (typeof BIOLOGY_25_CHAPTERS === 'undefined') return;
  const ch = BIOLOGY_25_CHAPTERS.find((c) => c.ch === Number(chNum));
  if (!ch) return;
  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
  const srcArr = kind === 'summary' ? ch.summaries : ch.exams;
  const filteredArr = srcArr.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
  const f = filteredArr[Number(idx)];
  if (!f) return;
  if (f.isHtml && f.relPath) {
    if (window.ExamStats) window.ExamStats.recordView(`b25_${ch.ch}_${kind}_${f.fileName}`);
    window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
    return;
  }
  openPhysics20PdfDirect(ch, kind, f, 'b25');
}

function initBiology25Events() {
  document.getElementById('biology25GradeChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-b25-grade');
    if (!btn) return;
    biology25State.grade = btn.dataset.b25Grade;
    renderBiology25View();
  });

  document.querySelectorAll('.js-b25-type').forEach((btn) => {
    btn.addEventListener('click', () => {
      biology25State.type = btn.dataset.b25Type;
      renderBiology25View();
    });
  });

  document.getElementById('biology25ResetBtn')?.addEventListener('click', () => {
    biology25State.grade = 'all';
    biology25State.type = 'all';
    archiveState.searchQuery = '';
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    renderBiology25View();
  });

  document.getElementById('biology25ChaptersList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-b25-open]');
    if (!btn) return;
    const [chNum, kind, idx] = btn.dataset.b25Open.split(':');
    openBiology25File(chNum, kind, idx);
  });
}

// ============================================================================
// CHEMISTRY 14 CHAPTERS (สรุปเนื้อหา + PDF จริง + ข้อสอบท้ายบทเรียน Interactive)
// ============================================================================
const chemistry14State = {
  grade: 'all',
  type: 'all',
};

function renderChemistry14View() {
  const listEl = document.getElementById('chemistry14ChaptersList');
  const emptyEl = document.getElementById('chemistry14Empty');
  const countEl = document.getElementById('chemistry14CountText');
  if (!listEl || typeof CHEMISTRY_14_CHAPTERS === 'undefined') return;

  document.querySelectorAll('.js-c14-grade').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.c14Grade === chemistry14State.grade);
  });
  document.querySelectorAll('.js-c14-type').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.c14Type === chemistry14State.type);
  });

  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const showSum = chemistry14State.type === 'all' || chemistry14State.type === 'summary';
  const showExam = chemistry14State.type === 'all' || chemistry14State.type === 'exam';

  let matchedFiles = 0;
  let matchedChapters = 0;
  const htmlBlocks = [];

  for (const ch of CHEMISTRY_14_CHAPTERS) {
    if (chemistry14State.grade !== 'all' && ch.grade !== chemistry14State.grade) continue;

    const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
    const sums = ch.summaries.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const exams = ch.exams.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));

    const visibleCount = (showSum ? sums.length : 0) + (showExam ? exams.length : 0);
    if (q && visibleCount === 0) continue;

    matchedChapters += 1;
    matchedFiles += visibleCount;

    const renderList = (arr, kind) => {
      if (!arr.length) return '<p class="text-xs text-slate-500 italic py-2">ไม่มีไฟล์ในหมวดนี้</p>';
      return `<ul class="divide-y divide-slate-200/70">${arr.map((f, idx) => {
        const urls = getPhysicsPdfUrls(f);
        const btnLabel = f.isHtml ? (kind === 'exam' ? 'ทำข้อสอบ' : 'เปิดอ่านสรุป') : 'เปิดอ่าน';
        const dlUrl = f.isHtml && f.relPath ? encodeURI(`./content/${f.relPath}`) : urls.downloadUrl;
        const statId = `c14_${ch.ch}_${kind}_${f.fileName}`;
        return `
          <li class="py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-ink leading-snug break-words">${escapeHtml(f.title)}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(f.source)} • ${formatFileSizeKB(f.sizeKB)}</p>
              <div class="flex flex-wrap items-center gap-1 mt-1">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind, fileName: f.fileName }, true) : ''}
                ${window.ExamStats ? window.ExamStats.renderBadgesHtml(statId, true) : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-c14-open="${ch.ch}:${kind}:${idx}" class="btn btn-primary !min-h-[34px] !px-3 text-xs">${btnLabel}</button>
              ${kind === 'exam' ? `<button type="button" data-open-timer="${escapeHtml(statId)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(ch.book)}" class="btn btn-ghost !min-h-[34px] !px-2 text-xs" title="จับเวลาข้อสอบนี้">⏱</button>` : ''}
              <a href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener" download="${escapeHtml(f.fileName)}" class="btn btn-ghost !min-h-[34px] !px-2.5 text-xs" title="ดาวน์โหลดไฟล์">⬇</a>
            </div>
          </li>`;
      }).join('')}</ul>`;
    };

    const chKey = `c14:${ch.ch}`;
    const isOpen = isChapterExpanded(chKey, Boolean(q));
    htmlBlocks.push(`
      <article class="card overflow-hidden" data-ch-card="${escapeHtml(chKey)}">
        <div data-ch-header="${escapeHtml(chKey)}" class="px-4 sm:px-5 py-3.5 bg-surface ${isOpen ? 'border-b border-slate-200' : ''} flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <h3 class="font-heading text-base sm:text-[17px] font-semibold text-ink">${escapeHtml(ch.title)}</h3>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(ch.book)}</span>
            <span class="badge bg-sky-50 text-sky-700">สรุป ${ch.summaries.length}</span>
            <span class="badge bg-amber-50 text-amber-800">ข้อสอบ ${ch.exams.length}</span>
            ${renderChapterToggleBtn(chKey, isOpen)}
          </div>
        </div>
        <div data-ch-body="${escapeHtml(chKey)}" class="${isOpen ? '' : 'hidden'} p-4 sm:p-5 grid ${showSum && showExam ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-5">
          ${showSum ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-sky-700 uppercase tracking-wide">📄 01. สรุปเนื้อหาและเอกสารประกอบการเรียน (${sums.length} ไฟล์)</p>
              ${renderList(sums, 'summary')}
            </div>` : ''}
          ${showExam ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-amber-700 uppercase tracking-wide">📝 02. ข้อสอบท้ายบทเรียน แบบฝึกหัด และเฉลย (${exams.length} ไฟล์)</p>
              ${renderList(exams, 'exam')}
            </div>` : ''}
        </div>
      </article>
    `);
  }

  if (countEl) {
    countEl.textContent = `แสดง ${matchedChapters} หมวด/บทเรียน • รวม ${matchedFiles} ไฟล์ (PDF จริง + สรุปเข้มพิมพ์ได้ + ข้อสอบท้ายบทเรียน Interactive)`;
  }

  listEl.innerHTML = renderChapterBatchBar('c14', htmlBlocks.length) + htmlBlocks.join('');
  emptyEl?.classList.toggle('hidden', htmlBlocks.length > 0);
}

function openChemistry14File(chNum, kind, idx) {
  if (typeof CHEMISTRY_14_CHAPTERS === 'undefined') return;
  const ch = CHEMISTRY_14_CHAPTERS.find((c) => c.ch === Number(chNum));
  if (!ch) return;
  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
  const srcArr = kind === 'summary' ? ch.summaries : ch.exams;
  const filteredArr = srcArr.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
  const f = filteredArr[Number(idx)];
  if (!f) return;
  if (f.isHtml && f.relPath) {
    if (window.ExamStats) window.ExamStats.recordView(`c14_${ch.ch}_${kind}_${f.fileName}`);
    window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
    return;
  }
  openPhysics20PdfDirect(ch, kind, f, 'c14');
}

function initChemistry14Events() {
  document.getElementById('chemistry14GradeChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-c14-grade');
    if (!btn) return;
    chemistry14State.grade = btn.dataset.c14Grade;
    renderChemistry14View();
  });

  document.querySelectorAll('.js-c14-type').forEach((btn) => {
    btn.addEventListener('click', () => {
      chemistry14State.type = btn.dataset.c14Type;
      renderChemistry14View();
    });
  });

  document.getElementById('chemistry14ResetBtn')?.addEventListener('click', () => {
    chemistry14State.grade = 'all';
    chemistry14State.type = 'all';
    archiveState.searchQuery = '';
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    renderChemistry14View();
  });

  document.getElementById('chemistry14ChaptersList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-c14-open]');
    if (!btn) return;
    const [chNum, kind, idx] = btn.dataset.c14Open.split(':');
    openChemistry14File(chNum, kind, idx);
  });
}

// ============================================================================
// MATH 15 CHAPTERS (สรุปสูตร + PDF จริง + ข้อสอบท้ายบทเรียน Interactive)
// ============================================================================
const math15State = {
  grade: 'all',
  type: 'all',
};

function renderMath15View() {
  const listEl = document.getElementById('math15ChaptersList');
  const emptyEl = document.getElementById('math15Empty');
  const countEl = document.getElementById('math15CountText');
  if (!listEl || typeof MATH_15_CHAPTERS === 'undefined') return;

  document.querySelectorAll('.js-m15-grade').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.m15Grade === math15State.grade);
  });
  document.querySelectorAll('.js-m15-type').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.m15Type === math15State.type);
  });

  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const showSum = math15State.type === 'all' || math15State.type === 'summary';
  const showExam = math15State.type === 'all' || math15State.type === 'exam';

  let matchedFiles = 0;
  let matchedChapters = 0;
  const htmlBlocks = [];

  for (const ch of MATH_15_CHAPTERS) {
    if (math15State.grade !== 'all' && ch.grade !== math15State.grade) continue;

    const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
    const sums = ch.summaries.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const exams = ch.exams.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));

    const visibleCount = (showSum ? sums.length : 0) + (showExam ? exams.length : 0);
    if (q && visibleCount === 0) continue;

    matchedChapters += 1;
    matchedFiles += visibleCount;

    const renderList = (arr, kind) => {
      if (!arr.length) return '<p class="text-xs text-slate-500 italic py-2">ไม่มีไฟล์ในหมวดนี้</p>';
      return `<ul class="divide-y divide-slate-200/70">${arr.map((f, idx) => {
        const urls = getPhysicsPdfUrls(f);
        const btnLabel = f.isHtml ? (kind === 'exam' ? 'ทำข้อสอบ' : 'เปิดอ่านสรุป') : 'เปิดอ่าน';
        const dlUrl = f.isHtml && f.relPath ? encodeURI(`./content/${f.relPath}`) : urls.downloadUrl;
        const statId = `m15_${ch.ch}_${kind}_${f.fileName}`;
        return `
          <li class="py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-ink leading-snug break-words">${escapeHtml(f.title)}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(f.source)} • ${formatFileSizeKB(f.sizeKB)}</p>
              <div class="flex flex-wrap items-center gap-1 mt-1">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind, fileName: f.fileName }, true) : ''}
                ${window.ExamStats ? window.ExamStats.renderBadgesHtml(statId, true) : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-m15-open="${ch.ch}:${kind}:${idx}" class="btn btn-primary !min-h-[34px] !px-3 text-xs">${btnLabel}</button>
              ${kind === 'exam' ? `<button type="button" data-open-timer="${escapeHtml(statId)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(ch.book)}" class="btn btn-ghost !min-h-[34px] !px-2 text-xs" title="จับเวลาข้อสอบนี้">⏱</button>` : ''}
              <a href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener" download="${escapeHtml(f.fileName)}" class="btn btn-ghost !min-h-[34px] !px-2.5 text-xs" title="ดาวน์โหลดไฟล์">⬇</a>
            </div>
          </li>`;
      }).join('')}</ul>`;
    };

    const chKey = `m15:${ch.ch}`;
    const isOpen = isChapterExpanded(chKey, Boolean(q));
    htmlBlocks.push(`
      <article class="card overflow-hidden" data-ch-card="${escapeHtml(chKey)}">
        <div data-ch-header="${escapeHtml(chKey)}" class="px-4 sm:px-5 py-3.5 bg-surface ${isOpen ? 'border-b border-slate-200' : ''} flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <h3 class="font-heading text-base sm:text-[17px] font-semibold text-ink">${escapeHtml(ch.title)}</h3>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(ch.book)}</span>
            <span class="badge bg-amber-50 text-amber-800">สรุป ${ch.summaries.length}</span>
            <span class="badge bg-emerald-50 text-emerald-700">ข้อสอบ ${ch.exams.length}</span>
            ${renderChapterToggleBtn(chKey, isOpen)}
          </div>
        </div>
        <div data-ch-body="${escapeHtml(chKey)}" class="${isOpen ? '' : 'hidden'} p-4 sm:p-5 grid ${showSum && showExam ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-5">
          ${showSum ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-amber-700 uppercase tracking-wide">📄 01. สรุปสูตรและเอกสารประกอบการเรียน (${sums.length} ไฟล์)</p>
              ${renderList(sums, 'summary')}
            </div>` : ''}
          ${showExam ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-emerald-700 uppercase tracking-wide">📝 02. ข้อสอบท้ายบทเรียน แบบฝึกหัด และเฉลย (${exams.length} ไฟล์)</p>
              ${renderList(exams, 'exam')}
            </div>` : ''}
        </div>
      </article>
    `);
  }

  if (countEl) {
    countEl.textContent = `แสดง ${matchedChapters} หมวด/บทเรียน • รวม ${matchedFiles} ไฟล์ (PDF จริง + สรุปสูตรเข้มพิมพ์ได้ + ข้อสอบท้ายบทเรียน Interactive)`;
  }

  listEl.innerHTML = renderChapterBatchBar('m15', htmlBlocks.length) + htmlBlocks.join('');
  emptyEl?.classList.toggle('hidden', htmlBlocks.length > 0);
}

function openMath15File(chNum, kind, idx) {
  if (typeof MATH_15_CHAPTERS === 'undefined') return;
  const ch = MATH_15_CHAPTERS.find((c) => c.ch === Number(chNum));
  if (!ch) return;
  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
  const srcArr = kind === 'summary' ? ch.summaries : ch.exams;
  const filteredArr = srcArr.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
  const f = filteredArr[Number(idx)];
  if (!f) return;
  if (f.isHtml && f.relPath) {
    if (window.ExamStats) window.ExamStats.recordView(`m15_${ch.ch}_${kind}_${f.fileName}`);
    window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
    return;
  }
  openPhysics20PdfDirect(ch, kind, f, 'm15');
}

function initMath15Events() {
  document.getElementById('math15GradeChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-m15-grade');
    if (!btn) return;
    math15State.grade = btn.dataset.m15Grade;
    renderMath15View();
  });

  document.querySelectorAll('.js-m15-type').forEach((btn) => {
    btn.addEventListener('click', () => {
      math15State.type = btn.dataset.m15Type;
      renderMath15View();
    });
  });

  document.getElementById('math15ResetBtn')?.addEventListener('click', () => {
    math15State.grade = 'all';
    math15State.type = 'all';
    archiveState.searchQuery = '';
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    renderMath15View();
  });

  document.getElementById('math15ChaptersList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-m15-open]');
    if (!btn) return;
    const [chNum, kind, idx] = btn.dataset.m15Open.split(':');
    openMath15File(chNum, kind, idx);
  });
}

// ============================================================================
// ENGLISH 10 CHAPTERS (Grammar • TGAT1 • A-Level PDFs • ข้อสอบท้ายบทเรียน Interactive)
// ============================================================================
const english10State = {
  grade: 'all',
  type: 'all',
};

function renderEnglish10View() {
  const listEl = document.getElementById('english10ChaptersList');
  const emptyEl = document.getElementById('english10Empty');
  const countEl = document.getElementById('english10CountText');
  if (!listEl || typeof ENGLISH_10_CHAPTERS === 'undefined') return;

  document.querySelectorAll('.js-e10-grade').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.e10Grade === english10State.grade);
  });
  document.querySelectorAll('.js-e10-type').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.e10Type === english10State.type);
  });

  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const showSum = english10State.type === 'all' || english10State.type === 'summary';
  const showExam = english10State.type === 'all' || english10State.type === 'exam';

  let matchedFiles = 0;
  let matchedChapters = 0;
  const htmlBlocks = [];

  for (const ch of ENGLISH_10_CHAPTERS) {
    if (english10State.grade !== 'all' && ch.grade !== english10State.grade) continue;

    const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
    const sums = ch.summaries.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const exams = ch.exams.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));

    const visibleCount = (showSum ? sums.length : 0) + (showExam ? exams.length : 0);
    if (q && visibleCount === 0) continue;

    matchedChapters += 1;
    matchedFiles += visibleCount;

    const renderList = (arr, kind) => {
      if (!arr.length) return '<p class="text-xs text-slate-500 italic py-2">ไม่มีไฟล์ในหมวดนี้</p>';
      return `<ul class="divide-y divide-slate-200/70">${arr.map((f, idx) => {
        const urls = getPhysicsPdfUrls(f);
        const btnLabel = f.isHtml ? (kind === 'exam' ? 'ทำข้อสอบ' : 'เปิดอ่านสรุป') : 'เปิดอ่าน';
        const dlUrl = f.isHtml && f.relPath ? encodeURI(`./content/${f.relPath}`) : urls.downloadUrl;
        const statId = `e10_${ch.ch}_${kind}_${f.fileName}`;
        return `
          <li class="py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-ink leading-snug break-words">${escapeHtml(f.title)}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(f.source)} • ${formatFileSizeKB(f.sizeKB)}</p>
              <div class="flex flex-wrap items-center gap-1 mt-1">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind, fileName: f.fileName }, true) : ''}
                ${window.ExamStats ? window.ExamStats.renderBadgesHtml(statId, true) : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-e10-open="${ch.ch}:${kind}:${idx}" class="btn btn-primary !min-h-[34px] !px-3 text-xs">${btnLabel}</button>
              ${kind === 'exam' ? `<button type="button" data-open-timer="${escapeHtml(statId)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(ch.book)}" class="btn btn-ghost !min-h-[34px] !px-2 text-xs" title="จับเวลาข้อสอบนี้">⏱</button>` : ''}
              <a href="${escapeHtml(dlUrl)}" target="_blank" rel="noopener" download="${escapeHtml(f.fileName)}" class="btn btn-ghost !min-h-[34px] !px-2.5 text-xs" title="ดาวน์โหลดไฟล์">⬇</a>
            </div>
          </li>`;
      }).join('')}</ul>`;
    };

    const chKey = `e10:${ch.ch}`;
    const isOpen = isChapterExpanded(chKey, Boolean(q));
    htmlBlocks.push(`
      <article class="card overflow-hidden" data-ch-card="${escapeHtml(chKey)}">
        <div data-ch-header="${escapeHtml(chKey)}" class="px-4 sm:px-5 py-3.5 bg-surface ${isOpen ? 'border-b border-slate-200' : ''} flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <h3 class="font-heading text-base sm:text-[17px] font-semibold text-ink">${escapeHtml(ch.title)}</h3>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(ch.book)}</span>
            <span class="badge bg-rose-50 text-rose-700">สรุป ${ch.summaries.length}</span>
            <span class="badge bg-amber-50 text-amber-800">ข้อสอบ ${ch.exams.length}</span>
            ${renderChapterToggleBtn(chKey, isOpen)}
          </div>
        </div>
        <div data-ch-body="${escapeHtml(chKey)}" class="${isOpen ? '' : 'hidden'} p-4 sm:p-5 grid ${showSum && showExam ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-5">
          ${showSum ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-rose-700 uppercase tracking-wide">📄 01. สรุปไวยากรณ์และเทคนิค (${sums.length} ไฟล์)</p>
              ${renderList(sums, 'summary')}
            </div>` : ''}
          ${showExam ? `
            <div class="space-y-2">
              <p class="font-heading text-xs font-semibold text-amber-700 uppercase tracking-wide">📝 02. ข้อสอบท้ายบทเรียนและ A-Level (${exams.length} ไฟล์)</p>
              ${renderList(exams, 'exam')}
            </div>` : ''}
        </div>
      </article>
    `);
  }

  if (countEl) {
    countEl.textContent = `แสดง ${matchedChapters} หมวด/บทเรียน • รวม ${matchedFiles} ไฟล์ (ข้อสอบจริง A-Level + สรุปเข้มพิมพ์ได้ + ข้อสอบท้ายบท Interactive)`;
  }

  listEl.innerHTML = renderChapterBatchBar('e10', htmlBlocks.length) + htmlBlocks.join('');
  emptyEl?.classList.toggle('hidden', htmlBlocks.length > 0);
}

function openEnglish10File(chNum, kind, idx) {
  if (typeof ENGLISH_10_CHAPTERS === 'undefined') return;
  const ch = ENGLISH_10_CHAPTERS.find((c) => c.ch === Number(chNum));
  if (!ch) return;
  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
  const srcArr = kind === 'summary' ? ch.summaries : ch.exams;
  const filteredArr = srcArr.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
  const f = filteredArr[Number(idx)];
  if (!f) return;
  if (f.isHtml && f.relPath) {
    if (window.ExamStats) window.ExamStats.recordView(`e10_${ch.ch}_${kind}_${f.fileName}`);
    window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
    return;
  }
  openPhysics20PdfDirect(ch, kind, f, 'e10');
}

function initEnglish10Events() {
  document.getElementById('english10GradeChips')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.js-e10-grade');
    if (!btn) return;
    english10State.grade = btn.dataset.e10Grade;
    renderEnglish10View();
  });

  document.querySelectorAll('.js-e10-type').forEach((btn) => {
    btn.addEventListener('click', () => {
      english10State.type = btn.dataset.e10Type;
      renderEnglish10View();
    });
  });

  document.getElementById('english10ResetBtn')?.addEventListener('click', () => {
    english10State.grade = 'all';
    english10State.type = 'all';
    archiveState.searchQuery = '';
    document.querySelectorAll('.js-exam-search').forEach((i) => { i.value = ''; });
    renderEnglish10View();
  });

  document.getElementById('english10ChaptersList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-e10-open]');
    if (!btn) return;
    const [chNum, kind, idx] = btn.dataset.e10Open.split(':');
    openEnglish10File(chNum, kind, idx);
  });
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

// ============================================================================
// EXTRA CORE SUBJECTS: ภาษาไทย 6 บท • สังคมศึกษา 5 บท • TGAT/TPAT3/คอมฯ/ดาราศาสตร์ 6 หมวด
// ============================================================================
const EXTRA_STAT_PREFIX = { thai6: 'th6', social5: 'so5', otherCore6: 'oc6' };
const extraSubjectsState = {
  thai6: { type: 'all' },
  social5: { type: 'all' },
  otherCore6: { type: 'all' },
};

function getExtraSubjectData(subjKey) {
  if (subjKey === 'thai6' && typeof THAI_6_CHAPTERS !== 'undefined') return THAI_6_CHAPTERS;
  if (subjKey === 'social5' && typeof SOCIAL_5_CHAPTERS !== 'undefined') return SOCIAL_5_CHAPTERS;
  if (subjKey === 'otherCore6' && typeof OTHER_CORE_6_CHAPTERS !== 'undefined') return OTHER_CORE_6_CHAPTERS;
  return [];
}

function renderExtraSubjectView(subjKey) {
  const chapters = getExtraSubjectData(subjKey);
  const listEl = document.getElementById(`${subjKey}ChaptersList`);
  const emptyEl = document.getElementById(`${subjKey}Empty`);
  const countEl = document.getElementById(`${subjKey}CountText`);
  if (!listEl || !chapters.length) return;

  const st = extraSubjectsState[subjKey] || { type: 'all' };
  document.querySelectorAll(`.js-extra-type[data-extra-subj="${subjKey}"]`).forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.extraType === st.type);
  });

  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const showSum = st.type === 'all' || st.type === 'summary';
  const showExam = st.type === 'all' || st.type === 'exam';

  let matchedChapters = 0;
  let matchedFiles = 0;
  const blocks = [];

  for (const ch of chapters) {
    const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
    const sums = ch.summaries.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const exams = ch.exams.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
    const vis = (showSum ? sums.length : 0) + (showExam ? exams.length : 0);
    if (q && vis === 0) continue;

    matchedChapters += 1;
    matchedFiles += vis;

    const renderList = (arr, kind) => {
      if (!arr.length) return '<p class="text-xs text-slate-500 italic py-2">ไม่มีไฟล์ในหมวดนี้</p>';
      return `<ul class="divide-y divide-slate-200/70">${arr.map((f, idx) => {
        const urls = getPhysicsPdfUrls(f);
        const btnLabel = f.isHtml ? (kind === 'exam' ? 'ทำข้อสอบ' : 'เปิดอ่านสรุป') : 'เปิดอ่าน';
        const statId = `${EXTRA_STAT_PREFIX[subjKey] || subjKey}_${ch.ch}_${kind}_${f.fileName}`;
        return `
          <li class="py-2.5 flex items-center justify-between gap-2">
            <div class="min-w-0 flex-1">
              <p class="text-sm font-medium text-ink leading-snug break-words">${escapeHtml(f.title)}</p>
              <p class="text-[11px] text-slate-500 mt-0.5">${escapeHtml(f.source)} • ${formatFileSizeKB(f.sizeKB)}</p>
              <div class="flex flex-wrap items-center gap-1 mt-1">
                ${window.ItemTags ? window.ItemTags.renderHtml({ title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind, fileName: f.fileName }, true) : ''}
                ${window.ExamStats ? window.ExamStats.renderBadgesHtml(statId, true) : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button type="button" data-extra-open="${subjKey}:${ch.ch}:${kind}:${idx}" class="btn btn-primary !min-h-[34px] !px-3 text-xs">${btnLabel}</button>
              ${kind === 'exam' ? `<button type="button" data-open-timer="${escapeHtml(statId)}" data-timer-title="${escapeHtml(f.title)}" data-timer-cat="${escapeHtml(ch.book)}" class="btn btn-ghost !min-h-[34px] !px-2 text-xs" title="จับเวลาข้อสอบนี้">⏱</button>` : ''}
              <a href="${escapeHtml(f.isHtml ? encodeURI(`./content/${f.relPath}`) : urls.downloadUrl)}" target="_blank" rel="noopener" download="${escapeHtml(f.fileName)}" class="btn btn-ghost !min-h-[34px] !px-2.5 text-xs" title="ดาวน์โหลดไฟล์">⬇</a>
            </div>
          </li>`;
      }).join('')}</ul>`;
    };

    const chKey = `${subjKey}:${ch.ch}`;
    const isOpen = isChapterExpanded(chKey, Boolean(q));
    blocks.push(`
      <article class="card overflow-hidden" data-ch-card="${escapeHtml(chKey)}">
        <div data-ch-header="${escapeHtml(chKey)}" class="px-4 sm:px-5 py-3.5 bg-surface ${isOpen ? 'border-b border-slate-200' : ''} flex flex-wrap items-center justify-between gap-2 cursor-pointer select-none hover:bg-slate-50 transition-colors">
          <h3 class="font-heading text-base sm:text-[17px] font-semibold text-ink">${escapeHtml(ch.title)}</h3>
          <div class="flex flex-wrap items-center gap-1.5 text-xs">
            <span class="badge badge-sky">${escapeHtml(ch.book)}</span>
            <span class="badge bg-indigo-50 text-indigo-700">สรุป ${ch.summaries.length}</span>
            <span class="badge bg-emerald-50 text-emerald-700">ข้อสอบ ${ch.exams.length}</span>
            ${renderChapterToggleBtn(chKey, isOpen)}
          </div>
        </div>
        <div data-ch-body="${escapeHtml(chKey)}" class="${isOpen ? '' : 'hidden'} p-4 sm:p-5 grid ${showSum && showExam ? 'lg:grid-cols-2' : 'grid-cols-1'} gap-5">
          ${showSum ? `<div class="space-y-2"><p class="font-heading text-xs font-semibold text-indigo-700 uppercase tracking-wide">📄 01. สรุปเนื้อหาเข้มข้น (${sums.length} ไฟล์)</p>${renderList(sums, 'summary')}</div>` : ''}
          ${showExam ? `<div class="space-y-2"><p class="font-heading text-xs font-semibold text-emerald-700 uppercase tracking-wide">📝 02. ข้อสอบท้ายบทเรียน &amp; ข้อสอบจริง (${exams.length} ไฟล์)</p>${renderList(exams, 'exam')}</div>` : ''}
        </div>
      </article>`);
  }

  if (countEl) countEl.textContent = `แสดง ${matchedChapters} บท/หมวด • รวม ${matchedFiles} ไฟล์ (HTML สรุป+Interactive Quiz + PDF ข้อสอบจริงออนไลน์ CDN)`;
  listEl.innerHTML = renderChapterBatchBar(subjKey, blocks.length) + blocks.join('');
  emptyEl?.classList.toggle('hidden', blocks.length > 0);
}

function openExtraSubjectFile(subjKey, chNum, kind, idx) {
  const chapters = getExtraSubjectData(subjKey);
  const ch = chapters.find((c) => c.ch === Number(chNum));
  if (!ch) return;
  const q = (archiveState.searchQuery || '').trim().toLowerCase();
  const chMatch = !q || ch.title.toLowerCase().includes(q) || ch.book.toLowerCase().includes(q);
  const srcArr = kind === 'summary' ? ch.summaries : ch.exams;
  const filteredArr = srcArr.filter((f) => chMatch || f.title.toLowerCase().includes(q) || f.source.toLowerCase().includes(q));
  const f = filteredArr[Number(idx)];
  if (!f) return;
  const pfx = EXTRA_STAT_PREFIX[subjKey] || subjKey;
  if (f.isHtml && f.relPath) {
    if (window.ExamStats) window.ExamStats.recordView(`${pfx}_${ch.ch}_${kind}_${f.fileName}`);
    window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
    return;
  }
  openPhysics20PdfDirect(ch, kind, f, pfx);
}

function initExtraSubjectEvents() {
  document.querySelectorAll('.js-extra-type').forEach((btn) => {
    btn.addEventListener('click', () => {
      const k = btn.dataset.extraSubj;
      if (!extraSubjectsState[k]) return;
      extraSubjectsState[k].type = btn.dataset.extraType;
      renderExtraSubjectView(k);
    });
  });

  ['thai6', 'social5', 'otherCore6'].forEach((k) => {
    document.getElementById(`${k}ChaptersList`)?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-extra-open]');
      if (!btn) return;
      const [subjKey, chNum, kind, idx] = btn.dataset.extraOpen.split(':');
      openExtraSubjectFile(subjKey, chNum, kind, idx);
    });
  });
}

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
        cls = '!border-emerald-600 !bg-emerald-600 !text-white font-semibold';
      } else if (isPicked && grade && !grade.isCorrect) {
        cls = '!border-rose-500 !bg-rose-500 !text-white font-semibold';
      } else if (isPicked) {
        cls = '!border-[#5b21b6] !bg-[#5b21b6] !text-white font-semibold';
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
    if (window.ExamStats && archiveState.activePdfItem?.id) {
      window.ExamStats.recordCompletion(archiveState.activePdfItem.id, { timeSpentSec: spent });
    }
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
