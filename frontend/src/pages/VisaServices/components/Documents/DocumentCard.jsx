import { motion } from "framer-motion";

const DocumentCard = ({ document }) => {
  const Icon = document.icon;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-lg"
    >
      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0F4C81]">
        <Icon className="text-2xl text-white" />
      </div>

      <h3 className="mt-5 text-xl font-semibold text-slate-900">
        {document.title}
      </h3>

      <p className="mt-3 text-slate-600 leading-7">{document.description}</p>
    </motion.div>
  );
};

export default DocumentCard;
