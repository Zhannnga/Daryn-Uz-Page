import React from "react";
import Container from "./Container";

const Hero: React.FC = () => {
  return (
    <section aria-labelledby="hero-title" className="py-6 sm:py-10">
      <Container>
        <div
          className="relative rounded-2xl overflow-hidden"
          role="img"
          aria-label="Kolay vaqtda barcha uchun sifatli bilim"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-400 to-brand-600" />
          <img
            src="/public/assets/hero-shapes.png"
            alt=""
            className="absolute right-0 bottom-0 h-3/4 opacity-20 pointer-events-none"
          />
          <div className="relative p-8 sm:p-12">
            <h1
              id="hero-title"
              className="text-white text-3xl sm:text-5xl font-extrabold leading-tight"
            >
              Kolay vaqtda
              <br />
              <span className="text-accent-500 bg-white/0">
                barcha uchun sifatli bilim
              </span>
            </h1>
            <p className="mt-4 text-white/90 max-w-xl">
              O‘qishni hoziroq boshlang — kurslar, testlar va kitoblar bir
              joyda.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#courses" className="btn-primary focus-ring">
                Kurslarni ko‘rish
              </a>
              <a href="#tests" className="btn-ghost focus-ring">
                Testlar
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
