import {
  FaUsers,
  FaPlaneDeparture,
  FaGlobeAsia,
  FaAward,
} from "react-icons/fa";

export const stats = [
  {
    id: 1,
    value: 5000,
    suffix: "+",
    title: "Happy Customers",
    icon: FaUsers,
    color: "from-blue-600 to-cyan-500",
  },
  {
    id: 2,
    value: 2500,
    suffix: "+",
    title: "Trips Booked",
    icon: FaPlaneDeparture,
    color: "from-orange-500 to-yellow-500",
  },
  {
    id: 3,
    value: 25,
    suffix: "+",
    title: "Countries Covered",
    icon: FaGlobeAsia,
    color: "from-green-600 to-emerald-500",
  },
  {
    id: 4,
    value: 10,
    suffix: "+",
    title: "Years Experience",
    icon: FaAward,
    color: "from-purple-600 to-pink-500",
  },
];
