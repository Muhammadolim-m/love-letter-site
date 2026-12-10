import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { MEMORIES } from "../data/letterData";

export default function MemoriesGallery() {
  const [selectedMemory, setSelectedMemory] = useState(null);

  useEffect(() => {
    if (!selectedMemory) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedMemory(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMemory]);

  return (
    <section
      id="memories-section"
      className="section-block"
      aria-label="Memories Gallery"
    >
      <div className="section-header">
        <span className="section-eyebrow">Moments Held Close</span>
        <h2 className="section-title">Our Memories</h2>
      </div>

      <div className="memories-grid">
        {MEMORIES.map((item) => (
          <button
            key={item.id}
            type="button"
            className="memory-card"
            onClick={() => setSelectedMemory(item)}
            aria-label={`View ${item.title}`}
          >
            <div className="memory-img-wrap">
              <img
                src={item.src}
                alt={item.title}
                className="memory-img"
                loading="lazy"
              />
            </div>
            <div className="memory-meta">
              <span className="memory-chapter">{item.date}</span>
              <h3 className="memory-title">{item.title}</h3>
              <p className="memory-caption">{item.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {selectedMemory && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedMemory.title}
          onClick={() => setSelectedMemory(null)}
        >
          <div
            className="lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedMemory(null)}
              aria-label="Close preview"
            >
              <X size={18} />
            </button>
            <img
              src={selectedMemory.src}
              alt={selectedMemory.title}
              className="lightbox-img"
            />
            <div className="lightbox-info">
              <span className="memory-chapter">{selectedMemory.date}</span>
              <h3 className="memory-title">{selectedMemory.title}</h3>
              <p className="memory-caption">{selectedMemory.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
