import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import PackageCard from "./PackageCard";
import { packages } from "./packageData";

const PackageGrid = ({ data = packages }) => {
  return (
    <section id="package-list" className="py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Featured Packages"
          title="Explore Our Best Travel Packages"
          description="Choose from our carefully selected domestic, international, Hajj, and Umrah packages."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {data.map((packageItem) => (
            <PackageCard key={packageItem.id} packageItem={packageItem} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PackageGrid;
