import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaChevronRight, FaArrowRight } from "react-icons/fa";
import Container from "../../../../components/common/Container";
import { packagesHeroData } from "./packagesHeroData";

const PackagesHero = () => {
  return (
    <section
      className="relative flex min-h-[70vh] items-center overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${packagesHeroData.backgroundImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0F4C81]/75" />

      <Container>
        <div className="relative z-10 max-w-3xl py-28 text-white">
          {/* Breadcrumb */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex items-center gap-2 text-sm text-slate-200"
          >
            {packagesHeroData.breadcrumb.map((item, index) => (
              <div key={item.label} className="flex items-center gap-2">
                <Link
                  to={item.path}
                  className="transition hover:text-[#D4AF37]"
                >
                  {item.label}
                </Link>

                {index !== packagesHeroData.breadcrumb.length - 1 && (
                  <FaChevronRight className="text-xs" />
                )}
              </div>
            ))}
          </motion.div>

          {/* Subtitle */}
          <motion.span
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold uppercase tracking-wider text-[#D4AF37]"
          >
            {packagesHeroData.subtitle}
          </motion.span>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-tight md:text-6xl"
          >
            {packagesHeroData.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-2xl text-lg leading-8 text-slate-200"
          >
            {packagesHeroData.description}
          </motion.p>

          {/* CTA */}
          <motion.a
            href={packagesHeroData.button.link}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 inline-flex items-center gap-3 rounded-xl bg-[#D4AF37] px-8 py-4 font-semibold text-[#0F4C81] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            {packagesHeroData.button.text}
            <FaArrowRight />
          </motion.a>
        </div>
      </Container>
    </section>
  );
};

export default PackagesHero;
