import { motion } from "framer-motion";

const FeatureCard = ({ feature }) => {
  const Icon = feature.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group rounded-3xl border border-slate-200 bg-white p-8 shadow-md transition-all duration-300 hover:border-[#D4AF37] hover:shadow-2xl"
    >
      <div
        className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${feature.color}`}
      >
        <Icon className="text-3xl text-white" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-800">{feature.title}</h3>

      <p className="mt-4 leading-7 text-slate-600">{feature.description}</p>
    </motion.div>
  );
};

export default FeatureCard;
