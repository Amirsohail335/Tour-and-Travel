import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaHotel,
  FaWhatsapp,
  FaArrowRight,
} from "react-icons/fa";
import { Link } from "react-router-dom";

const UmrahCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ y: -10 }}
      className="group overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:shadow-2xl"
    >
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-white">
          {item.badge}
        </span>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold">{item.title}</h3>

        <p className="mt-2 text-gray-600">{item.duration}</p>

        <div className="mt-4 flex items-center gap-2 text-[#0F4C81]">
          <FaHotel />
          {item.hotel}
        </div>

        <div className="mt-6 space-y-3">
          {item.features.map((feature) => (
            <div
              key={feature}
              className="flex items-center gap-2 text-gray-700"
            >
              <FaCheckCircle className="text-green-500" />
              {feature}
            </div>
          ))}
        </div>

        <div className="mt-8">
          <p className="text-sm text-gray-500">Starting From</p>

          <h2 className="text-3xl font-bold text-[#0F4C81]">{item.price}</h2>
        </div>

        <div className="mt-8 flex gap-3">
          <Link
            to={`/packages/${item.slug}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-5 py-3 font-semibold text-white transition hover:bg-[#09375C]"
          >
            View Details
            <FaArrowRight />
          </Link>

          <a
            href={`https://wa.me/917250323786?text=${encodeURIComponent(
              `Assalamu Alaikum. I would like details about the ${item.title} package.`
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

export default UmrahCard;
