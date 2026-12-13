
type SectionTitleProps = {
  title: string;
  description?: string;
  align?: "right" | "center" | "left";
  className?: string;
};

function SectionTitle({
  title,
  description,
  align = "right",
  className = "",
}: SectionTitleProps) {
  const alignmentStyles = {
    right: "text-right",
    center: "text-center",
    left: "text-left",
  };

  return (
    <div className={`${alignmentStyles[align]} ${className}`}>
      <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
        {title}
      </h2>

      {description && (
        <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionTitle;
