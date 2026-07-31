import PackagesHero from "./components/PackagesHero";
import SearchFilter from "./components/SearchFilter";
import CategoryTabs from "./components/CategoryTabs";
import PackageGrid from "./components/PackageGrid";
import WhyBookWithUs from "./components/WhyBookWithUs";

// Reuse existing components
import FAQ from "../../components/home/FAQ";
import ContactCTA from "../../components/home/ContactCTA";

const Packages = () => {
  return (
    <>
      <PackagesHero />
      <SearchFilter />
      <CategoryTabs />
      <PackageGrid />
      <WhyBookWithUs />
      <FAQ />
      <ContactCTA />
    </>
  );
};

export default Packages;
