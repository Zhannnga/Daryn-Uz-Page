import React from "react";
import Container from "./Container";
import { Instagram, MessageSquare, Youtube } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="mt-16 bg-[#5559F4] text-slate-200">
      <Container className="py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <img src="/darynUZlogo.png" alt="Daryn.uz" className="h-6 w-auto" />
            <p className="mt-4 text-sm ">
              Murojaat uchun:{" "}
              <a href="tel:+998555145700" className="underline">
                +998 55 514 57 00
              </a>
            </p>
          </div>

          <div>
            <h4 className="font-semibold">Ijtimoiy tarmoqlar</h4>
            <ul className="flex flex-row mt-2 space-x-1 text-sm text-white">
              <Instagram />
              {/* Телеграм иконкасы болмады люсид реакта( */}
              <MessageSquare />
              <Youtube />
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">Hujjatlar</h4>
            <ul className="mt-2 space-y-1 text-sm ">
              <li>Shaxsiy ma'lumotlarni qayta ishlash siyosati</li>
              <li>Foydalanuvchi shartnomasi — Oferta</li>
            </ul>
          </div>
        </div>
        <div className="mt-8 text-xs text-slate-300">
          © {new Date().getFullYear()} Daryn.uz
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
