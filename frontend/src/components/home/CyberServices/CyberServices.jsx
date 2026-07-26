import { motion } from "framer-motion";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import ServiceCard from "./ServiceCard";
import { services } from "./serviceData";

const CyberServices = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Digital & Cyber Services"
          title="All Government & Online Services Under One Roof"
          description="From PAN Card and Passport assistance to Banking, Bill Payments, and Insurance, we provide fast, reliable, and hassle-free digital services."
        />

        <motion.div
          layout
          className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default CyberServices;