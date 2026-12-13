import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import CourseCard from "../components/ui/CourseCard";
import WaveDivider from "../components/common/WaveDivider";

import reactImg from "../assets/images/react-course.png";
import uiuxImg from "../assets/images/ui-ux-course.png";
import pythonImg from "../assets/images/python-course.png";
import marketingImg from "../assets/images/marketing-course.png";
import graphicImg from "../assets/images/graphic-course.png";
import aiImg from "../assets/images/ai-course.png";

const courses = [
  {
    id: 1,
    title: "آموزش جامع React",
    instructor: "علی محمدی",
    price: "۱,۲۰۰,۰۰۰ تومان",
    image: reactImg,
    rating: 4.8,
  },
  {
    id: 2,
    title: "طراحی رابط کاربری UI/UX",
    instructor: "مریم احمدی",
    price: "۹۵۰,۰۰۰ تومان",
    image: uiuxImg,
    rating: 4.9,
  },
  {
    id: 3,
    title: "آموزش برنامه‌نویسی Python",
    instructor: "رضا کریمی",
    price: "۸۰۰,۰۰۰ تومان",
    image: pythonImg,
    rating: 4.7,
  },
  {
    id: 4,
    title: "آموزش دیجیتال مارکتینگ",
    instructor: "سارا رضایی",
    price: "۱,۰۰۰,۰۰۰ تومان",
    image: marketingImg,
    rating: 4.9,
  },
  {
    id: 5,
    title: "آموزش طراحی گرافیک",
    instructor: "امیر حسینی",
    price: "۷۵۰,۰۰۰ تومان",
    image: graphicImg,
    rating: 4.8,
  },
  {
    id: 6,
    title: "آموزش هوش مصنوعی",
    instructor: "نگار موسوی",
    price: "۱,۴۰۰,۰۰۰ تومان",
    image: aiImg,
    rating: 5.0,
  },
];

function CoursesSection() {
  return (
    <section
      id="courses"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="relative z-10">
        <Container>
          <SectionTitle
            title="دوره‌های آموزشی"
            description="با بهترین دوره‌ها، مهارت‌های خودت رو توسعه بده و آینده‌ات رو بساز."
          />

          {/* Courses Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                title={course.title}
                instructor={course.instructor}
                price={course.price}
                image={course.image}
                rating={course.rating}
              />
            ))}
          </div>

          {/* View All Button */}
          <div className="mt-8 flex justify-center sm:mt-10 lg:mt-12">
            <button
              type="button"
              className="w-full rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-blue-700 sm:w-auto sm:px-8 sm:text-base"
            >
              مشاهده همه دوره‌ها
            </button>
          </div>
        </Container>
      </div>

      <WaveDivider fill="#f9fafb" />
    </section>
  );
}

export default CoursesSection;