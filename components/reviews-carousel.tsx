"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { reviews } from "@/lib/site";

export function ReviewsCarousel() {
  const scroller = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateButtons = () => {
    const node = scroller.current;
    if (!node) return;
    const max = node.scrollWidth - node.clientWidth;
    setCanPrev(node.scrollLeft > 8);
    setCanNext(node.scrollLeft < max - 8);
  };

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;
    updateButtons();
    node.addEventListener("scroll", updateButtons, { passive: true });
    window.addEventListener("resize", updateButtons);
    return () => {
      node.removeEventListener("scroll", updateButtons);
      window.removeEventListener("resize", updateButtons);
    };
  }, []);

  const scrollByCard = (direction: -1 | 1) => {
    const node = scroller.current;
    if (!node) return;
    const card = node.querySelector<HTMLElement>("[data-review-card]");
    const amount = (card?.offsetWidth ?? 320) + 20;
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canPrev}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/4 text-white transition hover:border-white/25 hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Previous review">
          <ChevronLeft className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canNext}
          className="inline-flex size-11 items-center justify-center rounded-full border border-white/12 bg-white/4 text-white transition hover:border-white/25 hover:bg-white/8 disabled:cursor-not-allowed disabled:opacity-35"
          aria-label="Next review">
          <ChevronRight className="size-5" />
        </button>
      </div>
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {reviews.map((review) => (
          <blockquote
            key={review.name}
            data-review-card
            className="glass-card flex min-h-[270px] w-[min(86vw,340px)] shrink-0 snap-start flex-col rounded-2xl p-6 sm:min-h-[300px] sm:w-[420px] lg:w-[520px]">
            <div
              className="mb-3 flex items-center gap-1"
              aria-label={`${review.rating} out of 5 stars`}>
              {Array.from({ length: 5 }, (_, index) => (
                <Star
                  key={index}
                  className={
                    index < review.rating - 1
                      ? "size-4 fill-primary text-primary"
                      : "size-4 text-white/25"
                  }
                />
              ))}
            </div>
            <footer className="mb-4 border-b border-white/8 pb-4 text-sm">
              <p className="font-semibold">{review.name}</p>
              <p className="mt-1 text-muted-foreground">{review.date}</p>
            </footer>
            <p className="flex-1 text-sm leading-7 text-white/82">
              “{review.quote}”
            </p>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
