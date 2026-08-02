import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Packages from "./pages/Packages/Packages";
import PackageDetails from "./pages/PackageDetails/PackageDetails";
// import VisaServices from "./pages/VisaServices/Visa";
import Visa from "./pages/VisaServices/Visa";
import FlightBooking from "./pages/FlightBooking/FlightBooking";
import CyberServices from "./pages/CyberServices/CyberServices";

// import FlightBooking from "./pages/FlightBooking/FlightBooking";
// import CyberServices from "./pages/CyberServices/CyberServices";
// import Contact from "./pages/Contact/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          {/* Home */}
          <Route path="/" element={<Home />} />

          {/* About */}
          <Route path="/about" element={<About />} />

          {/* Packages */}
          <Route path="/packages" element={<Packages />} />

          {/* Package Details */}
          <Route path="/packages/:slug" element={<PackageDetails />} />

          {/* Visa Services */}
          <Route path="/visa" element={<Visa/>} />

          {/* Flight Booking */}
          <Route
            path="/flights"
            element={<FlightBooking />}
          />

          {/* Cyber Services */}
          <Route
            path="/cyber-services"
            element={<CyberServices />}
          />

          {/* Contact */}
          {/* <Route
            path="/contact"
            element={<Contact />}
          /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
