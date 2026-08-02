import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import HighlightCard from "./HighlightCard";
import { highlightsData } from "./highlightsData";

const Highlights = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={highlightsData.subtitle}
          title={highlightsData.title}
          description={highlightsData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {highlightsData.highlights.map((item) => (
            <HighlightCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Highlights;
