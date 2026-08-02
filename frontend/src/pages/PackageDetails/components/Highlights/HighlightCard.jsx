import { motion } from "framer-motion";

const HighlightCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="rounded-3xl bg-white p-8 shadow-lg transition-all hover:shadow-2xl"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F4C81]/10">
        <Icon className="text-3xl text-[#0F4C81]" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-900">{item.title}</h3>

      <p className="mt-3 leading-7 text-slate-600">{item.description}</p>
    </motion.div>
  );
};

export default HighlightCard;
