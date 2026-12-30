/**
 * PunPlookLoma (ปันปลูกโลมา) — Student Leaderboard (กระดานจัดอันดับคนขยัน)
 *
 * อ่าน/เขียนคอลเลกชันสาธารณะ leaderboard/{uid} ผ่าน PunPlookFirebase
 * เก็บเฉพาะข้อมูลที่เปิดเผยได้: ชื่อที่แสดง, ตัวย่อ/รูป, จำนวนข้อ, จำนวนชุด, Streak, ความแม่นยำ
 */

const LEADERBOARD_TABS = {
  solved: { field: 'totalQuestionsSolved', label: 'สายตะลุยโจทย์' },
  streak: { field: 'currentStreak', label: 'สายวินัยต่อเนื่อง' },
};

const lbState = { tab: 'solved', requestId: 0 };

// โทนสีอวตารแบบนุ่ม ๆ เลือกตาม uid ให้แต่ละคนได้สีเดิมทุกครั้ง
const AVATAR_TONES = [
  'bg-sky-100 text-sky-700',
  'bg-amber-100 text-amber-800',
  'bg-emerald-100 text-emerald-700',
  'bg-violet-100 text-violet-700',
  'bg-rose-100 text-rose-700',
  'bg-teal-100 text-teal-700',
];

function avatarToneFor(uid) {
  let hash = 0;
  for (const ch of String(uid)) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return AVATAR_TONES[hash % AVATAR_TONES.length];
}

function renderAvatar(entry, sizeClass = 'w-10 h-10 text-sm') {
  if (entry.photoURL) {
    return `<img src="${escapeHtml(entry.photoURL)}" alt="" class="${sizeClass} rounded-full object-cover shrink-0" />`;
  }
  const initial = entry.avatarInitials || String(entry.displayName || 'น').charAt(0);
  return `<span class="${sizeClass} rounded-full ${avatarToneFor(entry.uid)} font-heading font-semibold flex items-center justify-center shrink-0">${escapeHtml(initial)}</span>`;
}

const FLAME_SVG = '<svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.5c.9 3.3-1.5 5.1-1.5 7.6a2.5 2.5 0 005 0c0-.9-.3-1.7-.7-2.5 2.7 1.4 4.2 3.9 4.2 6.4a7 7 0 01-14 0c0-4.4 3.9-7 7-11.5z"/></svg>';

function streakPill(n) {
  return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#E0F2FE] text-[#0284C7] text-xs font-heading font-semibold whitespace-nowrap">${FLAME_SVG}${formatNumber(n)} วัน</span>`;
}

// ---------------------------------------------------------------------------
// Sync my public entry
// ---------------------------------------------------------------------------

/** คำนวณสถิติสาธารณะจากประวัติการสอบ แล้วอัปเดต leaderboard/{uid} */
async function syncLeaderboardEntry() {
  const user = PunPlookFirebase.getCurrentUser();
  if (!user) return;

  const history = await PunPlookFirebase.fetchExamHistory();
  const totalQuestionsSolved = history.reduce((sum, h) => sum + Number(h.totalQuestions || 0), 0);
  const averageAccuracy = history.length
    ? Math.round(history.reduce((sum, h) => sum + Number(h.percentage || 0), 0) / history.length)
    : 0;

  await PunPlookFirebase.updateLeaderboardEntry({
    displayName: user.displayName,
    avatarInitials: getUserInitial(user),
    photoURL: user.photoURL || '',
    totalQuestionsSolved,
    totalExamsCompleted: history.length,
    currentStreak: getCurrentStreakValue(),
    averageAccuracy,
  });
}

// ---------------------------------------------------------------------------
// View
// ---------------------------------------------------------------------------
async function openLeaderboardView() {
  switchView('leaderboard', 'leaderboard');
  await renderLeaderboard();
}

async function renderLeaderboard() {
  const requestId = ++lbState.requestId;
  const { field } = LEADERBOARD_TABS[lbState.tab];

  document.querySelectorAll('.js-lb-tab').forEach((btn) => {
    const active = btn.dataset.lbTab === lbState.tab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.getElementById('lbLoading')?.classList.remove('hidden');
  document.getElementById('lbContent')?.classList.add('hidden');

  const { entries, me } = await PunPlookFirebase.fetchLeaderboard(field);
  if (requestId !== lbState.requestId) return; // ผู้ใช้สลับแท็บระหว่างโหลด

  document.getElementById('lbLoading')?.classList.add('hidden');
  document.getElementById('lbContent')?.classList.remove('hidden');
  document.getElementById('lbEmpty')?.classList.toggle('hidden', entries.length > 0);

  const myUid = PunPlookFirebase.getCurrentUser()?.uid;
  renderPodium(entries.slice(0, 3), field, myUid);
  renderRankList(entries.slice(3, 20), field, myUid);
  renderMyRankBanner(me);
}

function renderPodium(top3, field, myUid) {
  const el = document.getElementById('lbPodium');
  if (!el) return;

  const styles = [
    { ring: 'border-[#FACC15]', medal: 'bg-[#FACC15] text-[#0F172A]', lift: 'sm:-translate-y-4', order: 'order-2', size: 'w-16 h-16 sm:w-20 sm:h-20 text-xl' },
    { ring: 'border-slate-300', medal: 'bg-slate-200 text-slate-700', lift: '', order: 'order-1', size: 'w-14 h-14 sm:w-16 sm:h-16 text-lg' },
    { ring: 'border-amber-300', medal: 'bg-amber-200 text-amber-900', lift: '', order: 'order-3', size: 'w-14 h-14 sm:w-16 sm:h-16 text-lg' },
  ];

  el.innerHTML = top3.map((e, i) => {
    const s = styles[i];
    const isMe = e.uid === myUid;
    const mainStat = field === 'currentStreak'
      ? `<span class="font-heading text-lg sm:text-xl font-bold text-ink">${formatNumber(e.currentStreak)}</span><span class="text-xs text-slate-500"> วันติด</span>`
      : `<span class="font-heading text-lg sm:text-xl font-bold text-ink">${formatNumber(e.totalQuestionsSolved)}</span><span class="text-xs text-slate-500"> ข้อ</span>`;
    const subStat = field === 'currentStreak'
      ? `<span class="text-xs text-slate-500">${formatNumber(e.totalQuestionsSolved)} ข้อสะสม</span>`
      : streakPill(e.currentStreak);

    return `
      <div class="${s.order} ${s.lift} card ${isMe ? 'ring-2 ring-[#0284C7]/40' : ''} px-2 py-5 sm:p-5 flex flex-col items-center text-center gap-2 transition-all duration-150">
        <div class="relative">
          ${i === 0 ? '<svg class="w-6 h-6 text-[#FACC15] absolute -top-5 left-1/2 -translate-x-1/2" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 8l4.5 3.5L12 5l4.5 6.5L21 8l-2 10H5L3 8z"/></svg>' : ''}
          <div class="rounded-full border-[3px] ${s.ring} p-0.5">${renderAvatar(e, s.size)}</div>
          <span class="absolute -bottom-1 -right-1 w-6 h-6 rounded-full ${s.medal} text-xs font-heading font-bold flex items-center justify-center border-2 border-white">${i + 1}</span>
        </div>
        <p class="font-heading text-sm sm:text-base font-semibold text-ink leading-tight line-clamp-2 mt-1">${escapeHtml(e.displayName)}${isMe ? ' <span class="text-[#0284C7]">(คุณ)</span>' : ''}</p>
        <div>${mainStat}</div>
        <div class="hidden sm:block">${subStat}</div>
      </div>
    `;
  }).join('');
}

function renderRankList(rows, field, myUid) {
  const el = document.getElementById('lbList');
  if (!el) return;

  el.innerHTML = rows.map((e, i) => {
    const rank = i + 4;
    const isMe = e.uid === myUid;
    const value = field === 'currentStreak'
      ? `${formatNumber(e.currentStreak)} วัน`
      : `${formatNumber(e.totalQuestionsSolved)} ข้อ`;

    return `
      <li class="flex items-center gap-3 sm:gap-4 px-4 sm:px-5 py-3 ${isMe ? 'bg-[#E0F2FE]/60' : ''}">
        <span class="w-7 text-center font-heading text-sm font-semibold text-slate-400 shrink-0">${rank}</span>
        ${renderAvatar(e, 'w-9 h-9 text-sm')}
        <div class="min-w-0 flex-1">
          <p class="font-heading text-sm sm:text-[15px] font-medium text-ink truncate">${escapeHtml(e.displayName)}${isMe ? ' <span class="text-[#0284C7]">(คุณ)</span>' : ''}</p>
          <div class="flex items-center gap-2 mt-0.5 sm:hidden">${field === 'currentStreak' ? `<span class="text-xs text-slate-500">${formatNumber(e.totalQuestionsSolved)} ข้อ</span>` : streakPill(e.currentStreak)}</div>
        </div>
        <span class="hidden sm:inline-flex">${field === 'currentStreak' ? `<span class="text-xs text-slate-500">${formatNumber(e.totalQuestionsSolved)} ข้อสะสม</span>` : streakPill(e.currentStreak)}</span>
        <span class="hidden md:inline-flex badge bg-slate-100 text-slate-600">แม่นยำ ${Number(e.averageAccuracy || 0)}%</span>
        <span class="font-heading text-sm sm:text-base font-semibold text-ink w-20 text-right shrink-0">${value}</span>
      </li>
    `;
  }).join('');

  document.getElementById('lbListWrap')?.classList.toggle('hidden', rows.length === 0);
}

function renderMyRankBanner(me) {
  const el = document.getElementById('lbMyRankBanner');
  if (!el) return;
  const user = PunPlookFirebase.getCurrentUser();

  if (!user) {
    el.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="text-sm sm:text-[15px] text-ink leading-relaxed">
          <span class="font-heading font-semibold">อยากเห็นชื่อตัวเองบนกระดานไหม?</span>
          เข้าสู่ระบบแล้วทำข้อสอบสักชุด ระบบจะเริ่มนับแต้มให้ทันที
        </p>
        <button type="button" id="lbLoginBtn" class="btn btn-primary shrink-0">เข้าสู่ระบบ</button>
      </div>`;
    document.getElementById('lbLoginBtn')?.addEventListener('click', () => openAuthModal('login'));
    return;
  }

  if (!me) {
    el.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <p class="text-sm sm:text-[15px] text-ink">ยังไม่มีอันดับ ส่งข้อสอบชุดแรกเพื่อขึ้นกระดานได้เลย</p>
        <button type="button" id="lbGoPracticeBtn" class="btn btn-accent shrink-0">ไปเลือกข้อสอบ</button>
      </div>`;
    document.getElementById('lbGoPracticeBtn')?.addEventListener('click', () => goToExamCatalog());
    return;
  }

  el.innerHTML = `
    <div class="flex items-center gap-3 sm:gap-4">
      ${renderAvatar(me, 'w-11 h-11 text-base')}
      <div class="min-w-0 flex-1">
        <p class="text-xs text-[#0284C7] font-heading font-medium">อันดับของคุณ</p>
        <p class="font-heading text-xl sm:text-2xl font-bold text-ink leading-tight">#${formatNumber(me.rank)}</p>
      </div>
      <div class="text-right space-y-1">
        <p class="font-heading text-sm sm:text-base font-semibold text-ink">${formatNumber(me.totalQuestionsSolved)} ข้อ</p>
        ${streakPill(me.currentStreak)}
      </div>
    </div>`;
}

function initLeaderboardEvents() {
  document.querySelectorAll('.js-lb-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (lbState.tab === btn.dataset.lbTab) return;
      lbState.tab = btn.dataset.lbTab;
      renderLeaderboard();
    });
  });
}
