import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "study1min_stats";

export interface DailyStat {
  date: string; // YYYY-MM-DD
  minutes: number;
}

const getToday = () => new Date().toISOString().slice(0, 10);

const readStats = (): DailyStat[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const useStudyStats = () => {
  const [stats, setStats] = useState<DailyStat[]>(() => readStats());

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setStats(readStats());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const addMinutes = useCallback((minutes: number) => {
    const today = getToday();
    const current = readStats();
    const idx = current.findIndex((s) => s.date === today);
    let next: DailyStat[];
    if (idx >= 0) {
      next = [...current];
      next[idx] = { ...next[idx], minutes: next[idx].minutes + minutes };
    } else {
      next = [...current, { date: today, minutes }];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setStats(next);
  }, []);

  const todayMinutes = stats.find((s) => s.date === getToday())?.minutes ?? 0;
  const totalMinutes = stats.reduce((sum, s) => sum + s.minutes, 0);

  const last7Days: DailyStat[] = (() => {
    const out: DailyStat[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const date = d.toISOString().slice(0, 10);
      const found = stats.find((s) => s.date === date);
      out.push({ date, minutes: found?.minutes ?? 0 });
    }
    return out;
  })();

  return { stats, todayMinutes, totalMinutes, last7Days, addMinutes };
};

export const formatDuration = (mins: number): string => {
  if (mins < 60) return `${mins} นาที`;
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return m === 0 ? `${h} ชม.` : `${h} ชม. ${m} นาที`;
};
