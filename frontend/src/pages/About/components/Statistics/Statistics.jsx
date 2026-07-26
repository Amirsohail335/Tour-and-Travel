import HomeStatistics from "../../../../components/home/Statistics";
import { statsData, aboutStats } from "./statsData";

const Statistics = () => {
  return (
    <HomeStatistics
      subtitle={statsData.subtitle}
      title={statsData.title}
      description={statsData.description}
      stats={aboutStats}
      light={false}
      className="bg-slate-50"
    />
  );
};

export default Statistics;
