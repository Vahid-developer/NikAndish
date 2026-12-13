
import heroImg from "../assets/images/hero-student.png";
import Container from "../components/common/Container";
import Button from "../components/common/Button";

function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-white via-blue-50 to-indigo-50 pt-16 pb-32 sm:pt-20 sm:pb-36 lg:pt-24">

      {/* Decorative Background */}
      <div className="absolute -right-20 top-10 -z-10 h-64 w-64 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute -left-20 bottom-0 -z-10 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Text Content */}
          <div className="text-right">
            <span className="inline-flex rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-semibold text-blue-600 shadow-sm">
              LEARN · GROW · CREATE
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.7] text-slate-900 sm:text-5xl lg:text-6xl">
              آینده‌ات رو
              <br />
              از امروز
              <span className="text-blue-600"> بساز.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-9 text-slate-600 sm:text-lg">
              با دوره‌های آموزشی کاربردی، مهارت‌های جدید یاد بگیر و مسیر
              موفقیتت رو با نیک‌اندیش شروع کن.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Button className="shadow-lg shadow-blue-500/25">
                مشاهده دوره‌ها
              </Button>

              <Button variant="outline" className="bg-white/70">
                معرفی پلتفرم
              </Button>
            </div>

            {/* Features */}
            <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-500">
              <span>✓ آموزش کاربردی</span>
              <span>✓ مدرسین حرفه‌ای</span>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative flex justify-center">
            <div className="absolute inset-10 rounded-full bg-blue-300/30 blur-3xl" />

            <img
              src={heroImg}
              alt="یادگیری آنلاین در نیک‌اندیش"
              className="relative z-10 w-full max-w-xl object-contain drop-shadow-2xl"
            />

            {/* Floating Elements */}
            <div className="absolute -right-2 top-10 z-20 hidden rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl sm:block">
              <span className="text-2xl">💡</span>
            </div>

            <div className="absolute -bottom-2 left-2 z-20 hidden rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl sm:block">
              <span className="text-2xl">🚀</span>
            </div>
          </div>

        </div>
      </Container>

      {/* Bottom Wave */}
      <svg
        className="absolute bottom-0 left-0 z-0 h-20 w-full sm:h-28 lg:h-36"
        viewBox="0 0 1440 150"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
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
