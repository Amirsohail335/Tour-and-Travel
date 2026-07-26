import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const FAQItem = ({ faq }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <h3 className="text-lg font-semibold text-slate-800">{faq.question}</h3>

        {open ? (
          <FaChevronUp className="text-[#0F4C81]" />
        ) : (
          <FaChevronDown className="text-[#0F4C81]" />
        )}
      </button>

      <div
        className={`overflow-hidden transition-all duration-300 ${
          open ? "max-h-60 pb-6 px-6" : "max-h-0"
        }`}
      >
        <p className="leading-7 text-slate-600">{faq.answer}</p>
      </div>
    </div>
  );
};

export default FAQItem;
