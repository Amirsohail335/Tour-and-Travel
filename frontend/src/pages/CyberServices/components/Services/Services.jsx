import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import ServiceCard from "./ServiceCard";
import { servicesData } from "./servicesData";

const Services = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={servicesData.subtitle}
          title={servicesData.title}
          description={servicesData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {servicesData.services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Services;
