import { useState } from "react";
import { motion } from "framer-motion";
import Container from "../../../../components/common/Container";
import SectionTitle from "../../../../components/common/SectionTitle/SectionTitle";
import { galleryImages } from "./galleryData";

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(galleryImages[0]);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <Container>
        <SectionTitle
          subtitle="Gallery"
          title="Explore Your Destination"
          description="Take a quick look at some of the beautiful places included in this package."
        />

        <div className="mt-14">
          {/* Main Image */}
          <motion.div
            key={selectedImage.id}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden rounded-3xl shadow-xl"
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.alt}
              className="h-[500px] w-full object-cover"
            />
          </motion.div>

          {/* Thumbnail Images */}
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-5">
            {galleryImages.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedImage(item)}
                className={`overflow-hidden rounded-2xl border-4 transition ${
                  selectedImage.id === item.id
                    ? "border-[#D4AF37]"
                    : "border-transparent"
                }`}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="h-28 w-full object-cover hover:scale-110 transition duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Gallery;
