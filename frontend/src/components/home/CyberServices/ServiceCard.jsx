import { motion } from "framer-motion";
import { FaArrowRight, FaWhatsapp } from "react-icons/fa";

const ServiceCard = ({ service }) => {
  const Icon = service.icon;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3 }}
      className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-md transition-all duration-300 hover:border-[#D4AF37] hover:shadow-2xl"
    >
      <div
        className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r ${service.color}`}
      >
        <Icon className="text-3xl text-white" />
      </div>

      <h3 className="mt-6 text-xl font-bold text-slate-800">{service.title}</h3>

      <p className="mt-3 text-sm leading-6 text-slate-500">
        {service.description}
      </p>

      <div className="mt-8 flex gap-3">
        <button className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#0F4C81] px-4 py-3 font-semibold text-white transition hover:bg-[#0B3B63]">
          Apply Now
          <FaArrowRight />
        </button>

        <a
          href={`https://wa.me/917250323786?text=${encodeURIComponent(
            `Hello, I need information about ${service.title}.`
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500 text-white transition hover:bg-green-600"
        >
          <FaWhatsapp />
        </a>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
