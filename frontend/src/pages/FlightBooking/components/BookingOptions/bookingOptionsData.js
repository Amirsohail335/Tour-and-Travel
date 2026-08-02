import {
  FaPlaneDeparture,
  FaGlobe,
  FaUsers,
  FaBriefcase,
  FaClock,
  FaExchangeAlt,
} from "react-icons/fa";

export const bookingOptionsData = {
  subtitle: "Flight Services",

  title: "Choose Your Flight Booking Service",

  description:
    "From domestic trips to international travel, we provide reliable flight booking solutions tailored to your needs.",

  options: [
    {
      id: 1,
      icon: FaPlaneDeparture,
      title: "Domestic Flights",
      description:
        "Book flights across India with the best fares and flexible options.",
    },
    {
      id: 2,
      icon: FaGlobe,
      title: "International Flights",
      description:
        "Affordable international flight bookings to destinations worldwide.",
    },
    {
      id: 3,
      icon: FaUsers,
      title: "Group Booking",
      description:
        "Special pricing and dedicated support for family and group travel.",
    },
    {
      id: 4,
      icon: FaBriefcase,
      title: "Corporate Travel",
      description:
        "Business travel solutions with flexible booking and support.",
    },
    {
      id: 5,
      icon: FaClock,
      title: "Last-Minute Booking",
      description:
        "Quick assistance for urgent domestic and international travel.",
    },
    {
      id: 6,
      icon: FaExchangeAlt,
      title: "One Way & Round Trip",
      description:
        "Choose one-way or round-trip flights based on your travel plans.",
    },
  ],
};
