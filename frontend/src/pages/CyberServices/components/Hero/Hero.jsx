import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import Container from "../../../../components/common/Container";
import { heroData } from "./heroData";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-[#0F4C81] via-[#145DA0] to-[#1B76D1] py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-flex rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#D4AF37]">
              {heroData.badge}
            </span>

            <h1 className="mt-6 text-4xl font-bold leading-tight text-white md:text-6xl">
              {heroData.title}
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              {heroData.description}
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={heroData.primaryButton.link}
                className="rounded-xl bg-[#D4AF37] px-8 py-4 font-semibold text-[#0F4C81] transition hover:scale-105"
              >
                {heroData.primaryButton.text}
              </a>

              <Link
                to={heroData.secondaryButton.link}
                className="rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0F4C81]"
              >
                {heroData.secondaryButton.text}
              </Link>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <img
              src={heroData.image}
              alt="Cyber Services"
              className="w-full rounded-3xl shadow-2xl"
            />
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
