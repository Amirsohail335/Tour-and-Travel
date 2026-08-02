import {
  FaMapMarkerAlt,
  FaClock,
  FaPlaneDeparture,
  FaHotel,
  FaUtensils,
  FaUsers,
} from "react-icons/fa";

export const overviewData = {
  subtitle: "Package Overview",

  title: "Dubai Luxury Tour",

  description:
    "Experience the best of Dubai with luxurious accommodation, iconic landmarks, thrilling desert safari, world-class shopping, and unforgettable entertainment. This package is carefully designed to provide comfort, adventure, and memorable experiences for families, couples, and groups.",

  details: [
    {
      id: 1,
      icon: FaMapMarkerAlt,
      title: "Destination",
      value: "Dubai, UAE",
    },
    {
      id: 2,
      icon: FaClock,
      title: "Duration",
      value: "5 Days / 4 Nights",
    },
    {
      id: 3,
      icon: FaPlaneDeparture,
      title: "Departure",
      value: "Delhi / Mumbai",
    },
    {
      id: 4,
      icon: FaHotel,
      title: "Hotel",
      value: "4★ Premium Hotel",
    },
    {
      id: 5,
      icon: FaUtensils,
      title: "Meals",
      value: "Breakfast Included",
    },
    {
      id: 6,
      icon: FaUsers,
      title: "Group Size",
      value: "2 - 20 People",
    },
  ],
};
