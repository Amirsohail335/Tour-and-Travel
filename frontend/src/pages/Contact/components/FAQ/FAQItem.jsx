import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";

const FAQItem = ({ faq }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-6 text-left"
      >
        <h3 className="font-semibold text-slate-800">{faq.question}</h3>

        <FiChevronDown className={`transition ${open ? "rotate-180" : ""}`} />
      </button>

      {open && <div className="px-6 pb-6 text-slate-600">{faq.answer}</div>}
    </div>
  );
};

export default FAQItem;
