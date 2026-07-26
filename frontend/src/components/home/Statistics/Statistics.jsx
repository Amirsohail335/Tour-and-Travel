import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import StatCard from "./StatCard";
import { stats } from "./statsData";

const Statistics = () => {
  return (
    <section className="bg-[#0F4C81] py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Our Achievements"
          title="Numbers That Speak For Our Success"
          description="Trusted by thousands of customers for travel and digital services."
          light
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard
              key={stat.id}
              stat={stat}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Statistics;