import Container from "../../common/Container";
import SectionTitle from "../../common/SectionTitle/SectionTitle";
import GalleryCard from "./GalleryCard";
import { gallery } from "./galleryData";

const Gallery = () => {
  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionTitle
          subtitle="Gallery"
          title="Explore Beautiful Destinations"
          description="A glimpse of our travel experiences, Umrah journeys, international tours, and customer moments."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item) => (
            <GalleryCard key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
