// import DetailsHero from "./components/DetailsHero";
// import Gallery from "./components/Gallery";
// import Overview from "./components/Overview";
// import Highlights from "./components/Highlights";
// import Itinerary from "./components/Itinerary";
// import Inclusions from "./components/Inclusions";
// import Exclusions from "./components/Exclusions";
// import BookingCard from "./components/BookingCard";
// import RelatedPackages from "./components/RelatedPackages";
// import ContactCTA from "../../components/home/ContactCTA";

// const PackageDetails = () => {
//   return (
//     <>
//       <DetailsHero />
//       <Gallery />
//       <Overview />
//       <Highlights />
//       <Itinerary />
//       <Inclusions />
//       <Exclusions />
//       <BookingCard />
//       <RelatedPackages />
//       <ContactCTA />
//     </>
//   );
// };

// export default PackageDetails;
import DetailsHero from "./components/DetailsHero/DetailsHero";
import Gallery from "./components/Gallery";
import Overview from "./components/Overview";
import Highlights from "./components/Highlights";
import Itinerary from "./components/Itinerary";
import Inclusions from "./components/Inclusions";
import Exclusions from "./components/Exclusions";
import BookingCard from "./components/BookingCard";
import RelatedPackages from "./components/RelatedPackages";
import ContactCTA from "../../components/home/ContactCTA";

import Container from "../../components/common/Container";

const PackageDetails = () => {
  return (
    <>
      <DetailsHero />

      <Gallery />

      <section className="py-20 bg-slate-50">
        <Container>
          <div className="grid gap-10 lg:grid-cols-3">
            {/* Left Content */}
            <div className="space-y-10 lg:col-span-2">
              <Overview />
              <Highlights />
              <Itinerary />
              <Inclusions />
              <Exclusions />
            </div>

            {/* Right Sidebar */}
            <div>
              <BookingCard />
            </div>
          </div>
        </Container>
      </section>

      <RelatedPackages />

      <ContactCTA />
    </>
  );
};

export default PackageDetails;
