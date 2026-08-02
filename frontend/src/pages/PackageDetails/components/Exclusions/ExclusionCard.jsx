import { motion } from "framer-motion";

const ExclusionCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl border border-red-100 bg-red-50 p-6 transition hover:shadow-xl"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500">
        <Icon className="text-2xl text-white" />
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-900">
        {item.title}
      </h3>

      <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
    </motion.div>
  );
};

export default ExclusionCard;
