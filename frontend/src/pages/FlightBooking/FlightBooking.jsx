import Hero from "./components/Hero";
import BookingOptions from "./components/BookingOptions";
import WhyChooseUs from "./components/WhyChooseUs";
import PopularRoutes from "./components/PopularRoutes";
import FAQ from "./components/FAQ";

import ContactCTA from "../../components/home/ContactCTA";

const FlightBooking = () => {
  return (
    <>
      <Hero />
      <BookingOptions />
      <WhyChooseUs />
      <PopularRoutes />
      <FAQ />

      <ContactCTA
        badge="Flight Booking"
        title="Book Your Flight with Confidence"
        description="Get the best fares on domestic and international flights with quick booking assistance."
        primaryButtonText="Book Flight"
        secondaryButtonText="WhatsApp"
        tertiaryButtonText="Email Us"
      />
    </>
  );
};

export default FlightBooking;