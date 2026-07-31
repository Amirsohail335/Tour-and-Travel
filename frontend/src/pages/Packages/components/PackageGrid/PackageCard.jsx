import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaMapMarkerAlt,
  FaClock,
  FaStar,
  FaArrowRight,
} from "react-icons/fa";

const PackageCard = ({ packageItem }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="overflow-hidden rounded-3xl bg-white shadow-lg hover:shadow-2xl"
    >
      <div className="relative overflow-hidden">
        <img
          src={packageItem.image}
          alt={packageItem.title}
          className="h-64 w-full object-cover transition duration-500 hover:scale-110"
        />

        <span className="absolute left-4 top-4 rounded-full bg-[#0F4C81] px-4 py-2 text-sm font-semibold text-white">
          {packageItem.category}
        </span>

        <div className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-white px-3 py-1 text-sm font-semibold text-[#0F4C81]">
          <FaStar className="text-yellow-500" />
          {packageItem.rating}
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-[#0F4C81]">
          {packageItem.title}
        </h3>

        <div className="mt-5 space-y-3 text-slate-600">
          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-[#D4AF37]" />
            {packageItem.location}
          </div>

          <div className="flex items-center gap-3">
            <FaClock className="text-[#D4AF37]" />
            {packageItem.duration}
          </div>
        </div>

        <div className="mt-6">
          <p className="text-sm text-slate-500">
            Starting From
          </p>

          <h4 className="mt-1 text-3xl font-bold text-[#0F4C81]">
            ₹{packageItem.price.toLocaleString("en-IN")}
          </h4>
        </div>

        <div className="mt-8 flex gap-3">
          <Link
            to={`/packages/${packageItem.slug}`}
            className="flex-1 rounded-xl border border-[#0F4C81] px-4 py-3 text-center font-semibold text-[#0F4C81] transition hover:bg-[#0F4C81] hover:text-white"
          >
            View Details
          </Link>

          <a
            href="https://wa.me/917250323786"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-3 font-semibold text-[#0F4C81] transition hover:scale-105"
          >
            Book
            <FaArrowRight />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default PackageCard;