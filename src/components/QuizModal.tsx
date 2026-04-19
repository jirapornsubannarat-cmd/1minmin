import { useState, useEffect, useRef, useCallback } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { QuizQuestion, EducationLevel } from "@/data/flashcards";
import { getRankTitle } from "@/data/ranking";
import { getPraise } from "@/data/praise";

const QUIZ_TIME = 15;

interface Props {
  open: boolean;
  onClose: () => void;
  quiz: QuizQuestion;
  cardTitle: string;
  level: EducationLevel;
}

const QuizModal = ({ open, onClose, quiz, cardTitle, level }: Props) => {
  const [selected, setSelected] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(QUIZ_TIME);
  const [finished, setFinished] = useState(false);
  const [praise, setPraiseMsg] = useState<string>("");
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const reset = useCallback(() => {
    setSelected(null);
    setTimeLeft(QUIZ_TIME);
    setFinished(false);
    setPraiseMsg("");
  }, []);

  useEffect(() => {
    if (!open) return;
    reset();
  }, [open, reset]);

  useEffect(() => {
    if (!open || finished) return;
    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setFinished(true);
          setPraiseMsg(getPraise(level, false, true, 0));
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [open, finished, level]);

  const handleSelect = (idx: number) => {
    if (finished) return;
    setSelected(idx);
    setFinished(true);
    if (intervalRef.current) clearInterval(intervalRef.current);

    const isCorrect = idx === quiz.correctIndex;
    setPraiseMsg(getPraise(level, isCorrect, false, timeLeft));
    const scores = JSON.parse(localStorage.getItem("study1min_scores") || "[]");
    scores.push({
      correct: isCorrect,
      timeLeft,
      timestamp: Date.now(),
    });
    localStorage.setItem("study1min_scores", JSON.stringify(scores));
  };

  const isCorrect = selected === quiz.correctIndex;
  const timedOut = finished && selected === null;
  const progress = timeLeft / QUIZ_TIME;

  const scores = JSON.parse(localStorage.getItem("study1min_scores") || "[]");
  const totalCorrect = scores.filter((s: { correct: boolean }) => s.correct).length;
  const totalQuizzes = scores.length;
  const percentage = totalQuizzes > 0 ? Math.round((totalCorrect / totalQuizzes) * 100) : 0;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-sm rounded-2xl bg-card border-border p-6" onPointerDownOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle className="text-base font-semibold text-card-foreground">🧠 {cardTitle}</DialogTitle>
        </DialogHeader>

        {/* Timer bar */}
        <div className="w-full h-2 rounded-full bg-muted overflow-hidden mt-2">
          <div
            className={`h-full rounded-full transition-all duration-1000 ease-linear ${
              timeLeft <= 5 ? "bg-destructive" : "bg-primary"
            }`}
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className={`text-xs font-semibold text-center tabular-nums ${timeLeft <= 5 ? "text-destructive" : "text-muted-foreground"}`}>
          {timeLeft} วินาที
        </p>

        {/* Question */}
        <p className="text-sm font-medium text-card-foreground mt-3 leading-relaxed">{quiz.question}</p>

        {/* Choices */}
        <div className="mt-4 space-y-2.5">
          {quiz.choices.map((choice, idx) => {
            let style = "bg-muted/50 border-border text-card-foreground hover:bg-muted";
            if (finished) {
              if (idx === quiz.correctIndex) {
                style = "bg-success/20 border-success text-success-foreground ring-1 ring-success";
              } else if (idx === selected && !isCorrect) {
                style = "bg-destructive/20 border-destructive text-destructive ring-1 ring-destructive";
              } else {
                style = "bg-muted/30 border-border text-muted-foreground opacity-60";
              }
            }
            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                disabled={finished}
                className={`w-full text-left rounded-xl border px-4 py-3 text-sm font-medium transition-all duration-200 active:scale-[0.98] ${style}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {/* Result */}
        {finished && (
          <div className="mt-4 text-center space-y-2 opacity-0 animate-fade-up">
            {timedOut ? (
              <p className="text-sm font-semibold text-destructive">⏰ หมดเวลา!</p>
            ) : isCorrect ? (
              <p className="text-sm font-semibold text-success">✅ ถูกต้อง! เก่งมาก!</p>
            ) : (
              <p className="text-sm font-semibold text-destructive">❌ ผิดนะ ลองดูเฉลย</p>
            )}
            {praise && (
              <div className="rounded-xl bg-primary/10 border border-primary/30 px-3 py-2.5">
                <p className="text-sm font-semibold text-primary leading-snug">{praise}</p>
              </div>
            )}
            <p className="text-xs text-muted-foreground">
              สถิติรวม: {totalCorrect}/{totalQuizzes} ({percentage}%) — {getRankTitle(percentage)}
            </p>
            <button
              onClick={onClose}
              className="mt-2 w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97]"
            >
              ปิด
            </button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default QuizModal;
