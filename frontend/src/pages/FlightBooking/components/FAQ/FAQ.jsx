import CommonFAQ from "../../../../components/home/FAQ";
import { flightFaqs } from "./faqData";

const FAQ = () => (
  <CommonFAQ
    subtitle="Flight FAQs"
    title="Frequently Asked Questions"
    description="Everything you need to know before booking your flight."
    faqs={flightFaqs}
  />
);

export default FAQ;