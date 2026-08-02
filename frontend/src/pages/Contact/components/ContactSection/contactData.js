import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

export const contactData = {
  subtitle: "Contact Us",

  title: "Let's Talk About Your Next Journey",

  description:
    "Have questions about travel packages, visa services, flight booking, or cyber services? Our team is always ready to help.",

  info: [
    {
      id: 1,
      icon: FaMapMarkerAlt,
      title: "Office Address",
      value: "Dot Cyber & Travels, Mithapur, Patna, Bihar",
    },
    {
      id: 2,
      icon: FaPhoneAlt,
      title: "Call Us",
      value: "+91 9876543210",
      href: "tel:+919876543210",
    },
    {
      id: 3,
      icon: FaEnvelope,
      title: "Email Us",
      value: "info@dotcybertravels.com",
      href: "mailto:info@dotcybertravels.com",
    },
    {
      id: 4,
      icon: FaClock,
      title: "Working Hours",
      value: "6:00 AM - 9:00 PM",
    },
  ],
};
