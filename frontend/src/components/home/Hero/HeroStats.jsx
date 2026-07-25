const stats = [
  { value: "5000+", label: "Happy Travelers" },
  { value: "30+", label: "Destinations" },
  { value: "10+", label: "Years Experience" },
  { value: "24/7", label: "Customer Support" },
];

const HeroStats = () => {
  return (
    <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl bg-white/15 backdrop-blur-md p-5 text-center text-white border border-white/20"
        >
          <h3 className="text-3xl font-bold">{item.value}</h3>
          <p className="mt-2 text-sm text-gray-200">{item.label}</p>
        </div>
      ))}
    </div>
  );
};

export default HeroStats;
