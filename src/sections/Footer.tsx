import Container from "../components/common/Container";

const quickLinks = [
  { title: "صفحه اصلی", href: "#" },
  { title: "دوره‌های آموزشی", href: "#courses" },
  { title: "مدرسین", href: "#instructors" },
  { title: "مقالات", href: "#articles" },
  { title: "نظرات دانشجویان", href: "#reviews" },
];

const courseLinks = [
  { title: "برنامه‌نویسی و React", href: "#courses" },
  { title: "طراحی UI/UX", href: "#courses" },
  { title: "برنامه‌نویسی Python", href: "#courses" },
  { title: "هوش مصنوعی", href: "#courses" },
];

function Footer() {
  return (
    <footer
      id="footer"
      dir="rtl"
      className="bg-slate-950 text-white"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:py-16">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="#"
              className="inline-block text-2xl font-extrabold text-white"
            >
              Nik<span className="text-blue-400">Andish</span>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-8 text-slate-400">
              نیک‌اندیش، همراه شما در مسیر یادگیری و رشد مهارت‌های
              تخصصی. با آموزش‌های کاربردی، آینده شغلی خود را بسازید.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#"
                aria-label="اینستاگرام"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-sm font-bold text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                IG
              </a>

              <a
                href="#"
                aria-label="تلگرام"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-sm font-bold text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                TG
              </a>

              <a
                href="#"
                aria-label="لینکدین"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-sm font-bold text-slate-300 transition hover:bg-blue-600 hover:text-white"
              >
                IN
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-white">
              دسترسی سریع
            </h3>

            <ul className="mt-5 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-blue-400"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-base font-bold text-white">
              دوره‌های آموزشی
            </h3>

            <ul className="mt-5 space-y-4">
              {courseLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition hover:text-blue-400"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold text-white">
              ارتباط با ما
            </h3>

            <div className="mt-5 space-y-5 text-sm text-slate-400">
              <p className="leading-7">
                <span className="mb-1 block font-semibold text-slate-200">
                  ایمیل:
                </span>
                info@example.com
              </p>

              <p className="leading-7">
                <span className="mb-1 block font-semibold text-slate-200">
                  تلفن:
                </span>
                ۰۲۱-۱۲۳۴۵۶۷۸
              </p>

              <p className="leading-7">
                <span className="mb-1 block font-semibold text-slate-200">
                  آدرس:
                </span>
                تهران، ایران
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 py-6 text-center">
          <p className="text-xs leading-7 text-slate-500 sm:text-sm">
            تمامی حقوق این وب‌سایت متعلق به نیک‌اندیش است.
            © {new Date().getFullYear()}
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;