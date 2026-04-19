import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface PremiumContextType {
  isPremium: boolean;
  dailyViews: number;
  maxDailyViews: number;
  canView: boolean;
  recordView: () => boolean;
  upgrade: () => void;
}

const DAILY_LIMIT = 5;

const getToday = () => new Date().toISOString().slice(0, 10);

const PremiumContext = createContext<PremiumContextType | null>(null);

export const usePremium = () => {
  const ctx = useContext(PremiumContext);
  if (!ctx) throw new Error("usePremium must be used within PremiumProvider");
  return ctx;
};

export const PremiumProvider = ({ children }: { children: ReactNode }) => {
  const [isPremium, setIsPremium] = useState(() => {
    return localStorage.getItem("study1min_premium") === "true";
  });

  const [dailyViews, setDailyViews] = useState(() => {
    const saved = localStorage.getItem("study1min_views");
    if (!saved) return 0;
    const data = JSON.parse(saved);
    return data.date === getToday() ? data.count : 0;
  });

  const canView = isPremium || dailyViews < DAILY_LIMIT;

  const recordView = useCallback(() => {
    if (isPremium) return true;
    const today = getToday();
    const saved = localStorage.getItem("study1min_views");
    let count = 0;
    if (saved) {
      const data = JSON.parse(saved);
      count = data.date === today ? data.count : 0;
    }
    if (count >= DAILY_LIMIT) return false;
    count++;
    localStorage.setItem("study1min_views", JSON.stringify({ date: today, count }));
    setDailyViews(count);
    return true;
  }, [isPremium]);

  const upgrade = useCallback(() => {
    localStorage.setItem("study1min_premium", "true");
    setIsPremium(true);
  }, []);

  return (
    <PremiumContext.Provider value={{ isPremium, dailyViews, maxDailyViews: DAILY_LIMIT, canView, recordView, upgrade }}>
      {children}
    </PremiumContext.Provider>
  );
};
