import { FaSearch, FaPlaneDeparture } from "react-icons/fa";

const HeroSearch = () => {
  return (
    <div className="mt-10 rounded-3xl bg-white/95 p-4 shadow-2xl backdrop-blur-lg">
      <div className="grid gap-4 md:grid-cols-4">
        <input
          className="rounded-xl border p-3 outline-none focus:ring-2 focus:ring-[#0F4C81]"
          placeholder="Destination"
        />

        <input type="date" className="rounded-xl border p-3 outline-none" />

        <select className="rounded-xl border p-3 outline-none">
          <option>Travel Type</option>
          <option>Hajj</option>
          <option>Umrah</option>
          <option>Tour</option>
          <option>Visa</option>
        </select>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-[#0F4C81] p-3 font-semibold text-white transition hover:bg-[#0b3d66]">
          <FaSearch />
          Search
        </button>
      </div>

      <div className="mt-3 flex items-center gap-2 text-sm text-gray-500">
        <FaPlaneDeparture />
        Find the best travel package in seconds.
      </div>
    </div>
  );
};

export default HeroSearch;
