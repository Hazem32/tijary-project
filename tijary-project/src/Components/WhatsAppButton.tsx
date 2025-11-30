import { FaWhatsapp } from "react-icons/fa";

const WhatsappButton = () => {
  return (
    <a
      href="https://api.whatsapp.com/send?phone=+201150055525&text=%D8%A7%D8%AD%D8%AA%D8%A7%D8%AC%20%D8%A7%D9%84%D9%89%20%D8%AF%D8%B9%D9%85,%D8%A8%D8%B1%D8%AC%D8%A7%D8%A1%20%D8%A7%D9%84%D8%AA%D9%88%D8%A7%D8%B5%D9%84%20%D9%85%D8%B9%D9%8A%20%D8%A8%D8%AE%D8%B5%D9%88%D8%B5%20%D8%A7%D9%84%D8%A2%D8%AA%D9%8A..."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-42 right-0 bg-[#25D366] text-white w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer z-50"
    >
      <FaWhatsapp size={28} />
    </a>
  );
};

export default WhatsappButton;
