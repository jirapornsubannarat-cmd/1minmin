import { useState, useEffect, useCallback, useRef } from "react";
import { Play, Pause } from "lucide-react";
import TimerCompleteDialog from "./TimerCompleteDialog";
import { useStudyStats } from "@/hooks/useStudyStats";

const TOTAL_SECONDS = 60;
const CIRCUMFERENCE = 2 * Math.PI * 45;

const TimerButton = () => {
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [showComplete, setShowComplete] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { addMinutes } = useStudyStats();

  const start = useCallback(() => {
    setIsRunning(true);
    if (secondsLeft === 0) setSecondsLeft(TOTAL_SECONDS);
  }, [secondsLeft]);

  const pause = useCallback(() => setIsRunning(false), []);

  useEffect(() => {
    if (!isRunning) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setShowComplete(true);
          addMinutes(1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  const progress = (TOTAL_SECONDS - secondsLeft) / TOTAL_SECONDS;
  const dashOffset = CIRCUMFERENCE * (1 - progress);

  const handleContinue = () => {
    setShowComplete(false);
    setSecondsLeft(TOTAL_SECONDS);
    setIsRunning(true);
  };

  const handleRest = () => {
    setShowComplete(false);
    setSecondsLeft(TOTAL_SECONDS);
  };

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <div className="flex flex-col items-center gap-6">
        <div className="relative flex items-center justify-center">
          {/* Background ring */}
          <svg width="180" height="180" className="rotate-[-90deg]">
            <circle
              cx="90"
              cy="90"
              r="45"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="6"
            />
            <circle
              cx="90"
              cy="90"
              r="45"
              fill="none"
              stroke="hsl(var(--primary))"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              className="transition-[stroke-dashoffset] duration-1000 ease-linear"
            />
          </svg>
          {/* Center button */}
          <button
            onClick={isRunning ? pause : start}
            className="absolute flex h-[120px] w-[120px] flex-col items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 active:scale-95 hover:shadow-xl"
          >
            {isRunning ? (
              <>
                <Pause size={28} />
                <span className="mt-1 text-2xl font-bold tabular-nums">
                  {formatTime(secondsLeft)}
                </span>
              </>
            ) : (
              <>
                <Play size={28} className="ml-1" />
                <span className="mt-1 text-sm font-medium">
                  {secondsLeft < TOTAL_SECONDS ? "ทำต่อ" : "เริ่ม 1 นาที"}
                </span>
              </>
            )}
          </button>
        </div>
      </div>

      <TimerCompleteDialog
        open={showComplete}
        onContinue={handleContinue}
        onRest={handleRest}
      />
    </>
  );
};

export default TimerButton;
