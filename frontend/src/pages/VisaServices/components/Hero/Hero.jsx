import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import Container from "../../../../components/common/Container";
import { heroData } from "./heroData";

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-[#0F4C81] py-24 lg:py-32">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: `url(${heroData.image})`,
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#0F4C81]/80" />

      <Container>
        <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#D4AF37]"
          >
            {heroData.subtitle}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-4xl font-bold leading-tight md:text-6xl"
          >
            {heroData.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-200"
          >
            {heroData.description}
          </motion.p>

          {/* Breadcrumb */}
          <div className="mt-10 flex items-center justify-center gap-2 text-sm text-slate-300">
            {heroData.breadcrumbs.map((item, index) => (
              <div key={item.label} className="flex items-center gap-2">
                <Link
                  to={item.path}
                  className="transition hover:text-[#D4AF37]"
                >
                  {item.label}
                </Link>

                {index < heroData.breadcrumbs.length - 1 && <span>/</span>}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
