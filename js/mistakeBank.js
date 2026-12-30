/**
 * PunPlookLoma (ปันปลูกโลมา) — Mistake Bank (คลังข้อที่เคยทำผิด)
 *
 * - บันทึกข้อที่ตอบผิดอัตโนมัติหลังส่งข้อสอบ (users/{uid}/wrong_questions/{questionUniqueId})
 * - แท็บ "ข้อที่เคยผิด" ในหน้าโปรไฟล์: กรองตามวิชา / สถานะ, ลองทำซ้ำรายข้อ, ดูเฉลยแบบพับเก็บได้
 * - โหมด "ซ้อมข้อที่เคยผิด" รวมทุกข้อที่ยังไม่ผ่าน (ตามตัวกรอง) ไปเล่นในห้องสอบเดิม
 * - ตอบถูกเมื่อไหร่ → isMastered: true ย้ายไปอยู่ในกลุ่ม "แก้ตัวสำเร็จแล้ว"
 */

const MISTAKE_CORE_SUBJECTS = ['คณิตศาสตร์', 'ฟิสิกส์', 'เคมี', 'ชีววิทยา', 'คอมพิวเตอร์', 'ภาษาอังกฤษ'];
const MISTAKE_PRACTICE_EXAM_ID = 'mistake_practice';

const mistakeState = {
  items: [],
  subjectFilter: 'all',
  statusFilter: 'review', // 'review' | 'mastered'
  retryOpen: new Set(), // การ์ดที่เปิดตัวเลือกให้ลองตอบใหม่
  revealOpen: new Set(), // การ์ดที่เปิดดูเฉลย
  feedback: {}, // { [id]: { type: 'correct' | 'wrong', index } }
};

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------
async function loadMistakeBank() {
  mistakeState.items = await PunPlookFirebase.fetchWrongQuestions();
  updateMistakeBadge();
  renderMistakeBankPanel();
}

function clearMistakeBank() {
  mistakeState.items = [];
  mistakeState.retryOpen.clear();
  mistakeState.revealOpen.clear();
  mistakeState.feedback = {};
  updateMistakeBadge();
}

function getUnmasteredMistakeCount() {
  return mistakeState.items.filter((m) => !m.isMastered).length;
}

function getFilteredMistakes(status = mistakeState.statusFilter) {
  return mistakeState.items.filter((m) => {
    const matchStatus = status === 'mastered' ? m.isMastered : !m.isMastered;
    const matchSubject = mistakeState.subjectFilter === 'all' || m.subject === mistakeState.subjectFilter;
    return matchStatus && matchSubject;
  });
}

/** เรียกหลังส่งข้อสอบปกติ: เก็บทุกข้อที่ "ตอบแล้วแต่ผิด" (ข้อที่เว้นว่างไม่นับ) */
async function logExamMistakes(exam, questions, answers) {
  const records = [];
  questions.forEach((q, idx) => {
    const picked = answers[q.id];
    if (picked && picked !== q.correctKey) {
      records.push(buildWrongQuestionRecord(exam, q, idx + 1, picked));
    }
  });
  if (!records.length) return 0;

  await PunPlookFirebase.logWrongQuestions(records);
  await loadMistakeBank();
  return records.length;
}

/** แปลงข้อมูลข้อที่เคยผิดกลับเป็นรูปแบบโจทย์ของห้องสอบ */
function mistakeToQuestion(m) {
  return {
    id: m.questionUniqueId,
    subject: m.subject,
    topic: m.examTitle,
    prompt: m.questionText,
    code: m.code || null,
    choices: m.choices.map((text, i) => ({ key: CHOICE_KEYS[i], text })),
    correctKey: CHOICE_KEYS[m.correctIndex],
    explanation: Array.isArray(m.explanation) ? m.explanation : [String(m.explanation || '')],
    sourceRecord: m,
  };
}

function startMistakePractice() {
  const pool = getFilteredMistakes('review');
  if (!pool.length) {
    showToast('หมวดนี้ไม่มีข้อค้างแล้ว เก่งมาก!', 'success');
    return;
  }

  const subjectLabel = mistakeState.subjectFilter === 'all' ? 'รวมทุกวิชา' : mistakeState.subjectFilter;
  startExamSession(
    {
      id: MISTAKE_PRACTICE_EXAM_ID,
      title: `ซ้อมข้อที่เคยผิด • ${subjectLabel}`,
      subject: 'ซ้อมข้อที่เคยผิด',
      timeLimitMinutes: Math.max(3, pool.length * 2),
      isMistakePractice: true,
    },
    pool.map(mistakeToQuestion)
  );
}

/**
 * ประมวลผลหลังจบโหมดซ้อม: ข้อที่ถูก → mastered, ข้อที่ยังผิด → mistakeCount + 1
 * @returns {{ masteredIds: Set<string>, stillWrong: number }}
 */
async function processMistakePracticeResults(questions, answers) {
  const masteredIds = new Set();
  const stillWrong = [];

  for (const q of questions) {
    const picked = answers[q.id];
    if (!picked) continue;
    if (picked === q.correctKey) {
      masteredIds.add(q.id);
      await PunPlookFirebase.markWrongQuestionMastered(q.id);
    } else {
      stillWrong.push({ ...q.sourceRecord, userLastWrongIndex: CHOICE_KEYS.indexOf(picked) });
    }
  }

  if (stillWrong.length) await PunPlookFirebase.logWrongQuestions(stillWrong);
  await loadMistakeBank();
  return { masteredIds, stillWrong: stillWrong.length };
}

// ---------------------------------------------------------------------------
// Single-question retry (บนการ์ด)
// ---------------------------------------------------------------------------
async function handleMistakeRetry(id, index) {
  const item = mistakeState.items.find((m) => m.questionUniqueId === id);
  if (!item) return;

  if (index === item.correctIndex) {
    mistakeState.feedback[id] = { type: 'correct' };
    mistakeState.retryOpen.delete(id);
    renderMistakeBankPanel();

    if (!item.isMastered) {
      showToast('แก้ตัวสำเร็จ! เข้าใจข้อนี้แล้ว', 'celebrate');
      await PunPlookFirebase.markWrongQuestionMastered(id);
      if (typeof recordPracticeProgress === 'function') {
        await recordPracticeProgress(1);
      }
      // ให้นักเรียนเห็นป้ายแสดงความยินดีสักครู่ ก่อนย้ายไปกลุ่ม "แก้ตัวสำเร็จแล้ว"
      setTimeout(() => {
        item.isMastered = true;
        delete mistakeState.feedback[id];
        updateMistakeBadge();
        renderMistakeBankPanel();
      }, 1800);
    }
    return;
  }

  mistakeState.feedback[id] = { type: 'wrong', index };
  item.userLastWrongIndex = index;
  if (!item.isMastered) {
    item.mistakeCount = Number(item.mistakeCount || 0) + 1;
    PunPlookFirebase.logWrongQuestions([item]);
  }
  renderMistakeBankPanel();
}

// ---------------------------------------------------------------------------
// Rendering
// ---------------------------------------------------------------------------
function updateMistakeBadge() {
  const badge = document.getElementById('profileMistakeCountBadge');
  if (!badge) return;
  const n = getUnmasteredMistakeCount();
  badge.textContent = String(n);
  badge.classList.remove('hidden');
  badge.className = n > 0 ? 'badge bg-rose-50 text-rose-700' : 'badge bg-emerald-50 text-emerald-700';
}

function renderMistakeBankPanel() {
  const list = document.getElementById('mistakeCardsList');
  if (!list) return;

  renderMistakeFilters();

  const items = getFilteredMistakes();
  const reviewPool = getFilteredMistakes('review');

  const practiceBtn = document.getElementById('startMistakePracticeBtn');
  if (practiceBtn) practiceBtn.disabled = reviewPool.length === 0;
  const hint = document.getElementById('mistakePracticeHint');
  if (hint) {
    hint.textContent = reviewPool.length
      ? `รวม ${reviewPool.length} ข้อที่ยังไม่ผ่าน${mistakeState.subjectFilter === 'all' ? '' : `ในวิชา${mistakeState.subjectFilter}`} มาซ้อมรอบเดียวจบ`
      : 'ไม่มีข้อค้างให้ซ้อมในหมวดนี้';
  }

  const emptyEl = document.getElementById('mistakeEmptyState');
  if (!items.length) {
    list.innerHTML = '';
    emptyEl?.classList.remove('hidden');
    const title = document.getElementById('mistakeEmptyTitle');
    const desc = document.getElementById('mistakeEmptyDesc');
    if (mistakeState.items.length === 0) {
      title.textContent = 'ยังไม่มีข้อที่เคยผิดเลย';
      desc.textContent = 'ทำข้อสอบสักชุด ข้อไหนพลาดระบบจะเก็บไว้ให้ที่นี่อัตโนมัติ จะได้กลับมาแก้ตัวทีหลัง';
    } else if (mistakeState.statusFilter === 'review') {
      title.textContent = 'ไม่มีข้อค้างในหมวดนี้แล้ว';
      desc.textContent = 'เคลียร์หมดแล้ว เยี่ยมมาก ลองเปลี่ยนวิชาหรือไปทำข้อสอบชุดใหม่ต่อได้เลย';
    } else {
      title.textContent = 'ยังไม่มีข้อที่แก้ตัวสำเร็จ';
      desc.textContent = 'กด "ลองทำข้อนี้อีกครั้ง" ที่การ์ดข้อที่ยังไม่ผ่าน ตอบถูกเมื่อไหร่จะย้ายมาอยู่ตรงนี้';
    }
    return;
  }

  emptyEl?.classList.add('hidden');
  list.innerHTML = items.map(renderMistakeCard).join('');
}

function renderMistakeFilters() {
  const pills = document.getElementById('mistakeSubjectPills');
  if (pills) {
    const subjects = [...MISTAKE_CORE_SUBJECTS];
    mistakeState.items.forEach((m) => {
      if (m.subject && !subjects.includes(m.subject)) subjects.push(m.subject);
    });

    const countFor = (subj) =>
      mistakeState.items.filter((m) => !m.isMastered && (subj === 'all' || m.subject === subj)).length;

    pills.innerHTML = ['all', ...subjects].map((subj) => {
      const active = mistakeState.subjectFilter === subj;
      const n = countFor(subj);
      return `
        <button type="button" data-mistake-subject="${escapeHtml(subj)}" class="pill ${active ? 'is-active' : ''}">
          ${subj === 'all' ? 'ทั้งหมด' : escapeHtml(subj)}
          ${n ? `<span class="pill-count">${n}</span>` : ''}
        </button>
      `;
    }).join('');
  }

  const reviewCount = getFilteredMistakes('review').length;
  const masteredCount = getFilteredMistakes('mastered').length;
  const reviewEl = document.getElementById('mistakeReviewCount');
  const masteredEl = document.getElementById('mistakeMasteredCount');
  if (reviewEl) reviewEl.textContent = String(reviewCount);
  if (masteredEl) masteredEl.textContent = String(masteredCount);

  document.querySelectorAll('.js-mistake-status').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.mistakeStatus === mistakeState.statusFilter);
  });
}

function renderMistakeCard(m) {
  const id = m.questionUniqueId;
  const fb = mistakeState.feedback[id];
  const retryOpen = mistakeState.retryOpen.has(id);
  const revealOpen = mistakeState.revealOpen.has(id);
  const count = Number(m.mistakeCount || 1);

  const statusBadge = m.isMastered
    ? '<span class="badge bg-emerald-50 text-emerald-700">แก้ตัวสำเร็จแล้ว</span>'
    : `<span class="badge ${count >= 2 ? 'bg-rose-50 text-rose-700' : 'bg-amber-50 text-amber-800'}">เคยผิด ${count} ครั้ง</span>`;

  const codeHtml = m.code
    ? `<pre class="code-block bg-slate-900 text-sky-100 text-sm p-4 rounded-lg overflow-x-auto leading-relaxed">${escapeHtml(m.code)}</pre>`
    : '';

  let feedbackHtml = '';
  if (fb?.type === 'correct') {
    feedbackHtml = `
      <div class="celebrate-badge flex items-center gap-2.5 px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
        <svg class="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>
        <span class="font-heading font-semibold text-sm">แก้ตัวสำเร็จ! เข้าใจข้อนี้แล้ว</span>
      </div>`;
  } else if (fb?.type === 'wrong') {
    feedbackHtml = `
      <div class="px-4 py-3 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 text-sm">
        ข้อ ${CHOICE_KEYS[fb.index]} ยังไม่ใช่นะ ลองคิดอีกรอบ หรือเปิดดูเฉลยด้านล่างก็ได้
      </div>`;
  }

  const retryHtml = retryOpen
    ? `
      <div class="grid sm:grid-cols-2 gap-2" role="group" aria-label="เลือกคำตอบใหม่">
        ${m.choices.map((text, i) => `
          <button type="button" data-action="retry-pick" data-id="${escapeHtml(id)}" data-index="${i}"
            class="choice-option flex items-center gap-3 min-h-[48px] px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white text-left cursor-pointer">
            <span class="w-7 h-7 rounded-md bg-slate-100 text-ink font-heading font-semibold text-sm flex items-center justify-center shrink-0">${CHOICE_KEYS[i]}</span>
            <span class="text-sm text-ink leading-snug">${escapeHtml(text)}</span>
          </button>`).join('')}
      </div>`
    : '';

  const revealHtml = revealOpen
    ? `
      <div class="space-y-3 pt-1">
        <div class="grid sm:grid-cols-2 gap-2 text-sm">
          <div class="px-3.5 py-2.5 rounded-lg bg-rose-50/70 border border-rose-200 text-rose-900">
            <span class="block text-xs text-rose-700 mb-0.5">ที่เคยเลือก</span>
            ${m.userLastWrongIndex >= 0 ? `${CHOICE_KEYS[m.userLastWrongIndex]}. ${escapeHtml(m.choices[m.userLastWrongIndex] ?? '')}` : '-'}
          </div>
          <div class="px-3.5 py-2.5 rounded-lg bg-emerald-50/70 border border-emerald-200 text-emerald-900">
            <span class="block text-xs text-emerald-700 mb-0.5">คำตอบที่ถูก</span>
            ${CHOICE_KEYS[m.correctIndex]}. ${escapeHtml(m.choices[m.correctIndex] ?? '')}
          </div>
        </div>
        <div class="pl-4 border-l-2 border-[#0284C7] space-y-1.5">
          ${(Array.isArray(m.explanation) ? m.explanation : [m.explanation]).map((line) => `<p class="text-sm text-slate-700 leading-relaxed">${escapeHtml(line)}</p>`).join('')}
        </div>
      </div>`
    : '';

  return `
    <article class="card p-5 sm:p-6 space-y-4" data-mistake-card="${escapeHtml(id)}">
      <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span class="badge badge-sky">${escapeHtml(m.subject)}</span>
        <span class="text-xs text-slate-500 truncate max-w-full sm:max-w-[60%]">${escapeHtml(m.examTitle)}</span>
        <span class="sm:ml-auto">${statusBadge}</span>
      </div>

      <p class="text-[15px] sm:text-base text-ink leading-relaxed whitespace-pre-line">${escapeHtml(m.questionText)}</p>
      ${codeHtml}
      ${feedbackHtml}
      ${retryHtml}

      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button type="button" data-action="toggle-retry" data-id="${escapeHtml(id)}" class="btn ${retryOpen ? 'btn-ghost' : 'btn-primary'}">
          ${retryOpen ? 'ปิดตัวเลือก' : m.isMastered ? 'ทบทวนข้อนี้อีกรอบ' : 'ลองทำข้อนี้อีกครั้ง'}
        </button>
        <button type="button" data-action="toggle-reveal" data-id="${escapeHtml(id)}" aria-expanded="${revealOpen}" class="btn btn-quiet">
          <svg class="w-4 h-4 transition-transform duration-150 ${revealOpen ? 'rotate-180' : ''}" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
          ${revealOpen ? 'ซ่อนเฉลย' : 'ดูคำตอบที่เคยเลือก & เฉลยละเอียด'}
        </button>
      </div>
      ${revealHtml}
    </article>
  `;
}

/** ผูก event แบบ delegation ครั้งเดียว (การ์ดถูก render ใหม่บ่อย) */
function initMistakeBankEvents() {
  document.getElementById('mistakeCardsList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const id = btn.dataset.id;

    if (btn.dataset.action === 'toggle-retry') {
      if (mistakeState.retryOpen.has(id)) mistakeState.retryOpen.delete(id);
      else {
        mistakeState.retryOpen.add(id);
        delete mistakeState.feedback[id];
      }
      renderMistakeBankPanel();
    } else if (btn.dataset.action === 'toggle-reveal') {
      if (mistakeState.revealOpen.has(id)) mistakeState.revealOpen.delete(id);
      else mistakeState.revealOpen.add(id);
      renderMistakeBankPanel();
    } else if (btn.dataset.action === 'retry-pick') {
      handleMistakeRetry(id, Number(btn.dataset.index));
    }
  });

  document.getElementById('mistakeSubjectPills')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-mistake-subject]');
    if (!btn) return;
    mistakeState.subjectFilter = btn.dataset.mistakeSubject;
    renderMistakeBankPanel();
  });

  document.querySelectorAll('.js-mistake-status').forEach((btn) => {
    btn.addEventListener('click', () => {
      mistakeState.statusFilter = btn.dataset.mistakeStatus;
      renderMistakeBankPanel();
    });
  });

  document.getElementById('startMistakePracticeBtn')?.addEventListener('click', startMistakePractice);
}
