import Container from "../../../../components/common/Container";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";

const ContactSection = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <ContactForm />

          <ContactInfo />
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
