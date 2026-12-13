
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
    <article className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-lg">
      <img
        src={image}
        alt={title}
        className="h-48 w-full object-cover"
      />

      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          مدرس: {instructor}
        </p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm text-amber-500">
            ★ {rating}
          </span>

          <span className="font-bold text-blue-600">
            {price}
          </span>
        </div>
      </div>
    </article>
  );
}

export default CourseCard;
