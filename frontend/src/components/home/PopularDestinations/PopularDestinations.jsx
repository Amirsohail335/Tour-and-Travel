import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import DestinationCard from "./DestinationCard";
import { destinations } from "./destinationData";

const PopularDestinations = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Popular Destinations"
          title="Explore Amazing Places Around the World"
          description="Choose your dream destination and start planning your next unforgettable journey."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {destinations.map((item) => (
            <DestinationCard key={item.id} destination={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PopularDestinations;
