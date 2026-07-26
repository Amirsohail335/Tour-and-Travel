import { motion } from "framer-motion";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import VisaCard from "./VisaCard";
import { visaServices } from "./visaData";

const VisaServices = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>

        <SectionTitle
          subtitle="Visa Services"
          title="Fast & Reliable Visa Assistance"
          description="We help you with tourist, business, student, employment, and Umrah visas with complete documentation support."
        />

        <motion.div
          layout
          className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3"
        >
          {visaServices.map((visa) => (
            <VisaCard
              key={visa.id}
              visa={visa}
            />
          ))}
        </motion.div>

      </Container>
    </section>
  );
};

export default VisaServices;