import { motion } from "framer-motion";

const ProcessCard = ({ step, index }) => {
  const Icon = step.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="relative rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm hover:shadow-xl"
    >
      <div className="absolute left-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] font-bold text-white">
        {index + 1}
      </div>

      <div className="mx-auto mt-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#0F4C81]">
        <Icon className="text-3xl text-white" />
      </div>

      <h3 className="mt-6 text-2xl font-semibold text-slate-900">
        {step.title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">{step.description}</p>
    </motion.div>
  );
};

export default ProcessCard;
