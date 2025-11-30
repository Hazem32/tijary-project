import { Link } from "react-router-dom";
import Logo from "../assets/Images/Logo-Orange-big-with-white-1.png"
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaWhatsapp, FaInstagram } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";


type ContactInfo = {
    text: string;
    icon: React.ReactNode;
    link?: string;
}

type FooterLink = {
    label: string;
    to: string;
}

export default function Footer () {
    
      const contactInfo: ContactInfo[] = [
    { text: "مدينة نصر، القاهرة مصر", icon: <FaMapMarkerAlt size={18} />, link:"https://www.google.com/maps/place/bedab/@30.057291,31.335225,16z/data=!4m6!3m5!1s0x14583e66437e3279:0x892fa762443a84ff!8m2!3d30.0572913!4d31.335225!16s%2Fg%2F11f3js4lyq?hl=en&entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D" },
    { text: "002-011-50055525", icon: <FaPhoneAlt size={18} />, link: "tel:00201150055525" },
    { text: "sales@tijary.store", icon: <FaEnvelope size={18} />, link: "mailto:sales@tijary.store" },
    ];

  const importantLinks: FooterLink[] = [
    { label: "تواصل معنا", to: "/contactus" },
    { label: "دعم فني", to: "/support" },
    ];

  const joinUsLinks: FooterLink[] = [
    { label: "موزعين", to: "/distributors" },
    { label: "فريق عمل", to: "/team" },
    { label: "شركاء النجاح", to: "/partners" },
    ];
    
    return(
        <>
        <footer dir="rtl" className="mt-5 text-white w-full bg-[#001610]
        bg-[radial-gradient(circle,#73737350_1px,transparent_1px)]
        bg-size-[4px_4px]
        gradient(ellipse_50%_50%_at_50%_50%,#000_80%,transparent_50%)]">
            <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 py-5">
                <div className="">
                    <img src={Logo} alt="" className="w-36"/>
                    <p className="py-2">نظام متخصص لإدارة محلات و منافذ البيع</p>
                    <div className="flex py-2 gap-4">
                        <span className="group bg-[#FD5D14] hover:bg-[#EA8F1A] p-2"><FaFacebookF className="group-hover:text-green-800"/></span>
                        <span className="group bg-[#FD5D14] hover:bg-[#EA8F1A] p-2"><FaInstagram className="group-hover:text-green-800"/></span>
                        <span className="group bg-[#FD5D14] hover:bg-[#EA8F1A] p-2"><FaWhatsapp className="group-hover:text-green-800"/></span>
                    </div>
                </div>
                <div>   
                    <h3 className="text-xl font-bold mb-4 py-2">انضم إلينا</h3>
                    <ul className="space-y-2">
                        {joinUsLinks.map((link, i) => (
                        <li key={i}>
                        <Link to={link.to} className="hover:text-orange-400 transition">
                         <span className="flex items-center gap-0.5"><IoIosArrowBack/> {link.label} </span>
                        </Link>
                        </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <h3 className="text-xl font-bold mb-4 py-2">روابط هامة </h3>
                    <ul className="space-y-2">
                        {importantLinks.map((link, i) => (
                        <li key={i}>
                        <Link to={link.to} className="hover:text-orange-400 transition">
                         <span className="flex items-center gap-0.5"><IoIosArrowBack/> {link.label} </span>
                        </Link>
                        </li>
                        ))}
                    </ul>
                </div>
                <div className="flex items-center ">
                    <ul className="space-y-2">
                        {contactInfo.map((item, i) => (
                        <li key={i} className="flex items-center gap-2">
                            {item.icon}
                            {item.link ? (
                            <a
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[#FD5D14] cursor-pointer hover:text-orange-400 transition"
                            >
                                {item.text}
                            </a>
                            ) : (
                            <span className="text-[#FD5D14]">{item.text}</span>
                            )}
                        </li>
                        ))}
                    </ul>
                </div>

            </div>

            <div className="border-t border-orange-500"></div>

            <div
            className="
                mx-auto text-[16px]
                flex flex-col items-center text-center
                md:flex-row md:items-start md:text-left md:justify-between
            "
            >
            <p>
                <span className="text-orange-400 font-semibold">منظومة تيجاري©</span>
                {" "}جميع الحقوق محفوظة.
            </p>

            <div
            className="
                bg-orange-500 
                w-full 
                md:w-auto md:px-12 md:py-0 md:mt-0
                text-center md:text-left
            "
            >
            <p className="text-white">
                Developed by{" "}
                <Link to="https://bedab.com/" target="_blank">
                <span className="text-black font-semibold">bedab software</span>
                </Link>
            </p>
            </div>

            </div>



        </footer>
        </>
    )
}

