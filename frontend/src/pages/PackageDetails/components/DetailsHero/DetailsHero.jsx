import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  FaChevronRight,
  FaStar,
  FaMapMarkerAlt,
  FaClock,
  FaTag,
} from "react-icons/fa";

import Container from "../../../../components/common/Container";
import { heroData } from "./heroData";

const DetailsHero = () => {
  return (
    <section
      className="relative min-h-[75vh] overflow-hidden bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroData.image})`,
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F4C81]/90 via-[#0F4C81]/75 to-[#0F4C81]/50" />

      <Container>
        <div className="relative z-10 flex min-h-[75vh] items-center py-24">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-white"
          >
            {/* Breadcrumb */}

            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-200">
              {heroData.breadcrumb.map((item, index) => (
                <div key={index} className="flex items-center gap-2">
                  {item.path ? (
                    <Link to={item.path} className="hover:text-[#D4AF37]">
                      {item.label}
                    </Link>
                  ) : (
                    <span className="text-[#D4AF37]">{item.label}</span>
                  )}

                  {index !== heroData.breadcrumb.length - 1 && (
                    <FaChevronRight className="text-xs" />
                  )}
                </div>
              ))}
            </div>

            <span className="rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#D4AF37]">
              {heroData.subtitle}
            </span>

            <h1 className="mt-6 text-4xl font-bold md:text-6xl">
              {heroData.title}
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              {heroData.description}
            </p>

            {/* Package Info */}

            <div className="mt-8 flex flex-wrap gap-6 text-sm md:text-base">
              <div className="flex items-center gap-2">
                <FaStar className="text-[#D4AF37]" />
                {heroData.rating}
                <span className="text-slate-300">({heroData.reviews})</span>
              </div>

              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-[#D4AF37]" />
                {heroData.location}
              </div>

              <div className="flex items-center gap-2">
                <FaClock className="text-[#D4AF37]" />
                {heroData.duration}
              </div>
            </div>

            {/* Price + CTA */}

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <div>
                <p className="text-slate-300">Starting From</p>

                <h2 className="text-4xl font-bold text-[#D4AF37]">
                  {heroData.price}
                </h2>
              </div>

              <button className="flex items-center gap-2 rounded-xl bg-[#D4AF37] px-8 py-4 font-semibold text-[#0F4C81] transition hover:scale-105">
                <FaTag />
                Book Now
              </button>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default DetailsHero;
