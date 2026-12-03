"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

// Add global declaration for window.Tally
declare global {
  interface Window {
    Tally?: {
      openPopup: (id: string, options?: Record<string, unknown>) => void;
    };
  }
}

export function TallyWidget() {
  const scriptLoaded = useRef(false);

  useEffect(() => {
    // Load Tally script
    const script = document.createElement("script");
    script.src = "https://tally.so/widgets/embed.js";
    script.async = true;
    
    script.onload = () => {
      scriptLoaded.current = true;
    };
    
    document.body.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      const existingScript = document.querySelector('script[src="https://tally.so/widgets/embed.js"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, []);

  const handleOpenPopup = () => {
    if (scriptLoaded.current && typeof window.Tally !== "undefined") {
      window.Tally.openPopup("wMZLL0", {
        emojiText: "👋",
        emojiAnimation: "wave"
      });
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {/* Tally Popup Button */}
      <button
        onClick={handleOpenPopup}
        className="border-2 border-border bg-primary text-primary-foreground p-3 rounded-[2px] shadow-[var(--shadow-brutal-sm)] hover:bg-primary/90 active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-[transform,box-shadow,background-color]"
        title="Get Support"
      >
        <MessageCircle size={24} />
      </button>
    </div>
  );
} 