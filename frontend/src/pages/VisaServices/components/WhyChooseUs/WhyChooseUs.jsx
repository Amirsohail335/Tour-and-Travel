import HomeWhyChooseUs from "../../../../components/home/WhyChooseUs";
import { whyChooseData } from "./whyChooseData";

const WhyChooseUs = () => {
  return (
    <HomeWhyChooseUs
      subtitle={whyChooseData.subtitle}
      title={whyChooseData.title}
      description={whyChooseData.description}
      features={whyChooseData.features}
      className="bg-white"
    />
  );
};

export default WhyChooseUs;
