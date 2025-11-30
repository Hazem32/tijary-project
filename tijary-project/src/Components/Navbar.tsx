import { useState, useRef, useEffect } from "react";
import { IoIosArrowRoundBack } from "react-icons/io";
import { Link, useLocation } from "react-router-dom";
import Logo from "../assets/Images/Logo-Orange-big-with-white-1.png";
import { FiMenu, FiX } from "react-icons/fi";

const Navbar = () => {
  const flexBetween = "flex items-center justify-between";
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const [menuHeight, setMenuHeight] = useState(0);
  const location = useLocation();
  const [activeTab, setActiveTab] = useState(location.pathname);

  useEffect(() => {
    setActiveTab(location.pathname);
  }, [location.pathname]);

  useEffect(() => {
    if (menuRef.current) setMenuHeight(menuRef.current.scrollHeight);
  }, [mobileOpen]);

  return (
    <nav dir="rtl">
      <div className={`${flexBetween} relative bg-[#001610] text-white z-50 top-0 w-full flex-wrap hidden sm:flex h-17
        bg-[radial-gradient(circle,#73737350_1px,transparent_1px)]
        bg-size-[4px_4px]
        gradient(ellipse_50%_50%_at_50%_50%,#000_80%,transparent_50%)]`}>
        <div className="w-[92%] mx-auto flex">
          <div>
            <Link to="/" className="flex items-center">
              <img src={Logo} alt="Logo" className="h-10 object-contain" />
            </Link>
          </div>
          <div className="flex gap-10 items-center pr-12.5 font-bold text-[16px]">
            <Link
              to="/"
              onClick={() => setActiveTab("/")}
              className={`${activeTab === "/" ? "text-[#EA8F1A]" : "hover:text-[#198754]"}`}
            >
              الرئيسية
            </Link>

            <Link
              to="/activities"
              onClick={() => setActiveTab("/activities")}
              className={`${activeTab === "/activities" ? "text-[#EA8F1A]" : "hover:text-[#198754]"}`}
            >
              أنشطة
            </Link>

            <Link
              to="/apps"
              onClick={() => setActiveTab("/apps")}
              className={`${activeTab === "/apps" ? "text-[#EA8F1A]" : "hover:text-[#198754]"}`}
            >
              تطبيقات
            </Link>

            <Link
              to="/features"
              onClick={() => setActiveTab("/features")}
              className={`${activeTab === "/features" ? "text-[#EA8F1A]" : "hover:text-[#198754]"}`}
            >
              خصائص تجاري
            </Link>

            <Link
              to="/about"
              onClick={() => setActiveTab("/about")}
              className={`${activeTab === "/about" ? "text-[#EA8F1A]" : "hover:text-[#198754]"}`}
            >
              عن تجاري
            </Link>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-[13.5%]">
          <Link to="/contactus" className="bg-[#FD5D14] h-17 w-full font-bold flex items-center justify-center cursor-pointer">
            تواصل معنا
            <span className="pr-2"><IoIosArrowRoundBack size={24} strokeWidth={15} /></span>
          </Link >
        </div>
      </div>

      <div dir="rtl" className="sm:hidden w-full fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between px-4 py-3 bg-[#001610]">
          <Link to="/" className="flex items-center">
            <img src={Logo} alt="Logo" className="h-10 object-contain" />
          </Link>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white text-3xl focus:outline-none"
          >
            {mobileOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        <div
          className="overflow-hidden transition-[max-height] duration-300 bg-[#001610]"
          style={{ maxHeight: mobileOpen ? `${menuHeight}px` : "0px" }}
          ref={menuRef}
        >
          <div className="flex flex-col gap-1 px-4 pt-2">
            <Link
              to="/"
              onClick={() => {setActiveTab("/"); setMobileOpen(false)}}
              className={`py-2 border-b border-white/30 ${activeTab === "/" ? "text-[#EA8F1A]" : "text-white"}`}
            >
              الرئيسية
            </Link>

            <Link
              to="/activities"
              onClick={() => {setActiveTab("/activities"); setMobileOpen(false)}}
              className={`py-2 border-b border-white/30 ${activeTab === "/activities" ? "text-[#EA8F1A]" : "text-white"}`}
            >
              أنشطة
            </Link>

            <Link
              to="/apps"
              onClick={() => {setActiveTab("/apps"); setMobileOpen(false)}}
              className={`py-2 border-b border-white/30 ${activeTab === "/apps" ? "text-[#EA8F1A]" : "text-white"}`}
            >
              تطبيقات
            </Link>

            <Link
              to="/features"
              onClick={() => {setActiveTab("/features"); setMobileOpen(false)}}
              className={`py-2 border-b border-white/30 ${activeTab === "/features" ? "text-[#EA8F1A]" : "text-white"}`}
            >
              خصائص تجاري
            </Link>

            <Link
              to="/about"
              onClick={() => {setActiveTab("/about"); setMobileOpen(false)}}
              className={`py-2 border-b border-white/30 ${activeTab === "/about" ? "text-[#EA8F1A]" : "text-white"}`}
            >
              عن تجاري
            </Link>

            <Link to="/contactus"
            onClick={() => {setMobileOpen(false)}}
            className="bg-[#FD5D14] text-white h-16 w-full flex items-center justify-center cursor-pointer mt-2">
              تواصل معنا
              <span><IoIosArrowRoundBack size={24} /></span>
            </Link >
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
