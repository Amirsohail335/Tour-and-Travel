import { FaPhoneAlt } from "react-icons/fa";

const FloatingCall = () => {
  return (
    <a
      href="tel:+917250323786"
      className="fixed bottom-24 left-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-blue-700 text-white shadow-xl transition hover:scale-110 lg:hidden"
      aria-label="Call us"
    >
      <FaPhoneAlt />
    </a>
  );
};

export default FloatingCall;