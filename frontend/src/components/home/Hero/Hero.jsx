import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { motion } from "framer-motion";

import "swiper/css";
import "swiper/css/pagination";

import Button from "../../common/Button/Button";
import Container from "../../common/Container";
import HeroSearch from "./HeroSearch";
import { heroSlides } from "./herodata";

const Hero = () => {
  return (
    <section className="relative">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 5000 }}
        pagination={{ clickable: true }}
        loop
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div
              className="relative flex min-h-[90vh] items-center bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="absolute inset-0 bg-black/55" />

              <Container className="relative z-10">
                <div className="max-w-3xl text-white">
                  <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="text-4xl font-extrabold leading-tight md:text-6xl"
                  >
                    {slide.title}
                    <br />
                    <span className="text-[#F4A261]">
                      {slide.highlight}
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="mt-6 max-w-xl text-lg"
                  >
                    {slide.subtitle}
                  </motion.p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Button>Explore Packages</Button>

                    <Button variant="outline">
                      WhatsApp Us
                    </Button>
                  </div>

                  <HeroSearch />

                  <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                    {[
                      ["5000+", "Happy Travelers"],
                      ["30+", "Destinations"],
                      ["10+", "Years Experience"],
                      ["24/7", "Support"],
                    ].map(([value, label]) => (
                      <div
                        key={label}
                        className="rounded-2xl bg-white/10 p-4 text-center backdrop-blur"
                      >
                        <h3 className="text-2xl font-bold">{value}</h3>
                        <p className="text-sm">{label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Container>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

export default Hero;