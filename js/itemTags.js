/* ============================================================================
 * itemTags.js
 * ระบบ Tag มาตรฐาน 3 อย่าง สำหรับข้อสอบและเนื้อหาทุกชิ้น:
 *   1) ความยาก (พื้นฐาน / ปานกลาง / ยาก / โอลิมปิก)
 *   2) วิชา (ฟิสิกส์ / ชีววิทยา / เคมี / คณิตศาสตร์ / ภาษาอังกฤษ / ฯลฯ)
 *   3) ระดับชั้น (ม.1–ม.3 / ม.4 / ม.5 / ม.6 / ม.4–ม.6 / ม.ปลาย / อุดมศึกษา)
 * ============================================================================ */

(function () {
  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function detectDifficulty(text, explicit, kind) {
    const raw = String(explicit || '').trim();
    if (raw) {
      if (/โอลิมปิก|olymp|posn|สอวน/i.test(raw)) return 'โอลิมปิก';
      if (/ยาก|hard|high|ท้าทาย/i.test(raw)) return 'ยาก';
      if (/ง่าย|พื้นฐาน|basic|easy/i.test(raw)) return 'พื้นฐาน';
      if (/ปานกลาง|medium|กลาง/i.test(raw)) return 'ปานกลาง';
    }
    const t = String(text || '').toLowerCase();
    if (/(สอวน|posn|ijso|tpho|tcho|tbo|tmo|imo|ipho|icho|ibo|olympiad|ค่าย\s*[123]|ผู้แทน)/.test(t)) {
      return 'โอลิมปิก';
    }
    if (/(a-level|pat\s*[123]|tpat\s*[13]|bmat|mcat|ucat|ap\b|แข่งขัน|ent|entrance|วิชาสามัญ)/.test(t)) {
      return 'ยาก';
    }
    if (kind === 'summary' || /(สรุป|ใบความรู้|o-net|onet|พื้นฐาน|grammar|บทนำ)/.test(t)) {
      return 'พื้นฐาน';
    }
    return 'ปานกลาง';
  }

  function detectSubject(text, explicit) {
    const raw = String(explicit || '').trim();
    if (raw) return raw;
    const t = String(text || '').toLowerCase();
    if (/(ฟิสิกส์|physics|tpho|ipho)/.test(t)) return 'ฟิสิกส์';
    if (/(ชีว|biology|bio\b|tbo|ibo)/.test(t)) return 'ชีววิทยา';
    if (/(เคมี|chemistry|chem\b|tcho|icho)/.test(t)) return 'เคมี';
    if (/(คณิต|math|tmo|imo|pat1|calculus)/.test(t)) return 'คณิตศาสตร์';
    if (/(อังกฤษ|english|eng\b|ielts|toefl|toeic|cu-tep|tgat1|sat)/.test(t)) return 'ภาษาอังกฤษ';
    if (/(ไทย|thai)/.test(t)) return 'ภาษาไทย';
    if (/(สังคม|social|ประวัติ)/.test(t)) return 'สังคมศึกษา';
    if (/(คอม|com\b|computer|toi\b|programming)/.test(t)) return 'คอมพิวเตอร์';
    if (/(ดาราศาสตร์|astro|tao\b)/.test(t)) return 'ดาราศาสตร์';
    if (/(ภูมิศาสตร์|geo)/.test(t)) return 'ภูมิศาสตร์';
    if (/(tpat3|วิศว)/.test(t)) return 'วิศวกรรม/TPAT3';
    if (/(tpat1|กสพท|bmat|ucat|mcat|แพทย์)/.test(t)) return 'แพทย์/TPAT1';
    if (/(tgat)/.test(t)) return 'ความถนัด/TGAT';
    if (/(วิทย์|science|ijso|pat2)/.test(t)) return 'วิทยาศาสตร์';
    return 'ทั่วไป';
  }

  function detectGrade(text, explicit) {
    const raw = String(explicit || '').trim();
    if (raw) {
      if (raw === 'ม.4' || raw === 'ม.5' || raw === 'ม.6' || raw === 'ม.1' || raw === 'ม.2' || raw === 'ม.3') return raw;
      if (/m4|ม\.?\s*4/i.test(raw) && !/5|6/.test(raw)) return 'ม.4';
      if (/m5|ม\.?\s*5/i.test(raw) && !/4|6/.test(raw)) return 'ม.5';
      if (/m6|ม\.?\s*6/i.test(raw) && !/4|5/.test(raw)) return 'ม.6';
      if (/junior|ม\.?\s*ต้น/i.test(raw)) return 'ม.1–ม.3';
      return raw;
    }
    const t = String(text || '').toLowerCase();
    if (/(ijso|ม\.?\s*ต้น|ม\.?\s*1|ม\.?\s*2|ม\.?\s*3)/.test(t)) return 'ม.1–ม.3';
    if (/(ม\.?\s*4)/.test(t) && !/(ม\.?\s*5|ม\.?\s*6|ม\.?\s*ปลาย)/.test(t)) return 'ม.4';
    if (/(ม\.?\s*5)/.test(t) && !/(ม\.?\s*4|ม\.?\s*6|ม\.?\s*ปลาย)/.test(t)) return 'ม.5';
    if (/(ม\.?\s*6)/.test(t) && !/(ม\.?\s*4|ม\.?\s*5|ม\.?\s*ปลาย)/.test(t)) return 'ม.6';
    if (/(ielts|toefl|toeic|cu-tep|mcat|ucat|bmat|sat|ap\b)/.test(t)) return 'ม.ปลาย / อุดมศึกษา';
    return 'ม.4–ม.6';
  }

  function infer(info = {}) {
    const combined = [
      info.title || '',
      info.catLabel || '',
      info.catShort || '',
      info.subFolder || '',
      info.topCat || '',
      info.book || '',
      info.source || '',
      info.fileName || '',
    ].join(' ');

    return {
      difficulty: detectDifficulty(combined, info.difficulty, info.kind),
      subject: detectSubject(combined, info.subject),
      grade: detectGrade(combined, info.grade),
    };
  }

  function diffClass(level) {
    if (level === 'โอลิมปิก') return 'bg-[#F3ECFA] text-[#681F7A] border-[#681F7A]/25';
    if (level === 'ยาก') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (level === 'พื้นฐาน') return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    return 'bg-amber-50 text-amber-800 border-amber-200';
  }

  function renderHtml(info = {}, compact = true) {
    const tags = infer(info);
    const sz = compact
      ? 'text-[10px] px-1.5 py-0.5'
      : 'text-[11px] px-2 py-0.5';

    return `
      <span class="inline-flex items-center gap-0.5 rounded-full border font-heading font-medium whitespace-nowrap ${diffClass(tags.difficulty)} ${sz}" title="ความยาก: ${esc(tags.difficulty)}">⚡ ${esc(tags.difficulty)}</span>
      <span class="inline-flex items-center gap-0.5 rounded-full border bg-sky-50 text-sky-700 border-sky-200/80 font-heading font-medium whitespace-nowrap ${sz}" title="วิชา: ${esc(tags.subject)}">📚 ${esc(tags.subject)}</span>
      <span class="inline-flex items-center gap-0.5 rounded-full border bg-slate-100 text-slate-700 border-slate-200/90 font-heading font-medium whitespace-nowrap ${sz}" title="ระดับชั้น: ${esc(tags.grade)}">🎓 ${esc(tags.grade)}</span>
    `.trim();
  }

  window.ItemTags = {
    infer,
    renderHtml,
    diffClass,
  };
})();
