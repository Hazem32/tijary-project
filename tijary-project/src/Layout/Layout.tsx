import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import GoUpButton from "../Components/GoUpButton";
import WhatsappButton from "../Components/WhatsAppButton";
import Footer from "../Components/Footer";


const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />

      <main className="flex-1"> 
        <Outlet />
      </main>
      <WhatsappButton/>
      <GoUpButton/>
      <Footer/>
    </div>
  );
};

export default Layout;
