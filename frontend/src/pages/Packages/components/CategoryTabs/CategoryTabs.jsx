import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../../../../components/common/Container";
import { categories } from "./categoryData";

const CategoryTabs = ({ onCategoryChange }) => {
  const [activeCategory, setActiveCategory] = useState("all");

  const handleCategoryClick = (category) => {
    setActiveCategory(category);

    if (onCategoryChange) {
      onCategoryChange(category);
    }
  };

  return (
    <section className="pb-12">
      <Container>
        <div className="flex flex-wrap items-center justify-center gap-4">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = activeCategory === category.value;

            return (
              <motion.button
                key={category.id}
                whileTap={{ scale: 0.96 }}
                whileHover={{ y: -3 }}
                onClick={() => handleCategoryClick(category.value)}
                className={`flex items-center gap-3 rounded-full px-6 py-3 font-semibold transition-all duration-300 ${
                  active
                    ? "bg-[#0F4C81] text-white shadow-lg"
                    : "bg-white text-slate-700 shadow hover:bg-[#0F4C81] hover:text-white"
                }`}
              >
                <Icon />
                {category.label}
              </motion.button>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default CategoryTabs;
