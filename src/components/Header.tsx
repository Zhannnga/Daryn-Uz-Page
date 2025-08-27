import React from "react";
import Container from "./Container";

const nav = ["Kurslar", "Testlar", "Bepul", "Kitoblar"];

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-30 bg-white/90 backdrop-blur border-b border-slate-100">
      <Container className="flex items-center justify-between h-14">
        <a href="#" className="flex items-center gap-2">
          <img src="/darynUZlogo.png" alt="Daryn.uz" className="h-6 w-auto" />
          <span className="sr-only">Daryn.uz</span>
        </a>

        <nav aria-label="Main" className="hidden md:flex items-center gap-6">
          {nav.map((n) => (
            <a
              key={n}
              href="#"
              className="text-sm text-slate-700 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded"
            >
              {n}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="btn-ghost focus-ring hidden sm:inline-flex">
            Oʻzbek tilida
          </button>
          <button className="btn-primary focus-ring">Kirish</button>
        </div>
      </Container>
    </header>
  );
};

export default Header;
