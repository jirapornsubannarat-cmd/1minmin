export interface RankEntry {
  rank: number;
  name: string;
  avatar: string;
  score: number;
  totalQuizzes: number;
  rankTitle: string;
}

export const getRankTitle = (score: number): string => {
  if (score >= 90) return "🏆 แชมป์";
  if (score >= 70) return "⭐ เก่งมาก";
  if (score >= 50) return "💪 พยายามดี";
  if (score >= 30) return "🌱 กำลังเติบโต";
  return "🐣 เพิ่งเริ่ม";
};

export const sampleRanking: RankEntry[] = [
  { rank: 1, name: "มิ้นท์", avatar: "MT", score: 95, totalQuizzes: 48, rankTitle: "🏆 แชมป์" },
  { rank: 2, name: "เบนซ์", avatar: "BZ", score: 88, totalQuizzes: 42, rankTitle: "⭐ เก่งมาก" },
  { rank: 3, name: "พลอย", avatar: "PL", score: 82, totalQuizzes: 39, rankTitle: "⭐ เก่งมาก" },
  { rank: 4, name: "ตี๋", avatar: "TI", score: 75, totalQuizzes: 35, rankTitle: "⭐ เก่งมาก" },
  { rank: 5, name: "แพร", avatar: "PR", score: 68, totalQuizzes: 30, rankTitle: "💪 พยายามดี" },
  { rank: 6, name: "โอ๊ต", avatar: "OT", score: 55, totalQuizzes: 25, rankTitle: "💪 พยายามดี" },
  { rank: 7, name: "ฟ้า", avatar: "FA", score: 42, totalQuizzes: 20, rankTitle: "🌱 กำลังเติบโต" },
  { rank: 8, name: "เอิร์ธ", avatar: "ER", score: 35, totalQuizzes: 18, rankTitle: "🌱 กำลังเติบโต" },
];
