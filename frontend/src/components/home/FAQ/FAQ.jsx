import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import FAQItem from "./FAQItem";
import { faqs } from "./faqData";

const FAQ = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Frequently Asked Questions"
          title="Got Questions? We've Got Answers"
          description="Find answers to the most common questions about our travel and cyber services."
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
