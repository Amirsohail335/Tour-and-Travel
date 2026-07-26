import { Outlet } from "react-router-dom";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import FloatingWhatsApp from "../components/layout/FloatingWhatsApp";
import FloatingCall from "../components/layout/FloatingCall";
import ScrollToTop from "../components/layout/ScrollToTop";

const MainLayout = () => {
  return (
    <>
      <TopBar />
      <Navbar />

      {/* <main className="pt-[80px] lg:pt-[120px]">
        <Outlet />
      </main> */}
      <main className="pt-[120px] lg:pt-[140px]">
        <Outlet />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <FloatingCall/>
      <ScrollToTop />
    </>
  );
};

export default MainLayout;
