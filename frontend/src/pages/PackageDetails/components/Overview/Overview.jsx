import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import { overviewData } from "./overviewData";

const Overview = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={overviewData.subtitle}
          title={overviewData.title}
          description={overviewData.description}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {overviewData.details.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F4C81]/10">
                  <Icon className="text-2xl text-[#0F4C81]" />
                </div>

                <h3 className="mt-5 text-lg font-semibold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-2 text-slate-600">{item.value}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Overview;
