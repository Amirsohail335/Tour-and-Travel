import { motion } from "framer-motion";
import { missionVisionData, values } from "./missionData";

const MissionVision = () => {
  return (
    <section className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Heading */}

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <span className="font-semibold uppercase tracking-wider text-[#D4AF37]">
            Mission & Vision
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#0F4C81]">
            Building Trust Through Quality Service
          </h2>

          <p className="mt-6 text-gray-600">
            Our mission and vision guide every service we provide—from travel
            planning to digital assistance—with honesty, reliability, and
            customer satisfaction.
          </p>
        </div>

        {/* Cards */}

        <div className="grid gap-8 lg:grid-cols-2">
          {missionVisionData.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl text-white"
                  style={{ background: item.color }}
                >
                  <Icon />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-[#0F4C81]">
                  {item.title}
                </h3>

                <p className="leading-8 text-gray-600">{item.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Core Values */}

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {values.map((value, index) => {
            const Icon = value.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="flex items-start gap-5 rounded-2xl bg-white p-6 shadow-md"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#0F4C81] text-2xl text-white">
                  <Icon />
                </div>

                <div>
                  <h4 className="mb-2 text-xl font-semibold text-[#0F4C81]">
                    {value.title}
                  </h4>

                  <p className="text-gray-600">{value.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default MissionVision;
