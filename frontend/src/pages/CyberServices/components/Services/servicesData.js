import {
  FaIdCard,
  FaPassport,
  FaHeartbeat,
  FaCar,
  FaHome,
  FaFileAlt,
  FaUserCheck,
  FaGraduationCap,
  FaCertificate,
} from "react-icons/fa";

export const servicesData = {
  subtitle: "Our Services",

  title: "Government & Digital Services Under One Roof",

  description:
    "We provide fast, secure, and affordable government and digital services with complete assistance.",

  services: [
    {
      id: 1,
      icon: FaIdCard,
      title: "Aadhaar Services",
      description:
        "New Aadhaar, mobile update, address update, biometric update and other Aadhaar-related services.",
    },
    {
      id: 2,
      icon: FaFileAlt,
      title: "PAN Card",
      description:
        "New PAN application, correction, duplicate PAN and e-PAN assistance.",
    },
    {
      id: 3,
      icon: FaPassport,
      title: "Passport",
      description:
        "Passport application, renewal, appointment booking and document verification.",
    },
    {
      id: 4,
      icon: FaHeartbeat,
      title: "Ayushman Card",
      description: "Ayushman Bharat registration and card generation support.",
    },
    {
      id: 5,
      icon: FaHome,
      title: "Ration Card",
      description: "New ration card, correction, member addition and removal.",
    },
    {
      id: 6,
      icon: FaCar,
      title: "Driving Licence",
      description:
        "Learner licence, renewal, duplicate and licence correction services.",
    },
    {
      id: 7,
      icon: FaUserCheck,
      title: "Voter ID",
      description: "New voter registration, correction and voter ID updates.",
    },
    {
      id: 8,
      icon: FaCertificate,
      title: "Income / Caste Certificate",
      description:
        "Application and correction assistance for government certificates.",
    },
    {
      id: 9,
      icon: FaGraduationCap,
      title: "Scholarship Services",
      description:
        "Online scholarship application and document submission assistance.",
    },
  ],
};
