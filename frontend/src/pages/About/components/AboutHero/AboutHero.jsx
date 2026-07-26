import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaChevronRight } from "react-icons/fa";

import { aboutHeroData } from "./aboutHeroData";

const AboutHero = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="relative h-[320px] md:h-[420px] lg:h-[500px]">
        <img
          src={aboutHeroData.backgroundImage}
          alt={aboutHeroData.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81]/95 via-[#0F4C81]/70 to-black/60" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-flex rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#FFD166]">
              Welcome to Dot Cyber & Travels
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white md:text-6xl">
              {aboutHeroData.title}
            </h1>

            <p className="mt-5 text-lg leading-8 text-slate-200">
              {aboutHeroData.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-white">
              <Link to="/" className="transition hover:text-[#FFD166]">
                Home
              </Link>

              <FaChevronRight className="text-xs" />

              <span className="font-semibold text-[#FFD166]">About</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutHero;
