import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./testimonialData";

const Testimonials = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Testimonials"
          title="What Our Customers Say"
          description="Our customers trust us for travel planning, visas, Hajj & Umrah, and digital services."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {testimonials.map((item) => (
            <TestimonialCard
              key={item.id}
              testimonial={item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;