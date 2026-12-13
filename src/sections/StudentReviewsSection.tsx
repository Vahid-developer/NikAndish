import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import WaveDivider from "../components/common/WaveDivider";

const reviews = [
  {
    id: 1,
    name: "محمد رضایی",
    course: "دوره جامع React",
    avatar: "https://i.pravatar.cc/150?img=11",
    rating: 5,
    comment:
      "دوره React واقعاً عالی بود. مطالب به شکل کاملاً کاربردی آموزش داده شده و بعد از گذراندن دوره توانستم پروژه واقعی خودم را پیاده‌سازی کنم.",
  },
  {
    id: 2,
    name: "نگار احمدی",
    course: "دوره طراحی UI/UX",
    avatar: "https://i.pravatar.cc/150?img=47",
    rating: 5,
    comment:
      "من از کیفیت آموزش و نحوه تدریس بسیار راضی بودم. مطالب کاملاً روان و قابل فهم بودند و تجربه یادگیری خیلی خوبی داشتم.",
  },
  {
    id: 3,
    name: "امیر کریمی",
    course: "دوره Python",
    avatar: "https://i.pravatar.cc/150?img=13",
    rating: 4,
    comment:
      "برای شروع برنامه‌نویسی Python این دوره انتخاب خیلی خوبی بود. تمرین‌ها و مثال‌های عملی کمک زیادی به یادگیری من کردند.",
  },
];

function StudentReviewsSection() {
  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-gray-50 py-12 sm:py-16 lg:py-20"
    >
      <div className="relative z-10">
        <Container>
          <SectionTitle
            title="نظر دانشجویان نیک‌اندیش"
            description="تجربه یادگیری دانشجویان ما را بخوانید و با اطمینان مسیر رشد خود را شروع کنید."
            align="center"
          />

          {/* Reviews Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="flex h-full flex-col rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl sm:p-6"
              >
                {/* Quote Icon */}
                <div className="flex items-center justify-between">
                  <span className="text-4xl font-extrabold leading-none text-blue-100">
                    “
                  </span>

                  {/* Rating */}
                  <div
                    className="flex items-center gap-1 text-amber-400"
                    aria-label={`امتیاز ${review.rating} از ۵`}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <span
                        key={index}
                        className={
                          index < review.rating
                            ? "text-amber-400"
                            : "text-gray-200"
                        }
                      >
                        ★
                      </span>
                    ))}
                  </div>
                </div>

                {/* Comment */}
                <p className="mt-3 flex-1 text-sm leading-8 text-gray-600">
                  {review.comment}
                </p>

                {/* Student Info */}
                <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
                  <img
                    src={review.avatar}
                    alt={review.name}
                    loading="lazy"
                    className="h-12 w-12 shrink-0 rounded-full object-cover"
                  />

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-gray-900">
                      {review.name}
                    </h3>

                    <p className="mt-1 truncate text-xs text-gray-500">
                      {review.course}
                    </p>
                  </div>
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

export default StudentReviewsSection;