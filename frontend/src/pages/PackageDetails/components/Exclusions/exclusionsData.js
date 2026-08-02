import {
  FaMoneyBillWave,
  FaPassport,
  FaShieldAlt,
  FaShoppingBag,
  FaGlassCheers,
  FaConciergeBell,
  FaPlane,
  FaTimesCircle,
} from "react-icons/fa";

export const exclusionsData = {
  subtitle: "What's Excluded",

  title: "Expenses Not Covered",

  description: "The following services are not included in the package price.",

  items: [
    {
      id: 1,
      icon: FaPlane,
      title: "International Airfare",
      description: "Flight tickets unless specifically mentioned.",
    },

    {
      id: 2,
      icon: FaPassport,
      title: "Visa Charges",
      description: "Visa fees and processing charges.",
    },

    {
      id: 3,
      icon: FaShieldAlt,
      title: "Travel Insurance",
      description: "Personal travel and medical insurance.",
    },

    {
      id: 4,
      icon: FaMoneyBillWave,
      title: "Personal Expenses",
      description: "Shopping, phone bills, laundry, etc.",
    },

    {
      id: 5,
      icon: FaGlassCheers,
      title: "Lunch & Dinner",
      description: "Unless specifically included in the itinerary.",
    },

    {
      id: 6,
      icon: FaConciergeBell,
      title: "Room Service",
      description: "Food ordered through hotel room service.",
    },

    {
      id: 7,
      icon: FaShoppingBag,
      title: "Extra Activities",
      description: "Optional activities not mentioned in the package.",
    },

    {
      id: 8,
      icon: FaTimesCircle,
      title: "Anything Not Mentioned",
      description: "Services not listed under the inclusions section.",
    },
  ],
};
