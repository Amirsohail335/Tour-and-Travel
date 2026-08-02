import {
  FaHotel,
  FaUtensils,
  FaBus,
  FaPlaneArrival,
  FaMapMarkedAlt,
  FaUserTie,
  FaTicketAlt,
  FaHeadset,
} from "react-icons/fa";

export const inclusionsData = {
  subtitle: "What's Included",

  title: "Everything Included in Your Package",

  description:
    "Enjoy a hassle-free journey with premium services included in your travel package.",

  items: [
    {
      id: 1,
      icon: FaPlaneArrival,
      title: "Airport Pickup & Drop",
      description: "Comfortable airport transfers on arrival and departure.",
    },

    {
      id: 2,
      icon: FaHotel,
      title: "Hotel Accommodation",
      description: "Stay in carefully selected premium hotels.",
    },

    {
      id: 3,
      icon: FaUtensils,
      title: "Daily Breakfast",
      description: "Fresh breakfast served every morning.",
    },

    {
      id: 4,
      icon: FaMapMarkedAlt,
      title: "Sightseeing Tours",
      description: "Visit all major attractions included in your itinerary.",
    },

    {
      id: 5,
      icon: FaBus,
      title: "Internal Transfers",
      description: "Comfortable transportation throughout the tour.",
    },

    {
      id: 6,
      icon: FaTicketAlt,
      title: "Entry Tickets",
      description: "Tickets included for attractions mentioned in the package.",
    },

    {
      id: 7,
      icon: FaUserTie,
      title: "Professional Guide",
      description: "Experienced local guide during sightseeing.",
    },

    {
      id: 8,
      icon: FaHeadset,
      title: "24×7 Support",
      description: "Dedicated travel support throughout your journey.",
    },
  ],
};
