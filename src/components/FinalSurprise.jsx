import { useEffect, useRef, useState } from "react";
import { Heart, Sparkles } from "lucide-react";
import { SURPRISE_CONTENT } from "../data/letterData";

export default function FinalSurprise() {
  const cardRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="surprise-section" aria-label="Final Surprise">
      <div
        ref={cardRef}
        className={`surprise-card ${isVisible ? "is-visible" : ""}`}
      >
        <Sparkles className="surprise-icon" size={26} />
        <span className="section-eyebrow">{SURPRISE_CONTENT.eyebrow}</span>
        <h2 className="surprise-title">{SURPRISE_CONTENT.title}</h2>
        <p className="surprise-text">{SURPRISE_CONTENT.message}</p>
        <span className="surprise-badge">
          <Heart size={13} fill="currentColor" />
          {SURPRISE_CONTENT.badge}
        </span>
      </div>
    </section>
  );
}
