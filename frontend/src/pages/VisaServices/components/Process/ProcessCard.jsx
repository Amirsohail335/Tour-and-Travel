import { motion } from "framer-motion";

const ProcessCard = ({ step }) => {
  const Icon = step.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="relative rounded-3xl bg-white p-8 shadow-lg transition hover:shadow-xl"
    >
      <div className="absolute right-6 top-6 text-5xl font-bold text-slate-100">
        {String(step.id).padStart(2, "0")}
      </div>

      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F4C81]">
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
