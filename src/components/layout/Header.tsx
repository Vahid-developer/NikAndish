
import { useState } from "react";
import { Search, X } from "lucide-react";

import Container from "../common/Container";
import Button from "../common/Button";

const navLinks = [
  { title: "صفحه اصلی", href: "#", active: true },
  { title: "دوره‌های آموزشی", href: "#courses" },
  { title: "مدرسین", href: "#instructors" },
  { title: "مقالات", href: "#articles" },
  { title: "درباره ما", href: "#about" },
];

function Header() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-100/80 bg-white/90 shadow-sm backdrop-blur-md">
      <Container>
        <div className="relative flex min-h-20 items-center justify-between gap-6">

          {/* Logo */}
          <a
            href="#"
            className="shrink-0 text-2xl font-extrabold text-blue-600"
          >
            NikAndish
          </a>

          {/* Navigation */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`group relative py-3 text-sm font-semibold transition-colors ${
                  link.active
                    ? "text-blue-600"
                    : "text-gray-600 hover:text-blue-600"
                }`}
              >
                {link.title}

                <span
                  className={`absolute -bottom-1 right-0 h-0.5 rounded-full bg-blue-600 transition-all duration-300 ${
                    link.active
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-3">
            <Button variant="outline" className="hidden sm:inline-flex">
              ورود
            </Button>

            <Button variant="primary">
              ثبت‌نام
            </Button>

            <button
              type="button"
              onClick={() => setIsSearchOpen((prev) => !prev)}
              aria-label={isSearchOpen ? "بستن جست‌وجو" : "باز کردن جست‌وجو"}
              aria-expanded={isSearchOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition-all duration-300 hover:bg-blue-600 hover:text-white"
            >
              {isSearchOpen ? (
                <X size={20} />
              ) : (
                <Search size={20} />
              )}
            </button>
          </div>

          {/* Search Box */}
          {isSearchOpen && (
            <div className="absolute left-0 top-full z-50 mt-3 w-full max-w-sm rounded-2xl border border-gray-100 bg-white p-3 shadow-xl sm:w-80">
              <input
                type="search"
                autoFocus
                placeholder="دنبال چه دوره‌ای می‌گردی؟"
                className="w-full rounded-xl bg-gray-50 px-4 py-3 text-sm outline-none transition-all placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

        </div>
      </Container>
    </header>
  );
}

export default Header;
