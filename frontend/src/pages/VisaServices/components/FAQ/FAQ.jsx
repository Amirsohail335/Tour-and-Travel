import HomeFAQ from "../../../../components/home/FAQ";
import { visaFaqs } from "./faqData";

const FAQ = () => {
  return (
    <HomeFAQ
      subtitle="Visa FAQs"
      title="Frequently Asked Questions About Visa Services"
      description="Everything you need to know before applying for your visa."
      faqs={visaFaqs}
      className="bg-white"
    />
  );
};

export default FAQ;
