import { useState } from "react";
import { flashcards, categories, levels, type EducationLevel } from "@/data/flashcards";
import FlashcardCard from "@/components/FlashcardCard";
import BottomNav from "@/components/BottomNav";
import AdBanner from "@/components/AdBanner";
import { usePremium } from "@/contexts/PremiumContext";
import { DailyLimitModal } from "@/components/PremiumBanner";

const Flashcards = () => {
  const [activeLevel, setActiveLevel] = useState<EducationLevel>("ม.ปลาย");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { isPremium, recordView, canView } = usePremium();
  const [showLimit, setShowLimit] = useState(false);

  const visibleCategories = activeLevel === "เภสัช ปี 1"
    ? ["เคมีอินทรีย์", "ชีววิทยา (เภสัช)"]
    : categories.filter((c) => c !== "เคมีอินทรีย์" && c !== "ชีววิทยา (เภสัช)");

  const filtered = flashcards
    .filter((c) => c.level === activeLevel)
    .filter((c) => visibleCategories.includes(c.category))
    .filter((c) => !activeCategory || c.category === activeCategory);

  const handleCardClick = () => {
    if (!canView) {
      setShowLimit(true);
      return false;
    }
    recordView();
    return true;
  };

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <div className="mx-auto w-full max-w-lg px-5 pt-10">
        <h1 className="mb-1 text-xl font-bold opacity-0 animate-fade-up">Flashcards 🃏</h1>
        <p className="mb-4 text-sm text-muted-foreground opacity-0 animate-fade-up" style={{ animationDelay: "80ms" }}>
          อ่านจบใน 60 วินาที — เข้าใจแค่นี้พอเริ่มได้
        </p>

        {/* Level toggle */}
        <div className="mb-3 flex gap-2 opacity-0 animate-fade-up" style={{ animationDelay: "120ms" }}>
          {levels.map((level) => (
            <button
              key={level}
              onClick={() => { setActiveLevel(level); setActiveCategory(null); }}
              className={`flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97] ${
                activeLevel === level
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card text-muted-foreground border border-border"
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        {/* Category filter */}
        <div className="mb-5 flex gap-2 overflow-x-auto opacity-0 animate-fade-up" style={{ animationDelay: "160ms" }}>
          <button
            onClick={() => setActiveCategory(null)}
            className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors active:scale-95 ${
              !activeCategory ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"
            }`}
          >
            ทั้งหมด
          </button>
          {visibleCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors active:scale-95 ${
                activeCategory === cat ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground border border-border"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Ad between filters and cards */}
        {!isPremium && (
          <div className="mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "180ms" }}>
            <AdBanner variant="compact" />
          </div>
        )}

        {/* Cards */}
        <div className="space-y-4">
          {filtered.map((card, i) => (
            <div key={card.id} className="opacity-0 animate-fade-up" style={{ animationDelay: `${200 + i * 80}ms` }}>
              <FlashcardCard card={card} onBeforeOpen={handleCardClick} />
            </div>
          ))}

          {/* Mid-feed ad */}
          {!isPremium && filtered.length > 3 && (
            <div className="opacity-0 animate-fade-up" style={{ animationDelay: `${200 + 3 * 80}ms` }}>
              <AdBanner />
            </div>
          )}

          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground text-sm">
              ยังไม่มี Flashcard ในหมวดนี้
            </div>
          )}
        </div>
      </div>

      <DailyLimitModal open={showLimit} onClose={() => setShowLimit(false)} />
      <BottomNav />
    </div>
  );
};

export default Flashcards;
