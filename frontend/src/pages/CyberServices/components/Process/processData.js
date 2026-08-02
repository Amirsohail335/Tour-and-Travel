import {
    FaClipboardList,
    FaFileUpload,
    FaCog,
    FaCheckCircle,
  } from "react-icons/fa";
  
  export const processData = {
    subtitle: "How It Works",
  
    title: "Simple & Hassle-Free Process",
  
    description:
      "Complete your government service application in just four simple steps.",
  
    steps: [
      {
        id: 1,
        icon: FaClipboardList,
        title: "Choose a Service",
        description:
          "Select the government or digital service you need from our list.",
      },
      {
        id: 2,
        icon: FaFileUpload,
        title: "Submit Documents",
        description:
          "Share the required documents with our team for verification.",
      },
      {
        id: 3,
        icon: FaCog,
        title: "Verification & Processing",
        description:
          "We verify your documents and process the application efficiently.",
      },
      {
        id: 4,
        icon: FaCheckCircle,
        title: "Receive Your Service",
        description:
          "Get your completed document or service with timely updates.",
      },
    ],
  };