import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home/Home";
import About from "./pages/About/About";
import Packages from "./pages/Packages/Packages";
import PackageDetails from "./pages/PackageDetails/PackageDetails";

// import Flights from "./pages/Flights/Flights";
// import Visa from "./pages/Visa/Visa";
// import Contact from "./pages/Contact/Contact";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/packages" element={<Packages />} />

          {/* Package Details */}
          <Route
            path="/packages/:slug"
            element={<PackageDetails />}
          />

          {/* <Route path="/flights" element={<Flights />} /> */}
          {/* <Route path="/visa" element={<Visa />} /> */}
          {/* <Route path="/contact" element={<Contact />} /> */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;