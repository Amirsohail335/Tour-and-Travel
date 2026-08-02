import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import ExclusionCard from "./ExclusionCard";
import { exclusionsData } from "./exclusionsData";

const Exclusions = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={exclusionsData.subtitle}
          title={exclusionsData.title}
          description={exclusionsData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {exclusionsData.items.map((item) => (
            <ExclusionCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Exclusions;
