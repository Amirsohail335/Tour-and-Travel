import Hero from "../../components/home/Hero/Hero";
import FeaturedPackages from "../../components/home/FeaturedPackages/FeaturedPackages";
import PopularDestinations from "../../components/home/PopularDestinations";
import HajjUmrah from "../../components/home/HajjUmrah";
import VisaServices from "../../components/home/VisaServices";
import FlightBooking from "../../components/home/FlightBooking";
import CyberServices from "../../components/home/CyberServices";
import WhyChooseUs from "../../components/home/WhyChooseUs";
import Statistics from "../../components/home/Statistics";

const Home = () => {
  return (
    <>
      <Hero />
      <FeaturedPackages />
      <PopularDestinations />
      <HajjUmrah />
      <VisaServices />
      <FlightBooking />
      <CyberServices />
      <WhyChooseUs />
      <Statistics />
    </>
  );
};

export default Home;