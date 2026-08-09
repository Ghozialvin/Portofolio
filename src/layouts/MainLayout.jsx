import { Outlet } from "react-router-dom";
import NavBar from "@components/common/navbar/NavBar";
import Footer from "@components/common/footer/Footer";
import ScrollToTop from "@components/common/scroll-to-top/ScrollToTop";

const MainLayout = () => {
  return (
    <div data-theme="light" className="relative">
      <NavBar />
      <Outlet />
      <div className="bg-[#2A374A]">
        <Footer />
      </div>
      <ScrollToTop />
    </div>
  );
};

export default MainLayout;
