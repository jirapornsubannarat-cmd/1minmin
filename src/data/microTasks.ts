export interface MicroTask {
  id: string;
  text: string;
  category: string;
}

export const defaultMicroTasks: MicroTask[] = [
  { id: "t1", text: "อ่านสรุปเนื้อหา 1 หน้า", category: "อ่าน" },
  { id: "t2", text: "ท่องสูตร 1 สูตร", category: "ท่อง" },
  { id: "t3", text: "ทำโจทย์ 1 ข้อ", category: "ฝึกทำ" },
  { id: "t4", text: "ทบทวน Flashcard 1 ใบ", category: "ทบทวน" },
  { id: "t5", text: "เขียนสรุปสั้นๆ 1 ประโยค", category: "เขียน" },
  { id: "t6", text: "ดูคลิปสรุป 1 คลิป (< 3 นาที)", category: "ดู" },
  { id: "t7", text: "ทำข้อสอบเก่า 1 ข้อ", category: "ฝึกทำ" },
];
