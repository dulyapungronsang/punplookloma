/**
 * PunPlookLoma (ปันปลูกโลมา) — Smart Active-Recall Formula & Concept Flashcards
 * ระบบแฟลชการ์ดจำสูตรไวและคอนเซปต์สำคัญ ม.ปลาย (รองรับพลิกการ์ด คีย์ลัด Space / 1 / 2 และสะสม Streak)
 */

const FLASHCARD_STORAGE_KEY = 'punplookloma_flashcards_mastered';

const FLASHCARD_DECK = [
  // คณิตศาสตร์
  { id: 'fc_math_1', subjectId: 'math', subject: 'คณิตศาสตร์', front: 'ผลบวกอนุกรมเรขาคณิตอนันต์ (เมื่อ |r| < 1) มีสูตรว่าอย่างไร?', back: 'S∞ = a₁ / (1 - r)\nเมื่อ a₁ คือพจน์แรก และ r คืออัตราส่วนร่วม (ต้องตรวจสอบว่า |r| < 1 เสมอ มิฉะนั้นอนุกรมลู่ออก)' },
  { id: 'fc_math_2', subjectId: 'math', subject: 'คณิตศาสตร์', front: 'ขั้นตอนการหาค่าสูงสุดสัมบูรณ์และต่ำสุดสัมบูรณ์ของ f(x) บนช่วงปิด [a, b] ทำอย่างไร?', back: '1) หาจุดวิกฤตใน (a, b) จาก f\'(x) = 0 หรือ f\'(x) หาค่าไม่ได้\n2) นำค่า x ที่จุดวิกฤต และจุดขอบช่วง x = a, x = b ไปแทนใน f(x)\n3) ค่ามากสุดคือสูงสุดสัมบูรณ์ ค่าน้อยสุดคือต่ำสุดสัมบูรณ์' },
  { id: 'fc_math_3', subjectId: 'math', subject: 'คณิตศาสตร์', front: 'ความแตกต่างระหว่างการเรียงสับเปลี่ยน P(n, r) และการจัดหมู่ C(n, r) คืออะไร?', back: '• P(n, r) = n! / (n - r)! → ลำดับมีความสำคัญ (เช่น จัดคนยืนเรียงแถว)\n• C(n, r) = n! / [r!(n - r)!] → ลำดับไม่มีความสำคัญ (เช่น เลือกตัวแทนเข้าทีม)' },
  { id: 'fc_math_4', subjectId: 'math', subject: 'คณิตศาสตร์', front: 'สมบัติลอการิทึมเปลี่ยนฐาน log_b(a) และ log(x·y) คืออะไร?', back: '• log_b(a) = log(a) / log(b) (เมื่อ b > 0, b ≠ 1, a > 0)\n• log_b(x·y) = log_b(x) + log_b(y)\n• log_b(xⁿ) = n · log_b(x)' },

  // ฟิสิกส์
  { id: 'fc_phys_1', subjectId: 'physics', subject: 'ฟิสิกส์', front: 'ทฤษฎีบทงานและพลังงานจลน์ (Work–Energy Theorem) กล่าวว่าอย่างไร?', back: 'W_net = ΔE_k = ½mv² - ½mu²\nงานของแรงลัพธ์ที่กระทำต่อวัตถุมีค่าเท่ากับพลังงานจลน์ที่เปลี่ยนไปของวัตถุนั้น' },
  { id: 'fc_phys_2', subjectId: 'physics', subject: 'ฟิสิกส์', front: 'พลังงานสะสมในตัวเก็บประจุ (Capacitor) คำนวณได้จากสูตรใดบ้าง?', back: 'U = ½QV = ½CV² = Q² / (2C)\nโดย Q = CV (Q คือประจุไฟฟ้า หน่วยคูลอมบ์, C คือความจุไฟฟ้า หน่วยฟารัด, V คือความต่างศักย์)' },
  { id: 'fc_phys_3', subjectId: 'physics', subject: 'ฟิสิกส์', front: 'การชนแบบยืดหยุ่นสมบูรณ์ vs ไม่ยืดหยุ่น อนุรักษ์ปริมาณใดบ้าง?', back: '• การชนทุกชนิด (เมื่อไม่มีแรงภายนอกลัพธ์): กฎอนุรักษ์โมเมนตัม Σp_ก่อน = Σp_หลัง เป็นจริงเสมอ\n• ชนยืดหยุ่นสมบูรณ์: อนุรักษ์ทั้งโมเมนตัมและพลังงานจลน์ (u₁ - u₂ = v₂ - v₁)' },
  { id: 'fc_phys_4', subjectId: 'physics', subject: 'ฟิสิกส์', front: 'ความต้านทานรวมของการต่อขนาน 2 ตัว (R₁ และ R₂) คิดลัดอย่างไร?', back: 'R_รวม = (R₁ × R₂) / (R₁ + R₂)\nและกระแสไฟฟ้าจะแบ่งไหลแปรผกผันกับความต้านทานในแต่ละกิ่ง (กิ่งความต้านทานน้อย กระแสไหลมาก)' },

  // เคมี
  { id: 'fc_chem_1', subjectId: 'chemistry', subject: 'เคมี', front: 'ความสัมพันธ์ของจำนวนโมล (n) กับมวล จำนวนอนุภาค และปริมาตรแก๊สที่ STP คืออะไร?', back: 'n = g / MW = N / (6.02 × 10²³) = V_STP (ลิตร) / 22.4\n(ที่ STP: อุณหภูมิ 0°C หรือ 273.15 K และความดัน 1 atm)' },
  { id: 'fc_chem_2', subjectId: 'chemistry', subject: 'เคมี', front: 'สูตรคำนวณการเจือจางสารละลาย และการผสมสารละลายชนิดเดียวกันคืออะไร?', back: '• เจือจางด้วยน้ำ: M₁V₁ = M₂V₂\n• ผสมสารละลายชนิดเดียวกัน: M_รวม × V_รวม = M₁V₁ + M₂V₂' },
  { id: 'fc_chem_3', subjectId: 'chemistry', subject: 'เคมี', front: 'ปฏิกิริยาเอสเทอริฟิเคชัน (Esterification) ใช้สารตั้งต้นใดและได้ผลิตภัณฑ์ใด?', back: 'กรดคาร์บอกซิลิก (R-COOH) + แอลกอฮอล์ (R\'-OH) ⇌ เอสเทอร์ (R-COO-R\') + น้ำ (H₂O)\nเร่งปฏิกิริยาด้วย H₂SO₄ เข้มข้นและให้ความร้อน ได้สารกลิ่นหอมผลไม้' },

  // ชีววิทยา
  { id: 'fc_bio_1', subjectId: 'biology', subject: 'ชีววิทยา', front: 'ปฏิกิริยาแสง (Light Reaction) และวัฏจักรคัลวิน (Calvin Cycle) เกิดที่ส่วนใดของคลอโรพลาสต์?', back: '• Light Reaction: เกิดที่เยื่อไทลาคอยด์ (Thylakoid membrane) สร้าง ATP, NADPH และปล่อย O₂\n• Calvin Cycle: เกิดที่สโตรมา (Stroma) ใช้เอนไซม์ RuBisCO ตรึง CO₂ สร้างน้ำตาล G3P' },
  { id: 'fc_bio_2', subjectId: 'biology', subject: 'ชีววิทยา', front: 'สมการสมดุลฮาร์ดี-ไวน์เบิร์ก (Hardy–Weinberg Equilibrium) มีสูตรและความหมายอย่างไร?', back: '• ความถี่แอลลีล: p + q = 1\n• ความถี่จีโนไทป์: p² + 2pq + q² = 1\nเมื่อ p² = เด่นพันธุ์แท้ (AA), 2pq = พันธุ์ทาง (Aa), q² = ด้อยพันธุ์แท้ (aa)' },
  { id: 'fc_bio_3', subjectId: 'biology', subject: 'ชีววิทยา', front: 'ทิศทางการสังเคราะห์สาย DNA ใหม่ และการอ่านรหัสบน mRNA เพื่อแปลรหัสโปรตีนเป็นทิศใด?', back: 'ทั้ง DNA Replication (โดย DNA Polymerase), Transcription (สร้าง mRNA) และ Translation (อ่านรหัสบน mRNA) ดำเนินไปในทิศทาง 5\' → 3\' เสมอ' },

  // คอมพิวเตอร์
  { id: 'fc_comp_1', subjectId: 'computer', subject: 'คอมพิวเตอร์', front: 'เรียงลำดับความซับซ้อนเวลา (Big-O) จากทำงานเร็วที่สุดไปช้าที่สุด 6 ลำดับหลัก?', back: 'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)\nตัวอย่าง: Binary Search = O(log n), Merge Sort = O(n log n), Nested Loop 2 ชั้น = O(n²)' },
  { id: 'fc_comp_2', subjectId: 'computer', subject: 'คอมพิวเตอร์', front: 'โครงสร้างข้อมูล Stack กับ Queue ต่างกันอย่างไร และนำไปใช้อะไรในอัลกอริทึมกราฟ?', back: '• Stack (LIFO — เข้าทีหลังออกก่อน): ใช้ใน DFS (Depth-First Search) และ Call Stack ของ Recursion\n• Queue (FIFO — เข้าก่อนออกก่อน): ใช้ใน BFS (Breadth-First Search) หาระยะทางสั้นสุดบนกราฟไม่มีน้ำหนัก' },
  { id: 'fc_comp_3', subjectId: 'computer', subject: 'คอมพิวเตอร์', front: 'องค์ประกอบสำคัญ 2 ข้อที่ฟังก์ชันเวียนเกิด (Recursion) ต้องมีเสมอเพื่อไม่ให้เกิด Stack Overflow คืออะไร?', back: '1) Base Case: เงื่อนไขหยุดที่ไม่เรียกตัวเองซ้ำ\n2) Recursive Step: การเรียกตัวเองด้วยพารามิเตอร์ที่มีขนาดปัญหาเล็กลงและลู่เข้าหา Base Case เสมอ' },

  // ภาษาอังกฤษ
  { id: 'fc_eng_1', subjectId: 'english', subject: 'ภาษาอังกฤษ', front: 'โครงสร้าง If-Clause ทั้ง 4 รูปแบบ (Type 0, 1, 2, 3) ต่างกันอย่างไร?', back: '• Type 0 (ความจริงเสมอ): If + Present Simple, Present Simple\n• Type 1 (เป็นไปได้ในอนาคต): If + Present Simple, will + V.inf\n• Type 2 (ตรงข้ามความจริงปัจจุบัน): If + Past Simple (were), would + V.inf\n• Type 3 (ตรงข้ามความจริงในอดีต): If + had + V.3, would have + V.3' },
  { id: 'fc_eng_2', subjectId: 'english', subject: 'ภาษาอังกฤษ', front: 'การใช้ Although / Even though ต่างจาก Despite / In spite of อย่างไร?', back: 'แปลว่า "ถึงแม้ว่า" เหมือนกัน แต่โครงสร้างต่างกัน:\n• Although / Even though + Clause (S + V)\n• Despite / In spite of + Noun / Pronoun / V-ing (ห้ามตามด้วยประโยคตรง ๆ ยกเว้น Despite the fact that + S + V)' },
  { id: 'fc_eng_3', subjectId: 'english', subject: 'ภาษาอังกฤษ', front: 'กริยากลุ่ม Subjunctive (suggest, recommend, insist, demand, essential) มีโครงสร้างหลัง that อย่างไร?', back: 'S + suggest/insist/It is essential + that + S + (should) + V.inf (ไม่ผันตามประธาน/กาล)\nเช่น The doctor recommended that he take a rest. (ไม่เติม s และไม่ใช้ took)' },

  // สังคมศึกษา & ภาษาไทย
  { id: 'fc_soc_1', subjectId: 'thai_social', subject: 'สังคม & ภาษาไทย', front: 'นโยบายการเงินและนโยบายการคลังเพื่อแก้ปัญหา "เงินเฟ้อ" ต้องทำอย่างไร?', back: '• ธนาคารกลาง (นโยบายการเงินตึงตัว): ขึ้นอัตราดอกเบี้ยนโยบาย, ขายพันธบัตร, เพิ่มเงินสำรอง\n• รัฐบาล (นโยบายการคลังหดตัว): ลดรายจ่ายภาครัฐ, เพิ่มอัตราภาษี เพื่อดึงเงินส่วนเกินออกจากระบบ' },
  { id: 'fc_soc_2', subjectId: 'thai_social', subject: 'สังคม & ภาษาไทย', front: 'นิติกรรมที่เป็น "โมฆะ" กับ "โมฆียะ" ต่างกันอย่างไร?', back: '• โมฆะ: เสียเปล่าตั้งแต่ต้น ไม่มีผลทางกฎหมาย และให้สัตยาบันรับรองภายหลังไม่ได้\n• โมฆียะ: มีผลสมบูรณ์ตามกฎหมายจนกว่าจะถูก "บอกล้าง" (เช่น ผู้เยาว์ทำนิติกรรมโดยไม่ได้รับความยินยอม) และสามารถให้สัตยาบันทำให้สมบูรณ์เด็ดขาดได้' },
  { id: 'fc_soc_3', subjectId: 'thai_social', subject: 'สังคม & ภาษาไทย', front: 'เครื่องมือทางภูมิศาสตร์ RS, GPS และ GIS ทำหน้าที่ต่างกันอย่างไร?', back: '• RS (Remote Sensing): สำรวจข้อมูลจากระยะไกลผ่านดาวเทียม/ภาพถ่ายทางอากาศ\n• GPS: ระบบระบุพิกัดตำแหน่งบนพื้นโลกจากดาวเทียม\n• GIS: ระบบสารสนเทศภูมิศาสตร์ ใช้จัดเก็บ ซ้อนทับชั้นข้อมูล (Overlay) และวิเคราะห์เชิงพื้นที่' },
  { id: 'fc_soc_4', subjectId: 'thai_social', subject: 'สังคม & ภาษาไทย', front: 'ภาพพจน์ในวรรณคดีไทย: อุปมา, อุปลักษณ์ และบุคลาธิษฐาน สังเกตต่างกันอย่างไร?', back: '• อุปมา: เปรียบสิ่งหนึ่งเหมือนอีกสิ่ง (มีคำว่า เหมือน ดุจ ดัง ราว ประหนึ่ง)\n• อุปลักษณ์: เปรียบเป็นสิ่งนั้นเลย (มักมีคำว่า คือ เป็น เช่น ทหารคือรั้วของชาติ)\n• บุคลาธิษฐาน: สมมติสิ่งไม่มีชีวิต/ธรรมชาติให้แสดงกิริยาความรู้สึกเหมือนมนุษย์' },
];

const fcState = {
  booksTab: 'sheets', // 'sheets' | 'flashcards'
  subjectFilter: 'all',
  onlyUnmastered: false,
  currentIndex: 0,
  isFlipped: false,
  masteredSet: new Set(),
  sessionNewlyMastered: 0,
};

function loadFlashcardMastery() {
  try {
    const saved = JSON.parse(localStorage.getItem(FLASHCARD_STORAGE_KEY) || '[]');
    fcState.masteredSet = new Set(Array.isArray(saved) ? saved : []);
  } catch {
    fcState.masteredSet = new Set();
  }
}

function saveFlashcardMastery() {
  try {
    localStorage.setItem(FLASHCARD_STORAGE_KEY, JSON.stringify([...fcState.masteredSet]));
  } catch {
    // ignore
  }
}

function setBooksViewMode(mode) {
  fcState.booksTab = mode === 'flashcards' ? 'flashcards' : 'sheets';
  const isFC = fcState.booksTab === 'flashcards';

  document.getElementById('booksSheetsPanel')?.classList.toggle('hidden', isFC);
  document.getElementById('booksFlashcardsPanel')?.classList.toggle('hidden', !isFC);
  document.getElementById('booksSearchWrap')?.classList.toggle('hidden', isFC);

  document.querySelectorAll('.js-books-mode').forEach((btn) => {
    const active = btn.dataset.booksMode === fcState.booksTab;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  if (isFC) renderFlashcardDeck();
}

function getActiveDeck() {
  return FLASHCARD_DECK.filter((c) => {
    const matchSubj = fcState.subjectFilter === 'all' || c.subjectId === fcState.subjectFilter;
    const matchUnmastered = !fcState.onlyUnmastered || !fcState.masteredSet.has(c.id);
    return matchSubj && matchUnmastered;
  });
}

function renderFlashcardDeck() {
  const stage = document.getElementById('flashcardStage');
  const emptyEl = document.getElementById('flashcardEmptyState');
  const progressText = document.getElementById('flashcardMasteryText');
  const progressBar = document.getElementById('flashcardMasteryBar');
  if (!stage) return;

  const totalInSubject = FLASHCARD_DECK.filter(
    (c) => fcState.subjectFilter === 'all' || c.subjectId === fcState.subjectFilter
  );
  const masteredInSubject = totalInSubject.filter((c) => fcState.masteredSet.has(c.id)).length;
  const pct = totalInSubject.length ? Math.round((masteredInSubject / totalInSubject.length) * 100) : 0;

  if (progressText) {
    progressText.textContent = `จำแม่นแล้ว ${masteredInSubject} / ${totalInSubject.length} ใบ (${pct}%)`;
  }
  if (progressBar) {
    progressBar.style.width = `${pct}%`;
  }

  const deck = getActiveDeck();
  if (!deck.length) {
    stage.classList.add('hidden');
    emptyEl?.classList.remove('hidden');
    return;
  }

  stage.classList.remove('hidden');
  emptyEl?.classList.add('hidden');

  if (fcState.currentIndex >= deck.length) fcState.currentIndex = 0;
  if (fcState.currentIndex < 0) fcState.currentIndex = deck.length - 1;

  const card = deck[fcState.currentIndex];
  const isMastered = fcState.masteredSet.has(card.id);

  document.getElementById('fcPositionBadge').textContent = `ใบที่ ${fcState.currentIndex + 1} / ${deck.length}`;
  document.getElementById('fcSubjectBadge').textContent = card.subject;
  document.getElementById('fcMasteredTag')?.classList.toggle('hidden', !isMastered);
  document.getElementById('fcSideLabel').textContent = fcState.isFlipped ? 'เฉลยสูตร & คำอธิบาย (ด้านหลัง)' : 'คำถามทบทวนความจำ (ด้านหน้า)';
  document.getElementById('fcContentText').textContent = fcState.isFlipped ? card.back : card.front;

  const cardBox = document.getElementById('flashcardInteractiveBox');
  if (cardBox) {
    cardBox.className = fcState.isFlipped
      ? 'card p-6 sm:p-10 min-h-[250px] flex flex-col justify-between bg-[#E0F2FE]/45 border-[#0284C7] cursor-pointer select-none transition-all duration-150'
      : 'card card-lift p-6 sm:p-10 min-h-[250px] flex flex-col justify-between bg-white cursor-pointer select-none transition-all duration-150';
  }
}

function flipActiveFlashcard() {
  fcState.isFlipped = !fcState.isFlipped;
  renderFlashcardDeck();
}

async function rateActiveFlashcard(mastered) {
  const deck = getActiveDeck();
  if (!deck.length) return;
  const card = deck[fcState.currentIndex];

  if (mastered) {
    const wasNew = !fcState.masteredSet.has(card.id);
    fcState.masteredSet.add(card.id);
    saveFlashcardMastery();

    if (wasNew) {
      fcState.sessionNewlyMastered += 1;
      if (fcState.sessionNewlyMastered % 5 === 0 && typeof recordPracticeProgress === 'function' && PunPlookFirebase.getCurrentUser()) {
        await recordPracticeProgress(5);
        showToast('จำสูตรแม่นครบอีก 5 ใบ! บวกความคืบหน้าเป้าหมายรายวัน +5 ข้อ', 'celebrate');
      }
    }
    if (!fcState.onlyUnmastered) {
      fcState.currentIndex = (fcState.currentIndex + 1) % deck.length;
    }
  } else {
    fcState.masteredSet.delete(card.id);
    saveFlashcardMastery();
    fcState.currentIndex = (fcState.currentIndex + 1) % deck.length;
  }

  fcState.isFlipped = false;
  renderFlashcardDeck();
}

function initFlashcardsEvents() {
  loadFlashcardMastery();

  document.querySelectorAll('.js-books-mode').forEach((btn) => {
    btn.addEventListener('click', () => setBooksViewMode(btn.dataset.booksMode));
  });

  document.getElementById('flashcardInteractiveBox')?.addEventListener('click', flipActiveFlashcard);
  document.getElementById('fcFlipBtn')?.addEventListener('click', flipActiveFlashcard);
  document.getElementById('fcPrevBtn')?.addEventListener('click', () => {
    fcState.currentIndex -= 1;
    fcState.isFlipped = false;
    renderFlashcardDeck();
  });
  document.getElementById('fcNextBtn')?.addEventListener('click', () => {
    fcState.currentIndex += 1;
    fcState.isFlipped = false;
    renderFlashcardDeck();
  });

  document.getElementById('fcRateAgainBtn')?.addEventListener('click', () => rateActiveFlashcard(false));
  document.getElementById('fcRateMasteredBtn')?.addEventListener('click', () => rateActiveFlashcard(true));

  document.getElementById('fcOnlyUnmasteredCheck')?.addEventListener('change', (e) => {
    fcState.onlyUnmastered = e.target.checked;
    fcState.currentIndex = 0;
    fcState.isFlipped = false;
    renderFlashcardDeck();
  });

  document.getElementById('fcResetMasteryBtn')?.addEventListener('click', () => {
    if (fcState.masteredSet.size > 0 && !window.confirm('ต้องการรีเซ็ตความคืบหน้าแฟลชการ์ดทั้งหมดเพื่อเริ่มทบทวนรอบใหม่ใช่หรือไม่?')) {
      return;
    }
    fcState.masteredSet.clear();
    saveFlashcardMastery();
    fcState.onlyUnmastered = false;
    const chk = document.getElementById('fcOnlyUnmasteredCheck');
    if (chk) chk.checked = false;
    fcState.currentIndex = 0;
    fcState.isFlipped = false;
    renderFlashcardDeck();
    showToast('รีเซ็ตสถานะแฟลชการ์ดทั้งหมดเพื่อเริ่มทบทวนรอบใหม่แล้ว', 'info');
  });

  document.getElementById('fcShowAllBtn')?.addEventListener('click', () => {
    fcState.onlyUnmastered = false;
    const chk = document.getElementById('fcOnlyUnmasteredCheck');
    if (chk) chk.checked = false;
    fcState.currentIndex = 0;
    fcState.isFlipped = false;
    renderFlashcardDeck();
  });

  // คีย์ลัดขณะเปิดแท็บแฟลชการ์ดในหน้าสรุป ม.ปลาย (Space พลิกการ์ด, 1 ทวนซ้ำ, 2 จำแม่นแล้ว)
  document.addEventListener('keydown', (e) => {
    if (state.currentView !== 'books' || fcState.booksTab !== 'flashcards' || isAnyModalOpen()) return;
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.code === 'Space') {
      e.preventDefault();
      flipActiveFlashcard();
    } else if (e.key === '1') {
      e.preventDefault();
      rateActiveFlashcard(false);
    } else if (e.key === '2') {
      e.preventDefault();
      rateActiveFlashcard(true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      fcState.currentIndex += 1;
      fcState.isFlipped = false;
      renderFlashcardDeck();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      fcState.currentIndex -= 1;
      fcState.isFlipped = false;
      renderFlashcardDeck();
    }
  });
}
