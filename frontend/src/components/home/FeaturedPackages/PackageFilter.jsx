const PackageFilter = ({ active, setActive, categories }) => {
  return (
    <div className="mt-10 flex flex-wrap justify-center gap-3">
      {categories.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
            active === item
              ? "bg-[#0F4C81] text-white shadow-lg"
              : "bg-white text-gray-700 border hover:border-[#0F4C81] hover:text-[#0F4C81]"
          }`}
        >
          {item}
        </button>
      ))}
    </div>
  );
};

export default PackageFilter;
