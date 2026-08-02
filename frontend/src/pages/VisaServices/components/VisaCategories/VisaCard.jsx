import { motion } from "framer-motion";
import { FaArrowRight, FaClock } from "react-icons/fa";

const VisaCard = ({ visa }) => {
  const Icon = visa.icon;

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
        {visa.title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">{visa.description}</p>

      <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#0F4C81]">
        <FaClock />
        {visa.processingTime}
      </div>

      <button className="mt-8 flex items-center gap-2 font-semibold text-[#0F4C81] transition hover:text-[#D4AF37]">
        Apply Now
        <FaArrowRight />
      </button>
    </motion.div>
  );
};

export default VisaCard;
