import { motion } from "framer-motion";
import { FaExpandAlt } from "react-icons/fa";

const GalleryCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="group relative overflow-hidden rounded-3xl"
    >
      <img
        src={item.image}
        alt={item.title}
        className="h-80 w-full object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 transition duration-500 group-hover:opacity-100">
        <FaExpandAlt className="mb-4 text-3xl" />

        <h3 className="text-2xl font-bold">{item.title}</h3>

        <p className="mt-2 rounded-full bg-[#D4AF37] px-4 py-1 text-sm">
          {item.category}
        </p>
      </div>
    </motion.div>
  );
};

export default GalleryCard;
