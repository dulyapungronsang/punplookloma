/**
 * PunPlookLoma (ปันปลูกโลมา) — Community Chat Data: 77 Thai Provinces, IP Geolocation Mapper & Safety Filter
 *
 * รวบรวมรายชื่อครบทั้ง 77 จังหวัดของประเทศไทย พร้อมคำพ้องภาษาอังกฤษสำหรับจับคู่ผลลัพธ์จาก IP Geolocation API,
 * ตัวกรองคำหยาบพื้นฐาน (ไทย/อังกฤษ) ที่ไม่กระทบคำศัพท์วิชาการ และข้อความตัวอย่างสำหรับโหมดทดลอง
 */

const THAI_PROVINCES = [
  { code: 'bangkok', name: 'กรุงเทพมหานคร', aliases: ['bangkok', 'krung thep', 'krung thep maha nakhon', 'bkk'] },
  { code: 'krabi', name: 'กระบี่', aliases: ['krabi'] },
  { code: 'kanchanaburi', name: 'กาญจนบุรี', aliases: ['kanchanaburi'] },
  { code: 'kalasin', name: 'กาฬสินธุ์', aliases: ['kalasin'] },
  { code: 'kamphaeng_phet', name: 'กำแพงเพชร', aliases: ['kamphaeng phet', 'kamphaengphet'] },
  { code: 'khon_kaen', name: 'ขอนแก่น', aliases: ['khon kaen', 'khonkaen'] },
  { code: 'chanthaburi', name: 'จันทบุรี', aliases: ['chanthaburi'] },
  { code: 'chachoengsao', name: 'ฉะเชิงเทรา', aliases: ['chachoengsao', 'paet riu'] },
  { code: 'chon_buri', name: 'ชลบุรี', aliases: ['chon buri', 'chonburi', 'pattaya', 'si racha'] },
  { code: 'chai_nat', name: 'ชัยนาท', aliases: ['chai nat', 'chainat'] },
  { code: 'chaiyaphum', name: 'ชัยภูมิ', aliases: ['chaiyaphum'] },
  { code: 'chumphon', name: 'ชุมพร', aliases: ['chumphon'] },
  { code: 'chiang_rai', name: 'เชียงราย', aliases: ['chiang rai', 'chiangrai'] },
  { code: 'chiang_mai', name: 'เชียงใหม่', aliases: ['chiang mai', 'chiangmai'] },
  { code: 'trang', name: 'ตรัง', aliases: ['trang'] },
  { code: 'trat', name: 'ตราด', aliases: ['trat'] },
  { code: 'tak', name: 'ตาก', aliases: ['tak', 'mae sot'] },
  { code: 'nakhon_nayok', name: 'นครนายก', aliases: ['nakhon nayok', 'nakhonnayok'] },
  { code: 'nakhon_pathom', name: 'นครปฐม', aliases: ['nakhon pathom', 'nakhonpathom', 'salaya'] },
  { code: 'nakhon_phanom', name: 'นครพนม', aliases: ['nakhon phanom', 'nakhonphanom'] },
  { code: 'nakhon_ratchasima', name: 'นครราชสีมา', aliases: ['nakhon ratchasima', 'nakhonratchasima', 'korat', 'khorat'] },
  { code: 'nakhon_si_thammarat', name: 'นครศรีธรรมราช', aliases: ['nakhon si thammarat', 'nakhonsithammarat'] },
  { code: 'nakhon_sawan', name: 'นครสวรรค์', aliases: ['nakhon sawan', 'nakhonsawan'] },
  { code: 'nonthaburi', name: 'นนทบุรี', aliases: ['nonthaburi', 'pak kret'] },
  { code: 'narathiwat', name: 'นราธิวาส', aliases: ['narathiwat'] },
  { code: 'nan', name: 'น่าน', aliases: ['nan'] },
  { code: 'bueng_kan', name: 'บึงกาฬ', aliases: ['bueng kan', 'buengkan', 'bung kan'] },
  { code: 'buri_ram', name: 'บุรีรัมย์', aliases: ['buri ram', 'buriram'] },
  { code: 'pathum_thani', name: 'ปทุมธานี', aliases: ['pathum thani', 'pathumthani', 'rangsit', 'khlong luang'] },
  { code: 'prachuap_khiri_khan', name: 'ประจวบคีรีขันธ์', aliases: ['prachuap khiri khan', 'prachuap', 'hua hin'] },
  { code: 'prachin_buri', name: 'ปราจีนบุรี', aliases: ['prachin buri', 'prachinburi'] },
  { code: 'pattani', name: 'ปัตตานี', aliases: ['pattani'] },
  { code: 'phra_nakhon_si_ayutthaya', name: 'พระนครศรีอยุธยา', aliases: ['phra nakhon si ayutthaya', 'ayutthaya'] },
  { code: 'phayao', name: 'พะเยา', aliases: ['phayao'] },
  { code: 'phang_nga', name: 'พังงา', aliases: ['phang nga', 'phangnga', 'phang-nga'] },
  { code: 'phatthalung', name: 'พัทลุง', aliases: ['phatthalung'] },
  { code: 'phichit', name: 'พิจิตร', aliases: ['phichit'] },
  { code: 'phitsanulok', name: 'พิษณุโลก', aliases: ['phitsanulok'] },
  { code: 'phetchaburi', name: 'เพชรบุรี', aliases: ['phetchaburi', 'cha-am'] },
  { code: 'phetchabun', name: 'เพชรบูรณ์', aliases: ['phetchabun'] },
  { code: 'phrae', name: 'แพร่', aliases: ['phrae'] },
  { code: 'phuket', name: 'ภูเก็ต', aliases: ['phuket'] },
  { code: 'maha_sarakham', name: 'มหาสารคาม', aliases: ['maha sarakham', 'mahasarakham'] },
  { code: 'mukdahan', name: 'มุกดาหาร', aliases: ['mukdahan'] },
  { code: 'mae_hong_son', name: 'แม่ฮ่องสอน', aliases: ['mae hong son', 'maehongson'] },
  { code: 'yasothon', name: 'ยโสธร', aliases: ['yasothon'] },
  { code: 'yala', name: 'ยะลา', aliases: ['yala'] },
  { code: 'roi_et', name: 'ร้อยเอ็ด', aliases: ['roi et', 'roiet'] },
  { code: 'ranong', name: 'ระนอง', aliases: ['ranong'] },
  { code: 'rayong', name: 'ระยอง', aliases: ['rayong'] },
  { code: 'ratchaburi', name: 'ราชบุรี', aliases: ['ratchaburi'] },
  { code: 'lop_buri', name: 'ลพบุรี', aliases: ['lop buri', 'lopburi'] },
  { code: 'lampang', name: 'ลำปาง', aliases: ['lampang'] },
  { code: 'lamphun', name: 'ลำพูน', aliases: ['lamphun'] },
  { code: 'loei', name: 'เลย', aliases: ['loei'] },
  { code: 'si_sa_ket', name: 'ศรีสะเกษ', aliases: ['si sa ket', 'sisaket', 'srisaket'] },
  { code: 'sakon_nakhon', name: 'สกลนคร', aliases: ['sakon nakhon', 'sakonnakhon'] },
  { code: 'songkhla', name: 'สงขลา', aliases: ['songkhla', 'hat yai', 'hatyai'] },
  { code: 'satun', name: 'สตูล', aliases: ['satun'] },
  { code: 'samut_prakan', name: 'สมุทรปราการ', aliases: ['samut prakan', 'samutprakan', 'bang phli'] },
  { code: 'samut_songkhram', name: 'สมุทรสงคราม', aliases: ['samut songkhram', 'samutsongkhram'] },
  { code: 'samut_sakhon', name: 'สมุทรสาคร', aliases: ['samut sakhon', 'samutsakhon', 'mahachai'] },
  { code: 'sa_kaeo', name: 'สระแก้ว', aliases: ['sa kaeo', 'sakaeo'] },
  { code: 'saraburi', name: 'สระบุรี', aliases: ['saraburi'] },
  { code: 'sing_buri', name: 'สิงห์บุรี', aliases: ['sing buri', 'singburi'] },
  { code: 'sukhothai', name: 'สุโขทัย', aliases: ['sukhothai'] },
  { code: 'suphan_buri', name: 'สุพรรณบุรี', aliases: ['suphan buri', 'suphanburi'] },
  { code: 'surat_thani', name: 'สุราษฎร์ธานี', aliases: ['surat thani', 'suratthani', 'ko samui', 'koh samui'] },
  { code: 'surin', name: 'สุรินทร์', aliases: ['surin'] },
  { code: 'nong_khai', name: 'หนองคาย', aliases: ['nong khai', 'nongkhai'] },
  { code: 'nong_bua_lam_phu', name: 'หนองบัวลำภู', aliases: ['nong bua lam phu', 'nong bualamphu', 'nongbualamphu'] },
  { code: 'ang_thong', name: 'อ่างทอง', aliases: ['ang thong', 'angthong'] },
  { code: 'amnat_charoen', name: 'อำนาจเจริญ', aliases: ['amnat charoen', 'amnatcharoen'] },
  { code: 'udon_thani', name: 'อุดรธานี', aliases: ['udon thani', 'udonthani'] },
  { code: 'uttaradit', name: 'อุตรดิตถ์', aliases: ['uttaradit'] },
  { code: 'uthai_thani', name: 'อุทัยธานี', aliases: ['uthai thani', 'uthaithani'] },
  { code: 'ubon_ratchathani', name: 'อุบลราชธานี', aliases: ['ubon ratchathani', 'ubonratchathani', 'ubon'] },
];

const DEFAULT_PROVINCE = THAI_PROVINCES[0]; // กรุงเทพมหานคร

function getProvinceByCode(code) {
  return THAI_PROVINCES.find((p) => p.code === code) || DEFAULT_PROVINCE;
}

function normalizeGeoToken(raw) {
  return String(raw || '')
    .toLowerCase()
    .replace(/\b(changwat|province|city|metropolitan)\b/g, '')
    .replace(/^จังหวัด/, '')
    .replace(/[-_.,]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * แปลงข้อมูลจาก IP Geolocation API (เช่น ipwho.is หรือ ipapi.co) เป็นจังหวัดในไทย
 * หากอยู่นอกประเทศไทยหรือจับคู่ไม่ได้ จะ fallback เป็น "กรุงเทพมหานคร"
 */
function resolveThaiProvinceFromGeo(geo) {
  if (!geo || typeof geo !== 'object') return DEFAULT_PROVINCE;

  const countryCode = String(geo.country_code || geo.countryCode || '').toUpperCase();
  const countryName = String(geo.country || geo.country_name || '').toLowerCase();
  if (countryCode && countryCode !== 'TH' && !countryName.includes('thailand')) {
    return DEFAULT_PROVINCE;
  }

  const candidates = [geo.region, geo.region_name, geo.city]
    .map(normalizeGeoToken)
    .filter(Boolean);

  // 1. Exact match ก่อน (แม่นยำที่สุดสำหรับจังหวัดชื่อสั้น เช่น Nan, Tak, Loei)
  for (const token of candidates) {
    const exact = THAI_PROVINCES.find(
      (p) => p.name === token || p.code.replace(/_/g, ' ') === token || p.aliases.includes(token)
    );
    if (exact) return exact;
  }

  // 2. Word-boundary match สำหรับชื่อที่มีคำขยายต่อท้าย
  for (const token of candidates) {
    for (const p of THAI_PROVINCES) {
      if (token.includes(p.name)) return p;
      const hit = p.aliases.some((alias) => {
        const escaped = alias.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp(`\\b${escaped}\\b`, 'i').test(token);
      });
      if (hit) return p;
    }
  }

  return DEFAULT_PROVINCE;
}

// ---------------------------------------------------------------------------
// Basic Thai & English Profanity Filter (ไม่ชนกับคำศัพท์วิชาการ เช่น หีบ, วิเคราะห์, ชีววิทยา)
// ---------------------------------------------------------------------------
const THAI_BAD_WORDS = [
  'ควย',
  'เหี้ย',
  'เชี่ย',
  'เย็ด',
  'อีดอก',
  'ไอ้สัส',
  'อีสัส',
  'ไอ้สัตว์',
  'อีสัตว์',
  'ชาติชั่ว',
  'ระยำ',
  'จัญไร',
  'สถุล',
  'ส้นตีน',
];

const EN_BAD_WORDS_REGEX = /\b(fuck|fucking|fucker|shit|bitch|asshole|bastard|cunt|dickhead|motherfucker)\b/i;

function containsProfanity(text) {
  const clean = String(text || '').trim();
  if (!clean) return false;
  if (EN_BAD_WORDS_REGEX.test(clean)) return true;
  const compact = clean.replace(/\s+/g, '');
  return THAI_BAD_WORDS.some((word) => clean.includes(word) || compact.includes(word));
}

// ---------------------------------------------------------------------------
// Seed Messages สำหรับโหมดทดลอง (Mock Preview Mode)
// ---------------------------------------------------------------------------
function buildSeedChatMessages() {
  // Beta: ล้างข้อความจำลองออกทั้งหมดแล้ว รอเปิดใช้จริง Version 1
  return [];
}
