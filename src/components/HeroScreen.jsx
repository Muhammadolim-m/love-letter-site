import { ChevronDown, Sparkles } from "lucide-react";
import { HERO_CONTENT } from "../data/letterData";

export default function HeroScreen({ onOpenLetter, isOpening }) {
  return (
    <section
      className={`hero-section ${isOpening ? "is-opening" : ""}`}
      aria-label="Welcome"
    >
      <div className="hero-card">
        <span className="hero-eyebrow">
          <Sparkles size={13} />
          {HERO_CONTENT.eyebrow}
        </span>

        <h1 className="hero-title">{HERO_CONTENT.title}</h1>
        <p className="hero-subtitle">{HERO_CONTENT.subtitle}</p>

        <button
          type="button"
          className="glow-cta"
          onClick={onOpenLetter}
        >
          <span>{HERO_CONTENT.cta}</span>
        </button>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <ChevronDown size={15} />
      </div>
    </section>
  );
}
