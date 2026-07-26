// import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
// import { motion } from "framer-motion";

// const ContactCTA = () => {
//   return (
//     <section className="relative overflow-hidden bg-[#0F4C81] py-20">
//       {/* Background Overlay */}
//       <div className="absolute inset-0 bg-[url('/images/world-map.svg')] bg-cover bg-center opacity-10" />

//       <div className="relative mx-auto max-w-7xl px-4 text-center">
//         <motion.span
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="inline-block rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#D4AF37]"
//         >
//           Let's Plan Your Journey
//         </motion.span>

//         <motion.h2
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mx-auto mt-6 max-w-4xl text-4xl font-bold text-white md:text-5xl"
//         >
//           Ready for Your Next Trip?
//         </motion.h2>

//         <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
//           Whether it's Hajj, Umrah, Domestic Tours, International Packages,
//           Flight Booking, Visa Assistance, or Cyber Services — we're here to
//           help.
//         </p>

//         <div className="mt-10 flex flex-wrap justify-center gap-5">
//           <a
//             href="tel:+917250323786"
//             className="flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-[#0F4C81] transition hover:scale-105"
//           >
//             <FaPhoneAlt />
//             Call Now
//           </a>

//           <a
//             href="https://wa.me/917250323786"
//             target="_blank"
//             rel="noreferrer"
//             className="flex items-center gap-3 rounded-xl bg-green-500 px-8 py-4 font-semibold text-white transition hover:scale-105"
//           >
//             <FaWhatsapp />
//             WhatsApp
//           </a>

//           <a
//             href="mailto:dotcybertravels@gmail.com"
//             className="flex items-center gap-3 rounded-xl border border-white px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-[#0F4C81]"
//           >
//             <FaEnvelope />
//             Email Us
//           </a>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ContactCTA;
import { FaPhoneAlt, FaWhatsapp, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

const ContactCTA = ({
  badge = "Let's Plan Your Journey",
  title = "Ready for Your Next Trip?",
  description = "Whether it's Hajj, Umrah, Domestic Tours, International Packages, Flight Booking, Visa Assistance, or Cyber Services — we're here to help.",

  phoneNumber = "+917250323786",
  whatsappNumber = "917250323786",
  email = "dotcybertravels@gmail.com",

  phoneButtonText = "Call Now",
  whatsappButtonText = "WhatsApp",
  emailButtonText = "Email Us",

  backgroundClass = "bg-[#0F4C81]",
  worldMap = true,
}) => {
  return (
    <section className={`relative overflow-hidden py-20 ${backgroundClass}`}>
      {/* Background Overlay */}
      {worldMap && (
        <div className="absolute inset-0 bg-[url('/images/world-map.svg')] bg-cover bg-center opacity-10" />
      )}

      <div className="relative mx-auto max-w-7xl px-4 text-center">
        <motion.span
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block rounded-full bg-[#D4AF37]/20 px-5 py-2 text-sm font-semibold text-[#D4AF37]"
        >
          {badge}
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto mt-6 max-w-4xl text-4xl font-bold text-white md:text-5xl"
        >
          {title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-slate-300"
        >
          {description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-wrap justify-center gap-5"
        >
          <a
            href={`tel:${phoneNumber}`}
            className="flex items-center gap-3 rounded-xl bg-white px-8 py-4 font-semibold text-[#0F4C81] transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          >
            <FaPhoneAlt />
            {phoneButtonText}
          </a>

          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-xl bg-green-500 px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:scale-105"
          >
            <FaWhatsapp />
            {whatsappButtonText}
          </a>

          <a
            href={`mailto:${email}`}
            className="flex items-center gap-3 rounded-xl border border-white px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#0F4C81]"
          >
            <FaEnvelope />
            {emailButtonText}
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactCTA;
