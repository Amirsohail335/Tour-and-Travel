import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaClock,
  FaWhatsapp,
  FaCheckCircle,
} from "react-icons/fa";

const VisaCard = ({ visa }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={visa.image}
          alt={visa.country}
          className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

        <h3 className="absolute bottom-4 left-4 text-2xl font-bold text-white">
          {visa.country}
        </h3>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="mb-4 flex items-center gap-2 text-[#0F4C81]">
          <FaClock />
          <span>{visa.processing}</span>
        </div>

        <p className="mb-4 text-gray-600">{visa.type}</p>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-500" />
            Documentation Support
          </div>

          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-500" />
            Expert Assistance
          </div>

          <div className="flex items-center gap-2">
            <FaCheckCircle className="text-green-500" />
            Fast Processing
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-gray-500">Starting From</p>

          <h2 className="text-2xl font-bold text-[#0F4C81]">{visa.price}</h2>
        </div>

        <div className="mt-8 flex gap-3">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-3 font-semibold text-white transition hover:bg-[#09375C]">
            Apply Now
            <FaArrowRight />
          </button>

          <a
            href={`https://wa.me/917250323786?text=${encodeURIComponent(
              `Hello, I need information about the ${visa.country} visa.`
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

export default VisaCard;
