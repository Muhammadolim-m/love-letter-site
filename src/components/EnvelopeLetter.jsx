import { useEffect, useState } from "react";
import { Heart, MailOpen, RotateCcw } from "lucide-react";
import { LETTER_META, LOVE_LETTER_TEXT } from "../data/letterData";

export default function EnvelopeLetter({ sectionRef }) {
  const [isOpened, setIsOpened] = useState(false);
  const [showPaper, setShowPaper] = useState(false);
  const [typedLength, setTypedLength] = useState(0);

  const handleOpenEnvelope = () => {
    if (isOpened) return;
    setIsOpened(true);
    setTimeout(() => {
      setShowPaper(true);
    }, 850);
  };

  const handleReplayTyping = () => {
    setTypedLength(0);
  };

  useEffect(() => {
    if (!showPaper) return;
    if (typedLength >= LOVE_LETTER_TEXT.length) return;

    const currentChar = LOVE_LETTER_TEXT[typedLength];
    const delay = currentChar === "\n" ? 160 : currentChar === "." ? 95 : 22;

    const timer = setTimeout(() => {
      setTypedLength((prev) => prev + 1);
    }, delay);

    return () => clearTimeout(timer);
  }, [showPaper, typedLength]);

  const isTypingDone = typedLength >= LOVE_LETTER_TEXT.length;

  return (
    <section
      ref={sectionRef}
      id="letter-section"
      className="section-block"
      aria-label="Love Letter"
    >
      <div className="section-header">
        <span className="section-eyebrow">Sealed With Sincerity</span>
        <h2 className="section-title">A Letter For You</h2>
      </div>

      <div className="envelope-stage">
        {!showPaper && (
          <>
            <button
              type="button"
              className={`envelope-wrapper ${isOpened ? "is-opened" : ""}`}
              onClick={handleOpenEnvelope}
              aria-label="Click to open the envelope"
            >
              <div className="envelope-body">
                <div className="envelope-letter-peek">
                  <div className="peek-lines">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
                <div className="envelope-pocket" />
                <div className="envelope-flap" />
                <div className="wax-seal">
                  <Heart size={20} fill="currentColor" />
                </div>
              </div>
            </button>

            <span className="envelope-hint">
              <MailOpen
                size={14}
                style={{ verticalAlign: "-2px", marginRight: "6px" }}
              />
              {isOpened ? "Opening..." : "Tap the envelope to read"}
            </span>
          </>
        )}

        {showPaper && (
          <article className="paper-sheet">
            <header className="paper-top">
              <p className="paper-salutation">{LETTER_META.salutation}</p>
              <span className="paper-date">{LETTER_META.dateLabel}</span>
            </header>

            <div className="paper-content">
              {LOVE_LETTER_TEXT.slice(0, typedLength)}
              {!isTypingDone && <span className="typewriter-caret" aria-hidden="true" />}
            </div>

            <footer className="paper-bottom">
              <p className="paper-signature">{LETTER_META.signature}</p>
              {isTypingDone && (
                <button
                  type="button"
                  className="replay-btn"
                  onClick={handleReplayTyping}
                >
                  <RotateCcw size={13} />
                  <span>Replay</span>
                </button>
              )}
            </footer>
          </article>
        )}
      </div>
    </section>
  );
}
