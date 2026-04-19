import TimerButton from "@/components/TimerButton";
import MotivationBanner from "@/components/MotivationBanner";
import StreakCounter from "@/components/StreakCounter";
import BottomNav from "@/components/BottomNav";
import AdBanner from "@/components/AdBanner";
import PremiumBanner from "@/components/PremiumBanner";
import { usePremium } from "@/contexts/PremiumContext";
import { useStudyStats } from "@/hooks/useStudyStats";

const Index = () => {
  const { isPremium } = usePremium();
  const { todayMinutes } = useStudyStats();

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <div className="mx-auto flex w-full max-w-lg flex-1 flex-col items-center px-5 pt-12">
        {/* Header */}
        <div className="mb-2 opacity-0 animate-fade-up" style={{ animationDelay: "0ms" }}>
          <h1 className="text-2xl font-bold text-foreground">
            <span className="text-gradient">1-min-min</span>
          </h1>
        </div>

        <p className="mb-8 text-sm text-muted-foreground opacity-0 animate-fade-up" style={{ animationDelay: "80ms" }}>
          ลองเริ่มดูไหม? แค่ 1 นาทีก็พอ
        </p>

        {/* Streak */}
        <div className="mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "160ms" }}>
          <StreakCounter minutes={todayMinutes} />
        </div>

        {/* Timer */}
        <div className="mb-10 opacity-0 animate-fade-up" style={{ animationDelay: "240ms" }}>
          <TimerButton />
        </div>

        {/* Motivation */}
        <div className="w-full opacity-0 animate-fade-up" style={{ animationDelay: "360ms" }}>
          <MotivationBanner />
        </div>

        {/* Ad */}
        {!isPremium && (
          <div className="w-full mt-5 opacity-0 animate-fade-up" style={{ animationDelay: "440ms" }}>
            <AdBanner />
          </div>
        )}

        {/* Premium CTA */}
        <div className="w-full mt-5 opacity-0 animate-fade-up" style={{ animationDelay: "520ms" }}>
          <PremiumBanner />
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Index;
