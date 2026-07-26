import { motion } from "framer-motion";

const StatCard = ({ stat }) => {
  const Icon = stat.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all"
    >
      <div
        className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${stat.color}`}
      >
        <Icon className="text-3xl text-white" />
      </div>

      <h2 className="mt-6 text-5xl font-bold text-[#0F4C81]">
        {stat.value}
        {stat.suffix}
      </h2>

      <p className="mt-3 text-lg font-medium text-slate-600">
        {stat.title || stat.label}
      </p>
    </motion.div>
  );
};

export default StatCard;
