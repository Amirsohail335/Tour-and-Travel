import {
  FaRegComments,
  FaFileAlt,
  FaPaperPlane,
  FaPassport,
} from "react-icons/fa";

export const processData = {
  subtitle: "Visa Process",

  title: "Simple & Hassle-Free Visa Application",

  description:
    "Our streamlined process ensures your visa application is completed quickly and accurately.",

  steps: [
    {
      id: 1,
      icon: FaRegComments,
      title: "Consultation",
      description:
        "Share your travel requirements and choose the appropriate visa category.",
    },
    {
      id: 2,
      icon: FaFileAlt,
      title: "Document Verification",
      description:
        "Our experts verify your documents and guide you if anything is missing.",
    },
    {
      id: 3,
      icon: FaPaperPlane,
      title: "Application Submission",
      description:
        "We prepare and submit your visa application to the respective authorities.",
    },
    {
      id: 4,
      icon: FaPassport,
      title: "Visa Approval",
      description: "Receive your approved visa and get ready for your journey.",
    },
  ],
};
