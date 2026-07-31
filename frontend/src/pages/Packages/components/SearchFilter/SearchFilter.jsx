import { useState } from "react";
import { FaSearch, FaMapMarkerAlt } from "react-icons/fa";
import Container from "../../../../components/common/Container";
import { categoryOptions, durationOptions, budgetOptions } from "./filterData";

const SearchFilter = () => {
  const [filters, setFilters] = useState({
    destination: "",
    category: "all",
    duration: "",
    budget: "",
  });

  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSearch = () => {
    console.log(filters);

    // Later:
    // navigate(`/packages?destination=${filters.destination}&category=${filters.category}`);
    // or call backend API
  };

  return (
    <section className="-mt-16 relative z-20 pb-20">
      <Container>
        <div className="rounded-3xl bg-white p-8 shadow-2xl">
          <div className="grid gap-6 lg:grid-cols-5">
            {/* Destination */}

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Destination
              </label>

              <div className="relative">
                <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

                <input
                  type="text"
                  placeholder="Where do you want to go?"
                  value={filters.destination}
                  onChange={(e) => handleChange("destination", e.target.value)}
                  className="w-full rounded-xl border border-slate-200 py-3 pl-12 pr-4 outline-none transition focus:border-[#0F4C81]"
                />
              </div>
            </div>

            {/* Category */}

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Category
              </label>

              <select
                value={filters.category}
                onChange={(e) => handleChange("category", e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#0F4C81]"
              >
                {categoryOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Duration */}

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Duration
              </label>

              <select
                value={filters.duration}
                onChange={(e) => handleChange("duration", e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#0F4C81]"
              >
                {durationOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Budget */}

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Budget
              </label>

              <select
                value={filters.budget}
                onChange={(e) => handleChange("budget", e.target.value)}
                className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-[#0F4C81]"
              >
                {budgetOptions.map((item) => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Search Button */}

            <div className="flex items-end">
              <button
                onClick={handleSearch}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-6 py-3 font-semibold text-white transition hover:bg-[#0c3d68]"
              >
                <FaSearch />
                Search
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SearchFilter;
