import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import WaveDivider from "../components/common/WaveDivider";

const instructors = [
  {
    id: 1,
    name: "علی محمدی",
    specialty: "متخصص برنامه‌نویسی و React",
    courses: "۱۲ دوره آموزشی",
    avatar: "https://i.pravatar.cc/300?img=12",
  },
  {
    id: 2,
    name: "مریم احمدی",
    specialty: "مدرس طراحی UI/UX",
    courses: "۸ دوره آموزشی",
    avatar: "https://i.pravatar.cc/300?img=47",
  },
  {
    id: 3,
    name: "رضا کریمی",
    specialty: "متخصص Python و هوش مصنوعی",
    courses: "۱۰ دوره آموزشی",
    avatar: "https://i.pravatar.cc/300?img=13",
  },
  {
    id: 4,
    name: "سارا رضایی",
    specialty: "مدرس دیجیتال مارکتینگ",
    courses: "۷ دوره آموزشی",
    avatar: "https://i.pravatar.cc/300?img=44",
  },
];

function InstructorsSection() {
  return (
    <section
      id="instructors"
      className="relative overflow-hidden bg-gray-50 py-12 sm:py-16 lg:py-20"
    >
      <div className="relative z-10">
        <Container>
          <SectionTitle
            title="مدرسین برتر نیک‌اندیش"
            description="در مسیر یادگیری، همراه بهترین و باتجربه‌ترین مدرسین باشید."
            align="center"
          />

          {/* Instructors Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-4 lg:gap-8">
            {instructors.map((instructor) => (
              <article
                key={instructor.id}
                className="group flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white p-5 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-6"
              >
                {/* Avatar */}
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border-4 border-blue-100 transition-all duration-300 group-hover:border-blue-500 sm:h-28 sm:w-28">
                  <img
                    src={instructor.avatar}
                    alt={instructor.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Name */}
                <h3 className="mt-4 text-base font-bold text-gray-900 sm:mt-5 sm:text-lg">
                  {instructor.name}
                </h3>

                {/* Specialty */}
                <p className="mt-2 min-h-12 text-xs leading-6 text-gray-500 sm:text-sm">
                  {instructor.specialty}
                </p>

                {/* Courses */}
                <div className="mt-auto w-full border-t border-gray-100 pt-4">
                  <span className="text-xs font-semibold text-blue-600 sm:text-sm">
                    {instructor.courses}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>

      <WaveDivider fill="#ffffff" />
    </section>
  );
}

export default InstructorsSection;