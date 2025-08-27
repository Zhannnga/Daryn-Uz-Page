import React from "react";
import { useCarousel } from "../hooks/useCarousel";
import clsx from "../utils/clsx";

interface CarouselProps {
  labelledBy: string;
  children: React.ReactNode;
}

const ArrowBtn: React.FC<
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    hiddenWhenDisabled?: boolean;
  }
> = ({ className, hiddenWhenDisabled = false, ...props }) => (
  <button
    {...props}
    className={clsx(
      "btn-ghost focus-ring h-10 w-10 rounded-full shadow-sm",
      "border-slate-900",
      className || ""
    )}
  />
);

const Carousel: React.FC<CarouselProps> = ({ labelledBy, children }) => {
  const { scrollerRef, canPrev, canNext, scrollBy } = useCarousel();

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        role="region"
        aria-labelledby={labelledBy}
        tabIndex={0}
        className="scroll-smooth overflow-x-auto snap-x snap-mandatory flex gap-4 pb-2"
      >
        {children}
      </div>

      <div className="hidden md:flex items-center gap-2 absolute -top-12 right-0">
        <ArrowBtn
          aria-label="Oldinga"
          onClick={() => scrollBy(-320)}
          disabled={!canPrev}
          style={{ visibility: canPrev ? "visible" : "hidden" }}
        >
          ‹
        </ArrowBtn>
        <ArrowBtn
          aria-label="Keyinga"
          onClick={() => scrollBy(320)}
          disabled={!canNext}
          style={{ visibility: canNext ? "visible" : "hidden" }}
        >
          ›
        </ArrowBtn>
      </div>
    </div>
  );
};

export default Carousel;
