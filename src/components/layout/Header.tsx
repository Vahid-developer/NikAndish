import { useState } from "react";
import { Search, X, Menu } from "lucide-react";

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
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const closeDrawer = () => setIsDrawerOpen(false);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-100/80 bg-white/95 shadow-sm backdrop-blur-md">
        <Container>
          <div className="relative flex min-h-16 items-center justify-between gap-4 lg:min-h-20">

            {/* Logo */}
            <a
              href="#"
              className="shrink-0 text-2xl font-extrabold text-blue-600"
            >
              NikAndish
            </a>

            {/* Desktop Navigation */}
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
                      link.active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              ))}
            </nav>

            {/* Desktop Actions */}
            <div className="hidden shrink-0 items-center gap-3 lg:flex">
              <Button variant="outline">ورود</Button>
              <Button variant="primary">ثبت‌نام</Button>

              <button
                type="button"
                onClick={() => setIsSearchOpen((prev) => !prev)}
                aria-label="جست‌وجو"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                {isSearchOpen ? <X size={20} /> : <Search size={20} />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              aria-label="باز کردن منو"
              aria-expanded={isDrawerOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition hover:bg-blue-100 lg:hidden"
            >
              <Menu size={23} />
            </button>
          </div>

          {/* Desktop Search */}
          {isSearchOpen && (
            <div className="hidden pb-4 lg:block">
              <input
                type="search"
                placeholder="دنبال چه دوره‌ای می‌گردی؟"
                className="w-full max-w-sm rounded-xl bg-gray-50 px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}
        </Container>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-[100] lg:hidden ${
          isDrawerOpen ? "visible" : "invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="بستن منو"
          onClick={closeDrawer}
          className={`absolute inset-0 h-full w-full bg-black/40 transition-opacity duration-300 ${
            isDrawerOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer Panel */}
        <aside
          dir="rtl"
          aria-label="منوی موبایل"
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out ${
            isDrawerOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-5">
            <span className="text-xl font-extrabold text-blue-600">
              NikAndish
            </span>

            <button
              type="button"
              onClick={closeDrawer}
              aria-label="بستن منو"
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition hover:bg-red-50 hover:text-red-500"
            >
              <X size={22} />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="flex flex-1 flex-col overflow-y-auto px-5 py-6">

            {/* Navigation */}
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeDrawer}
                  className={`rounded-xl px-4 py-3.5 text-sm font-semibold transition ${
                    link.active
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-blue-600"
                  }`}
                >
                  {link.title}
                </a>
              ))}
            </nav>

            {/* Search */}
            <div className="mt-8">
              <label className="mb-3 block text-sm font-bold text-gray-800">
                جست‌وجو در دوره‌ها
              </label>

              <div className="relative">
                <Search
                  size={19}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="search"
                  placeholder="دنبال چه دوره‌ای می‌گردی؟"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-4 pr-11 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {/* Login & Register */}
            <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
              <Button variant="outline" className="w-full">
                ورود
              </Button>

              <Button variant="primary" className="w-full">
                ثبت‌نام
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

export default Header;