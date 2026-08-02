import {
  FaPlaneDeparture,
  FaBriefcase,
  FaGraduationCap,
  FaUserTie,
  FaExchangeAlt,
  FaKaaba,
} from "react-icons/fa";

export const visaCategoriesData = {
  subtitle: "Visa Categories",

  title: "Choose the Right Visa for Your Journey",

  description:
    "We provide reliable visa assistance for individuals, families, students, and businesses traveling worldwide.",

  categories: [
    {
      id: 1,
      icon: FaPlaneDeparture,
      title: "Tourist Visa",
      processingTime: "5–10 Working Days",
      description: "Perfect for holidays, sightseeing, and family visits.",
    },
    {
      id: 2,
      icon: FaBriefcase,
      title: "Business Visa",
      processingTime: "7–12 Working Days",
      description:
        "Ideal for business meetings, conferences, and official travel.",
    },
    {
      id: 3,
      icon: FaGraduationCap,
      title: "Student Visa",
      processingTime: "2–4 Weeks",
      description:
        "Visa assistance for studying at universities and colleges abroad.",
    },
    {
      id: 4,
      icon: FaUserTie,
      title: "Work Visa",
      processingTime: "2–6 Weeks",
      description: "Complete support for employment and work permits overseas.",
    },
    {
      id: 5,
      icon: FaExchangeAlt,
      title: "Transit Visa",
      processingTime: "3–5 Working Days",
      description:
        "Short-term visas for passengers transiting through another country.",
    },
    {
      id: 6,
      icon: FaKaaba,
      title: "Hajj & Umrah Visa",
      processingTime: "5–10 Working Days",
      description: "Specialized visa services for Hajj and Umrah pilgrims.",
    },
  ],
};
