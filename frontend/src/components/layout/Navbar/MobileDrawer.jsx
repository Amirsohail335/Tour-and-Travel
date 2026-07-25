import { motion, AnimatePresence } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FaTimes } from "react-icons/fa";
import { NAVIGATION } from "../../../config/navigation";
import Button from "../../common/Button/Button";

const MobileDrawer = ({ open, onClose }) => {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed right-0 top-0 z-50 h-screen w-80 bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b p-5">
              <h2 className="text-xl font-bold text-[#0F4C81]">
                Menu
              </h2>

              <button onClick={onClose}>
                <FaTimes size={24} />
              </button>
            </div>

            <div className="flex flex-col p-6 gap-5">
              {NAVIGATION.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `font-medium transition ${
                      isActive
                        ? "text-[#F4A261]"
                        : "text-gray-700 hover:text-[#0F4C81]"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              <Button className="mt-4 w-full">
                Book Now
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileDrawer;