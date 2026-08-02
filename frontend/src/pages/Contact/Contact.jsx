import Hero from "./components/Hero";
import ContactSection from "./components/ContactSection";
import GoogleMap from "./components/GoogleMap";

import FAQ from "./components/FAQ/FAQ";
import { contactFaqData } from "./components/FAQ/contactFaqData";

import ContactCTA from "./components/ContactCTA/ContactCTA";
import { contactCTAData } from "./components/ContactCTA/ctaData";

const Contact = () => {
  return (
    <>
      <Hero />
      <ContactSection />
      <GoogleMap />
      <FAQ {...contactFaqData} />
      <ContactCTA {...contactCTAData} />
    </>
  );
};

export default Contact;
