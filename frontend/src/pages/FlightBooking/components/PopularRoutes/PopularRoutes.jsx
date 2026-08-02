import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import RouteCard from "./RouteCard";
import { routesData } from "./routesData";

const PopularRoutes = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={routesData.subtitle}
          title={routesData.title}
          description={routesData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {routesData.routes.map((route) => (
            <RouteCard key={route.id} route={route} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PopularRoutes;
