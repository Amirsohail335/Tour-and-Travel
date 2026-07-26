import { motion } from "framer-motion";
import { FaArrowRight, FaMapMarkerAlt, FaStar } from "react-icons/fa";

const DestinationCard = ({ destination }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative overflow-hidden rounded-3xl"
    >
      <img
        src={destination.image}
        alt={destination.name}
        className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FaMapMarkerAlt />
            {destination.name}
          </div>

          <div className="flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 backdrop-blur-md">
            <FaStar className="text-yellow-400" />
            {destination.rating}
          </div>
        </div>

        <p className="text-sm opacity-90">{destination.tours}</p>

        <h3 className="mt-2 text-2xl font-bold">{destination.price}</h3>

        <button className="mt-6 flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-[#0F4C81] transition hover:bg-[#D4AF37] hover:text-white">
          Explore
          <FaArrowRight />
        </button>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
