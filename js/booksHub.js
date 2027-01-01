/* ============================================================================
 * booksHub.js
 * คลังหนังสือเรียนและตำราฉบับเต็มครบ 100 เล่ม (Official Open Textbooks)
 * รวมเฉพาะหนังสือความรู้และตำราที่ปกติมีฉบับพิมพ์ขายราคาแพง
 * แต่ผู้จัดทำ/มหาวิทยาลัยเปิดแจกฟรีครบทุกหน้าอย่างถูกลิขสิทธิ์ (CC-BY 4.0 / Open Access)
 * ============================================================================ */

(function () {
  const OFFICIAL_FREE_BOOKS = [
  {
    "id": "book_os_additive_manufacturing_essentials",
    "title": "Additive Manufacturing Essentials",
    "publisher": "OpenStax — Rice University",
    "subject": "คอมพิวเตอร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Additive Manufacturing Essentials ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/additive-manufacturing-essentials"
  },
  {
    "id": "book_os_algebra_1",
    "title": "Algebra 1",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Algebra 1 ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/algebra-1"
  },
  {
    "id": "book_os_algebra_and_trigonometry",
    "title": "Algebra and Trigonometry",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Algebra and Trigonometry ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/algebra-and-trigonometry"
  },
  {
    "id": "book_os_algebra_and_trigonometry_2e",
    "title": "Algebra and Trigonometry 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Algebra and Trigonometry 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/algebra-and-trigonometry-2e"
  },
  {
    "id": "book_os_american_government",
    "title": "American Government",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา American Government ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/american-government"
  },
  {
    "id": "book_os_american_government_2e",
    "title": "American Government 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา American Government 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/american-government-2e"
  },
  {
    "id": "book_os_american_government_3e",
    "title": "American Government 3e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา American Government 3e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/american-government-3e"
  },
  {
    "id": "book_os_american_government_4e",
    "title": "American Government 4e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา American Government 4e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/american-government-4e"
  },
  {
    "id": "book_os_anatomy_and_physiology",
    "title": "Anatomy and Physiology",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Anatomy and Physiology ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/anatomy-and-physiology"
  },
  {
    "id": "book_os_anatomy_and_physiology_2e",
    "title": "Anatomy and Physiology 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Anatomy and Physiology 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/anatomy-and-physiology-2e"
  },
  {
    "id": "book_os_college_physics_ap_courses",
    "title": "The AP Physics Collection",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา The AP Physics Collection ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-physics-ap-courses"
  },
  {
    "id": "book_os_astronomy",
    "title": "Astronomy",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Astronomy ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/astronomy"
  },
  {
    "id": "book_os_astronomy_2e",
    "title": "Astronomy 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Astronomy 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/astronomy-2e"
  },
  {
    "id": "book_os_biology",
    "title": "Biology",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Biology ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/biology"
  },
  {
    "id": "book_os_biology_2e",
    "title": "Biology 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Biology 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/biology-2e"
  },
  {
    "id": "book_os_biology_ap_courses",
    "title": "Biology for AP® Courses",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Biology for AP® Courses ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/biology-ap-courses"
  },
  {
    "id": "book_os_business_ethics",
    "title": "Business Ethics",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Business Ethics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/business-ethics"
  },
  {
    "id": "book_os_business_law_i_essentials",
    "title": "Business Law I Essentials",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Business Law I Essentials ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/business-law-i-essentials"
  },
  {
    "id": "book_os_business_law_i_essentials_2e",
    "title": "Business Law I Essentials 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Business Law I Essentials 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/business-law-i-essentials-2e"
  },
  {
    "id": "book_os_calculus_volume_1",
    "title": "Calculus Volume 1",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Calculus Volume 1 ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/calculus-volume-1"
  },
  {
    "id": "book_os_calculus_volume_2",
    "title": "Calculus Volume 2",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Calculus Volume 2 ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/calculus-volume-2"
  },
  {
    "id": "book_os_calculus_volume_3",
    "title": "Calculus Volume 3",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Calculus Volume 3 ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/calculus-volume-3"
  },
  {
    "id": "book_os_chemistry",
    "title": "Chemistry",
    "publisher": "OpenStax — Rice University",
    "subject": "เคมี",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Chemistry ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/chemistry"
  },
  {
    "id": "book_os_chemistry_2e",
    "title": "Chemistry 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "เคมี",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Chemistry 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/chemistry-2e"
  },
  {
    "id": "book_os_chemistry_atoms_first_2e",
    "title": "Chemistry: Atoms First 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "เคมี",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Chemistry: Atoms First 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/chemistry-atoms-first-2e"
  },
  {
    "id": "book_os_chemistry_atoms_first",
    "title": "Chemistry: Atoms First",
    "publisher": "OpenStax — Rice University",
    "subject": "เคมี",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Chemistry: Atoms First ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/chemistry-atoms-first"
  },
  {
    "id": "book_os_clinical_nursing_skills",
    "title": "Clinical Nursing Skills",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Clinical Nursing Skills ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/clinical-nursing-skills"
  },
  {
    "id": "book_os_college_algebra",
    "title": "College Algebra",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Algebra ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-algebra"
  },
  {
    "id": "book_os_college_algebra_2e",
    "title": "College Algebra 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Algebra 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-algebra-2e"
  },
  {
    "id": "book_os_college_algebra_corequisite_support",
    "title": "College Algebra with Corequisite Support",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Algebra with Corequisite Support ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-algebra-corequisite-support"
  },
  {
    "id": "book_os_college_algebra_corequisite_support_2e",
    "title": "College Algebra 2e with Corequisite Support",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Algebra 2e with Corequisite Support ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-algebra-corequisite-support-2e"
  },
  {
    "id": "book_os_college_physics",
    "title": "College Physics",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Physics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-physics"
  },
  {
    "id": "book_os_college_physics_2e",
    "title": "College Physics 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Physics 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-physics-2e"
  },
  {
    "id": "book_os_college_physics_ap_courses_2e",
    "title": "College Physics For AP® Courses 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Physics For AP® Courses 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-physics-ap-courses-2e"
  },
  {
    "id": "book_os_college_physics_courseware",
    "title": "College Physics with Courseware",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Physics with Courseware ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-physics-courseware"
  },
  {
    "id": "book_os_college_success",
    "title": "College Success",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Success ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-success"
  },
  {
    "id": "book_os_college_success_concise",
    "title": "College Success Concise",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา College Success Concise ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/college-success-concise"
  },
  {
    "id": "book_os_concepts_biology",
    "title": "Concepts of Biology",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Concepts of Biology ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/concepts-biology"
  },
  {
    "id": "book_os_contemporary_mathematics",
    "title": "Contemporary Mathematics",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Contemporary Mathematics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/contemporary-mathematics"
  },
  {
    "id": "book_os_elementary_algebra",
    "title": "Elementary Algebra",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "พื้นฐาน",
    "grade": "ม.1–ม.3",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Elementary Algebra ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/elementary-algebra"
  },
  {
    "id": "book_os_elementary_algebra_2e",
    "title": "Elementary Algebra 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "พื้นฐาน",
    "grade": "ม.1–ม.3",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Elementary Algebra 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/elementary-algebra-2e"
  },
  {
    "id": "book_os_entrepreneurship",
    "title": "Entrepreneurship",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Entrepreneurship ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/entrepreneurship"
  },
  {
    "id": "book_os_foundations_information_systems",
    "title": "Foundations of Information Systems",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Foundations of Information Systems ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/foundations-information-systems"
  },
  {
    "id": "book_os_fundamentals_nursing",
    "title": "Fundamentals of Nursing",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Fundamentals of Nursing ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/fundamentals-nursing"
  },
  {
    "id": "book_os_intermediate_algebra",
    "title": "Intermediate Algebra",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Intermediate Algebra ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/intermediate-algebra"
  },
  {
    "id": "book_os_intermediate_algebra_2e",
    "title": "Intermediate Algebra 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Intermediate Algebra 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/intermediate-algebra-2e"
  },
  {
    "id": "book_os_introduction_anthropology",
    "title": "Introduction to Anthropology",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Anthropology ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-anthropology"
  },
  {
    "id": "book_os_introduction_behavioral_neuroscience",
    "title": "Introduction to Behavioral Neuroscience",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Behavioral Neuroscience ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-behavioral-neuroscience"
  },
  {
    "id": "book_os_introduction_business",
    "title": "Introduction to Business",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Business ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-business"
  },
  {
    "id": "book_os_introduction_business_2e",
    "title": "Introduction to Business 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Business 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-business-2e"
  },
  {
    "id": "book_os_introduction_computer_science",
    "title": "Introduction to Computer Science",
    "publisher": "OpenStax — Rice University",
    "subject": "คอมพิวเตอร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Computer Science ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-computer-science"
  },
  {
    "id": "book_os_introduction_intellectual_property",
    "title": "Introduction to Intellectual Property",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Intellectual Property ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-intellectual-property"
  },
  {
    "id": "book_os_introduction_philosophy",
    "title": "Introduction to Philosophy",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Philosophy ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-philosophy"
  },
  {
    "id": "book_os_introduction_political_science",
    "title": "Introduction to Political Science",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Political Science ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-political-science"
  },
  {
    "id": "book_os_introduction_python_programming",
    "title": "Introduction to Python Programming",
    "publisher": "OpenStax — Rice University",
    "subject": "คอมพิวเตอร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Python Programming ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-python-programming"
  },
  {
    "id": "book_os_introduction_sociology",
    "title": "Introduction to Sociology",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Sociology ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-sociology"
  },
  {
    "id": "book_os_introduction_sociology_2e",
    "title": "Introduction to Sociology 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Sociology 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-sociology-2e"
  },
  {
    "id": "book_os_introduction_sociology_3e",
    "title": "Introduction to Sociology 3e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introduction to Sociology 3e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introduction-sociology-3e"
  },
  {
    "id": "book_os_introductory_business_statistics",
    "title": "Introductory Business Statistics",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introductory Business Statistics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introductory-business-statistics"
  },
  {
    "id": "book_os_introductory_business_statistics_2e",
    "title": "Introductory Business Statistics 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introductory Business Statistics 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introductory-business-statistics-2e"
  },
  {
    "id": "book_os_introductory_statistics",
    "title": "Introductory Statistics",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introductory Statistics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introductory-statistics"
  },
  {
    "id": "book_os_introductory_statistics_2e",
    "title": "Introductory Statistics 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Introductory Statistics 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/introductory-statistics-2e"
  },
  {
    "id": "book_os_life_liberty_and_pursuit_happiness",
    "title": "Life, Liberty, and the Pursuit of Happiness",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Life, Liberty, and the Pursuit of Happiness ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/life-liberty-and-pursuit-happiness"
  },
  {
    "id": "book_os_lifespan_development",
    "title": "Lifespan Development",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Lifespan Development ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/lifespan-development"
  },
  {
    "id": "book_os_marketing_podstawy",
    "title": "Marketing Podstawy",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Marketing Podstawy ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/marketing-podstawy"
  },
  {
    "id": "book_os_maternal_newborn_nursing",
    "title": "Maternal-Newborn Nursing",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Maternal-Newborn Nursing ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/maternal-newborn-nursing"
  },
  {
    "id": "book_os_medical_surgical_nursing",
    "title": "Medical-Surgical Nursing",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Medical-Surgical Nursing ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/medical-surgical-nursing"
  },
  {
    "id": "book_os_microbiology",
    "title": "Microbiology",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Microbiology ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/microbiology"
  },
  {
    "id": "book_os_makroekonomia_podstawy",
    "title": "Makroekonomia – Podstawy",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Makroekonomia – Podstawy ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/makroekonomia-podstawy"
  },
  {
    "id": "book_os_mikroekonomia_podstawy",
    "title": "Mikroekonomia – Podstawy",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Mikroekonomia – Podstawy ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/mikroekonomia-podstawy"
  },
  {
    "id": "book_os_nutrition",
    "title": "Nutrition for Nurses",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Nutrition for Nurses ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/nutrition"
  },
  {
    "id": "book_os_organic_chemistry",
    "title": "Organic Chemistry: A Tenth Edition",
    "publisher": "OpenStax — Rice University",
    "subject": "เคมี",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Organic Chemistry: A Tenth Edition ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/organic-chemistry"
  },
  {
    "id": "book_os_organizational_behavior",
    "title": "Organizational Behavior",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Organizational Behavior ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/organizational-behavior"
  },
  {
    "id": "book_os_pharmacology",
    "title": "Pharmacology for Nurses",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Pharmacology for Nurses ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/pharmacology"
  },
  {
    "id": "book_os_physics",
    "title": "Physics",
    "publisher": "OpenStax — Rice University",
    "subject": "ฟิสิกส์",
    "difficulty": "ปานกลาง",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Physics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/physics"
  },
  {
    "id": "book_os_population_health",
    "title": "Population Health for Nurses",
    "publisher": "OpenStax — Rice University",
    "subject": "ชีววิทยา",
    "difficulty": "ยาก",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Population Health for Nurses ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/population-health"
  },
  {
    "id": "book_os_prealgebra",
    "title": "Prealgebra",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "พื้นฐาน",
    "grade": "ม.1–ม.3",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Prealgebra ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/prealgebra"
  },
  {
    "id": "book_os_prealgebra_2e",
    "title": "Prealgebra 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "พื้นฐาน",
    "grade": "ม.1–ม.3",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Prealgebra 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/prealgebra-2e"
  },
  {
    "id": "book_os_precalculus",
    "title": "Precalculus",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Precalculus ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/precalculus"
  },
  {
    "id": "book_os_precalculus_2e",
    "title": "Precalculus 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "คณิตศาสตร์",
    "difficulty": "ยาก",
    "grade": "ม.4–ม.6",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Precalculus 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/precalculus-2e"
  },
  {
    "id": "book_os_preparing_for_college_success",
    "title": "Preparing for College Success",
    "publisher": "OpenStax — Rice University",
    "subject": "คลังหนังสือรวม",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Preparing for College Success ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/preparing-for-college-success"
  },
  {
    "id": "book_os_principles_financial_accounting",
    "title": "Principles of Accounting, Volume 1: Financial Accounting",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Accounting, Volume 1: Financial Accounting ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-financial-accounting"
  },
  {
    "id": "book_os_principles_managerial_accounting",
    "title": "Principles of Accounting, Volume 2: Managerial Accounting",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Accounting, Volume 2: Managerial Accounting ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-managerial-accounting"
  },
  {
    "id": "book_os_principles_data_science",
    "title": "Principles of Data Science",
    "publisher": "OpenStax — Rice University",
    "subject": "คอมพิวเตอร์",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Data Science ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-data-science"
  },
  {
    "id": "book_os_principles_economics",
    "title": "Principles of Economics",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Economics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-economics"
  },
  {
    "id": "book_os_principles_economics_2e",
    "title": "Principles of Economics 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Economics 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-economics-2e"
  },
  {
    "id": "book_os_principles_economics_3e",
    "title": "Principles of Economics 3e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Economics 3e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-economics-3e"
  },
  {
    "id": "book_os_principles_finance",
    "title": "Principles of Finance",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Finance ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-finance"
  },
  {
    "id": "book_os_principles_finance_2e",
    "title": "Principles of Finance 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Finance 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-finance-2e"
  },
  {
    "id": "book_os_principles_macroeconomics",
    "title": "Principles of Macroeconomics",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Macroeconomics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-macroeconomics"
  },
  {
    "id": "book_os_principles_macroeconomics_2e",
    "title": "Principles of Macroeconomics 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Macroeconomics 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-macroeconomics-2e"
  },
  {
    "id": "book_os_principles_macroeconomics_3e",
    "title": "Principles of Macroeconomics 3e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Macroeconomics 3e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-macroeconomics-3e"
  },
  {
    "id": "book_os_principles_macroeconomics_ap_courses",
    "title": "Principles of Macroeconomics for AP® Courses",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Macroeconomics for AP® Courses ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-macroeconomics-ap-courses"
  },
  {
    "id": "book_os_principles_macroeconomics_ap_courses_2e",
    "title": "Principles of Macroeconomics for AP® Courses 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Macroeconomics for AP® Courses 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-macroeconomics-ap-courses-2e"
  },
  {
    "id": "book_os_principles_management",
    "title": "Principles of Management",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Management ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-management"
  },
  {
    "id": "book_os_principles_marketing",
    "title": "Principles of Marketing",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Marketing ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-marketing"
  },
  {
    "id": "book_os_principles_microeconomics",
    "title": "Principles of Microeconomics",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles of Microeconomics ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-microeconomics"
  },
  {
    "id": "book_portal_siyavula",
    "title": "Siyavula Open Textbooks (คณิต-ฟิสิกส์-เคมี ม.4–ม.6 PDF ฟรีทั้งชุด)",
    "publisher": "Siyavula Education",
    "subject": "คลังหนังสือรวม",
    "difficulty": "พื้นฐาน",
    "grade": "ม.4–ม.6",
    "pages": "ครบทุกบท ม.ปลาย (PDF ฟรี)",
    "license": "CC-BY ฟรีถูกลิขสิทธิ์",
    "desc": "รวมหนังสือเรียน Mathematics และ Physical Sciences (Physics + Chemistry) ฉบับเต็มพร้อมแบบฝึกหัดและเฉลยครบเล่ม",
    "url": "https://www.siyavula.com/read"
  },
  {
    "id": "book_os_principles_microeconomics_2e",
    "title": "Principles Microeconomics 2e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles Microeconomics 2e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-microeconomics-2e"
  },
  {
    "id": "book_os_principles_microeconomics_3e",
    "title": "Principles Microeconomics 3e",
    "publisher": "OpenStax — Rice University",
    "subject": "สังคมศึกษา/ธุรกิจ",
    "difficulty": "ปานกลาง",
    "grade": "ม.ปลาย / อุดมศึกษา",
    "pages": "ฉบับเต็มครบทุกหน้า (PDF ฟรี)",
    "license": "CC-BY 4.0 ฟรีถูกลิขสิทธิ์",
    "desc": "ตำรา Principles Microeconomics 3e ฉบับเต็มโดย OpenStax (Rice University) เปิดให้อ่านออนไลน์และดาวน์โหลด PDF ฟรีครบทุกหน้า",
    "url": "https://openstax.org/details/books/principles-microeconomics-3e"
  }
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

    if (countEl) countEl.textContent = `พบ ${filtered.length} เล่ม (จากทั้งหมด ${OFFICIAL_FREE_BOOKS.length} เล่ม — ครบทุกหน้า ฟรีถูกลิขสิทธิ์ 100%)`;

    if (!filtered.length) {
      grid.innerHTML = '<div class="sm:col-span-2 lg:col-span-3 py-12 text-center text-sm text-slate-500">ไม่พบหนังสือที่ตรงกับคำค้นหา</div>';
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
          <p class="text-xs text-slate-600 leading-relaxed line-clamp-2">${esc(b.desc)}</p>
          <div class="flex flex-wrap gap-1 pt-0.5">
            ${window.ItemTags ? window.ItemTags.renderHtml({ title: b.title, subject: b.subject, difficulty: b.difficulty, grade: b.grade }, true) : ''}
            ${window.ExamStats ? window.ExamStats.renderBadgesHtml(b.id, true) : ''}
          </div>
        </div>
        <a href="${esc(b.url)}" target="_blank" rel="noopener" data-bh-open="${esc(b.id)}"
          class="btn btn-primary !min-h-[38px] text-xs w-full">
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
