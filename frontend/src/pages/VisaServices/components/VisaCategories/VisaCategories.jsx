import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import VisaCard from "./VisaCard";
import { visaCategoriesData } from "./visaCategoriesData";

const VisaCategories = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={visaCategoriesData.subtitle}
          title={visaCategoriesData.title}
          description={visaCategoriesData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {visaCategoriesData.categories.map((visa) => (
            <VisaCard key={visa.id} visa={visa} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default VisaCategories;
