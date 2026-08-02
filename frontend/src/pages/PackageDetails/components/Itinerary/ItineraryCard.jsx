import { useState } from "react";
import { motion } from "framer-motion";
import { FaChevronDown, FaUtensils, FaHotel } from "react-icons/fa";

const ItineraryCard = ({ item }) => {
  const [open, setOpen] = useState(item.id === 1);

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <div>
          <span className="text-sm font-semibold uppercase tracking-wide text-[#D4AF37]">
            {item.day}
          </span>

          <h3 className="mt-2 text-xl font-bold text-[#0F4C81]">
            {item.title}
          </h3>
        </div>

        <motion.div animate={{ rotate: open ? 180 : 0 }}>
          <FaChevronDown />
        </motion.div>
      </button>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0 }}
          className="border-t px-6 pb-6 pt-5"
        >
          <p className="leading-7 text-slate-600">{item.description}</p>

          <div className="mt-6 flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <FaUtensils className="text-[#D4AF37]" />
              <span>{item.meals}</span>
            </div>

            <div className="flex items-center gap-2">
              <FaHotel className="text-[#D4AF37]" />
              <span>{item.hotel}</span>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ItineraryCard;
