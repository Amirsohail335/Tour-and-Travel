import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import InclusionCard from "./InclusionCard";
import { inclusionsData } from "./inclusionsData";

const Inclusions = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={inclusionsData.subtitle}
          title={inclusionsData.title}
          description={inclusionsData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {inclusionsData.items.map((item) => (
            <InclusionCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Inclusions;
