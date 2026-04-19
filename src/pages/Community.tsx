import { useState } from "react";
import { samplePosts, type CommunityPost } from "@/data/community";
import { Heart, MessageCircle, Plus, Send } from "lucide-react";
import BottomNav from "@/components/BottomNav";
import AdBanner from "@/components/AdBanner";
import { usePremium } from "@/contexts/PremiumContext";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const Community = () => {
  const { isPremium } = usePremium();
  const [posts, setPosts] = useState<CommunityPost[]>(samplePosts);
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCategory, setNewCategory] = useState("คณิตศาสตร์");
  const [newLevel, setNewLevel] = useState<"ม.ต้น" | "ม.ปลาย">("ม.ปลาย");

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  const handlePost = () => {
    if (!newTitle.trim() || !newContent.trim()) return;
    const newPost: CommunityPost = {
      id: `p${Date.now()}`,
      author: "คุณ",
      avatar: "ME",
      level: newLevel,
      category: newCategory,
      title: newTitle,
      content: newContent,
      likes: 0,
      liked: false,
      timeAgo: "เมื่อกี้",
    };
    setPosts((prev) => [newPost, ...prev]);
    setNewTitle("");
    setNewContent("");
    setShowCreate(false);
  };


  return (
    <div className="flex min-h-screen flex-col bg-background pb-24">
      <div className="mx-auto w-full max-w-lg px-5 pt-10">
        <div className="flex items-center justify-between mb-5 opacity-0 animate-fade-up">
          <div>
            <h1 className="text-xl font-bold">Community 📝</h1>
            <p className="text-sm text-muted-foreground">แชร์สรุปของคุณ ให้เพื่อนๆ ได้อ่าน</p>
          </div>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md active:scale-95 transition-transform"
          >
            <Plus size={16} />
            โพสต์
          </button>
        </div>

        {/* Ad */}
        {!isPremium && (
          <div className="mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "100ms" }}>
            <AdBanner variant="compact" />
          </div>
        )}

        {/* Feed */}
        <div className="space-y-4">
          {posts.map((post, i) => (
            <div
              key={post.id}
              className="rounded-2xl border border-border bg-card p-5 opacity-0 animate-fade-up"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              {/* Author */}
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/15 text-sm font-bold text-primary">
                  {post.avatar}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-card-foreground">{post.author}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">{post.level}</span>
                    <span className="text-xs text-muted-foreground">{post.category}</span>
                    <span className="text-xs text-muted-foreground">· {post.timeAgo}</span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-sm font-semibold text-card-foreground mb-2">{post.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line">{post.content}</p>

              {/* Actions */}
              <div className="mt-4 flex items-center gap-5">
                <button
                  onClick={() => toggleLike(post.id)}
                  className="flex items-center gap-1.5 transition-all active:scale-90"
                >
                  <Heart
                    size={20}
                    className={post.liked ? "fill-destructive text-destructive" : "text-muted-foreground"}
                  />
                  <span className={`text-sm font-medium ${post.liked ? "text-destructive" : "text-muted-foreground"}`}>
                    {post.likes}
                  </span>
                </button>
                <button className="flex items-center gap-1.5 text-muted-foreground">
                  <MessageCircle size={20} />
                  <span className="text-sm font-medium">ตอบ</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Create post dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent className="max-w-sm rounded-2xl bg-card border-border">
          <DialogHeader>
            <DialogTitle className="text-card-foreground">สร้างโพสต์สรุป 📝</DialogTitle>
          </DialogHeader>

          <div className="space-y-3 mt-2">
            {/* Level */}
            <div className="flex gap-2">
              {(["ม.ต้น", "ม.ปลาย"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setNewLevel(l)}
                  className={`flex-1 rounded-xl py-2 text-sm font-semibold transition-all active:scale-[0.97] ${
                    newLevel === l ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>

            {/* Category */}
            <select
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground"
            >
              {["คณิตศาสตร์", "เคมี", "ชีววิทยา", "ฟิสิกส์", "ภาษาไทย", "สังคมศึกษา", "ภาษาอังกฤษ"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>

            <input
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="หัวข้อสรุป"
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground"
            />
            <textarea
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="เขียนสรุปของคุณ..."
              rows={5}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground resize-none"
            />
            <button
              onClick={handlePost}
              disabled={!newTitle.trim() || !newContent.trim()}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-all active:scale-[0.97] disabled:opacity-50"
            >
              <Send size={16} />
              โพสต์เลย
            </button>
          </div>
        </DialogContent>
      </Dialog>

      <BottomNav />
    </div>
  );
};

export default Community;
