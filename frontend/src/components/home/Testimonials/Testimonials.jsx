// import Container from "../../common/Container";
// import SectionTitle from "../../common/SectionTitle/SectionTitle";
// import TestimonialCard from "./TestimonialCard";
// import { testimonials } from "./testimonialData";

// const Testimonials = () => {
//   return (
//     <section className="bg-slate-50 py-20 lg:py-28">
//       <Container>
//         <SectionTitle
//           subtitle="Testimonials"
//           title="What Our Customers Say"
//           description="Our customers trust us for travel planning, visas, Hajj & Umrah, and digital services."
//         />

//         <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
//           {testimonials.map((item) => (
//             <TestimonialCard
//               key={item.id}
//               testimonial={item}
//             />
//           ))}
//         </div>
//       </Container>
//     </section>
//   );
// };

// export default Testimonials;

import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import TestimonialCard from "./TestimonialCard";
import { testimonials } from "./testimonialData";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const Testimonials = () => {
  return (
    <section className="bg-slate-50 py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Testimonials"
          title="What Our Customers Say"
          description="Our customers trust Dot Cyber & Travels for Hajj, Umrah, Visa, Flight Booking and Cyber Services."
        />

        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={30}
          loop
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1200: {
              slidesPerView: 3,
            },
          }}
          className="mt-14 pb-14"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <TestimonialCard testimonial={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Container>
    </section>
  );
};

export default Testimonials;