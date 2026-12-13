import heroImg from "../assets/images/hero-student.png";
import Container from "../components/common/Container";
import Button from "../components/common/Button";

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-blue-50 to-indigo-50 pt-8 pb-24 sm:pt-14 sm:pb-32 lg:pt-24 lg:pb-36">

      {/* Decorative Background */}
      <div className="absolute -right-20 top-10 -z-10 h-48 w-48 rounded-full bg-blue-200/30 blur-3xl sm:h-64 sm:w-64" />
      <div className="absolute -left-20 bottom-0 -z-10 h-56 w-56 rounded-full bg-indigo-200/30 blur-3xl sm:h-72 sm:w-72" />

      <Container className="relative z-10">
        <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-2 lg:gap-10">

          {/* Hero Image */}
          <div className="relative order-1 flex justify-center lg:order-2">
            <div className="absolute inset-8 rounded-full bg-blue-300/30 blur-3xl sm:inset-10" />

            <img
              src={heroImg}
              alt="یادگیری آنلاین در نیک‌اندیش"
              className="relative z-10 w-full max-w-[280px] object-contain drop-shadow-2xl sm:max-w-md lg:max-w-xl"
            />

            {/* Floating Elements */}
            <div className="absolute right-0 top-6 z-20 hidden rounded-2xl border border-white/70 bg-white/90 p-3 shadow-xl sm:block lg:right-2 lg:top-10 lg:p-4">
              <span className="text-xl sm:text-2xl">💡</span>
            </div>

            <div className="absolute bottom-0 left-0 z-20 hidden rounded-2xl border border-white/70 bg-white/90 p-3 shadow-xl sm:block lg:bottom-2 lg:left-2 lg:p-4">
              <span className="text-xl sm:text-2xl">🚀</span>
            </div>
          </div>

          {/* Text Content */}
          <div className="order-2 text-right lg:order-1">
            <span className="inline-flex rounded-full border border-blue-100 bg-white/80 px-3 py-1.5 text-xs font-semibold text-blue-600 shadow-sm sm:px-4 sm:py-2 sm:text-sm">
              LEARN · GROW · CREATE
            </span>

            <h1 className="mt-4 text-3xl font-extrabold leading-[1.7] text-slate-900 sm:mt-6 sm:text-5xl lg:text-6xl">
              آینده‌ات رو
              <br />
              از امروز
              <span className="text-blue-600"> بساز.</span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-8 text-slate-600 sm:mt-6 sm:text-lg sm:leading-9">
              با دوره‌های آموزشی کاربردی، مهارت‌های جدید یاد بگیر و مسیر
              موفقیتت رو با نیک‌اندیش شروع کن.
            </p>

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-4">
              <Button className="w-full shadow-lg shadow-blue-500/25 sm:w-auto">
                مشاهده دوره‌ها
              </Button>

              <Button
                variant="outline"
                className="w-full bg-white/70 sm:w-auto"
              >
                معرفی پلتفرم
              </Button>
            </div>

            {/* Features */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-slate-500 sm:mt-10 sm:text-sm">
              <span>✓ آموزش کاربردی</span>
              <span>✓ مدرسین حرفه‌ای</span>
            </div>
          </div>

        </div>
      </Container>

      {/* Bottom Wave */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 z-0 h-12 w-full sm:h-20 lg:h-28"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M0 75 C180 145 350 145 540 85 C720 28 900 10 1080 55 C1240 95 1350 90 1440 48 L1440 150 L0 150 Z"
          fill="white"
        />
      </svg>

    </section>
  );
}

export default HeroSection;