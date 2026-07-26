import HomeWhyChooseUs from "../../../../components/home/WhyChooseUs";
import { aboutFeatures } from "./whyChooseData";

const WhyChooseUs = () => {
  return (
    <HomeWhyChooseUs
      subtitle="Why Choose Us"
      title="Why Thousands Trust Dot Cyber & Travels"
      description="Your trusted partner for travel, visa, passport, flight booking and digital services."
      features={aboutFeatures}
    />
  );
};

export default WhyChooseUs;
