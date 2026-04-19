// Praise messages by score (correctness + speed bonus)
// score: "perfect" = correct + fast, "great" = correct, "ok" = wrong but tried, "timeout"

import type { EducationLevel } from "./flashcards";

export type PraiseTier = "perfect" | "great" | "ok" | "timeout";

const praise: Record<EducationLevel, Record<PraiseTier, string[]>> = {
  "ม.ต้น": {
    perfect: [
      "เริ่ดเกิน! สอบเข้า ม.4 ติดชัวร์ 🌟",
      "เก่งเวอร์! แบบนี้ติดโรงเรียนดังแน่ 🏫",
      "สุดยอด! เพื่อนต้องอิจฉาแน่ ✨",
      "เทพมาก! เก็บคะแนนเต็มได้ในไม่กี่วิ ⚡",
    ],
    great: [
      "ดีมาก! ใกล้เต็มแล้วนะ 💪",
      "เก่งแล้ว! อีกนิดเดียวเอง 🌱",
      "ทำได้ดี! เริ่มจับทางได้แล้ว ✨",
    ],
    ok: [
      "ไม่เป็นไร ลองใหม่ได้เสมอ 💛",
      "พลาดได้ แต่ไม่พลาดที่จะลอง 🌿",
      "ครั้งหน้าทำได้แน่ สู้ๆ 🤝",
    ],
    timeout: [
      "ไม่ทันก็ไม่เป็นไร ค่อยๆ คิดดู 🌙",
      "เวลาน้อยไปหน่อย ลองใหม่นะ ⏳",
    ],
  },
  "ม.ปลาย": {
    perfect: [
      "เริ่ดเกิน! TCAS นี้ติดแน่ 🎯",
      "เทพมาก! แอดติดอันดับต้นๆ ชัวร์ 🏆",
      "เก่งเว่อร์! คณะในฝันรอเธออยู่ 🌟",
      "สุดยอด! แบบนี้ Dek-Dent / Dek-Med สบาย 💎",
    ],
    great: [
      "ดีมาก! ใกล้เต็มแล้ว ลุยต่อ 💪",
      "เก่งแล้ว! ใกล้แอดติดแล้วนะ 🚀",
      "ทำได้ดี! พื้นฐานแน่นมาก ✨",
    ],
    ok: [
      "ไม่เป็นไร พลาดวันนี้ดีกว่าพลาดวันสอบ 💛",
      "ลองใหม่ได้นะ ทุกข้อคือบทเรียน 🌿",
      "เก่งที่ลอง! ครั้งหน้าทำได้แน่ 🤝",
    ],
    timeout: [
      "หมดเวลา! ลองใหม่อีกรอบนะ ⏳",
      "คิดช้าไปนิด ฝึกบ่อยๆ จะไวขึ้น 🌙",
    ],
  },
  "เภสัช ปี 1": {
    perfect: [
      "เริ่ดเกิน A มาแน่เทอมนี้ 💎",
      "เทพเคมีอินทรีย์! อ.ต้องทึ่งแน่ 🧪",
      "สุดยอด! GPA 4.00 รอเธออยู่ 🏆",
      "เก่งเว่อร์! แบบนี้ไม่ต้อง retake แน่นอน ✨",
      "เริ่ดมาก! Org Chem ไม่ใช่ฝันร้ายอีกต่อไป 🌟",
    ],
    great: [
      "ดีมาก! B+ ขึ้นไปชัวร์ 💪",
      "เก่งแล้ว! ใกล้ A แล้วนะ ลุยต่อ 🚀",
      "ทำได้ดี! Mechanism เริ่มเข้าหัวแล้ว ✨",
    ],
    ok: [
      "ไม่เป็นไร Org Chem ยากกับทุกคน 💛",
      "พลาดได้ ค่อยๆ ทำความเข้าใจ mechanism 🧬",
      "ลองใหม่นะ ทบทวนอีกรอบเดี๋ยวก็เก็ต 🌿",
    ],
    timeout: [
      "ไม่ทัน! mechanism ต้องฝึกบ่อยๆ จะไวขึ้น ⏳",
      "หมดเวลา ลองใหม่อีกรอบ สู้ๆ 🌙",
    ],
  },
};

export const getPraise = (
  level: EducationLevel,
  isCorrect: boolean,
  timedOut: boolean,
  timeLeft: number
): string => {
  let tier: PraiseTier;
  if (timedOut) tier = "timeout";
  else if (isCorrect && timeLeft >= 8) tier = "perfect";
  else if (isCorrect) tier = "great";
  else tier = "ok";

  const pool = praise[level][tier];
  return pool[Math.floor(Math.random() * pool.length)];
};
