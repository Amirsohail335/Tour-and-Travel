import Hero from "./components/Hero";
import VisaCategories from "./components/VisaCategories";
import WhyChooseUs from "./components/WhyChooseUs";
import Process from "./components/Process";
import Documents from "./components/Documents";
import FAQ from "./components/FAQ";

import ContactCTA from "../../components/home/ContactCTA";

const Visa = () => {
  return (
    <>
      <Hero />
      <VisaCategories />
      <WhyChooseUs />
      <Process />
      <Documents />
      <FAQ />

      <ContactCTA
        badge="Visa Assistance"
        title="Ready to Apply for Your Visa?"
        description="Our visa experts will help you with documentation, application submission, and status tracking from start to finish."
        primaryButtonText="Apply Now"
        secondaryButtonText="Chat on WhatsApp"
        tertiaryButtonText="Email Us"
      />
    </>
  );
};

export default Visa;
