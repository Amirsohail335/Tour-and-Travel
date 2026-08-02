import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

const OptionCard = ({ option }) => {
  const Icon = option.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:shadow-xl"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F4C81]">
        <Icon className="text-3xl text-white" />
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-slate-900">
        {option.title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">
        {option.description}
      </p>

      <button className="mt-8 flex items-center gap-2 font-semibold text-[#0F4C81] transition hover:text-[#D4AF37]">
        Book Now
        <FaArrowRight />
      </button>
    </motion.div>
  );
};

export default OptionCard;