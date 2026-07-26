import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaStar,
  FaWhatsapp,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const PackageCard = ({ item }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute left-4 top-4 rounded-full bg-[#D4AF37] px-4 py-1 text-sm font-semibold text-white">
          {item.badge}
        </div>

        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold">
          <FaStar className="text-yellow-500" />
          {item.rating}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-2xl font-bold text-slate-800">{item.title}</h3>

        <p className="mt-2 text-gray-600">{item.description}</p>

        <div className="mt-5 flex items-center gap-2 text-gray-500">
          <FaCalendarAlt />
          {item.duration}
        </div>

        <div className="mt-6 flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Starting From</p>

            <h4 className="text-3xl font-bold text-[#0F4C81]">{item.price}</h4>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-8 flex gap-3">
          <Link
            to={`/packages/${item.slug}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-3 font-semibold text-white transition hover:bg-[#0B3B63]"
          >
            View Details
            <FaArrowRight />
          </Link>

          <a
            href={`https://wa.me/917250323786?text=${encodeURIComponent(
              `Hello, I'm interested in the ${item.title} package. Please share the details.`
            )}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-xl text-white transition hover:bg-green-600"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default PackageCard;
