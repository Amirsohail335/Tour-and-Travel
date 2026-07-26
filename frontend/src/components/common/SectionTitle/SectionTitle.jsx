const SectionTitle = ({ subtitle, title, description, center = true }) => {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : ""}>
      {subtitle && (
        <span className="inline-block rounded-full bg-blue-100 px-4 py-1 text-sm font-semibold text-[#0F4C81]">
          {subtitle}
        </span>
      )}

      <h2 className="mt-4 text-3xl font-bold lg:text-5xl">{title}</h2>

      {description && (
        <p className="mt-5 text-lg text-gray-600">{description}</p>
      )}
    </div>
  );
};

export default SectionTitle;
