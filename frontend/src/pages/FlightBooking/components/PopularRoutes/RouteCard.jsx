import { motion } from "framer-motion";
import {
  FaPlaneDeparture,
  FaArrowRight,
  FaClock,
} from "react-icons/fa";

const RouteCard = ({ route }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm hover:shadow-xl"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-[#0F4C81]">
          {route.type}
        </span>

        <FaPlaneDeparture className="text-2xl text-[#0F4C81]" />
      </div>

      <h3 className="mt-6 text-2xl font-bold text-slate-900">
        {route.from}
      </h3>

      <div className="my-4 flex items-center gap-3 text-[#0F4C81]">
        <FaArrowRight />
      </div>

      <h3 className="text-2xl font-bold text-slate-900">
        {route.to}
      </h3>

      <div className="mt-6 flex items-center gap-2 text-slate-600">
        <FaClock />
        {route.duration}
      </div>

      <p className="mt-6 text-xl font-semibold text-[#0F4C81]">
        {route.price}
      </p>

      <button className="mt-8 w-full rounded-xl bg-[#0F4C81] py-3 font-semibold text-white transition hover:bg-[#0c3d67]">
        Book This Route
      </button>
    </motion.div>
  );
};

export default RouteCard;