import { motion } from "framer-motion";
import {
  FaPhoneAlt,
  FaWhatsapp,
  FaStar,
  FaMapMarkerAlt,
  FaClock,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

import { bookingData } from "./bookingData";

const BookingCard = () => {
  return (
    <aside className="lg:sticky lg:top-28">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl"
      >
        {/* Header */}
        <div className="bg-[#0F4C81] p-6 text-white">
          <span className="rounded-full bg-[#D4AF37] px-3 py-1 text-xs font-semibold text-[#0F4C81]">
            {bookingData.discount}
          </span>

          <p className="mt-5 text-sm text-slate-300">Starting From</p>

          <div className="mt-2 flex items-end gap-3">
            <h2 className="text-4xl font-bold">{bookingData.price}</h2>

            <span className="pb-1 text-lg text-slate-300 line-through">
              {bookingData.originalPrice}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6">
          <div className="flex items-center gap-3">
            <FaStar className="text-[#D4AF37]" />
            <span className="font-semibold">{bookingData.rating}</span>
            <span className="text-slate-500">
              ({bookingData.reviews} Reviews)
            </span>
          </div>

          <div className="flex items-center gap-3">
            <FaMapMarkerAlt className="text-[#0F4C81]" />
            <span>{bookingData.destination}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaClock className="text-[#0F4C81]" />
            <span>{bookingData.duration}</span>
          </div>

          <div className="flex items-center gap-3">
            <FaUsers className="text-[#0F4C81]" />
            <span>{bookingData.tourType}</span>
          </div>

          <hr />

          <div className="space-y-4">
            {bookingData.features.map((feature) => (
              <div key={feature} className="flex items-center gap-3">
                <FaCheckCircle className="text-green-600" />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          <hr />

          {/* CTA Buttons */}
          <div className="space-y-4">
            <button className="w-full rounded-xl bg-[#D4AF37] px-6 py-4 font-semibold text-[#0F4C81] transition hover:opacity-90">
              Book Now
            </button>

            <a
              href={`https://wa.me/${bookingData.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-3 rounded-xl bg-green-600 px-6 py-4 font-semibold text-white transition hover:bg-green-700"
            >
              <FaWhatsapp />
              WhatsApp
            </a>

            <a
              href={`tel:${bookingData.phone.replace(/\s/g, "")}`}
              className="flex w-full items-center justify-center gap-3 rounded-xl border-2 border-[#0F4C81] px-6 py-4 font-semibold text-[#0F4C81] transition hover:bg-[#0F4C81] hover:text-white"
            >
              <FaPhoneAlt />
              Call Now
            </a>
          </div>
        </div>
      </motion.div>
    </aside>
  );
};

export default BookingCard;
