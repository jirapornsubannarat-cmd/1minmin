export interface CommunityPost {
  id: string;
  author: string;
  avatar: string;
  level: "ม.ต้น" | "ม.ปลาย";
  category: string;
  title: string;
  content: string;
  likes: number;
  liked: boolean;
  timeAgo: string;
}

export const samplePosts: CommunityPost[] = [
  {
    id: "p1",
    author: "มิ้นท์",
    avatar: "MT",
    level: "ม.ปลาย",
    category: "เคมี",
    title: "สรุปโมลแบบเข้าใจง่าย",
    content: "1 โมล = 6.02 × 10²³ อนุภาค\nเหมือน 1 โหล = 12 ชิ้น\nมวล 1 โมล = เลขมวลอะตอม (g)\nเช่น C = 12 g/mol, O = 16 g/mol",
    likes: 234,
    liked: false,
    timeAgo: "2 ชม.",
  },
  {
    id: "p2",
    author: "เบนซ์",
    avatar: "BZ",
    level: "ม.ต้น",
    category: "คณิตศาสตร์",
    title: "วิธีจำสูตรพื้นที่ง่ายๆ",
    content: "สี่เหลี่ยม: กว้าง × ยาว\nสามเหลี่ยม: ½ × ฐาน × สูง\nวงกลม: πr²\nจำแค่ 3 อันนี้ก่อนพอ!",
    likes: 187,
    liked: false,
    timeAgo: "5 ชม.",
  },
  {
    id: "p3",
    author: "พลอย",
    avatar: "PL",
    level: "ม.ปลาย",
    category: "ภาษาอังกฤษ",
    title: "Tenses ใช้ยังไงไม่งง",
    content: "Simple = ทำเป็นประจำ/เสร็จแล้ว\nContinuous = กำลังทำอยู่\nPerfect = ทำมาแล้ว(ส่งผลถึงตอนนี้)\nดูคำบอกเวลาในประโยคช่วยได้!",
    likes: 312,
    liked: false,
    timeAgo: "1 วัน",
  },
  {
    id: "p4",
    author: "ตี๋",
    avatar: "TI",
    level: "ม.ต้น",
    category: "ชีววิทยา",
    title: "เซลล์พืช vs เซลล์สัตว์",
    content: "พืชมี: ผนังเซลล์ + คลอโรพลาสต์ + แวคิวโอลใหญ่\nสัตว์ไม่มี 3 อย่างนี้\nจำ: พืช = มีกำแพง สัตว์ = ไม่มี",
    likes: 156,
    liked: false,
    timeAgo: "1 วัน",
  },
  {
    id: "p5",
    author: "แพร",
    avatar: "PR",
    level: "ม.ปลาย",
    category: "ฟิสิกส์",
    title: "F = ma จำยังไงไม่ลืม",
    content: "Force = mass × acceleration\nแรง = มวล × ความเร่ง\nหน่วย: N = kg⋅m/s²\nเพิ่มแรง → เร่งขึ้น, เพิ่มมวล → เร่งยากขึ้น",
    likes: 198,
    liked: false,
    timeAgo: "2 วัน",
  },
];
