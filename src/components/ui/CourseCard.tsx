type CourseCardProps = {
  title: string;
  instructor: string;
  price: string;
  image: string;
  rating: number;
};

function CourseCard({
  title,
  instructor,
  price,
  image,
  rating,
}: CourseCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

      {/* Course Image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100 sm:aspect-[16/9]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Course Content */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">

        {/* Title */}
        <h3 className="line-clamp-2 min-h-14 text-base font-bold leading-7 text-gray-900 transition-colors group-hover:text-blue-600 sm:text-lg">
          {title}
        </h3>

        {/* Instructor */}
        <p className="mt-2 text-xs text-gray-500 sm:text-sm">
          مدرس: {instructor}
        </p>

        {/* Rating and Price */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4 mt-5">
          <span className="flex items-center gap-1 text-sm font-semibold text-amber-500">
            <span>★</span>
            <span>{rating.toFixed(1)}</span>
          </span>

          <span className="text-sm font-bold text-blue-600 sm:text-base">
            {price}
          </span>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;