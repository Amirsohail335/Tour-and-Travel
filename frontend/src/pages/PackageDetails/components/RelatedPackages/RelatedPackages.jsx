import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import PackageCard from "../../../Packages/components/PackageGrid/PackageCard";
import { relatedPackages } from "./relatedPackagesData";

const RelatedPackages = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="You May Also Like"
          title="Related Travel Packages"
          description="Explore more amazing destinations and discover the perfect package for your next journey."
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {relatedPackages.map((pkg) => (
            <PackageCard key={pkg.id} packageItem={pkg} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default RelatedPackages;
