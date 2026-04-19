const ads = [
  { label: "📚 คอร์สติว GAT/PAT ลด 40%", subtitle: "เรียนกับติวเตอร์ตัวต่อตัว", color: "from-blue-600/20 to-blue-500/5" },
  { label: "✏️ ปากกาไฮไลท์เซ็ต 6 สี ฿89", subtitle: "ส่งฟรี! สั่งเลย", color: "from-pink-600/20 to-pink-500/5" },
  { label: "🎧 หูฟังลดเสียงรบกวน ฿599", subtitle: "อ่านหนังสือสมาธิดี", color: "from-purple-600/20 to-purple-500/5" },
  { label: "📖 หนังสือสรุปเคมี ม.ปลาย", subtitle: "ขายดีอันดับ 1 ฿199", color: "from-green-600/20 to-green-500/5" },
  { label: "🏫 โรงเรียนกวดวิชา XYZ", subtitle: "สอบติด มหา'ลัยดังทุกปี", color: "from-amber-600/20 to-amber-500/5" },
];

const AdBanner = ({ variant = "default" }: { variant?: "default" | "compact" }) => {
  const ad = ads[Math.floor(Math.random() * ads.length)];

  if (variant === "compact") {
    return (
      <div className={`rounded-xl bg-gradient-to-r ${ad.color} border border-border px-4 py-3`}>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-foreground">{ad.label}</p>
            <p className="text-[10px] text-muted-foreground">{ad.subtitle}</p>
          </div>
          <span className="text-[9px] text-muted-foreground/50 uppercase tracking-wider">AD</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`rounded-2xl bg-gradient-to-r ${ad.color} border border-border p-5`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-foreground mb-1">{ad.label}</p>
          <p className="text-xs text-muted-foreground">{ad.subtitle}</p>
        </div>
        <span className="text-[9px] text-muted-foreground/50 uppercase tracking-wider shrink-0 ml-3">AD</span>
      </div>
    </div>
  );
};

export default AdBanner;
