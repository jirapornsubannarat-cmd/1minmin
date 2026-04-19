import { useState } from "react";
import { defaultMicroTasks } from "@/data/microTasks";
import { Check } from "lucide-react";
import BottomNav from "@/components/BottomNav";

const MicroTasks = () => {
  const [completed, setCompleted] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setCompleted((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const doneCount = completed.size;

  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <div className="mx-auto w-full max-w-lg px-5 pt-10">
        <h1 className="mb-1 text-xl font-bold opacity-0 animate-fade-up">Micro Tasks ✅</h1>
        <p className="mb-5 text-sm text-muted-foreground opacity-0 animate-fade-up" style={{ animationDelay: "80ms" }}>
          ทำทีละอัน เล็กๆ ก็นับ
        </p>

        {doneCount > 0 && (
          <div className="mb-5 rounded-2xl bg-accent/40 px-4 py-3 text-center text-sm font-medium text-accent-foreground opacity-0 animate-fade-up" style={{ animationDelay: "120ms" }}>
            ทำไปแล้ว {doneCount} อย่าง วันนี้! 🌟
          </div>
        )}

        <div className="space-y-3">
          {defaultMicroTasks.map((task, i) => {
            const done = completed.has(task.id);
            return (
              <button
                key={task.id}
                onClick={() => toggle(task.id)}
                className={`flex w-full items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all duration-200 active:scale-[0.98] opacity-0 animate-fade-up ${
                  done
                    ? "border-success/30 bg-success/5"
                    : "border-border bg-card hover:shadow-sm"
                }`}
                style={{ animationDelay: `${160 + i * 80}ms` }}
              >
                <div
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg transition-colors duration-200 ${
                    done ? "bg-success text-success-foreground" : "border-2 border-muted-foreground/30"
                  }`}
                >
                  {done && <Check size={14} strokeWidth={3} />}
                </div>
                <span className={`text-sm font-medium ${done ? "line-through text-muted-foreground" : ""}`}>
                  {task.text}
                </span>
              </button>
            );
          })}
        </div>
      </div>
      <BottomNav />
    </div>
  );
};

export default MicroTasks;
