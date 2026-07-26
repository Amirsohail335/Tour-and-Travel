import { motion } from "framer-motion";

const WhyCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="rounded-3xl bg-white p-8 shadow-lg transition"
    >
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F4C81] text-2xl text-white">
        <Icon />
      </div>

      <h3 className="mb-3 text-xl font-bold">{item.title}</h3>

      <p className="text-gray-600">{item.description}</p>
    </motion.div>
  );
};

export default WhyCard;
