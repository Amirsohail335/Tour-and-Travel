import { motion } from "framer-motion";
import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import FlightCard from "./FlightCard";
import { flightServices } from "./flightData";

const FlightBooking = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Flight Booking"
          title="Domestic & International Flights"
          description="Book flights with the best fares, flexible schedules, and dedicated travel support."
        />

        <motion.div
          layout
          className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4"
        >
          {flightServices.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
            />
          ))}
        </motion.div>
      </Container>
    </section>
  );
};

export default FlightBooking;