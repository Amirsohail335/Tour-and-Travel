import {
  FaPassport,
  FaCamera,
  FaIdCard,
  FaUniversity,
  FaPlane,
  FaHotel,
  FaFileInvoiceDollar,
  FaFileSignature,
} from "react-icons/fa";

export const documentsData = {
  subtitle: "Required Documents",

  title: "Documents You May Need",

  description:
    "The required documents may vary depending on the destination country and visa category. Our team will guide you through the complete documentation process.",

  documents: [
    {
      id: 1,
      icon: FaPassport,
      title: "Passport",
      description: "Original passport with at least 6 months validity.",
    },
    {
      id: 2,
      icon: FaCamera,
      title: "Passport Size Photos",
      description: "Recent photographs as per embassy specifications.",
    },
    {
      id: 3,
      icon: FaIdCard,
      title: "Government ID",
      description: "Aadhaar Card, PAN Card, or any valid government-issued ID.",
    },
    {
      id: 4,
      icon: FaUniversity,
      title: "Financial Proof",
      description: "Bank statements, salary slips, or ITR, if required.",
    },
    {
      id: 5,
      icon: FaPlane,
      title: "Flight Reservation",
      description:
        "Confirmed or tentative flight booking based on visa requirements.",
    },
    {
      id: 6,
      icon: FaHotel,
      title: "Hotel Booking",
      description: "Accommodation confirmation for your stay abroad.",
    },
    {
      id: 7,
      icon: FaFileInvoiceDollar,
      title: "Travel Insurance",
      description: "Mandatory for selected countries and visa categories.",
    },
    {
      id: 8,
      icon: FaFileSignature,
      title: "Supporting Documents",
      description:
        "Invitation letter, employment proof, admission letter, or other documents depending on the visa type.",
    },
  ],
};
