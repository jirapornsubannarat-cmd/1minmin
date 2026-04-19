import { sampleRanking, getRankTitle } from "@/data/ranking";
import { Trophy } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const Ranking = () => {
  // User stats from localStorage
  const scores = JSON.parse(localStorage.getItem("study1min_scores") || "[]");
  const totalCorrect = scores.filter((s: { correct: boolean }) => s.correct).length;
  const totalQuizzes = scores.length;
  const percentage = totalQuizzes > 0 ? Math.round((totalCorrect / totalQuizzes) * 100) : 0;
  const myRank = getRankTitle(percentage);

  const topThreeColors = ["text-yellow-400", "text-zinc-400", "text-amber-600"];

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <div className="mx-auto w-full max-w-lg px-5 pt-10">
        <h1 className="mb-1 text-xl font-bold opacity-0 animate-fade-up">Ranking 🏆</h1>
        <p className="mb-5 text-sm text-muted-foreground opacity-0 animate-fade-up" style={{ animationDelay: "80ms" }}>
          ทำ Quiz สะสมคะแนน ไต่อันดับ
        </p>

        {/* My stats */}
        <div className="mb-6 rounded-2xl border border-border bg-card p-5 opacity-0 animate-fade-up" style={{ animationDelay: "120ms" }}>
          <p className="text-xs text-muted-foreground font-medium mb-2">สถิติของคุณ</p>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-2xl font-bold text-card-foreground">{percentage}%</p>
              <p className="text-xs text-muted-foreground">ถูก {totalCorrect}/{totalQuizzes} ข้อ</p>
            </div>
            <div className="text-right">
              <p className="text-2xl">{myRank.split(" ")[0]}</p>
              <p className="text-xs text-muted-foreground font-medium">{myRank.split(" ").slice(1).join(" ") || "เริ่มทำ Quiz"}</p>
            </div>
          </div>
        </div>

        {/* Leaderboard */}
        <div className="space-y-2.5">
          {sampleRanking.map((entry, i) => (
            <div
              key={entry.rank}
              className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3.5 opacity-0 animate-fade-up"
              style={{ animationDelay: `${160 + i * 60}ms` }}
            >
              {/* Rank */}
              <div className="w-8 text-center">
                {entry.rank <= 3 ? (
                  <Trophy size={20} className={topThreeColors[entry.rank - 1]} />
                ) : (
                  <span className="text-sm font-bold text-muted-foreground">{entry.rank}</span>
                )}
              </div>

              {/* Avatar */}
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/15 text-xs font-bold text-primary">
                {entry.avatar}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-card-foreground truncate">{entry.name}</p>
                <p className="text-xs text-muted-foreground">{entry.rankTitle} · {entry.totalQuizzes} quizzes</p>
              </div>

              {/* Score */}
              <div className="text-right">
                <p className="text-sm font-bold text-primary">{entry.score}%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default Ranking;
