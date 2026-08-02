import Container from "../../../../components/common/Container/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import FAQItem from "./FAQItem";

const FAQ = ({ subtitle, title, description, faqs }) => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={subtitle}
          title={title}
          description={description}
        />

        <div className="mx-auto mt-14 max-w-4xl space-y-5">
          {faqs.map((faq) => (
            <FAQItem key={faq.id} faq={faq} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default FAQ;
