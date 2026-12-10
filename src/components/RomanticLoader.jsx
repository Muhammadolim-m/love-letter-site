import { Heart } from "lucide-react";

export default function RomanticLoader({ isVisible }) {
  return (
    <div
      className={`loader-overlay ${isVisible ? "" : "is-hidden"}`}
      aria-hidden={!isVisible}
    >
      <div className="loader-inner">
        <div className="loader-heart-wrap">
          <span className="loader-heart-ring" />
          <Heart className="loader-heart-icon" size={28} fill="currentColor" />
        </div>
        <p className="loader-text">Preparing something special...</p>
      </div>
    </div>
  );
}
