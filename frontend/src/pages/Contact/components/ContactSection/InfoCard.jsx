import { motion } from "framer-motion";

const InfoCard = ({ item }) => {
  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm hover:shadow-lg"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0F4C81]">
        <Icon className="text-xl text-white" />
      </div>

      <div>
        <h3 className="font-semibold text-slate-900">{item.title}</h3>

        {item.href ? (
          <a
            href={item.href}
            className="mt-2 block text-slate-600 hover:text-[#0F4C81]"
          >
            {item.value}
          </a>
        ) : (
          <p className="mt-2 text-slate-600">{item.value}</p>
        )}
      </div>
    </motion.div>
  );
};

export default InfoCard;
