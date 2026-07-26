import { motion } from "framer-motion";
import { FaArrowRight, FaPlaneDeparture, FaWhatsapp } from "react-icons/fa";

const FlightCard = ({ flight }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={flight.image}
          alt={flight.title}
          className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="absolute left-5 top-5 rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-white">
          {flight.badge}
        </div>

        <h3 className="absolute bottom-5 left-5 text-2xl font-bold text-white">
          {flight.title}
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">
        <p className="text-gray-600">{flight.description}</p>

        <div className="mt-5 flex items-center gap-2 text-[#0F4C81] font-semibold">
          <FaPlaneDeparture />
          Instant Booking Available
        </div>

        <div className="mt-8 flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-3 font-semibold text-white transition hover:bg-[#09375C]">
            Book Now
            <FaArrowRight />
          </button>

          <a
            href={`https://wa.me/917250323786?text=${encodeURIComponent(
              `Hello, I would like to book ${flight.title}.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white hover:bg-green-600"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default FlightCard;