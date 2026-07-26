import { motion } from "framer-motion";
import { FaCheckCircle, FaUsers, FaAward } from "react-icons/fa";
import { storyData } from "./storyData";

const CompanyStory = () => {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 lg:grid-cols-2 lg:items-center">
        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <img
            src={storyData.image}
            alt={storyData.title}
            className="h-[500px] w-full rounded-3xl object-cover shadow-2xl"
          />

          {/* Experience Card */}
          <div className="absolute -bottom-8 left-6 rounded-3xl bg-[#0F4C81] px-8 py-6 text-white shadow-2xl">
            <div className="flex items-center gap-4">
              <FaAward className="text-4xl text-[#D4AF37]" />

              <div>
                <h3 className="text-3xl font-bold">{storyData.experience}</h3>

                <p className="text-sm text-slate-200">
                  {storyData.experienceLabel}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="font-semibold uppercase tracking-wider text-[#D4AF37]">
            {storyData.subtitle}
          </span>

          <h2 className="mt-4 text-4xl font-bold text-[#0F4C81]">
            {storyData.title}
          </h2>

          {storyData.description.map((text, index) => (
            <p key={index} className="mt-6 leading-8 text-gray-600">
              {text}
            </p>
          ))}

          {/* Highlights */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {storyData.highlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <FaCheckCircle className="text-xl text-[#D4AF37]" />

                <span className="font-medium text-gray-700">{item}</span>
              </div>
            ))}
          </div>

          {/* Customers Card */}
          <div className="mt-10 inline-flex items-center gap-4 rounded-2xl bg-slate-100 px-6 py-5">
            <FaUsers className="text-4xl text-[#0F4C81]" />

            <div>
              <h3 className="text-3xl font-bold text-[#0F4C81]">
                {storyData.customers}
              </h3>

              <p className="text-gray-600">{storyData.customerLabel}</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CompanyStory;
