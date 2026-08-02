import CommonWhyChooseUs from "../../../../components/home/WhyChooseUs";
import { flightWhyChooseData } from "./whyChooseData";

const WhyChooseUs = () => (
  <CommonWhyChooseUs
    subtitle={flightWhyChooseData.subtitle}
    title={flightWhyChooseData.title}
    description={flightWhyChooseData.description}
    features={flightWhyChooseData.features}
    className="bg-white"
  />
);

export default WhyChooseUs;
