import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import ItineraryCard from "./ItineraryCard";
import { itineraryData } from "./itineraryData";

const Itinerary = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={itineraryData.subtitle}
          title={itineraryData.title}
          description={itineraryData.description}
        />

        <div className="mx-auto mt-14 max-w-5xl space-y-6">
          {itineraryData.itinerary.map((item) => (
            <ItineraryCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Itinerary;
