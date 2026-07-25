import { Outlet } from "react-router-dom";
import TopBar from "../components/layout/TopBar";
import Navbar from "../components/layout/Navbar";

const MainLayout = () => {
  return (
    <>
      <TopBar />
      <Navbar />

      <main className="pt-[80px] lg:pt-[120px]">
        <Outlet />
      </main>
    </>
  );
};

export default MainLayout;
