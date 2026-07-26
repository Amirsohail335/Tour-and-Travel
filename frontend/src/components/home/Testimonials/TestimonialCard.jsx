// import { FaQuoteLeft, FaStar } from "react-icons/fa";
// import { motion } from "framer-motion";

// const TestimonialCard = ({ testimonial }) => {
//   return (
//     <motion.div
//       whileHover={{ y: -8 }}
//       className="rounded-3xl bg-white p-8 shadow-lg hover:shadow-2xl transition-all duration-300"
//     >
//       <FaQuoteLeft className="text-4xl text-[#D4AF37]" />

//       <p className="mt-6 leading-7 text-slate-600">"{testimonial.review}"</p>

//       <div className="mt-6 flex">
//         {[...Array(testimonial.rating)].map((_, index) => (
//           <FaStar key={index} className="text-yellow-400" />
//         ))}
//       </div>

//       <div className="mt-8 flex items-center gap-4">
//         <img
//           src={testimonial.image}
//           alt={testimonial.name}
//           className="h-16 w-16 rounded-full object-cover"
//         />

//         <div>
//           <h4 className="font-bold text-slate-800">{testimonial.name}</h4>

//           <p className="text-sm text-slate-500">{testimonial.city}</p>

//           <span className="text-sm font-semibold text-[#0F4C81]">
//             {testimonial.service}
//           </span>
//         </div>
//       </div>
//     </motion.div>
//   );
// };

// export default TestimonialCard;
import { motion } from "framer-motion";
import { FaQuoteLeft, FaStar } from "react-icons/fa";

const TestimonialCard = ({ testimonial }) => {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="h-full rounded-3xl bg-white p-8 shadow-lg transition-all duration-300 hover:shadow-2xl"
    >
      <div className="flex justify-between items-center">
        <FaQuoteLeft className="text-5xl text-[#D4AF37]" />

        <div className="flex gap-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <FaStar key={i} className="text-yellow-400" />
          ))}
        </div>
      </div>

      <p className="mt-6 leading-8 text-slate-600 italic">
        "{testimonial.review}"
      </p>

      <div className="mt-8 flex items-center gap-4 border-t pt-6">
        <img
          src={testimonial.image}
          alt={testimonial.name}
          className="h-16 w-16 rounded-full object-cover ring-4 ring-[#D4AF37]/20"
        />

        <div>
          <h3 className="font-bold text-lg">{testimonial.name}</h3>

          <p className="text-sm text-slate-500">{testimonial.city}</p>

          <span className="text-sm font-semibold text-[#0F4C81]">
            {testimonial.service}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;
