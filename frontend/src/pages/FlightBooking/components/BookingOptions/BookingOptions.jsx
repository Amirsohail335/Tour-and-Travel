import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";

import OptionCard from "./OptionCard";
import { bookingOptionsData } from "./bookingOptionsData";

const BookingOptions = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle={bookingOptionsData.subtitle}
          title={bookingOptionsData.title}
          description={bookingOptionsData.description}
        />

        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {bookingOptionsData.options.map((option) => (
            <OptionCard key={option.id} option={option} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default BookingOptions;
