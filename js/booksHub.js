/* ============================================================================
 * booksHub.js
 * ฟังก์ชันคลังหนังสือเรียนและตำราฉบับเต็ม (Full-Page Official Free Textbooks)
 * รวมเฉพาะหนังสือความรู้และตำราที่ปกติมีฉบับพิมพ์ขายราคาแพง
 * แต่องค์กร/มหาวิทยาลัยผู้จัดทำเปิดแจกฟรีครบทุกหน้าอย่างถูกลิขสิทธิ์ (CC-BY / Open Access)
 * ============================================================================ */

(function () {
  const OFFICIAL_FREE_BOOKS = [
    // PHYSICS
    {
      id: 'book_os_uni_phys_1',
      title: 'University Physics Volume 1 (กลศาสตร์ เสียง คลื่น)',
      publisher: 'OpenStax — Rice University',
      subject: 'ฟิสิกส์',
      difficulty: 'ยาก',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '960+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ตำราฟิสิกส์ระดับมหาวิทยาลัยฉบับเต็ม เทียบเท่าเล่มพิมพ์ราคา ~\$150–\$250 อ่านและดาวน์โหลด PDF ฟรีครบทุกบท',
      url: 'https://openstax.org/details/books/university-physics-volume-1',
    },
    {
      id: 'book_os_uni_phys_2',
      title: 'University Physics Volume 2 (เทอร์โมไดนามิกส์ ไฟฟ้า แม่เหล็ก)',
      publisher: 'OpenStax — Rice University',
      subject: 'ฟิสิกส์',
      difficulty: 'ยาก',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '820+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ครบทุกหัวข้อไฟฟ้า-แม่เหล็ก กฎของเกาส์ แมกซ์เวลล์ และอุณหพลศาสตร์ พร้อมโจทย์ฝึกหัดครบเล่ม',
      url: 'https://openstax.org/details/books/university-physics-volume-2',
    },
    {
      id: 'book_os_uni_phys_3',
      title: 'University Physics Volume 3 (ทัศนศาสตร์ ฟิสิกส์แผนใหม่)',
      publisher: 'OpenStax — Rice University',
      subject: 'ฟิสิกส์',
      difficulty: 'โอลิมปิก',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '600+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ครอบคลุมการแทรกสอด การเลี้ยวเบน สัมพัทธภาพพิเศษ กลศาสตร์ควอนตัม ฟิสิกส์นิวเคลียร์ และอนุภาค',
      url: 'https://openstax.org/details/books/university-physics-volume-3',
    },
    {
      id: 'book_os_college_phys_2e',
      title: 'College Physics 2e (Algebra-based ครบทุกบท ม.ปลาย/AP)',
      publisher: 'OpenStax — Rice University',
      subject: 'ฟิสิกส์',
      difficulty: 'ปานกลาง',
      grade: 'ม.4–ม.6',
      pages: '1,400+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'เหมาะมากสำหรับเตรียม A-Level, AP Physics 1/2 และ สอวน. ค่าย 1 ใช้คณิตศาสตร์ไม่เน้นแคลคูลัส',
      url: 'https://openstax.org/details/books/college-physics-2e',
    },

    // CHEMISTRY
    {
      id: 'book_os_chem_2e',
      title: 'Chemistry 2e (ตำราเคมีทั่วไปฉบับสมบูรณ์)',
      publisher: 'OpenStax — Rice University',
      subject: 'เคมี',
      difficulty: 'ยาก',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '1,200+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ครบตั้งแต่โครงสร้างอะตอม พันธะเคมี ปริมาณสาร สมดุล กรด-เบส ไฟฟ้าเคมี จนถึงเคมีอินทรีย์และนิวเคลียร์',
      url: 'https://openstax.org/details/books/chemistry-2e',
    },

    // BIOLOGY
    {
      id: 'book_os_bio_2e',
      title: 'Biology 2e (ตำราชีววิทยาฉบับสมบูรณ์ — แนวเดียวกับ Campbell)',
      publisher: 'OpenStax — Rice University',
      subject: 'ชีววิทยา',
      difficulty: 'ยาก',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '1,450+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ตำราชีววิทยาภาพสีครบทุกบท ตั้งแต่เซลล์ พันธุศาสตร์ สรีรวิทยาพืช-สัตว์ วิวัฒนาการ จนถึงนิเวศวิทยา (เหมาะ สอวน./A-Level)',
      url: 'https://openstax.org/details/books/biology-2e',
    },

    // MATHEMATICS
    {
      id: 'book_os_precalc_2e',
      title: 'Precalculus 2e (ฟังก์ชัน ตรีโกณมิติ ลอการิทึม เวกเตอร์ เมทริกซ์)',
      publisher: 'OpenStax — Rice University',
      subject: 'คณิตศาสตร์',
      difficulty: 'ปานกลาง',
      grade: 'ม.4–ม.6',
      pages: '1,100+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ครอบคลุมเนื้อหาคณิตศาสตร์ ม.ปลายเกือบทั้งหมด พร้อมตัวอย่างวิธีทำละเอียดและแบบฝึกหัดท้ายบทครบทุกข้อ',
      url: 'https://openstax.org/details/books/precalculus-2e',
    },
    {
      id: 'book_os_calc_1',
      title: 'Calculus Volume 1 (ลิมิต อนุพันธ์ และการอินทิเกรต)',
      publisher: 'OpenStax — Rice University',
      subject: 'คณิตศาสตร์',
      difficulty: 'ยาก',
      grade: 'ม.6 / อุดมศึกษา',
      pages: '880+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ตำราแคลคูลัส 1 ครบเล่ม เหมาะเตรียม A-Level คณิต 1, AP Calculus AB/BC และปูพื้นฐานเข้ามหาวิทยาลัย',
      url: 'https://openstax.org/details/books/calculus-volume-1',
    },
    {
      id: 'book_os_calc_2',
      title: 'Calculus Volume 2 (เทคนิคอินทิเกรต อนุกรมอนันต์ พิกัดเชิงขั้ว)',
      publisher: 'OpenStax — Rice University',
      subject: 'คณิตศาสตร์',
      difficulty: 'ยาก',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '770+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'เนื้อหาแคลคูลัส 2 ครบทุกหน้า พร้อมเฉลยโจทย์เลขคี่ท้ายเล่ม',
      url: 'https://openstax.org/details/books/calculus-volume-2',
    },
    {
      id: 'book_os_calc_3',
      title: 'Calculus Volume 3 (แคลคูลัสหลายตัวแปรและเวกเตอร์)',
      publisher: 'OpenStax — Rice University',
      subject: 'คณิตศาสตร์',
      difficulty: 'โอลิมปิก',
      grade: 'อุดมศึกษา / โอลิมปิก',
      pages: '820+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'ครบทุกหัวข้อฟังก์ชันหลายตัวแปร อินทิกรัลตามเส้น/ผิว และทฤษฎีของสโตกส์-เกาส์',
      url: 'https://openstax.org/details/books/calculus-volume-3',
    },
    {
      id: 'book_os_stats_2e',
      title: 'Introductory Statistics 2e (สถิติและความน่าจะเป็นฉบับเต็ม)',
      publisher: 'OpenStax — Rice University',
      subject: 'คณิตศาสตร์',
      difficulty: 'ปานกลาง',
      grade: 'ม.4–ม.6',
      pages: '920+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'สถิติพรรณนา การแจกแจงปกติ ความน่าจะเป็น และการทดสอบสมมติฐานครบเล่ม',
      url: 'https://openstax.org/details/books/introductory-statistics-2e',
    },

    // ENGLISH
    {
      id: 'book_os_writing_guide',
      title: 'Writing Guide with Handbook (คู่มือการเขียน & Grammar ฉบับเต็ม)',
      publisher: 'OpenStax — Rice University',
      subject: 'ภาษาอังกฤษ',
      difficulty: 'ปานกลาง',
      grade: 'ม.ปลาย / อุดมศึกษา',
      pages: '780+ หน้า (ครบเล่ม)',
      license: 'CC-BY 4.0 ฟรีถูกลิขสิทธิ์',
      desc: 'คู่มือ Grammar, การเขียนเรียงความ, การอ่านวิเคราะห์ และการเรียบเรียงประโยคภาษาอังกฤษเชิงวิชาการครบเล่ม',
      url: 'https://openstax.org/details/books/writing-guide',
    },

    // OPEN PORTALS
    {
      id: 'book_portal_siyavula',
      title: 'Siyavula Open Textbooks (คลังหนังสือคณิต-ฟิสิกส์-เคมี ม.4–ม.6 ฟรี)',
      publisher: 'Siyavula Education',
      subject: 'คลังหนังสือรวม',
      difficulty: 'พื้นฐาน',
      grade: 'ม.4–ม.6',
      pages: 'ดาวน์โหลด PDF ฟรีทั้งชุด',
      license: 'CC-BY ฟรีถูกลิขสิทธิ์',
      desc: 'รวมหนังสือเรียน Mathematics และ Physical Sciences (Physics + Chemistry) ฉบับเต็มพร้อมแบบฝึกหัดและเฉลย',
      url: 'https://www.siyavula.com/read',
    },
  ];

  const ui = {
    subject: 'all',
    query: '',
  };

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderBooksHub() {
    const grid = document.getElementById('bhBooksGrid');
    const countEl = document.getElementById('bhBooksCount');
    if (!grid) return;

    document.querySelectorAll('.js-bh-subj').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.bhSubj === ui.subject);
    });

    const q = (ui.query || '').trim().toLowerCase();
    const filtered = OFFICIAL_FREE_BOOKS.filter((b) => {
      if (ui.subject !== 'all' && b.subject !== ui.subject) return false;
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q) || b.publisher.toLowerCase().includes(q) || b.subject.toLowerCase().includes(q);
    });

    if (countEl) countEl.textContent = `พบ ${filtered.length} เล่ม / คลัง (ครบทุกหน้า ฟรีถูกลิขสิทธิ์ 100%)`;

    if (!filtered.length) {
      grid.innerHTML = '<div class="sm:col-span-2 py-12 text-center text-sm text-slate-500">ไม่พบหนังสือที่ตรงกับคำค้นหา</div>';
      return;
    }

    grid.innerHTML = filtered.map((b) => `
      <article class="card p-4 flex flex-col justify-between gap-3">
        <div class="space-y-2">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="badge bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px]">✓ ${esc(b.license)}</span>
            <span class="text-[11px] text-slate-500">${esc(b.pages)}</span>
          </div>
          <h4 class="font-heading text-sm sm:text-[15px] font-semibold text-ink leading-snug">${esc(b.title)}</h4>
          <p class="text-[11px] text-[#681F7A] font-heading font-medium">${esc(b.publisher)}</p>
          <p class="text-xs text-slate-600 leading-relaxed">${esc(b.desc)}</p>
          <div class="flex flex-wrap gap-1 pt-0.5">
            ${window.ItemTags ? window.ItemTags.renderHtml({ title: b.title, subject: b.subject, difficulty: b.difficulty, grade: b.grade }, true) : ''}
            ${window.ExamStats ? window.ExamStats.renderBadgesHtml(b.id, true) : ''}
          </div>
        </div>
        <a href="${esc(b.url)}" target="_blank" rel="noopener" data-bh-open="${esc(b.id)}"
          class="btn btn-primary !min-h-[40px] text-xs w-full">
          เปิดอ่าน / ดาวน์โหลด PDF ครบเล่ม ↗
        </a>
      </article>
    `).join('');
  }

  function openBooksHubModal() {
    const modal = document.getElementById('booksHubModal');
    if (!modal) return;
    modal.classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    renderBooksHub();
  }

  function closeBooksHubModal() {
    const modal = document.getElementById('booksHubModal');
    if (!modal) return;
    modal.classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
  }

  function initBooksHub() {
    document.getElementById('navBooksHubBtn')?.addEventListener('click', openBooksHubModal);
    document.getElementById('mobileBooksHubBtn')?.addEventListener('click', () => {
      document.getElementById('mobileMenu')?.classList.add('hidden');
      openBooksHubModal();
    });
    document.getElementById('closeBooksHubBtn')?.addEventListener('click', closeBooksHubModal);
    document.getElementById('booksHubModal')?.addEventListener('click', (e) => {
      if (e.target.id === 'booksHubModal') closeBooksHubModal();
    });

    document.getElementById('bhSearchInput')?.addEventListener('input', (e) => {
      ui.query = e.target.value || '';
      renderBooksHub();
    });

    document.querySelectorAll('.js-bh-subj').forEach((btn) => {
      btn.addEventListener('click', () => {
        ui.subject = btn.dataset.bhSubj || 'all';
        renderBooksHub();
      });
    });

    document.getElementById('bhBooksGrid')?.addEventListener('click', (e) => {
      const a = e.target.closest('[data-bh-open]');
      if (!a) return;
      if (window.ExamStats) window.ExamStats.recordView(a.dataset.bhOpen);
    });
  }

  window.OFFICIAL_FREE_BOOKS = OFFICIAL_FREE_BOOKS;
  window.openBooksHubModal = openBooksHubModal;
  window.closeBooksHubModal = closeBooksHubModal;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBooksHub);
  } else {
    initBooksHub();
  }
})();
