import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";
import WaveDivider from "../components/common/WaveDivider";

import programmingImage from "../assets/images/articles/article-programming.png";
import uiUxImage from "../assets/images/articles/article-ui-ux.png";
import aiImage from "../assets/images/articles/article-ai.png";

const articles = [
  {
    id: 1,
    title: "چطور یادگیری برنامه‌نویسی را شروع کنیم؟",
    description:
      "در این مقاله با مسیر شروع برنامه‌نویسی و مهارت‌هایی که برای ورود به این حوزه نیاز دارید آشنا می‌شوید.",
    author: "تیم آموزشی نیک‌اندیش",
    date: "۱۴۰۴/۰۸/۱۲",
    image: programmingImage,
  },
  {
    id: 2,
    title: "اصول طراحی رابط کاربری حرفه‌ای",
    description:
      "با اصول مهم طراحی رابط کاربری آشنا شوید و تجربه کاربری بهتری برای مخاطبان خود خلق کنید.",
    author: "تیم آموزشی نیک‌اندیش",
    date: "۱۴۰۴/۰۸/۱۵",
    image: uiUxImage,
  },
  {
    id: 3,
    title: "هوش مصنوعی و آینده دنیای فناوری",
    description:
      "نگاهی به کاربردهای هوش مصنوعی و فرصت‌هایی که این فناوری برای آینده شغلی ایجاد می‌کند.",
    author: "تیم آموزشی نیک‌اندیش",
    date: "۱۴۰۴/۰۸/۱۸",
    image: aiImage,
  },
];

function ArticlesSection() {
  return (
    <section
      id="articles"
      className="relative overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <div className="relative z-10">
        <Container>
          <SectionTitle
            title="آخرین مقالات آموزشی"
            description="با مطالعه مقالات نیک‌اندیش، دانش و مهارت‌های خود را به‌روز نگه دارید."
            align="center"
          />

          {/* Articles Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:mt-12 lg:grid-cols-3 lg:gap-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* Article Image */}
                <div className="aspect-[16/10] w-full overflow-hidden bg-gray-100 sm:aspect-[16/9]">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>

                {/* Article Content */}
                <div className="flex flex-1 flex-col p-4 sm:p-5 lg:p-6">

                  {/* Author and Date */}
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 text-[11px] text-gray-400 sm:text-xs">
                    <span>{article.author}</span>
                    <span dir="ltr">{article.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="mt-4 min-h-14 text-base font-bold leading-7 text-gray-900 transition-colors group-hover:text-blue-600 sm:text-lg">
                    {article.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 flex-1 text-xs leading-7 text-gray-500 sm:text-sm">
                    {article.description}
                  </p>

                  {/* Read More */}
                  <a
                    href="#"
                    className="mt-5 inline-flex w-fit items-center gap-2 text-sm font-bold text-blue-600 transition hover:text-blue-800"
                  >
                    ادامه مطلب
                    <span>←</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </div>

      <WaveDivider fill="#f9fafb" />
    </section>
  );
}

export default ArticlesSection;