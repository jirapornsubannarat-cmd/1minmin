import { useState, useEffect } from "react";
import { motivationalMessages, getRandomMessage } from "@/data/motivation";

const MotivationBanner = () => {
  const [message, setMessage] = useState(() => getRandomMessage(motivationalMessages));

  useEffect(() => {
    const interval = setInterval(() => {
      setMessage(getRandomMessage(motivationalMessages));
    }, 12000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl bg-accent/40 px-5 py-4 text-center">
      <p className="text-sm leading-relaxed text-accent-foreground font-medium">{message}</p>
    </div>
  );
};

export default MotivationBanner;
