import { useState } from "react";
import { BarChart3, Flame, Clock, CalendarDays, Check } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import { useStudyStats, formatDuration } from "@/hooks/useStudyStats";
import { defaultMicroTasks } from "@/data/microTasks";

const dayLabels = ["อา", "จ", "อ", "พ", "พฤ", "ศ", "ส"];

const Stats = () => {
  const { todayMinutes, totalMinutes, last7Days, stats } = useStudyStats();
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const toggleTask = (id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };
  const doneCount = completed.size;

  const max = Math.max(1, ...last7Days.map((d) => d.minutes));
  const week7Total = last7Days.reduce((s, d) => s + d.minutes, 0);
  const activeDays = stats.filter((s) => s.minutes > 0).length;

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <div className="mx-auto w-full max-w-lg px-5 pt-10">
        <h1 className="mb-1 text-xl font-bold opacity-0 animate-fade-up flex items-center gap-2">
          <BarChart3 size={22} className="text-primary" /> สถิติเรียน 📊
        </h1>
        <p className="mb-6 text-sm text-muted-foreground opacity-0 animate-fade-up" style={{ animationDelay: "80ms" }}>
          ดูว่าวันนี้เราเก่งแค่ไหน — ทุกนาทีนับหมด
        </p>

        {/* Summary cards */}
        <div className="mb-6 grid grid-cols-2 gap-3 opacity-0 animate-fade-up" style={{ animationDelay: "120ms" }}>
          <div className="rounded-2xl bg-card border border-border p-4">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Flame size={14} /> วันนี้
            </div>
            <div className="mt-1 text-2xl font-bold text-primary">{formatDuration(todayMinutes)}</div>
          </div>
          <div className="rounded-2xl bg-card border border-border p-4">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Clock size={14} /> รวมทั้งหมด
            </div>
            <div className="mt-1 text-2xl font-bold text-foreground">{formatDuration(totalMinutes)}</div>
          </div>
          <div className="rounded-2xl bg-card border border-border p-4">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays size={14} /> 7 วันล่าสุด
            </div>
            <div className="mt-1 text-2xl font-bold text-foreground">{formatDuration(week7Total)}</div>
          </div>
          <div className="rounded-2xl bg-card border border-border p-4">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Flame size={14} /> วันที่อ่านแล้ว
            </div>
            <div className="mt-1 text-2xl font-bold text-foreground">{activeDays} วัน</div>
          </div>
        </div>

        {/* 7-day chart */}
        <div className="rounded-2xl bg-card border border-border p-5 opacity-0 animate-fade-up" style={{ animationDelay: "200ms" }}>
          <h2 className="mb-4 text-sm font-semibold">7 วันล่าสุด</h2>
          <div className="flex items-end justify-between gap-2 h-40">
            {last7Days.map((d) => {
              const heightPct = (d.minutes / max) * 100;
              const day = new Date(d.date).getDay();
              const isToday = d.date === new Date().toISOString().slice(0, 10);
              return (
                <div key={d.date} className="flex flex-1 flex-col items-center gap-1.5">
                  <span className="text-[10px] text-muted-foreground tabular-nums">
                    {d.minutes > 0 ? d.minutes : ""}
                  </span>
                  <div className="w-full flex-1 flex items-end">
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        isToday ? "bg-primary" : "bg-primary/40"
                      }`}
                      style={{ height: `${Math.max(heightPct, d.minutes > 0 ? 8 : 2)}%`, minHeight: "4px" }}
                    />
                  </div>
                  <span className={`text-[10px] ${isToday ? "text-primary font-semibold" : "text-muted-foreground"}`}>
                    {dayLabels[day]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* History list */}
        {stats.length > 0 && (
          <div className="mt-5 rounded-2xl bg-card border border-border p-5 opacity-0 animate-fade-up" style={{ animationDelay: "280ms" }}>
            <h2 className="mb-3 text-sm font-semibold">ประวัติทั้งหมด</h2>
            <div className="space-y-2 max-h-72 overflow-y-auto">
              {[...stats]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((s) => (
                  <div key={s.date} className="flex items-center justify-between text-sm border-b border-border/50 pb-2 last:border-0">
                    <span className="text-muted-foreground">
                      {new Date(s.date).toLocaleDateString("th-TH", { day: "numeric", month: "short", year: "2-digit" })}
                    </span>
                    <span className="font-semibold text-foreground tabular-nums">{formatDuration(s.minutes)}</span>
                  </div>
                ))}
            </div>
          </div>
        )}

        {stats.length === 0 && (
          <div className="mt-6 text-center text-sm text-muted-foreground py-8">
            ยังไม่มีสถิติ — เริ่มกดจับเวลา 1 นาทีสิ! 💪
          </div>
        )}

        {/* Micro Tasks Checklist */}
        <div className="mt-6 opacity-0 animate-fade-up" style={{ animationDelay: "320ms" }}>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold">เช็คลิสต์วันนี้ ✅</h2>
            {doneCount > 0 && (
              <span className="text-xs text-muted-foreground">ทำแล้ว {doneCount} อย่าง 🌟</span>
            )}
          </div>
          <div className="space-y-2">
            {defaultMicroTasks.map((task) => {
              const done = completed.has(task.id);
              return (
                <button
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 active:scale-[0.98] ${
                    done
                      ? "border-success/30 bg-success/5"
                      : "border-border bg-card hover:shadow-sm"
                  }`}
                >
                  <div
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-colors duration-200 ${
                      done ? "bg-success text-success-foreground" : "border-2 border-muted-foreground/30"
                    }`}
                  >
                    {done && <Check size={12} strokeWidth={3} />}
                  </div>
                  <span className={`text-sm font-medium ${done ? "line-through text-muted-foreground" : ""}`}>
                    {task.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
};

export default Stats;
