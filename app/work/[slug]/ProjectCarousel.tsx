"use client";

import { useState, useRef } from "react";

export default function ProjectCarousel({ images }: { images: string[] }) {
  const [selected, setSelected] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  const scrollTo = (i: number) => {
    const el = scrollRef.current;
    if (!el) return;
    isScrolling.current = true;
    setSelected(i);
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
    setTimeout(() => { isScrolling.current = false; }, 400);
  };

  const handleScroll = () => {
    if (isScrolling.current) return;
    const el = scrollRef.current;
    if (!el) return;
    const index = Math.round(el.scrollLeft / el.clientWidth);
    if (index !== selected) setSelected(index);
  };

  return (
    <div className="relative bg-neutral-950" style={{ height: "70vh" }}>
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="carousel-scroll flex h-full overflow-x-auto"
        style={{ scrollSnapType: "x mandatory", scrollbarWidth: "none" }}
      >
        {images.map((src, i) => (
          <div
            key={i}
            className="w-full flex-shrink-0 flex items-center justify-center"
            style={{ scrollSnapAlign: "start" }}
          >
            <img src={src} alt="" className="max-w-full max-h-full object-contain" />
          </div>
        ))}
      </div>

      {images.length > 1 && (
        <>
          <button
            onClick={() => scrollTo(Math.max(selected - 1, 0))}
            disabled={selected === 0}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/40 text-white text-lg hover:bg-black/70 transition-colors duration-200 disabled:opacity-0"
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            onClick={() => scrollTo(Math.min(selected + 1, images.length - 1))}
            disabled={selected === images.length - 1}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-black/40 text-white text-lg hover:bg-black/70 transition-colors duration-200 disabled:opacity-0"
            aria-label="Next image"
          >
            ›
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  selected === i ? "bg-white" : "bg-white/30 hover:bg-white/60"
                }`}
                aria-label={`Image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
