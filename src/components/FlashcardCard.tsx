import { useState, useCallback } from "react";
import type { FlashcardWithQuiz } from "@/data/flashcards";
import { Badge } from "@/components/ui/badge";
import QuizModal from "./QuizModal";

const difficultyColors: Record<string, string> = {
  easy: "bg-accent text-accent-foreground",
  basic: "bg-secondary text-secondary-foreground",
  "exam-level": "bg-primary/20 text-primary",
};

interface Props {
  card: FlashcardWithQuiz;
  onBeforeOpen?: () => boolean;
}

const FlashcardCard = ({ card, onBeforeOpen }: Props) => {
  const [flipped, setFlipped] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);

  const handleClick = () => {
    if (!flipped && onBeforeOpen) {
      const allowed = onBeforeOpen();
      if (!allowed) return;
    }
    setFlipped(!flipped);
  };

  const handleQuizStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setShowQuiz(true);
  }, []);

  return (
    <>
      <button
        onClick={handleClick}
        className="w-full text-left rounded-2xl border border-border bg-card p-5 shadow-sm transition-all duration-300 hover:shadow-md active:scale-[0.98]"
      >
        {/* Header */}
        <div className="mb-3 flex items-start justify-between gap-2">
          <h3 className="text-lg font-semibold leading-snug text-card-foreground">{card.title}</h3>
          <Badge variant="secondary" className={`shrink-0 text-[11px] ${difficultyColors[card.difficulty]}`}>
            {card.difficulty}
          </Badge>
        </div>
        <div className="flex items-center gap-2 mb-1">
          <p className="text-xs font-medium text-muted-foreground">{card.category}</p>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{card.level}</span>
        </div>

        {/* Content */}
        <div className={`mt-3 space-y-3 transition-all duration-300 ${flipped ? "opacity-100" : "max-h-0 overflow-hidden opacity-0"}`}>
          <div>
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Key Concept</p>
            <p className="text-sm leading-relaxed text-card-foreground">{card.keyConcept}</p>
          </div>
          {card.example && (
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">ตัวอย่าง</p>
              <p className="text-sm text-card-foreground">{card.example}</p>
            </div>
          )}
          <div className="rounded-xl bg-accent/50 p-3">
            <p className="text-xs font-semibold text-accent-foreground mb-1">🌱 รู้แค่นี้พอเริ่มได้</p>
            <p className="text-sm text-accent-foreground">{card.startHere}</p>
          </div>
          <button
            onClick={handleQuizStart}
            className="w-full mt-2 py-2.5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold transition-all active:scale-[0.97] hover:opacity-90"
          >
            🧠 ทำ Quiz จากเนื้อหานี้
          </button>
        </div>

        {!flipped && (
          <p className="mt-3 text-xs text-muted-foreground text-center">แตะเพื่อดูเนื้อหา</p>
        )}
      </button>

      <QuizModal
        open={showQuiz}
        onClose={() => setShowQuiz(false)}
        quiz={card.quiz}
        cardTitle={card.title}
        level={card.level}
      />
    </>
  );
};

export default FlashcardCard;
