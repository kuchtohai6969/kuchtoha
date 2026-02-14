import { useState, useCallback, useRef } from "react";
import FloatingHearts from "@/components/FloatingHearts";

const NO_MESSAGES = [
  "No 😢",
  "Are you sure? 🥺",
  "Really sure? 😿",
  "Think again! 💭",
  "Please? 🙏",
  "You're breaking my heart 💔",
  "I'll be sad 😢",
  "Pretty please? 🌹",
  "One more chance? 🥹",
  "Just say yes! 💞",
];

const Index = () => {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [noAttempts, setNoAttempts] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);

  const moveNoButton = useCallback(() => {
    // Move relative to the viewport for mobile friendliness
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const btnW = 140;
    const btnH = 52;
    const padding = 20;
    const x = padding + Math.random() * (vw - btnW - padding * 2);
    const y = padding + Math.random() * (vh - btnH - padding * 2);
    setNoPos({ x, y });
    setNoAttempts((p) => p + 1);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center relative overflow-hidden p-4">
      <FloatingHearts />

      {/* Card */}
      <div
        ref={cardRef}
        className="card-romantic rounded-[var(--radius)] px-8 py-10 md:px-14 md:py-14 max-w-md w-full text-center relative z-10 animate-fade-in-up"
        style={{ animationDelay: "0.2s", animationFillMode: "backwards" }}
      >
        {!accepted ? (
          <>
            {/* Main heart */}
            <div className="text-5xl md:text-6xl mb-5 animate-pulse-soft inline-block">
              💝
            </div>

            <h1
              className="font-display text-3xl md:text-4xl text-primary mb-3 leading-snug"
            >
              💖 Will You Be My Valentine? 💖
            </h1>

            <p className="text-muted-foreground text-base md:text-lg mb-8 font-body">
              You make my world brighter ✨
            </p>

            {/* Buttons */}
            <div className="flex items-center justify-center gap-4">
              <button
                onClick={() => setAccepted(true)}
                className="px-7 py-3 rounded-full bg-primary text-primary-foreground font-bold text-base md:text-lg btn-shadow hover:brightness-110 transition-all duration-200 hover:scale-105 active:scale-95"
                style={{
                  fontSize: `${Math.min(16 + noAttempts * 1.5, 28)}px`,
                  padding: `${Math.min(12 + noAttempts, 20)}px ${Math.min(28 + noAttempts * 3, 48)}px`,
                }}
              >
                Yes 😍
              </button>

              {!noPos && (
                <button
                  onMouseEnter={moveNoButton}
                  onTouchStart={moveNoButton}
                  onClick={moveNoButton}
                  className="px-7 py-3 rounded-full bg-secondary text-secondary-foreground font-semibold text-base transition-all duration-150 hover:bg-muted"
                >
                  No 😢
                </button>
              )}
            </div>

            {noAttempts > 2 && (
              <p
                className="mt-6 text-muted-foreground text-sm animate-fade-in-up"
                style={{ animationDelay: "0.1s", animationFillMode: "backwards" }}
              >
                Hint: There&apos;s only one right answer 😏
              </p>
            )}
          </>
        ) : (
          <div className="animate-scale-bounce">
            <div className="text-6xl md:text-7xl mb-5 animate-gentle-bounce inline-block">
              💖
            </div>
            <h2 className="font-display text-3xl md:text-5xl text-primary mb-3">
              Yaaay!! I knew it 😌💖
            </h2>
            <p className="text-muted-foreground text-base md:text-lg font-body">
              You just made my heart the happiest 💕
            </p>
            <div className="flex justify-center gap-2 mt-6">
              {["💗", "🌹", "✨", "🩷", "💌"].map((e, i) => (
                <span
                  key={i}
                  className="text-2xl animate-sparkle"
                  style={{ animationDelay: `${i * 0.3}s` }}
                >
                  {e}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Escaped No button */}
      {noPos && !accepted && (
        <button
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
          onClick={moveNoButton}
          className="fixed px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-semibold text-sm transition-all duration-100 z-50 shadow-md"
          style={{ left: noPos.x, top: noPos.y }}
        >
          {NO_MESSAGES[Math.min(noAttempts - 1, NO_MESSAGES.length - 1)]}
        </button>
      )}
    </div>
  );
};

export default Index;
