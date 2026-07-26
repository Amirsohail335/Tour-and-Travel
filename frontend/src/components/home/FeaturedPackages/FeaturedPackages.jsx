import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import PackageCard from "./PackageCard";
import PackageFilter from "./PackageFilter";
import { categories, packages } from "./packageData";

const FeaturedPackages = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPackages = useMemo(() => {
    if (activeCategory === "All") return packages;
    return packages.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Featured Packages"
          title="Explore Our Best Travel Packages"
          description="Discover domestic, international, Hajj, and Umrah packages at competitive prices."
        />

        <PackageFilter
          categories={categories}
          active={activeCategory}
          setActive={setActiveCategory}
        />

        <motion.div
          layout
          className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {filteredPackages.map((item) => (
            <PackageCard key={item.id} item={item} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default FeaturedPackages;