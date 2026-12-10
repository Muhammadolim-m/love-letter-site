import { useMemo } from "react";
import { Heart } from "lucide-react";

export default function FloatingParticles() {
  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: `p-${i}`,
        left: `${(i * 5.7 + 3) % 98}%`,
        size: `${3 + (i % 4) * 2}px`,
        duration: `${10 + (i % 6) * 2.5}s`,
        delay: `${(i % 7) * 1.3}s`,
      })),
    []
  );

  const hearts = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: `h-${i}`,
        left: `${(i * 9.8 + 4) % 94}%`,
        size: 12 + (i % 4) * 4,
        duration: `${13 + (i % 5) * 3}s`,
        delay: `${(i % 6) * 1.8}s`,
      })),
    []
  );

  return (
    <div className="ambient-layer" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="floating-particle"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDuration: p.duration,
            animationDelay: p.delay,
          }}
        />
      ))}

      {hearts.map((h) => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: h.left,
            animationDuration: h.duration,
            animationDelay: h.delay,
          }}
        >
          <Heart size={h.size} fill="currentColor" strokeWidth={1.2} />
        </span>
      ))}
    </div>
  );
}
