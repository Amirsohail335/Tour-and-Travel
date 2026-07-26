// import { motion } from "framer-motion";
// import Container from "../../common/Container";
// import SectionTitle from "../../common/SectionTitle/SectionTitle";
// import FeatureCard from "./FeatureCard";
// import { features } from "./featureData";

// const WhyChooseUs = () => {
//   return (
//     <section className="bg-slate-50 py-20 lg:py-28">
//       <Container>
//         <SectionTitle
//           subtitle="Why Choose Us"
//           title="Why Thousands of Customers Trust Dot Cyber & Travels"
//           description="We combine trusted travel expertise with reliable digital services, ensuring a smooth experience from planning to completion."
//         />

//         <motion.div
//           layout
//           className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
//         >
//           {features.map((feature) => (
//             <FeatureCard
//               key={feature.id}
//               feature={feature}
//             />
//           ))}
//         </motion.div>
//       </Container>
//     </section>
//   );
// };

// export default WhyChooseUs;
import { motion } from "framer-motion";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import FeatureCard from "./FeatureCard";
import { features as defaultFeatures } from "./featureData";

const WhyChooseUs = ({
  subtitle = "Why Choose Us",
  title = "Why Thousands of Customers Trust Dot Cyber & Travels",
  description = "We combine trusted travel expertise with reliable digital services, ensuring a smooth experience from planning to completion.",
  features = defaultFeatures,
  className = "bg-slate-50",
}) => {
  return (
    <section className={`${className} py-20 lg:py-28`}>
      <Container>
        <SectionTitle
          subtitle={subtitle}
          title={title}
          description={description}
        />

        <motion.div
          layout
          className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default WhyChooseUs;
