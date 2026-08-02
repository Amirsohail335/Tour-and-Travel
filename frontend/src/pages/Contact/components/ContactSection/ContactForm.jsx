import { useForm } from "react-hook-form";
import { motion } from "framer-motion";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log(data);

    // TODO:
    // await axios.post("/api/contact", data);

    reset();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-3xl bg-white p-8 shadow-xl"
    >
      <h2 className="mb-8 text-3xl font-bold text-[#0F4C81]">
        Send Us a Message
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name */}

        <div>
          <input
            type="text"
            placeholder="Full Name"
            {...register("name", {
              required: "Name is required",
            })}
            className="w-full rounded-xl border border-slate-300 p-4 outline-none transition focus:border-[#0F4C81]"
          />

          {errors.name && (
            <p className="mt-2 text-sm text-red-500">{errors.name.message}</p>
          )}
        </div>

        {/* Email */}

        <div>
          <input
            type="email"
            placeholder="Email Address"
            {...register("email", {
              required: "Email is required",
            })}
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-[#0F4C81]"
          />

          {errors.email && (
            <p className="mt-2 text-sm text-red-500">{errors.email.message}</p>
          )}
        </div>

        {/* Phone */}

        <div>
          <input
            type="tel"
            placeholder="Phone Number"
            {...register("phone", {
              required: "Phone number is required",
            })}
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-[#0F4C81]"
          />

          {errors.phone && (
            <p className="mt-2 text-sm text-red-500">{errors.phone.message}</p>
          )}
        </div>

        {/* Subject */}

        <div>
          <input
            type="text"
            placeholder="Subject"
            {...register("subject")}
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-[#0F4C81]"
          />
        </div>

        {/* Message */}

        <div>
          <textarea
            rows={6}
            placeholder="Write your message..."
            {...register("message", {
              required: "Message is required",
            })}
            className="w-full rounded-xl border border-slate-300 p-4 outline-none focus:border-[#0F4C81]"
          />

          {errors.message && (
            <p className="mt-2 text-sm text-red-500">
              {errors.message.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-[#0F4C81] py-4 font-semibold text-white transition hover:bg-[#145DA0]"
        >
          Send Message
        </button>
      </form>
    </motion.div>
  );
};

export default ContactForm;
