import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import FeatureCard from "../../../../components/home/WhyChooseUs/FeatureCard";
import { whyBookData } from "./ whyBookData";

const WhyBookWithUs = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={whyBookData.subtitle}
          title={whyBookData.title}
          description={whyBookData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {whyBookData.features.map((feature) => (
            <FeatureCard key={feature.id} feature={feature} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhyBookWithUs;
