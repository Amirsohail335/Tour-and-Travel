import { motion } from "framer-motion";
import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import { timelineData } from "./timelineData";

const Timeline = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Our Journey"
          title="Growing With Trust, One Step at a Time"
          description="Our journey reflects our commitment to delivering trusted travel and digital services while continuously expanding to serve our customers better."
        />

        <div className="relative mt-20">
          {/* Center Line */}
          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-slate-200 lg:block" />

          <div className="space-y-10">
            {timelineData.map((item, index) => {
              const Icon = item.icon;
              const isLeft = index % 2 === 0;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className={`flex w-full ${
                    isLeft ? "lg:justify-start" : "lg:justify-end"
                  }`}
                >
                  <div className="relative w-full lg:w-[48%]">
                    {/* Timeline Dot */}
                    <div className="absolute left-1/2 top-10 hidden -translate-x-1/2 lg:block">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#0F4C81] text-xl text-white shadow-lg">
                        <Icon />
                      </div>
                    </div>

                    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl">
                      <span className="inline-block rounded-full bg-[#D4AF37] px-4 py-2 text-sm font-semibold text-white">
                        {item.year}
                      </span>

                      <h3 className="mt-5 text-2xl font-bold text-[#0F4C81]">
                        {item.title}
                      </h3>

                      <p className="mt-4 leading-7 text-gray-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Timeline;
