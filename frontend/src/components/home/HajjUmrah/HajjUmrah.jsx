import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import UmrahCard from "./UmrahCard";
import { umrahPackages } from "./packageData";

const HajjUmrah = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Hajj & Umrah"
          title="Sacred Journey with Complete Comfort"
          description="Choose from our carefully designed Umrah packages with flights, hotels, visas, transport, and dedicated support."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {umrahPackages.map((item) => (
            <UmrahCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default HajjUmrah;
