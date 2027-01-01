/**
 * PunPlookLoma ปันปลูกโลมา — คลังฟิสิกส์ ม.ปลาย ครบ 20 บท (สรุปเนื้อหา + ข้อสอบแยกบท + ข้อสอบท้ายบทเรียน)
 * รวม 208 ไฟล์ (PDF จริง 168 ไฟล์ + สรุปสูตรเข้ม 20 บท + ข้อสอบท้ายบท Interactive 20 บท / 44 ข้อ)
 */

const PHYSICS_IPST_BOOKS = [
  {
    "title": "หนังสือเรียน สสวท. ฟิสิกส์ ม.4 เล่ม 1",
    "sizeMB": 117.5,
    "url": "https://drive.google.com/file/d/1e3i4UZriP81Azgia4qkvCb4l72bX9fV6/view"
  },
  {
    "title": "หนังสือเรียน สสวท. ฟิสิกส์ ม.4 เล่ม 2",
    "sizeMB": 141.2,
    "url": "https://drive.google.com/file/d/16_EVQnpA8Zu1mmJCl1B5E2vRUBYKgxQc/view"
  },
  {
    "title": "หนังสือเรียน สสวท. ฟิสิกส์ ม.5 เล่ม 3",
    "sizeMB": 156.4,
    "url": "https://drive.google.com/file/d/1Uk8awYyNDvbW-PdE-jOqQeh995q2aDYw/view"
  },
  {
    "title": "หนังสือเรียน สสวท. ฟิสิกส์ ม.5 เล่ม 4",
    "sizeMB": 157.4,
    "url": "https://drive.google.com/file/d/1vlj1xX-PRVrD0buZkFW052iohRoj9HjV/view"
  },
  {
    "title": "หนังสือเรียน สสวท. ฟิสิกส์ ม.6 เล่ม 5",
    "sizeMB": 149.1,
    "url": "https://drive.google.com/file/d/1Ge9E3dosmzhudDqhZ1vgtBRSv5FrwvXX/view"
  },
  {
    "title": "หนังสือเรียน สสวท. ฟิสิกส์ ม.6 เล่ม 6",
    "sizeMB": 160.6,
    "url": "https://drive.google.com/file/d/1Nw4EcHUNaz9GyTrwRrWDDyaQCtPfV5ho/view"
  }
];

const PHYSICS_20_CHAPTERS = [
  {
    "ch": 0,
    "grade": "รวม ม.4–ม.6",
    "book": "สสวท. & แนวข้อสอบรวมทุกบท",
    "title": "ขอบข่ายรายวิชา & แนวข้อสอบรวมทุกบท (A-Level)",
    "summaries": [
      {
        "fileName": "ขอบข่ายรายวิชาฟิสิกส์_ม.ปลาย_KruSinchai.pdf",
        "title": "ขอบข่ายรายวิชาฟิสิกส์ ม.ปลาย KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/01_หนังสือเรียน_สสวท_เล่ม1-6/ขอบข่ายรายวิชาฟิสิกส์_ม.ปลาย_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2012/02/e0b882e0b8ade0b89ae0b882e0b988e0b8b2e0b8a2e0b8a3e0b8b2e0b8a2e0b8a7e0b8b4e0b88ae0b8b2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c.pdf",
        "source": "KruSinchai",
        "sizeKB": 86
      }
    ],
    "exams": [
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่1_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่1 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่1_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/016-p01q_1.pdf",
        "source": "KruSinchai",
        "sizeKB": 270
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่2_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่2 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่2_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/017-p01q_2.pdf",
        "source": "KruSinchai",
        "sizeKB": 144
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่3_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่3 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่3_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/018-p02q_1.pdf",
        "source": "KruSinchai",
        "sizeKB": 287
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่4_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่4 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่4_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/019-p02q_2.pdf",
        "source": "KruSinchai",
        "sizeKB": 139
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่5_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่5 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่5_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/020-p03q_1.pdf",
        "source": "KruSinchai",
        "sizeKB": 290
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่6_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่6 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่6_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/021-p04q_1.pdf",
        "source": "KruSinchai",
        "sizeKB": 232
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่7_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่7 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่7_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/022-p03q_2.pdf",
        "source": "KruSinchai",
        "sizeKB": 239
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่8_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่8 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่8_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/023-p04q_2.pdf",
        "source": "KruSinchai",
        "sizeKB": 256
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์_ชุดที่9_KruSinchai.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์ ชุดที่9 KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์_ชุดที่9_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2013/03/024-p05q_1.pdf",
        "source": "KruSinchai",
        "sizeKB": 213
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์รวม_ชุดที่1_PhysicsPaple.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์รวม ชุดที่1 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์รวม_ชุดที่1_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/%E0%B8%95%E0%B8%B0%E0%B8%A5%E0%B8%B8%E0%B8%A2%E0%B9%82%E0%B8%88%E0%B8%97%E0%B8%A2%E0%B9%8C%E0%B8%A3%E0%B8%A7%E0%B8%A1%20%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B8%97%E0%B8%B5%E0%B9%88%201.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 603
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์รวม_ชุดที่3_PhysicsPaple.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์รวม ชุดที่3 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์รวม_ชุดที่3_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/%E0%B8%95%E0%B8%B0%E0%B8%A5%E0%B8%B8%E0%B8%A2%E0%B9%82%E0%B8%88%E0%B8%97%E0%B8%A2%E0%B9%8C%E0%B8%A3%E0%B8%A7%E0%B8%A1%20%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B8%97%E0%B8%B5%E0%B9%88%203.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 392
      },
      {
        "fileName": "ตะลุยโจทย์ฟิสิกส์รวม_ชุดที่4_PhysicsPaple.pdf",
        "title": "ตะลุยโจทย์ฟิสิกส์รวม ชุดที่4 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/ตะลุยโจทย์ฟิสิกส์รวม_ชุดที่4_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/%E0%B8%95%E0%B8%B0%E0%B8%A5%E0%B8%B8%E0%B8%A2%E0%B9%82%E0%B8%88%E0%B8%97%E0%B8%A2%E0%B9%8C%E0%B8%A3%E0%B8%A7%E0%B8%A1%20%E0%B8%8A%E0%B8%B8%E0%B8%94%E0%B8%97%E0%B8%B5%E0%B9%88%204.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 463
      },
      {
        "fileName": "A-Level_ฟิสิกส์_ปี2567_PhysicsPaple.pdf",
        "title": "A-Level ฟิสิกส์ ปี2567 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/00_หนังสือเรียน_สสวท_และแนวข้อสอบรวมทุกบท/02_แนวข้อสอบรวมทุกบท_A-Level/A-Level_ฟิสิกส์_ปี2567_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/physics%202567.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 275
      }
    ]
  },
  {
    "ch": 1,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 1",
    "title": "บทที่ 1: ธรรมชาติและพัฒนาการทางฟิสิกส์",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่01_ธรรมชาติและพัฒนาการทางฟิสิกส์_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่01 ธรรมชาติและพัฒนาการทางฟิสิกส์ โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_01_ธรรมชาติและพัฒนาการทางฟิสิกส์/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่01_ธรรมชาติและพัฒนาการทางฟิสิกส์_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/50irahnbgctalph/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%201.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 268
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่01_บทนำ_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่01 บทนำ PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_01_ธรรมชาติและพัฒนาการทางฟิสิกส์/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่01_บทนำ_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b4.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1105
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่01_บทนำ_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่01 บทนำ KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_01_ธรรมชาติและพัฒนาการทางฟิสิกส์/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่01_บทนำ_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9881e0b89ae0b897e0b899e0b8b31.pdf",
        "source": "KruSinchai",
        "sizeKB": 542
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2552 52 special ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2552_52_special_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2552_52_special_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0146-fed2ff.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 2107,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2553 53 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2553_53_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2553_53_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0147-7b6e2a.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 347,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "รวมโจทย์แยกบท_การวัดและความคลาดเคลื่อน_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท การวัดและความคลาดเคลื่อน ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_01_ธรรมชาติและพัฒนาการทางฟิสิกส์/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_การวัดและความคลาดเคลื่อน_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1uoVcNjHXLye2-DhG16potxK-fDGcKvqj/view",
        "source": "Tonsonphysics",
        "sizeKB": 4537
      },
      {
        "title": "IJSO ฟิสิกส์ physics 10th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-10th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-10th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0001-4ae312.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 432,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 11th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-11th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-11th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0002-a4d36f.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 206,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 12th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-12th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-12th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0003-8bd553.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 387,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 13th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-13th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-13th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0004-217de0.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 3004,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 2,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 1",
    "title": "บทที่ 2: การเคลื่อนที่แนวตรง",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่02_การเคลื่อนที่แนวตรง_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่02 การเคลื่อนที่แนวตรง โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่02_การเคลื่อนที่แนวตรง_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/evq1jr7eb5rocdo/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%202%20%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%99%E0%B8%A7%E0%B8%95%E0%B8%A3%E0%B8%87.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 351
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่02_การเคลื่อนที่แนวเส้นตรง_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่02 การเคลื่อนที่แนวเส้นตรง PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่02_การเคลื่อนที่แนวเส้นตรง_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b41.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1831
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่02_การเคลื่อนที่แนวตรง_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่02 การเคลื่อนที่แนวตรง KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่02_การเคลื่อนที่แนวตรง_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9882e0b881e0b8b2e0b8a3e0b980e0b884e0b8a5e0b8b7e0b988e0b8ade0b899e0b897e0b8b5e0b988e0b983e0b899e0b8abe0b8991.pdf",
        "source": "KruSinchai",
        "sizeKB": 831
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2553 53 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2553_53_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2553_53_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0148-d133cc.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 696,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2554 54 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2554_54_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2554_54_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0149-b71eb2.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1527,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_จลศาสตร์1D-2D_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ จลศาสตร์1D-2D ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/ข้อสอบ_จลศาสตร์1D-2D_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/1/e46596a8c137586b5fbc89bd4ad2434c.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 345
      },
      {
        "fileName": "ข้อสอบ_จลศาสตร์1D-2D_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ จลศาสตร์1D-2D ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/ข้อสอบ_จลศาสตร์1D-2D_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/2/58d63d5aa8e9b2986029ffaa7be2478d.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 326
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_การเคลื่อนที่และแรง_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท การเคลื่อนที่และแรง PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_การเคลื่อนที่และแรง_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/01Motion_Force.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 862
      },
      {
        "fileName": "เฉลย_จลศาสตร์1D-2D_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย จลศาสตร์1D-2D ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/เฉลย_จลศาสตร์1D-2D_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/1/ab9d1c300aab41e1b5df45d590be2224.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 182
      },
      {
        "fileName": "เฉลย_จลศาสตร์1D-2D_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย จลศาสตร์1D-2D ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/เฉลย_จลศาสตร์1D-2D_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/2/b7dff7f53471d0a254b40e7fa4bf7311.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 827
      },
      {
        "fileName": "รวมโจทย์แยกบท_การเคลื่อนที่ในสองและสามมิติ_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท การเคลื่อนที่ในสองและสามมิติ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_การเคลื่อนที่ในสองและสามมิติ_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1E9Ys9vAyO8qWRT7R0bEzolze6HkbybNA/view",
        "source": "Tonsonphysics",
        "sizeKB": 1793
      },
      {
        "fileName": "รวมโจทย์แยกบท_การเคลื่อนที่ในหนึ่งมิติ_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท การเคลื่อนที่ในหนึ่งมิติ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_02_การเคลื่อนที่แนวตรง/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_การเคลื่อนที่ในหนึ่งมิติ_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1cDG3mpAdrU7JyYyJ3x6S9zxcj5rpofz7/view",
        "source": "Tonsonphysics",
        "sizeKB": 11299
      }
    ]
  },
  {
    "ch": 3,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 1",
    "title": "บทที่ 3: แรงและกฎการเคลื่อนที่",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่03_แรงและกฎการเคลื่อนที่_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่03 แรงและกฎการเคลื่อนที่ โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่03_แรงและกฎการเคลื่อนที่_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/qmiju3mpssngzyi/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%203%20%E0%B9%81%E0%B8%A3%E0%B8%87%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%81%E0%B8%8E%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 218
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่03_แรงและกฎการเคลื่อนที่_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่03 แรงและกฎการเคลื่อนที่ PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่03_แรงและกฎการเคลื่อนที่_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b42.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1792
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่03_แรง_มวล_และกฎการเคลื่อนที่_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่03 แรง มวล และกฎการเคลื่อนที่ KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่03_แรง_มวล_และกฎการเคลื่อนที่_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9883e0b981e0b8a3e0b887e0b8a1e0b8a7e0b8a5e0b981e0b8a5e0b8b0e0b881e0b88fe0b881e0b8b2e0b8a3e0b980e0b884e0b8a51.pdf",
        "source": "KruSinchai",
        "sizeKB": 70
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2554 54 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2554_54_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2554_54_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0150-f030f2.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1344,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2555 55 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2555_55_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2555_55_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0151-10c242.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 396,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_กฎการเคลื่อนที่ของนิวตัน_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ กฎการเคลื่อนที่ของนิวตัน ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/02_ข้อสอบและเฉลย/ข้อสอบ_กฎการเคลื่อนที่ของนิวตัน_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/3/0bd95ed7af78c0147e39ae15116102a8.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 273
      },
      {
        "fileName": "ข้อสอบ_กฎการเคลื่อนที่ของนิวตัน_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ กฎการเคลื่อนที่ของนิวตัน ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/02_ข้อสอบและเฉลย/ข้อสอบ_กฎการเคลื่อนที่ของนิวตัน_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/4/c1d643675cba1e2a7bcb9acfa3bd63d5.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 276
      },
      {
        "fileName": "เฉลย_กฎการเคลื่อนที่ของนิวตัน_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย กฎการเคลื่อนที่ของนิวตัน ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/02_ข้อสอบและเฉลย/เฉลย_กฎการเคลื่อนที่ของนิวตัน_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/3/84f2dd069bff8a9181fef617776342e9.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 362
      },
      {
        "fileName": "เฉลย_กฎการเคลื่อนที่ของนิวตัน_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย กฎการเคลื่อนที่ของนิวตัน ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/02_ข้อสอบและเฉลย/เฉลย_กฎการเคลื่อนที่ของนิวตัน_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/4/7929982e80a30ce8faf3c9b95014fd2e.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 489
      },
      {
        "fileName": "รวมโจทย์แยกบท_กฎการเคลื่อนที่ของนิวตัน_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท กฎการเคลื่อนที่ของนิวตัน ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_กฎการเคลื่อนที่ของนิวตัน_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1rKDlD6qnG2HKjBNYus_EK7B7SwVo2mew/view",
        "source": "Tonsonphysics",
        "sizeKB": 16096
      },
      {
        "fileName": "รวมโจทย์แยกบท_แรงโน้มถ่วงสากล_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท แรงโน้มถ่วงสากล ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_03_แรงและกฎการเคลื่อนที่/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_แรงโน้มถ่วงสากล_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1KQCyHeN1ZIu7KgKW8uFbVJfJ-MfUAWti/view",
        "source": "Tonsonphysics",
        "sizeKB": 2556
      }
    ]
  },
  {
    "ch": 4,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 2",
    "title": "บทที่ 4: สมดุลกล",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่04_สมดุลกล_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่04 สมดุลกล โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_04_สมดุลกล/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่04_สมดุลกล_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/jmhmp62dd8ny64y/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%204%20%E0%B8%AA%E0%B8%A1%E0%B8%94%E0%B8%B8%E0%B8%A5%E0%B8%81%E0%B8%A5.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 307
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_สมดุลกลและสภาพยืดหยุ่น_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ สมดุลกลและสภาพยืดหยุ่น PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_04_สมดุลกล/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_สมดุลกลและสภาพยืดหยุ่น_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b47.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1731
      },
      {
        "fileName": "เอกสารประกอบการสอน_สมดุลกล_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน สมดุลกล KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_04_สมดุลกล/01_สรุปเนื้อหา/เอกสารประกอบการสอน_สมดุลกล_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9888e0b8aae0b8a1e0b894e0b8b8e0b8a5e0b881e0b8a51.pdf",
        "source": "KruSinchai",
        "sizeKB": 50
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2555 55 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2555_55_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2555_55_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0152-6cd65e.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 638,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2556 56 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2556_56_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2556_56_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0153-307bb8.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 464,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "รวมโจทย์แยกบท_การหมุนและทอร์ก_(เสริมสมดุล)_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท การหมุนและทอร์ก (เสริมสมดุล) Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_04_สมดุลกล/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_การหมุนและทอร์ก_(เสริมสมดุล)_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/110pH39TsY5akBPQJDTJ3JdikA6vaJWuP/view",
        "source": "Tonsonphysics",
        "sizeKB": 5353
      },
      {
        "fileName": "รวมโจทย์แยกบท_สมดุลกล_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท สมดุลกล ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_04_สมดุลกล/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_สมดุลกล_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1yD_yDS2OWjW-vDJ7GnHtv1tFgrI7gnNm/view",
        "source": "Tonsonphysics",
        "sizeKB": 9916
      },
      {
        "title": "IJSO ฟิสิกส์ physics 14th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-14th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-14th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0005-faab5f.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 3201,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 15th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-15th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-15th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0006-d3dc8f.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1710,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 16th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-16th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-16th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0007-fca6ea.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 570,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 5,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 2",
    "title": "บทที่ 5: งานและพลังงาน",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่05_งานและพลังงาน_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่05 งานและพลังงาน โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่05_งานและพลังงาน_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/nkbap5rdek3fmzs/59i5%201-11.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 1024
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่05_งานและพลังงาน_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่05 งานและพลังงาน PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่05_งานและพลังงาน_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b46.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1094
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่05_งานและพลังงาน_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่05 งานและพลังงาน KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่05_งานและพลังงาน_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9885e0b887e0b8b2e0b899e0b981e0b8a5e0b8b0e0b89ee0b8a5e0b8b1e0b887e0b887e0b8b2e0b8991.pdf",
        "source": "KruSinchai",
        "sizeKB": 374
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2556 56 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2556_56_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2556_56_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0154-573014.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1881,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2557 57 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0155-d525eb.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 839,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_งาน_พลังงาน_โมเมนตัม_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ งาน พลังงาน โมเมนตัม ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/02_ข้อสอบและเฉลย/ข้อสอบ_งาน_พลังงาน_โมเมนตัม_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/5/ccdb70001cc7562a49250c1c9f102256.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 258
      },
      {
        "fileName": "ข้อสอบ_งาน_พลังงาน_โมเมนตัม_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ งาน พลังงาน โมเมนตัม ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/02_ข้อสอบและเฉลย/ข้อสอบ_งาน_พลังงาน_โมเมนตัม_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/6/0599b328c741dd5f8503e25fa98c4b2c.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 424
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_งานและพลังงาน_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท งานและพลังงาน PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_งานและพลังงาน_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/03Work_Energy.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1091
      },
      {
        "fileName": "เฉลย_งาน_พลังงาน_โมเมนตัม_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย งาน พลังงาน โมเมนตัม ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/02_ข้อสอบและเฉลย/เฉลย_งาน_พลังงาน_โมเมนตัม_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/5/fbdfda214129b707dfd3b913597501bb.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 309
      },
      {
        "fileName": "เฉลย_งาน_พลังงาน_โมเมนตัม_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย งาน พลังงาน โมเมนตัม ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/02_ข้อสอบและเฉลย/เฉลย_งาน_พลังงาน_โมเมนตัม_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/6/fc16a72b02401aa8e80cec11ca327d3c.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 687
      },
      {
        "fileName": "รวมโจทย์แยกบท_งานและพลังงาน_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท งานและพลังงาน ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_05_งานและพลังงาน/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_งานและพลังงาน_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1jYaE9N-mgUZEJf7lZo8zjWJ5gcXMLKSw/view",
        "source": "Tonsonphysics",
        "sizeKB": 8916
      }
    ]
  },
  {
    "ch": 6,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 2",
    "title": "บทที่ 6: โมเมนตัมและการชน",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่06_โมเมนตัมและการชน_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่06 โมเมนตัมและการชน โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_06_โมเมนตัมและการชน/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่06_โมเมนตัมและการชน_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/1zdiissdue2tx52/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%206%20%E0%B9%82%E0%B8%A1%E0%B9%80%E0%B8%A1%E0%B8%99%E0%B8%95%E0%B8%B1%E0%B8%A1%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%8A%E0%B8%99.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 287
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่06_โมเมนตัมและการชน_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่06 โมเมนตัมและการชน PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_06_โมเมนตัมและการชน/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่06_โมเมนตัมและการชน_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1205
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่06_โมเมนตัม_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่06 โมเมนตัม KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_06_โมเมนตัมและการชน/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่06_โมเมนตัม_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9886e0b982e0b8a1e0b980e0b8a1e0b899e0b895e0b8b1e0b8a11.pdf",
        "source": "KruSinchai",
        "sizeKB": 127
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2557 57 m4 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m4_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m4_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0156-9ca02a.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1489,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2557 57 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0157-3f5f63.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 864,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_โมเมนตัมและการชน_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท โมเมนตัมและการชน PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_06_โมเมนตัมและการชน/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_โมเมนตัมและการชน_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/04Momentum_Collision.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 710
      },
      {
        "fileName": "รวมโจทย์แยกบท_โมเมนตัมและการชน_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท โมเมนตัมและการชน ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_06_โมเมนตัมและการชน/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_โมเมนตัมและการชน_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1JjgW-iyaZvv0csianh1cz5JKfWxXe0dx/view",
        "source": "Tonsonphysics",
        "sizeKB": 9967
      },
      {
        "title": "IJSO ฟิสิกส์ physics 17th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-17th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-17th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0008-93f97f.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 2312,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 19th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-19th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-19th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0009-011bea.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1077,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 20th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-20th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-20th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0010-0e5957.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1294,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 7,
    "grade": "ม.4",
    "book": "ม.4 เล่ม 2",
    "title": "บทที่ 7: การเคลื่อนที่แนวโค้ง (โพรเจกไทล์และวงกลม)",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่07_การเคลื่อนที่แนวโค้ง_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่07 การเคลื่อนที่แนวโค้ง โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่07_การเคลื่อนที่แนวโค้ง_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/nk30zk592obq99s/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%207%20%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%99%E0%B8%A7%E0%B9%82%E0%B8%84%E0%B9%89%E0%B8%87.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 283
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_การเคลื่อนที่แบบต่างๆ_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ การเคลื่อนที่แบบต่างๆ PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_การเคลื่อนที่แบบต่างๆ_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b44.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 2192
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_การเคลื่อนที่แบบหมุน_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ การเคลื่อนที่แบบหมุน PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_การเคลื่อนที่แบบหมุน_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b8952.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1051
      },
      {
        "fileName": "เอกสารประกอบการสอน_การเคลื่อนที่แบบต่างๆ_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน การเคลื่อนที่แบบต่างๆ KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/01_สรุปเนื้อหา/เอกสารประกอบการสอน_การเคลื่อนที่แบบต่างๆ_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9884e0b881e0b8b2e0b8a3e0b980e0b884e0b8a5e0b8b7e0b988e0b8ade0b899e0b897e0b8b5e0b988e0b981e0b89ae0b89ae0b8951.pdf",
        "source": "KruSinchai",
        "sizeKB": 600
      },
      {
        "fileName": "เอกสารประกอบการสอน_การเคลื่อนที่แบบหมุน_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน การเคลื่อนที่แบบหมุน KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/01_สรุปเนื้อหา/เอกสารประกอบการสอน_การเคลื่อนที่แบบหมุน_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9887e0b881e0b8b2e0b8a3e0b980e0b884e0b8a5e0b8b7e0b988e0b8ade0b899e0b897e0b8b5e0b988e0b981e0b89ae0b89ae0b8ab1.pdf",
        "source": "KruSinchai",
        "sizeKB": 45
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_การเคลื่อนที่แบบต่างๆ_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท การเคลื่อนที่แบบต่างๆ PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_การเคลื่อนที่แบบต่างๆ_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/02Mixed_Motion.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 740
      },
      {
        "fileName": "รวมโจทย์แยกบท_การเคลื่อนที่แบบวงกลม_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท การเคลื่อนที่แบบวงกลม ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_การเคลื่อนที่แบบวงกลม_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1I8K7LZicpNw349-ozNnlAV7BUm3OYoq5/view",
        "source": "Tonsonphysics",
        "sizeKB": 8841
      },
      {
        "fileName": "รวมโจทย์แยกบท_โพรเจกไทล์_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท โพรเจกไทล์ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_07_การเคลื่อนที่แนวโค้ง_(โพรเจกไทล์และวงกลม)/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_โพรเจกไทล์_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/123sxdx7CClG5BHIpRrd9VLYisRzzA6S5/view",
        "source": "Tonsonphysics",
        "sizeKB": 7329
      },
      {
        "title": "IJSO ฟิสิกส์ physics 21st ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-21st-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-21st-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0011-12d967.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1549,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 22nd ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-22nd-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-22nd-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0012-0eba15.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1342,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 8,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 3",
    "title": "บทที่ 8: การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย (SHM)",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่08 การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/g0s3rmpq1kinkqc/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%208%20%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%80%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B8%AE%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%A1%E0%B8%AD%E0%B8%99%E0%B8%B4%E0%B8%81%E0%B8%AD%E0%B8%A2%E0%B9%88%E0%B8%B2%E0%B8%87%E0%B8%87%E0%B9%88%E0%B8%B2%E0%B8%A2.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 244
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_การเคลื่อนที่แบบต่างๆ_(มีSHM)_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ การเคลื่อนที่แบบต่างๆ (มีSHM) PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_การเคลื่อนที่แบบต่างๆ_(มีSHM)_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b44.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 2192
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2557 57 m5 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m5_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2557_57_m5_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0158-833921.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 2222,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2558 58 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0159-241643.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1582,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2558 58 m4 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m4_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m4_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0160-8a75de.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1033,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_ฮาร์มอนิกอย่างง่าย_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ ฮาร์มอนิกอย่างง่าย ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/02_ข้อสอบและเฉลย/ข้อสอบ_ฮาร์มอนิกอย่างง่าย_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/7/458f9761a48693113d1b1b4554d18446.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 199
      },
      {
        "fileName": "ข้อสอบ_ฮาร์มอนิกอย่างง่าย_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ ฮาร์มอนิกอย่างง่าย ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/02_ข้อสอบและเฉลย/ข้อสอบ_ฮาร์มอนิกอย่างง่าย_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/8/3a1d1b5c7daaef8ba59ef6c130bf339e.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 330
      },
      {
        "fileName": "เฉลย_ฮาร์มอนิกอย่างง่าย_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย ฮาร์มอนิกอย่างง่าย ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/02_ข้อสอบและเฉลย/เฉลย_ฮาร์มอนิกอย่างง่าย_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/7/333cabe63133add5a1d768b551037275.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 231
      },
      {
        "fileName": "เฉลย_ฮาร์มอนิกอย่างง่าย_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย ฮาร์มอนิกอย่างง่าย ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/02_ข้อสอบและเฉลย/เฉลย_ฮาร์มอนิกอย่างง่าย_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/8/661986927e6b14e987c34eeb45a17692.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 424
      },
      {
        "fileName": "รวมโจทย์แยกบท_ฮาร์มอนิกอย่างง่าย_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ฮาร์มอนิกอย่างง่าย ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_08_การเคลื่อนที่แบบฮาร์มอนิกอย่างง่าย_(SHM)/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ฮาร์มอนิกอย่างง่าย_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1sfzlc4rCuS5e23m58-S759EbPCFHF77L/view",
        "source": "Tonsonphysics",
        "sizeKB": 3696
      }
    ]
  },
  {
    "ch": 9,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 3",
    "title": "บทที่ 9: คลื่นกล",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่09_คลื่น_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่09 คลื่น โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่09_คลื่น_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/cb5n3ywfp3h0d8u/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%209%20%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 419
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่09_คลื่นกล_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่09 คลื่นกล PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่09_คลื่นกล_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b48.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1495
      },
      {
        "fileName": "เอกสารประกอบการเรียน_คลื่น_รวมฉบับเต็ม_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน คลื่น รวมฉบับเต็ม PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_คลื่น_รวมฉบับเต็ม_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99_merged.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1581
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่09_คลื่น_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่09 คลื่น SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่09_คลื่น_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/unit09wave-smte.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 3496
      },
      {
        "fileName": "เอกสารประกอบการสอน_คลื่นกล_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน คลื่นกล KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/01_สรุปเนื้อหา/เอกสารประกอบการสอน_คลื่นกล_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98811e0b884e0b8a5e0b8b7e0b988e0b899e0b881e0b8a51.pdf",
        "source": "KruSinchai",
        "sizeKB": 125
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_คลื่นกล_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท คลื่นกล PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_คลื่นกล_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/09.Waves.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1466
      },
      {
        "fileName": "ใบงานที่1_ส่วนประกอบของคลื่น_PhysicsPaple.pdf",
        "title": "ใบงานที่1 ส่วนประกอบของคลื่น PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/02_ข้อสอบและเฉลย/ใบงานที่1_ส่วนประกอบของคลื่น_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/%E0%B9%83%E0%B8%9A%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%201%20%E0%B8%AA%E0%B9%88%E0%B8%A7%E0%B8%99%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%AD%E0%B8%9A%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 142
      },
      {
        "fileName": "ใบงานที่2_แบบฝึกหัดอัตราเร็วคลื่น_PhysicsPaple.pdf",
        "title": "ใบงานที่2 แบบฝึกหัดอัตราเร็วคลื่น PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/02_ข้อสอบและเฉลย/ใบงานที่2_แบบฝึกหัดอัตราเร็วคลื่น_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B9%83%E0%B8%9A%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%202%20%E0%B9%81%E0%B8%9A%E0%B8%9A%E0%B8%9D%E0%B8%B6%E0%B8%81%E0%B8%AB%E0%B8%B1%E0%B8%94%E0%B8%AD%E0%B8%B1%E0%B8%95%E0%B8%A3%E0%B8%B2%E0%B9%80%E0%B8%A3%E0%B9%87%E0%B8%A7%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 124
      },
      {
        "fileName": "ใบงานที่3_การหักเหของคลื่น_PhysicsPaple.pdf",
        "title": "ใบงานที่3 การหักเหของคลื่น PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/02_ข้อสอบและเฉลย/ใบงานที่3_การหักเหของคลื่น_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B9%83%E0%B8%9A%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%203%20%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%AB%E0%B8%B1%E0%B8%81%E0%B9%80%E0%B8%AB%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 162
      },
      {
        "fileName": "ใบงานที่4_การแทรกสอดของคลื่น_PhysicsPaple.pdf",
        "title": "ใบงานที่4 การแทรกสอดของคลื่น PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/02_ข้อสอบและเฉลย/ใบงานที่4_การแทรกสอดของคลื่น_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B9%83%E0%B8%9A%E0%B8%87%E0%B8%B2%E0%B8%99%E0%B8%97%E0%B8%B5%E0%B9%88%204%20%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%97%E0%B8%A3%E0%B8%81%E0%B8%AA%E0%B8%AD%E0%B8%94%E0%B8%82%E0%B8%AD%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 174
      },
      {
        "fileName": "รวมโจทย์แยกบท_คลื่น_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท คลื่น ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_09_คลื่นกล/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_คลื่น_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1cAd6PMcvLngJAQDhX_Rl0L-8YMQcykR-/view",
        "source": "Tonsonphysics",
        "sizeKB": 8005
      }
    ]
  },
  {
    "ch": 10,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 3",
    "title": "บทที่ 10: แสงเชิงคลื่น",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่10_แสงเชิงคลื่น_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่10 แสงเชิงคลื่น โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่10_แสงเชิงคลื่น_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/rnxhmz9uiookg0h/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%2010%20%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 128
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_แสงเชิงฟิสิกส์_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ แสงเชิงฟิสิกส์ PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_แสงเชิงฟิสิกส์_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b411.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 796
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่10_แสงเชิงคลื่น_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่10 แสงเชิงคลื่น SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่10_แสงเชิงคลื่น_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%2010%20%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99%20.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 940
      },
      {
        "fileName": "เอกสารประกอบการเรียน_แสงเชิงคลื่น_ชุด2_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน แสงเชิงคลื่น ชุด2 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_แสงเชิงคลื่น_ชุด2_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B9%80%E0%B8%AD%E0%B8%81%E0%B8%AA%E0%B8%B2%E0%B8%A3%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B8%84%E0%B8%A5%E0%B8%B7%E0%B9%88%E0%B8%99.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 4240
      },
      {
        "fileName": "เอกสารประกอบการสอน_แสงเชิงคลื่น_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน แสงเชิงคลื่น KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/01_สรุปเนื้อหา/เอกสารประกอบการสอน_แสงเชิงคลื่น_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98813e0b981e0b8aae0b887.pdf",
        "source": "KruSinchai",
        "sizeKB": 147
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_แสงเชิงคลื่น_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท แสงเชิงคลื่น PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_แสงเชิงคลื่น_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/10Wave_Optics.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 632
      },
      {
        "fileName": "รวมโจทย์แยกบท_แสงเชิงฟิสิกส์_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท แสงเชิงฟิสิกส์ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_10_แสงเชิงคลื่น/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_แสงเชิงฟิสิกส์_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1iwBRQE3jHwS_z6Rs6UolNHanEsMFbzmT/view",
        "source": "Tonsonphysics",
        "sizeKB": 2374
      },
      {
        "title": "IJSO ฟิสิกส์ physics 23nd ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-23nd-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-23nd-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0013-a176fc.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 625,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 2nd ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-2nd-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-2nd-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0014-1fa68a.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 377,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 2nd ijso round1 solution",
        "fileName": "IJSO_ฟิสิกส์_physics-2nd-ijso-round1-solution.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-2nd-ijso-round1-solution.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0015-0c2fb2.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 119,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 11,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 3",
    "title": "บทที่ 11: แสงเชิงรังสี",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่11_แสงเชิงรังสี_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่11 แสงเชิงรังสี โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่11_แสงเชิงรังสี_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/fx5g9w3z0o7wgep/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%2011%20%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B8%A3%E0%B8%B1%E0%B8%87%E0%B8%AA%E0%B8%B5.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 314
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_แสงและทัศนอุปกรณ์_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ แสงและทัศนอุปกรณ์ PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_แสงและทัศนอุปกรณ์_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b410.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1909
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่11_แสงเชิงรังสี_ชุด2_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่11 แสงเชิงรังสี ชุด2 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่11_แสงเชิงรังสี_ชุด2_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/unit11_light.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 5379
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่11_แสงเชิงรังสี_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่11 แสงเชิงรังสี SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่11_แสงเชิงรังสี_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%2011%20%E0%B9%81%E0%B8%AA%E0%B8%87%E0%B9%80%E0%B8%8A%E0%B8%B4%E0%B8%87%E0%B8%A3%E0%B8%B1%E0%B8%87%E0%B8%AA%E0%B8%B5%20.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1453
      },
      {
        "fileName": "เอกสารประกอบการสอน_แสงและทัศนอุปกรณ์_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน แสงและทัศนอุปกรณ์ KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/01_สรุปเนื้อหา/เอกสารประกอบการสอน_แสงและทัศนอุปกรณ์_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98814e0b981e0b8aae0b887e0b981e0b8a5e0b8b0e0b897e0b8b1e0b8a8e0b899e0b8ade0b8b8e0b89be0b881e0b8a3e0b893e0b98c.pdf",
        "source": "KruSinchai",
        "sizeKB": 325
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_แสงเชิงเรขาคณิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ แสงเชิงเรขาคณิต ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/02_ข้อสอบและเฉลย/ข้อสอบ_แสงเชิงเรขาคณิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/14/200ae62a07d3df1c28cb621284e75e39.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 212
      },
      {
        "fileName": "ข้อสอบ_แสงเชิงเรขาคณิต_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ แสงเชิงเรขาคณิต ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/02_ข้อสอบและเฉลย/ข้อสอบ_แสงเชิงเรขาคณิต_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/15/2fdd8de94df045dabda47e84f5dbf924.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 610
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_แสงและการหักเห_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท แสงและการหักเห PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_แสงและการหักเห_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/11Ray_Optics.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 4425
      },
      {
        "fileName": "เฉลย_แสงเชิงเรขาคณิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย แสงเชิงเรขาคณิต ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/02_ข้อสอบและเฉลย/เฉลย_แสงเชิงเรขาคณิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/14/4b6b81618fb1a4ea790ef80134d9a970.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 413
      },
      {
        "fileName": "เฉลย_แสงเชิงเรขาคณิต_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย แสงเชิงเรขาคณิต ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/02_ข้อสอบและเฉลย/เฉลย_แสงเชิงเรขาคณิต_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/15/1ecc75ef6c717babe57cc7b4047c9fae.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 866
      },
      {
        "fileName": "รวมโจทย์แยกบท_แสงเชิงเรขาคณิต_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท แสงเชิงเรขาคณิต ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_11_แสงเชิงรังสี/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_แสงเชิงเรขาคณิต_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1C_0jW7OUZgZACq28jCT_SVOJOH8MiP0U/view",
        "source": "Tonsonphysics",
        "sizeKB": 15505
      }
    ]
  },
  {
    "ch": 12,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 4",
    "title": "บทที่ 12: เสียง",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่12_เสียง_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่12 เสียง โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_12_เสียง/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่12_เสียง_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/gkinqnkghdx75uk/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88%2012%20%E0%B9%80%E0%B8%AA%E0%B8%B5%E0%B8%A2%E0%B8%87.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 338
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_เสียง_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ เสียง PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_12_เสียง/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_เสียง_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b49.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 2218
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่12_เสียง_ชุด2_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่12 เสียง ชุด2 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_12_เสียง/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่12_เสียง_ชุด2_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/SOUND-m5-sc30202.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 5069
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่12_เสียง_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่12 เสียง SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_12_เสียง/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่12_เสียง_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://pic.physicspaple.com/%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%88-12-%E0%B9%80%E0%B8%AA%E0%B8%B5%E0%B8%A2%E0%B8%87.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 2313
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่12_เสียง_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่12 เสียง KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_12_เสียง/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่12_เสียง_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98812e0b980e0b8aae0b8b5e0b8a2e0b887.pdf",
        "source": "KruSinchai",
        "sizeKB": 311
      }
    ],
    "exams": [
      {
        "fileName": "รวมโจทย์แยกบท_เสียง_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท เสียง ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_12_เสียง/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_เสียง_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1x7noeSsqd6Q5ru6wk0XQDGIx_o8ncP7C/view",
        "source": "Tonsonphysics",
        "sizeKB": 5077
      },
      {
        "title": "IJSO ฟิสิกส์ physics 3rd ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-3rd-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-3rd-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0016-4037de.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 475,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 3rd ijso round1 solution",
        "fileName": "IJSO_ฟิสิกส์_physics-3rd-ijso-round1-solution.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-3rd-ijso-round1-solution.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0017-1a0528.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 98,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 4th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-4th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-4th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0018-f39246.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 757,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 5th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-5th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-5th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0019-4ae00a.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 562,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 13,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 4",
    "title": "บทที่ 13: ไฟฟ้าสถิต",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่13_ไฟฟ้าสถิต_ชุด1_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่13 ไฟฟ้าสถิต ชุด1 โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่13_ไฟฟ้าสถิต_ชุด1_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/scl/fi/zwwdlveoi8u0t7lukm130/13.pdf?rlkey=aiqe4c6qoyism9iyi0zmdg6u9&dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 172
      },
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่13_ไฟฟ้าสถิต_ชุด2_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่13 ไฟฟ้าสถิต ชุด2 โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่13_ไฟฟ้าสถิต_ชุด2_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/yj4e3b1hxv48yed/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B9%84%E0%B8%9F%E0%B8%9F%E0%B9%89%E0%B8%B2%E0%B8%AA%E0%B8%96%E0%B8%B4%E0%B8%95.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 197
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่13_ไฟฟ้าสถิต_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่13 ไฟฟ้าสถิต PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่13_ไฟฟ้าสถิต_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b412.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 2379
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่13_ไฟฟ้าสถิต_ชุด2_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่13 ไฟฟ้าสถิต ชุด2 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่13_ไฟฟ้าสถิต_ชุด2_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/2569/13staticelec%2830203%29.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 3174
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่13_ไฟฟ้าสถิต_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่13 ไฟฟ้าสถิต SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่13_ไฟฟ้าสถิต_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/2569/13staticelec%2830208%29.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 3601
      },
      {
        "fileName": "เอกสารประกอบการสอน_ไฟฟ้าสถิต_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน ไฟฟ้าสถิต KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/01_สรุปเนื้อหา/เอกสารประกอบการสอน_ไฟฟ้าสถิต_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98815e0b984e0b89fe0b89fe0b989e0b8b2e0b8aae0b896e0b8b4e0b895.pdf",
        "source": "KruSinchai",
        "sizeKB": 673
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_ไฟฟ้าสถิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ ไฟฟ้าสถิต ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/02_ข้อสอบและเฉลย/ข้อสอบ_ไฟฟ้าสถิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/11/c766e94881125e36a00355e1b4601961.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 235
      },
      {
        "fileName": "เฉลย_ไฟฟ้าสถิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย ไฟฟ้าสถิต ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/02_ข้อสอบและเฉลย/เฉลย_ไฟฟ้าสถิต_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/11/4603b7d077439172cd4926092ebd4e35.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 411
      },
      {
        "fileName": "รวมโจทย์แยกบท_ไฟฟ้าสถิต_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ไฟฟ้าสถิต ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_13_ไฟฟ้าสถิต/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ไฟฟ้าสถิต_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/19jUbN7_t63ID_l9bEjvGc_lO0xXUfnUy/view",
        "source": "Tonsonphysics",
        "sizeKB": 13987
      },
      {
        "title": "IJSO ฟิสิกส์ physics 5th ijso round1 solution",
        "fileName": "IJSO_ฟิสิกส์_physics-5th-ijso-round1-solution.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-5th-ijso-round1-solution.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0020-c56b6a.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 74,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 6th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-6th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-6th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0021-06a599.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 651,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 14,
    "grade": "ม.5",
    "book": "ม.5 เล่ม 4",
    "title": "บทที่ 14: ไฟฟ้ากระแส",
    "summaries": [
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่14_ไฟฟ้ากระแส_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่14 ไฟฟ้ากระแส PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่14_ไฟฟ้ากระแส_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b413.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1689
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่14_ไฟฟ้ากระแสตรง_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่14 ไฟฟ้ากระแสตรง SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่14_ไฟฟ้ากระแสตรง_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/unit14DirectCurrent502.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 2252
      },
      {
        "fileName": "เอกสารประกอบการสอน_ไฟฟ้ากระแส_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน ไฟฟ้ากระแส KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/01_สรุปเนื้อหา/เอกสารประกอบการสอน_ไฟฟ้ากระแส_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98816e0b984e0b89fe0b89fe0b989e0b8b2e0b981e0b8a1e0b988e0b980e0b8abe0b8a5e0b987e0b8811.pdf",
        "source": "KruSinchai",
        "sizeKB": 212
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2558 58 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0161-1fb77b.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1962,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2558 58 m5 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m5_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2558_58_m5_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0162-669211.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1460,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_ไฟฟ้ากระแสตรง_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ ไฟฟ้ากระแสตรง ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/02_ข้อสอบและเฉลย/ข้อสอบ_ไฟฟ้ากระแสตรง_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/12/93c42b0b9dd24fed2ebd7d5bfe3008c5.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 279
      },
      {
        "fileName": "ข้อสอบ_ไฟฟ้ากระแสตรง_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ ไฟฟ้ากระแสตรง ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/02_ข้อสอบและเฉลย/ข้อสอบ_ไฟฟ้ากระแสตรง_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/13/8c17ffdfc28bc9f00bac6efafb72ff89.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 257
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ไฟฟ้ากระแส_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ไฟฟ้ากระแส PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ไฟฟ้ากระแส_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/14.Current_Electricity.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 899
      },
      {
        "fileName": "เฉลย_ไฟฟ้ากระแสตรง_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย ไฟฟ้ากระแสตรง ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/02_ข้อสอบและเฉลย/เฉลย_ไฟฟ้ากระแสตรง_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/12/e19da4702209e2aa8bac4cbc3e1dacf3.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 266
      },
      {
        "fileName": "เฉลย_ไฟฟ้ากระแสตรง_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย ไฟฟ้ากระแสตรง ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/02_ข้อสอบและเฉลย/เฉลย_ไฟฟ้ากระแสตรง_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/13/db82ce93f65ae2f5218737a1d7f5e39c.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 385
      },
      {
        "fileName": "รวมโจทย์แยกบท_ไฟฟ้ากระแสตรง_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ไฟฟ้ากระแสตรง ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_14_ไฟฟ้ากระแส/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ไฟฟ้ากระแสตรง_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1cQz1QLBXJ9bcpANpEWWALsK_5oJe-RYf/view",
        "source": "Tonsonphysics",
        "sizeKB": 20555
      }
    ]
  },
  {
    "ch": 15,
    "grade": "ม.6",
    "book": "ม.6 เล่ม 5",
    "title": "บทที่ 15: แม่เหล็กและไฟฟ้า",
    "summaries": [
      {
        "fileName": "ทบทวนสรุป_ไฟฟ้ากระแสและแม่เหล็กไฟฟ้า_โกเอก.pdf",
        "title": "ทบทวนสรุป ไฟฟ้ากระแสและแม่เหล็กไฟฟ้า โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/01_สรุปเนื้อหา/ทบทวนสรุป_ไฟฟ้ากระแสและแม่เหล็กไฟฟ้า_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/gax4urr7tf3cpay/%E0%B8%97%E0%B8%9A%E0%B8%97%E0%B8%A7%E0%B8%99M5%E0%B9%84%E0%B8%9F%E0%B8%9F%E0%B9%89%E0%B8%B2%E0%B9%81%E0%B8%A1%E0%B9%88%E0%B9%80%E0%B8%AB%E0%B8%A5%E0%B9%87%E0%B8%81%20youtube%2057.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 193
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่15_ไฟฟ้าและแม่เหล็ก_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่15 ไฟฟ้าและแม่เหล็ก PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่15_ไฟฟ้าและแม่เหล็ก_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b415.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1771
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่15_แม่เหล็กและไฟฟ้า_ชุด2_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่15 แม่เหล็กและไฟฟ้า ชุด2 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่15_แม่เหล็กและไฟฟ้า_ชุด2_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/2569/15Electromagneti30203%29.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 5050
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่15_แม่เหล็กและไฟฟ้า_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่15 แม่เหล็กและไฟฟ้า SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่15_แม่เหล็กและไฟฟ้า_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/2569/15Electromagneti%2830208%29.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 5162
      },
      {
        "fileName": "เอกสารประกอบการสอน_ไฟฟ้ากระแสสลับ_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน ไฟฟ้ากระแสสลับ KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/01_สรุปเนื้อหา/เอกสารประกอบการสอน_ไฟฟ้ากระแสสลับ_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98818e0b984e0b89fe0b89fe0b989e0b8b2e0b881e0b8a3e0b8b0e0b981e0b8aae0b8aae0b8a5e0b8b1e0b89a.pdf",
        "source": "KruSinchai",
        "sizeKB": 738
      },
      {
        "fileName": "เอกสารประกอบการสอน_ไฟฟ้าแม่เหล็ก_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน ไฟฟ้าแม่เหล็ก KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/01_สรุปเนื้อหา/เอกสารประกอบการสอน_ไฟฟ้าแม่เหล็ก_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98817e0b984e0b89fe0b89fe0b989e0b8b2e0b981e0b8a1e0b988e0b980e0b8abe0b8a5e0b987e0b8812.pdf",
        "source": "KruSinchai",
        "sizeKB": 215
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ไฟฟ้าและแม่เหล็ก_Part1_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ไฟฟ้าและแม่เหล็ก Part1 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ไฟฟ้าและแม่เหล็ก_Part1_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/15Electromagnetism_P1.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1455
      },
      {
        "fileName": "รวมโจทย์แยกบท_ไฟฟ้ากระแสสลับ_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ไฟฟ้ากระแสสลับ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ไฟฟ้ากระแสสลับ_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1010fZvr5bJbrVb9Dei7iyvQuXIy3YW6b/view",
        "source": "Tonsonphysics",
        "sizeKB": 7991
      },
      {
        "fileName": "รวมโจทย์แยกบท_แม่เหล็กไฟฟ้า_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท แม่เหล็กไฟฟ้า ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_15_แม่เหล็กและไฟฟ้า/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_แม่เหล็กไฟฟ้า_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1xHno-Hv7Zj_TPIuoj8tx4iR1zzxjnN4I/view",
        "source": "Tonsonphysics",
        "sizeKB": 16802
      },
      {
        "title": "IJSO ฟิสิกส์ physics 6th ijso round1 solution",
        "fileName": "IJSO_ฟิสิกส์_physics-6th-ijso-round1-solution.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-6th-ijso-round1-solution.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0022-0e8662.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 154,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 7th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-7th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-7th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0023-1ae0fa.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 605,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 16,
    "grade": "ม.6",
    "book": "ม.6 เล่ม 5",
    "title": "บทที่ 16: ความร้อนและแก๊ส",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_ความร้อนและแก๊ส_ชุด1_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ ความร้อนและแก๊ส ชุด1 โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_ความร้อนและแก๊ส_ชุด1_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/nv4yitexzser8m1/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%8818%20%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B8%A3%E0%B9%89%E0%B8%AD%E0%B8%99%E0%B9%81%E0%B8%A5%E0%B8%B0%E0%B9%81%E0%B8%81%E0%B9%8A%E0%B8%AA.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 152
      },
      {
        "fileName": "ติวสรุปฟิสิกส์_ความร้อนและแก๊ส_ชุด2_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ ความร้อนและแก๊ส ชุด2 โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_ความร้อนและแก๊ส_ชุด2_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/3t6gwthgjjinvj4/M618.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 434
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_ความร้อนและแก๊ส_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ ความร้อนและแก๊ส PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_ความร้อนและแก๊ส_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b8955.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1290
      },
      {
        "fileName": "เอกสารประกอบการสอน_ความร้อนและแก๊ส_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน ความร้อนและแก๊ส KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/01_สรุปเนื้อหา/เอกสารประกอบการสอน_ความร้อนและแก๊ส_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98810e0b884e0b8a7e0b8b2e0b8a1e0b8a3e0b989e0b8ade0b8991.pdf",
        "source": "KruSinchai",
        "sizeKB": 200
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2559 59 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2559_59_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2559_59_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0163-6e4258.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1815,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ความร้อนและอุณหภูมิ_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ความร้อนและอุณหภูมิ PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ความร้อนและอุณหภูมิ_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/16Heat_Temp.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 396
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ทฤษฎีจลน์ของแก๊ส_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ทฤษฎีจลน์ของแก๊ส PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ทฤษฎีจลน์ของแก๊ส_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/16Kinetic_Gas_Theory.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 336
      },
      {
        "fileName": "รวมโจทย์แยกบท_แก๊สและเทอร์โมไดนามิกส์_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท แก๊สและเทอร์โมไดนามิกส์ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_แก๊สและเทอร์โมไดนามิกส์_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1DUTOKKa5E-QKcemznddVb8RiO3YmPgJ5/view",
        "source": "Tonsonphysics",
        "sizeKB": 8298
      },
      {
        "fileName": "รวมโจทย์แยกบท_ความร้อน_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ความร้อน ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_16_ความร้อนและแก๊ส/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ความร้อน_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1MOCrVKappUx6_qeiTqeGix96azOnryFP/view",
        "source": "Tonsonphysics",
        "sizeKB": 5361
      },
      {
        "title": "IJSO ฟิสิกส์ physics 7th ijso round1 solution",
        "fileName": "IJSO_ฟิสิกส์_physics-7th-ijso-round1-solution.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-7th-ijso-round1-solution.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0024-efd45c.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 72,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 17,
    "grade": "ม.6",
    "book": "ม.6 เล่ม 5",
    "title": "บทที่ 17: ของแข็งและของไหล",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่17_ของแข็งและของไหล_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่17 ของแข็งและของไหล โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่17_ของแข็งและของไหล_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/s1v39zbxug6qb0p/M617.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 337
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_ของไหล_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ ของไหล PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_ของไหล_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b8954.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1560
      },
      {
        "fileName": "เอกสารประกอบการสอน_ของไหล_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน ของไหล KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/01_สรุปเนื้อหา/เอกสารประกอบการสอน_ของไหล_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b9889e0b882e0b8ade0b887e0b984e0b8abe0b8a51.pdf",
        "source": "KruSinchai",
        "sizeKB": 405
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2559 59 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2559_59_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2559_59_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0164-2b3394.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 3621,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2560 60 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2560_60_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2560_60_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0165-28fd98.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 442,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบ_กลศาสตร์ของไหล_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ กลศาสตร์ของไหล ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/ข้อสอบ_กลศาสตร์ของไหล_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/9/93a195c0b4bd57ad224f16dbddc9f219.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 254
      },
      {
        "fileName": "ข้อสอบ_กลศาสตร์ของไหล_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "ข้อสอบ กลศาสตร์ของไหล ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/ข้อสอบ_กลศาสตร์ของไหล_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/10/a0cbd0f941790a96d1df21564a29d76d.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 274
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ของแข็ง_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ของแข็ง PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ของแข็ง_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/17.Solids.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 588
      },
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ของไหล_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ของไหล PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ของไหล_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/18.Fluids.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 887
      },
      {
        "fileName": "เฉลย_กลศาสตร์ของไหล_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย กลศาสตร์ของไหล ชุดที่1 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/เฉลย_กลศาสตร์ของไหล_ชุดที่1_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/9/6ededa2af6dc8342160dcf8db939a3b1.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 330
      },
      {
        "fileName": "เฉลย_กลศาสตร์ของไหล_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "title": "เฉลย กลศาสตร์ของไหล ชุดที่2 สมาคมฟิสิกส์ไทย",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/เฉลย_กลศาสตร์ของไหล_ชุดที่2_สมาคมฟิสิกส์ไทย.pdf",
        "onlineUrl": "https://www.thaiphysoc.org/uploaded/file/exam/10/450b8f378f1aa013d5dec80e55ecfbc5.pdf",
        "source": "สมาคมฟิสิกส์ไทย",
        "sizeKB": 322
      },
      {
        "fileName": "รวมโจทย์แยกบท_ของแข็ง_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ของแข็ง ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ของแข็ง_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1wK5YBHCklTvPWEUvNK-IQSTBpOGzHDWE/view",
        "source": "Tonsonphysics",
        "sizeKB": 3255
      },
      {
        "fileName": "รวมโจทย์แยกบท_ของไหล_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ของไหล ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_17_ของแข็งและของไหล/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ของไหล_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1xMvlH2TFepingh7mqu1rjlcIIg1__t-J/view",
        "source": "Tonsonphysics",
        "sizeKB": 17449
      }
    ]
  },
  {
    "ch": 18,
    "grade": "ม.6",
    "book": "ม.6 เล่ม 6",
    "title": "บทที่ 18: คลื่นแม่เหล็กไฟฟ้า",
    "summaries": [
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_คลื่นแม่เหล็กไฟฟ้า_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ คลื่นแม่เหล็กไฟฟ้า PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_18_คลื่นแม่เหล็กไฟฟ้า/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_คลื่นแม่เหล็กไฟฟ้า_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b895e0b8b416.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 827
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่18_คลื่นแม่เหล็กไฟฟ้า_ชุด2_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่18 คลื่นแม่เหล็กไฟฟ้า ชุด2 PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_18_คลื่นแม่เหล็กไฟฟ้า/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่18_คลื่นแม่เหล็กไฟฟ้า_ชุด2_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/18ElectromagneticWave506.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1279
      },
      {
        "fileName": "เอกสารประกอบการเรียน_บทที่18_คลื่นแม่เหล็กไฟฟ้า_SMTE_PhysicsPaple.pdf",
        "title": "เอกสารประกอบการเรียน บทที่18 คลื่นแม่เหล็กไฟฟ้า SMTE PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_18_คลื่นแม่เหล็กไฟฟ้า/01_สรุปเนื้อหา/เอกสารประกอบการเรียน_บทที่18_คลื่นแม่เหล็กไฟฟ้า_SMTE_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/18ElectromagneticWave502.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 1373
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2561 61 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2561_61_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2561_61_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0166-089821.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1157,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2562 62 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2562_62_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2562_62_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0167-808398.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 912,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "รวมโจทย์แยกบท_คลื่นแม่เหล็กไฟฟ้า_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท คลื่นแม่เหล็กไฟฟ้า ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_18_คลื่นแม่เหล็กไฟฟ้า/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_คลื่นแม่เหล็กไฟฟ้า_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1JlRLLJYv4wnyg4Jx9loZrnTP7TXUBYDd/view",
        "source": "Tonsonphysics",
        "sizeKB": 2453
      },
      {
        "title": "IJSO ฟิสิกส์ physics 8th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-8th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-8th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0025-04076d.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 427,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 8th ijso round1 solution",
        "fileName": "IJSO_ฟิสิกส์_physics-8th-ijso-round1-solution.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-8th-ijso-round1-solution.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0026-b54f74.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 406,
        "isHtml": false
      },
      {
        "title": "IJSO ฟิสิกส์ physics 9th ijso round1 problem",
        "fileName": "IJSO_ฟิสิกส์_physics-9th-ijso-round1-problem.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_ฟิสิกส์_physics-9th-ijso-round1-problem.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0027-9f4a78.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 213,
        "isHtml": false
      },
      {
        "title": "IJSO รอบ1 2548 ชุดที่1 ปี 2548",
        "fileName": "IJSO_รอบ1_2548_ชุดที่1_ปี_2548.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_รอบ1_2548_ชุดที่1_ปี_2548.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0028-0952de.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 464,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 19,
    "grade": "ม.6",
    "book": "ม.6 เล่ม 6",
    "title": "บทที่ 19: ฟิสิกส์อะตอม",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่19_ฟิสิกส์อะตอม_ชุด1_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่19 ฟิสิกส์อะตอม ชุด1 โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_19_ฟิสิกส์อะตอม/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่19_ฟิสิกส์อะตอม_ชุด1_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/giyfb42sba48s8b/%E0%B8%95%E0%B8%B4%E0%B8%A7%E0%B8%AA%E0%B8%A3%E0%B8%B8%E0%B8%9B%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%20%E0%B8%9A%E0%B8%97%E0%B8%97%E0%B8%B5%E0%B9%8819%20%E0%B8%9F%E0%B8%B4%E0%B8%AA%E0%B8%B4%E0%B8%81%E0%B8%AA%E0%B9%8C%E0%B8%AD%E0%B8%B0%E0%B8%95%E0%B8%AD%E0%B8%A1.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 292
      },
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่19_ฟิสิกส์อะตอม_ชุด2_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่19 ฟิสิกส์อะตอม ชุด2 โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_19_ฟิสิกส์อะตอม/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่19_ฟิสิกส์อะตอม_ชุด2_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/znf7nmpgwupw8fw/M619.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 407
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่19_ฟิสิกส์อะตอม_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่19 ฟิสิกส์อะตอม PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_19_ฟิสิกส์อะตอม/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่19_ฟิสิกส์อะตอม_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b8956.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1640
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่19_ฟิสิกส์อะตอม_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่19 ฟิสิกส์อะตอม KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_19_ฟิสิกส์อะตอม/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่19_ฟิสิกส์อะตอม_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98819e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98ce0b8ade0b8b0e0b895e0b8ade0b8a1.pdf",
        "source": "KruSinchai",
        "sizeKB": 102
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2562 62 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2562_62_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2562_62_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0168-17851d.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1856,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ฟิสิกส์อะตอม_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ฟิสิกส์อะตอม PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_19_ฟิสิกส์อะตอม/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ฟิสิกส์อะตอม_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/19.Atomic_Physics.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 962
      },
      {
        "fileName": "รวมโจทย์แยกบท_ฟิสิกส์อะตอม_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ฟิสิกส์อะตอม ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_19_ฟิสิกส์อะตอม/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ฟิสิกส์อะตอม_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1CscJzLsM605ckdN8EOFB1KjqiV7v5wUa/view",
        "source": "Tonsonphysics",
        "sizeKB": 2359
      },
      {
        "title": "IJSO รอบ1 2549 ชุดที่1 ปี 2549",
        "fileName": "IJSO_รอบ1_2549_ชุดที่1_ปี_2549.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_รอบ1_2549_ชุดที่1_ปี_2549.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0029-6290fd.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 537,
        "isHtml": false
      },
      {
        "title": "IJSO รอบ1 2549 ijso 49 math round1",
        "fileName": "IJSO_รอบ1_2549_ijso-49-math-round1.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_รอบ1_2549_ijso-49-math-round1.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0030-781c71.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 490,
        "isHtml": false
      },
      {
        "title": "IJSO รอบ1 2551 ชุดที่1 ปี 2551",
        "fileName": "IJSO_รอบ1_2551_ชุดที่1_ปี_2551.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_รอบ1_2551_ชุดที่1_ปี_2551.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0031-dfa120.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 599,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 20,
    "grade": "ม.6",
    "book": "ม.6 เล่ม 6",
    "title": "บทที่ 20: ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค",
    "summaries": [
      {
        "fileName": "ติวสรุปฟิสิกส์_บทที่20_ฟิสิกส์นิวเคลียร์และอนุภาค_โกเอก.pdf",
        "title": "ติวสรุปฟิสิกส์ บทที่20 ฟิสิกส์นิวเคลียร์และอนุภาค โกเอก",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_20_ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค/01_สรุปเนื้อหา/ติวสรุปฟิสิกส์_บทที่20_ฟิสิกส์นิวเคลียร์และอนุภาค_โกเอก.pdf",
        "onlineUrl": "https://www.dropbox.com/s/t6slg50izp9d7et/M620.pdf?dl=1",
        "source": "ฟิสิกส์โกเอก",
        "sizeKB": 332
      },
      {
        "fileName": "สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่20_ฟิสิกส์นิวเคลียร์_PEC9.pdf",
        "title": "สรุปและแบบฝึกหัด ติวสบายฟิสิกส์ บทที่20 ฟิสิกส์นิวเคลียร์ PEC9",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_20_ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค/01_สรุปเนื้อหา/สรุปและแบบฝึกหัด_ติวสบายฟิสิกส์_บทที่20_ฟิสิกส์นิวเคลียร์_PEC9.pdf",
        "onlineUrl": "https://03501vivat.wordpress.com/wp-content/uploads/2017/02/e0b895e0b8b4e0b8a7e0b8aae0b89ae0b8b2e0b8a2e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98c-e0b980e0b89ee0b8b4e0b988e0b8a1e0b980e0b8957.pdf",
        "source": "ติวสบายฟิสิกส์ (PEC9)",
        "sizeKB": 1271
      },
      {
        "fileName": "เอกสารประกอบการสอน_บทที่20_ฟิสิกส์นิวเคลียร์_KruSinchai.pdf",
        "title": "เอกสารประกอบการสอน บทที่20 ฟิสิกส์นิวเคลียร์ KruSinchai",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_20_ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค/01_สรุปเนื้อหา/เอกสารประกอบการสอน_บทที่20_ฟิสิกส์นิวเคลียร์_KruSinchai.pdf",
        "onlineUrl": "https://krusinchai.wordpress.com/wp-content/uploads/2011/12/e0b89ae0b897e0b897e0b8b5e0b98820e0b89fe0b8b4e0b8aae0b8b4e0b881e0b8aae0b98ce0b899e0b8b4e0b8a7e0b980e0b884e0b8a5e0b8b5e0b8a2e0b8a3e0b98c2.pdf",
        "source": "KruSinchai",
        "sizeKB": 87
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2563 63 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2563_63_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2563_63_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0169-3d59c4.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 275,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2563 63 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2563_63_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2563_63_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0170-fd1701.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 1842,
        "isHtml": false
      }
    ],
    "exams": [
      {
        "fileName": "ข้อสอบA-Levelแยกบท_ฟิสิกส์นิวเคลียร์_PhysicsPaple.pdf",
        "title": "ข้อสอบA-Levelแยกบท ฟิสิกส์นิวเคลียร์ PhysicsPaple",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_20_ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค/02_ข้อสอบและเฉลย/ข้อสอบA-Levelแยกบท_ฟิสิกส์นิวเคลียร์_PhysicsPaple.pdf",
        "onlineUrl": "https://doc.physicspaple.com/alevel64/20.Nuclear_Physics.pdf",
        "source": "PhysicsPaple",
        "sizeKB": 807
      },
      {
        "fileName": "รวมโจทย์แยกบท_ฟิสิกส์นิวเคลียร์_ทั้งบท_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ฟิสิกส์นิวเคลียร์ ทั้งบท Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_20_ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ฟิสิกส์นิวเคลียร์_ทั้งบท_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1uWjxx2PqaS29MtPoFkTBe3NuB12OaJGV/view",
        "source": "Tonsonphysics",
        "sizeKB": 2974
      },
      {
        "fileName": "รวมโจทย์แยกบท_ฟิสิกส์อนุภาคและจักรวาลวิทยา_Tonsonphysics.pdf",
        "title": "รวมโจทย์แยกบท ฟิสิกส์อนุภาคและจักรวาลวิทยา Tonsonphysics",
        "relPath": "18_ฟิสิกส์_ม.ปลาย_แยกครบ_20_บท_สรุปและข้อสอบ/บทที่_20_ฟิสิกส์นิวเคลียร์และฟิสิกส์อนุภาค/02_ข้อสอบและเฉลย/รวมโจทย์แยกบท_ฟิสิกส์อนุภาคและจักรวาลวิทยา_Tonsonphysics.pdf",
        "onlineUrl": "https://drive.google.com/file/d/1D39jRYz7UpdAASGKKiHzSRyIFOX6Z-MI/view",
        "source": "Tonsonphysics",
        "sizeKB": 993
      },
      {
        "title": "IJSO รอบ1 2552 ชุดที่1 ปี 2552",
        "fileName": "IJSO_รอบ1_2552_ชุดที่1_ปี_2552.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_รอบ1_2552_ชุดที่1_ปี_2552.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0032-9722bd.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 753,
        "isHtml": false
      },
      {
        "title": "IJSO รอบ1 2553 ชุดที่1 ปี 2553",
        "fileName": "IJSO_รอบ1_2553_ชุดที่1_ปี_2553.pdf",
        "relPath": "02_IJSO_วิทยาศาสตร์โอลิมปิก_ม.ต้น_ทุกรอบ_ทุกวิชา/01_รอบที่1_คัดเลือกรอบแรก_(ฟิสิกส์_เคมี_ชีวะ_คณิต)/IJSO_รอบ1_2553_ชุดที่1_ปี_2553.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-02-ijso/c02-0033-45741b.pdf",
        "source": "คลังข้อสอบและเอกสารจริง (GitHub Releases CDN)",
        "sizeKB": 639,
        "isHtml": false
      }
    ]
  },
  {
    "ch": 99,
    "grade": "ม.4–ม.6",
    "book": "ฟิสิกส์เพิ่มเติม",
    "title": "คลังข้อสอบและเอกสารฟิสิกส์เพิ่มเติม (PDF จริง 100%)",
    "summaries": [],
    "exams": [
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2543 43 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2543_43_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2543_43_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0127-c68231.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 143,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2543 43 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2543_43_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2543_43_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0128-30d4b7.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 168,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2544 44 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2544_44_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2544_44_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0129-519e69.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 89,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2544 44 เฉลย",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2544_44_เฉลย.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2544_44_เฉลย.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0130-e02494.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 86,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2545 45 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2545_45_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2545_45_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0131-d4b659.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 1213,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2546 46 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2546_46_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2546_46_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0132-1a2cb8.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 266,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2546 46 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2546_46_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2546_46_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0133-860ad2.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 540,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2547 47 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2547_47_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2547_47_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0134-a1a8c7.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 217,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2547 47 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2547_47_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2547_47_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0135-644538.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 438,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2548 48 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2548_48_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2548_48_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0136-319d02.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 181,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2548 48 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2548_48_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2548_48_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0137-6be557.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 171,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2549 49 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2549_49_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2549_49_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0138-467f17.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 323,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2549 49 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2549_49_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2549_49_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0139-189f47.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 516,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2550 50 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2550_50_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2550_50_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0140-59f29a.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 283,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2550 50 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2550_50_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2550_50_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0141-f19bef.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 486,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2551 51 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2551_51_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2551_51_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0142-ad11bd.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 328,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2551 51 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2551_51_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2551_51_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0143-142fc9.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 273,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2552 52 m4 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2552_52_m4_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2552_52_m4_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0144-21dacc.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 422,
        "isHtml": false
      },
      {
        "title": "สอวน ฟิสิกส์ คัดเลือกค่าย1 2552 52 m5 ข้อสอบ",
        "fileName": "สอวน_ฟิสิกส์_คัดเลือกค่าย1_2552_52_m5_ข้อสอบ.pdf",
        "relPath": "01_สอวน_POSN_และโอลิมปิกวิชาการ_ทุกวิชา_ทุกค่าย/02_ฟิสิกส์_(POSN_Physics_&_TPhO_&_สสวท)/01_คัดเลือกเข้าค่าย1_สอวน_ฟิสิกส์/สอวน_ฟิสิกส์_คัดเลือกค่าย1_2552_52_m5_ข้อสอบ.pdf",
        "onlineUrl": "https://github.com/dulyapungronsang/punplookloma/releases/download/archive-01-posn-a/c01-0145-b95250.pdf",
        "source": "คลังข้อสอบจริง (GitHub Releases CDN)",
        "sizeKB": 498,
        "isHtml": false
      }
    ]
  }
];
