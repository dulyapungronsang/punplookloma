/* ============================================================================
 * universalSearch.js
 * ระบบค้นหาครอบคลุมทั้งระบบ (Global Spotlight / Command Palette — Ctrl+K)
 * ค้นหาได้ครบทุกส่วน:
 *   1) เนื้อหา & ข้อสอบรายบททั้ง 8 หมวด (510 ไฟล์)
 *   2) ข้อสอบจำลอง Interactive
 *   3) คลัง TCAS Vault (TGAT/TPAT3/คณิต 296 ไฟล์)
 *   4) คลัง PDF เก่า 17 สนามสอบ (3,505 ไฟล์)
 *   5) คลิปสั้นสอน & Live สดสอน
 *   6) แชทส่วนตัว (DM) & กลุ่มติว
 * ============================================================================ */

(function () {
  const stateUI = {
    query: '',
    filter: 'all', // 'all' | 'content' | 'archive' | 'mock' | 'media' | 'chat'
    cachedIndex: null,
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function buildStaticIndex() {
    if (stateUI.cachedIndex) return stateUI.cachedIndex;
    const items = [];

    // 1. Mock Exams
    if (typeof MOCK_EXAMS !== 'undefined' && Array.isArray(MOCK_EXAMS)) {
      for (const e of MOCK_EXAMS) {
        items.push({
          type: 'mock',
          typeLabel: 'ข้อสอบจำลอง',
          id: e.id,
          title: e.title,
          sub: e.subject,
          tagInfo: { title: e.title, subject: e.subject, difficulty: e.difficulty },
          open: () => {
            closeUniversalSearch();
            if (typeof startExam === 'function') startExam(e.id);
          },
        });
      }
    }

    // 2. Content Hub (8 modules = 510 files)
    const chapterSources = [
      { key: 'physics20', pfx: 'p20', label: 'ฟิสิกส์ 20 บท', arr: typeof PHYSICS_20_CHAPTERS !== 'undefined' ? PHYSICS_20_CHAPTERS : [] },
      { key: 'biology25', pfx: 'b25', label: 'ชีววิทยา 25 บท', arr: typeof BIOLOGY_25_CHAPTERS !== 'undefined' ? BIOLOGY_25_CHAPTERS : [] },
      { key: 'chemistry14', pfx: 'c14', label: 'เคมี 14 บท', arr: typeof CHEMISTRY_14_CHAPTERS !== 'undefined' ? CHEMISTRY_14_CHAPTERS : [] },
      { key: 'math15', pfx: 'm15', label: 'คณิตศาสตร์ 15 บท', arr: typeof MATH_15_CHAPTERS !== 'undefined' ? MATH_15_CHAPTERS : [] },
      { key: 'english10', pfx: 'e10', label: 'ภาษาอังกฤษ 10 บท', arr: typeof ENGLISH_10_CHAPTERS !== 'undefined' ? ENGLISH_10_CHAPTERS : [] },
      { key: 'thai6', pfx: 'th6', label: 'ภาษาไทย 6 บท', arr: typeof THAI_6_CHAPTERS !== 'undefined' ? THAI_6_CHAPTERS : [] },
      { key: 'social5', pfx: 'so5', label: 'สังคมศึกษา 5 บท', arr: typeof SOCIAL_5_CHAPTERS !== 'undefined' ? SOCIAL_5_CHAPTERS : [] },
      { key: 'otherCore6', pfx: 'oc6', label: 'TGAT/TPAT3/คอมฯ/ดารา', arr: typeof OTHER_CORE_6_CHAPTERS !== 'undefined' ? OTHER_CORE_6_CHAPTERS : [] },
    ];
    for (const src of chapterSources) {
      for (const ch of src.arr) {
        for (const kind of ['summaries', 'exams']) {
          const isExam = kind === 'exams';
          const shortKind = isExam ? 'exam' : 'summary';
          for (const f of (ch[kind] || [])) {
            const statId = `${src.pfx}_${ch.ch}_${shortKind}_${f.fileName}`;
            items.push({
              type: 'content',
              typeLabel: isExam ? 'ข้อสอบรายบท' : 'สรุปเนื้อหา',
              id: statId,
              title: f.title,
              sub: `${src.label} • ${ch.title}`,
              tagInfo: { title: f.title, book: ch.book, source: f.source, grade: ch.grade, kind: shortKind, fileName: f.fileName },
              open: () => {
                closeUniversalSearch();
                if (f.isHtml && f.relPath) {
                  if (window.ExamStats) window.ExamStats.recordView(statId);
                  window.open(encodeURI(`./content/${f.relPath}`), '_blank', 'noopener');
                } else if (typeof openPhysics20PdfDirect === 'function') {
                  openPhysics20PdfDirect(ch, shortKind, f, src.pfx);
                } else if (typeof switchView === 'function' && typeof setCatalogMode === 'function') {
                  switchView('landing');
                  setCatalogMode(src.key);
                }
              },
            });
          }
        }
      }
    }

    // 3. TCAS Vault
    if (typeof TCAS_VAULT_FILES !== 'undefined' && Array.isArray(TCAS_VAULT_FILES)) {
      for (const f of TCAS_VAULT_FILES) {
        items.push({
          type: 'archive',
          typeLabel: 'TCAS Vault',
          id: f.id,
          title: f.title,
          sub: f.catLabel || 'คลัง TCAS',
          tagInfo: { title: f.title, catLabel: f.catLabel, kind: f.kind, fileName: f.assetName },
          open: () => {
            closeUniversalSearch();
            if (typeof openTcasVaultPdf === 'function') openTcasVaultPdf(f.id);
          },
        });
      }
    }

    // 4. Main Archive (3,505 PDFs)
    if (typeof ensureArchiveUnpacked === 'function') {
      const rawAll = ensureArchiveUnpacked();
      for (const a of rawAll) {
        items.push({
          type: 'archive',
          typeLabel: 'คลัง PDF',
          id: a.id,
          title: a.title,
          sub: `${a.catShort || ''} ${a.subFolder || ''}`.trim(),
          tagInfo: { title: a.title, catShort: a.catShort, topCat: a.topCat, subFolder: a.subFolder, fileName: a.fileName },
          open: () => {
            closeUniversalSearch();
            if (typeof openRealPdfModal === 'function') openRealPdfModal(a);
          },
        });
      }
    }

    stateUI.cachedIndex = items;
    return items;
  }

  function getDynamicItems() {
    const dyn = [];
    // Media Hub (Clips & Live)
    try {
      const raw = localStorage.getItem('punplook_media_hub_v1');
      const mh = raw ? JSON.parse(raw) : null;
      if (mh) {
        for (const c of (mh.clips || [])) {
          dyn.push({
            type: 'media',
            typeLabel: 'คลิปสั้นสอน',
            id: c.id,
            title: c.title,
            sub: `คลิป • ${c.subject}`,
            tagInfo: { title: c.title, subject: c.subject, difficulty: c.difficulty, grade: c.grade },
            open: () => {
              closeUniversalSearch();
              if (typeof openMediaHubModal === 'function') openMediaHubModal('clips');
            },
          });
        }
        for (const l of (mh.lives || [])) {
          dyn.push({
            type: 'media',
            typeLabel: l.isLive ? '🔴 LIVE' : 'ห้อง Live',
            id: l.id,
            title: l.title,
            sub: `Live • ${l.subject}`,
            tagInfo: { title: l.title, subject: l.subject, difficulty: l.difficulty, grade: l.grade },
            open: () => {
              closeUniversalSearch();
              if (typeof openMediaHubModal === 'function') openMediaHubModal('live');
            },
          });
        }
      }
    } catch { /* ignore */ }

    // Private DM & Group Chat rooms
    try {
      const raw = localStorage.getItem('punplook_chat_rooms_v1');
      const cr = raw ? JSON.parse(raw) : null;
      if (cr) {
        for (const r of (cr.dmRooms || [])) {
          dyn.push({
            type: 'chat',
            typeLabel: 'แชทส่วนตัว',
            id: r.id,
            title: r.name,
            sub: `DM • รหัส ${r.inviteCode}`,
            tagInfo: null,
            open: () => {
              closeUniversalSearch();
              document.getElementById('chatFabBtn')?.click();
              if (window.ChatRooms) window.ChatRooms.setMode('dm');
            },
          });
        }
        for (const r of (cr.groupRooms || [])) {
          dyn.push({
            type: 'chat',
            typeLabel: 'กลุ่มติว',
            id: r.id,
            title: r.name,
            sub: `${r.subject || 'กลุ่มติว'} • รหัส ${r.inviteCode}`,
            tagInfo: null,
            open: () => {
              closeUniversalSearch();
              document.getElementById('chatFabBtn')?.click();
              if (window.ChatRooms) window.ChatRooms.setMode('group');
            },
          });
        }
      }
    } catch { /* ignore */ }

    return dyn;
  }

  let currentResults = [];

  function renderResults() {
    const listEl = document.getElementById('usResultsList');
    const countEl = document.getElementById('usResultCount');
    if (!listEl) return;

    const all = [...getDynamicItems(), ...buildStaticIndex()];
    const q = (stateUI.query || '').trim().toLowerCase();

    const filtered = all.filter((item) => {
      if (stateUI.filter !== 'all' && item.type !== stateUI.filter) return false;
      if (!q) return item.type === 'media' || item.type === 'chat' || item.type === 'mock' || item.type === 'content';
      return item.title.toLowerCase().includes(q) || (item.sub || '').toLowerCase().includes(q) || item.typeLabel.toLowerCase().includes(q);
    });

    currentResults = filtered.slice(0, 40);
    if (countEl) {
      countEl.textContent = q
        ? `พบ ${filtered.length.toLocaleString()} รายการ${filtered.length > 40 ? ' (แสดง 40 รายการแรก)' : ''}`
        : `พร้อมค้นหาทั้งหมด ${all.length.toLocaleString()} รายการ (เนื้อหา • ข้อสอบ • คลิป • แชท)`;
    }

    if (!currentResults.length) {
      listEl.innerHTML = `
        <div class="py-12 text-center text-slate-400 space-y-1">
          <p class="text-2xl">🔍</p>
          <p class="font-heading text-sm font-medium text-slate-600">ไม่พบรายการที่ตรงกับ "${esc(stateUI.query)}"</p>
          <p class="text-xs">ลองพิมพ์คำสั้นลง เช่น ฟิสิกส์, A-Level, TGAT, พันธุศาสตร์ หรือชื่อกลุ่ม</p>
        </div>
      `;
      return;
    }

    listEl.innerHTML = currentResults.map((item, idx) => `
      <button type="button" data-us-idx="${idx}"
        class="w-full text-left px-3.5 py-2.5 rounded-xl border border-transparent hover:border-[#681F7A]/30 hover:bg-[#F3ECFA]/50 transition cursor-pointer flex items-start justify-between gap-3">
        <div class="min-w-0 flex-1 space-y-1">
          <div class="flex items-center gap-2 min-w-0">
            <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 font-heading text-[10px] font-semibold shrink-0">${esc(item.typeLabel)}</span>
            <p class="font-heading text-sm font-medium text-ink truncate">${esc(item.title)}</p>
          </div>
          ${item.sub ? `<p class="text-xs text-slate-500 truncate">${esc(item.sub)}</p>` : ''}
          ${item.tagInfo && window.ItemTags ? `<div class="flex flex-wrap gap-1 pt-0.5">${window.ItemTags.renderHtml(item.tagInfo, true)}${window.ExamStats && item.id && item.type !== 'chat' ? window.ExamStats.renderBadgesHtml(item.id, true) : ''}</div>` : ''}
        </div>
        <span class="text-xs text-slate-400 shrink-0 pt-1">เปิด ↵</span>
      </button>
    `).join('');
  }

  function openUniversalSearch(initialQuery = '') {
    const modal = document.getElementById('universalSearchModal');
    const inp = document.getElementById('usSearchInput');
    if (!modal) return;
    if (typeof initialQuery === 'string' && initialQuery) {
      stateUI.query = initialQuery;
      if (inp) inp.value = initialQuery;
    }
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    renderResults();
    setTimeout(() => inp?.focus(), 40);
  }

  function closeUniversalSearch() {
    const modal = document.getElementById('universalSearchModal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function initUniversalSearch() {
    document.getElementById('navUniversalSearchBtn')?.addEventListener('click', () => openUniversalSearch());
    document.getElementById('mobileUniversalSearchBtn')?.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.add('hidden');
      openUniversalSearch();
    });
    document.getElementById('closeUniversalSearchBtn')?.addEventListener('click', closeUniversalSearch);
    document.getElementById('universalSearchModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'universalSearchModal') closeUniversalSearch();
    });

    document.getElementById('usSearchInput')?.addEventListener('input', (e) => {
      stateUI.query = e.target.value || '';
      renderResults();
    });

    document.querySelectorAll('.js-us-filter').forEach((btn) => {
      btn.addEventListener('click', () => {
        stateUI.filter = btn.dataset.usFilter || 'all';
        document.querySelectorAll('.js-us-filter').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderResults();
      });
    });

    document.getElementById('usResultsList')?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-us-idx]');
      if (!btn) return;
      const item = currentResults[Number(btn.dataset.usIdx)];
      if (item && typeof item.open === 'function') item.open();
    });

    // Global shortcut: Ctrl+K / Cmd+K opens Universal Search; Esc closes
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openUniversalSearch();
      } else if (e.key === 'Escape') {
        const modal = document.getElementById('universalSearchModal');
        if (modal && !modal.classList.contains('hidden')) closeUniversalSearch();
      }
    });
  }

  window.openUniversalSearch = openUniversalSearch;
  window.closeUniversalSearch = closeUniversalSearch;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUniversalSearch);
  } else {
    initUniversalSearch();
  }
})();
