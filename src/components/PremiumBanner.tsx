import { useState } from "react";
import { usePremium } from "@/contexts/PremiumContext";
import { Crown, Check, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const features = [
  "ดู Flashcard ไม่จำกัดต่อวัน",
  "ไม่มีโฆษณา",
  "ทำ Quiz ได้ไม่จำกัด",
  "เข้าถึงเนื้อหาพิเศษ",
  "Badge Premium ใน Community",
];

const PremiumBanner = () => {
  const { isPremium, dailyViews, maxDailyViews } = usePremium();
  const [showModal, setShowModal] = useState(false);

  if (isPremium) return null;

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className="w-full rounded-2xl border border-primary/30 bg-gradient-to-r from-primary/15 to-warm/10 p-4 text-left transition-all active:scale-[0.98] hover:border-primary/50"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
            <Crown size={20} className="text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">อัปเกรด Premium ✨</p>
            <p className="text-xs text-muted-foreground">
              เหลือ {Math.max(0, maxDailyViews - dailyViews)} ครั้งวันนี้ · ปลดล็อกไม่จำกัด
            </p>
          </div>
        </div>
      </button>

      <PremiumModal open={showModal} onClose={() => setShowModal(false)} />
    </>
  );
};

export const PremiumModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const { upgrade } = usePremium();

  const handleUpgrade = () => {
    upgrade();
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-sm rounded-2xl bg-card border-border p-6">
        <DialogHeader className="items-center text-center">
          <div className="mb-2 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/20 mx-auto">
            <Crown size={28} className="text-primary" />
          </div>
          <DialogTitle className="text-lg text-card-foreground">Study 1 Min Premium</DialogTitle>
          <p className="text-sm text-muted-foreground mt-1">เรียนได้ไม่จำกัด ไม่มีโฆษณา</p>
        </DialogHeader>

        <div className="mt-4 space-y-2.5">
          {features.map((f) => (
            <div key={f} className="flex items-center gap-2.5">
              <Check size={16} className="text-success shrink-0" />
              <span className="text-sm text-card-foreground">{f}</span>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="mt-5 rounded-xl border border-primary/30 bg-primary/10 p-4 text-center">
          <p className="text-xs text-muted-foreground line-through">฿199/เดือน</p>
          <p className="text-2xl font-bold text-primary">฿99<span className="text-sm font-normal text-muted-foreground">/เดือน</span></p>
          <p className="text-xs text-muted-foreground mt-1">ลด 50% สำหรับนักเรียน</p>
        </div>

        <button
          onClick={handleUpgrade}
          className="mt-4 w-full rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground shadow-lg active:scale-[0.97] transition-transform"
        >
          สมัคร Premium เลย 🚀
        </button>
        <button
          onClick={onClose}
          className="w-full rounded-xl py-2.5 text-sm text-muted-foreground font-medium active:scale-[0.97]"
        >
          ยังไม่ตอนนี้
        </button>
      </DialogContent>
    </Dialog>
  );
};

export const DailyLimitModal = ({ open, onClose }: { open: boolean; onClose: () => void }) => {
  const [showPremium, setShowPremium] = useState(false);

  return (
    <>
      <Dialog open={open && !showPremium} onOpenChange={(v) => !v && onClose()}>
        <DialogContent className="max-w-xs rounded-2xl bg-card border-border p-6 text-center">
          <div className="mb-3 text-5xl">🔒</div>
          <DialogHeader className="items-center">
            <DialogTitle className="text-base text-card-foreground">ถึงลิมิตวันนี้แล้ว</DialogTitle>
          </DialogHeader>
          <p className="text-sm text-muted-foreground mt-2">
            สมาชิกฟรีดูได้ 5 เนื้อหา/วัน<br />
            สมัคร Premium เพื่อดูไม่จำกัด
          </p>
          <button
            onClick={() => { setShowPremium(true); }}
            className="mt-4 w-full rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground active:scale-[0.97]"
          >
            ดู Premium ✨
          </button>
          <button onClick={onClose} className="w-full py-2 text-sm text-muted-foreground">
            พรุ่งนี้ค่อยมาใหม่
          </button>
        </DialogContent>
      </Dialog>

      <PremiumModal open={showPremium} onClose={() => { setShowPremium(false); onClose(); }} />
    </>
  );
};

export default PremiumBanner;
