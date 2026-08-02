import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import ProcessCard from "./ProcessCard";
import { processData } from "./processData";

const Process = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={processData.subtitle}
          title={processData.title}
          description={processData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {processData.steps.map((step, index) => (
            <ProcessCard key={step.id} step={step} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Process;
