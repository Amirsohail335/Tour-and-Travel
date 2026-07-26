import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import WhyCard from "./WhyCard";
import { whyData } from "./whyData";

const WhyChoose = () => {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionTitle
          subtitle="Why Choose Us"
          title="Your Trusted Travel Partner"
          description="We provide complete travel solutions with transparency, expert guidance, and reliable support."
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {whyData.map((item) => (
            <WhyCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyChoose;
