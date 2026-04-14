import { MessageCircle, Phone } from "lucide-react";
import { navLinks } from "@/lib/content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-blue-300/20 bg-gradient-to-l from-[#153968] to-[#1a467d] shadow-lg shadow-slate-950/20 backdrop-blur">
      <div className="section-shell flex h-14 items-center justify-between">
        <a href="#hero" className="text-base font-extrabold text-white sm:text-lg">
          הנישה של רוני
        </a>
        <nav className="hidden items-center gap-5 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-blue-100 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="tel:0559704424"
            className="inline-flex items-center gap-2 rounded-full bg-brandOrange px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-orange-900/25 transition hover:bg-orange-600 sm:text-sm"
          >
            <Phone size={16} />
            התקשרו
          </a>
          <a
            href="https://wa.me/?text=%D7%94%D7%99%D7%99%20%D7%A8%D7%95%D7%A0%D7%99%2C%20%D7%90%D7%A9%D7%9E%D7%97%20%D7%9C%D7%A7%D7%91%D7%9C%20%D7%99%D7%99%D7%A2%D7%95%D7%A5"
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-blue-200/60 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 sm:inline-flex sm:items-center sm:gap-2"
          >
            <MessageCircle size={15} />
            וואטסאפ
          </a>
        </div>
      </div>
    </header>
  );
}
