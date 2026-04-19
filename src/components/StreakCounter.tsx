import { Flame } from "lucide-react";

interface Props {
  minutes: number;
}

const StreakCounter = ({ minutes }: Props) => {
  if (minutes === 0) return null;

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
      <Flame size={16} />
      <span>วันนี้ทำไปแล้ว {minutes} นาที 👍</span>
    </div>
  );
};

export default StreakCounter;
