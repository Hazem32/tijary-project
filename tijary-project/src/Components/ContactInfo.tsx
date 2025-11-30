import { AiOutlinePhone } from "react-icons/ai";
import { GrMapLocation } from "react-icons/gr";
import { BiEnvelope } from "react-icons/bi";


type Numbers = {
    text: string;
    icon: React.ReactNode;
}

type Info = {
    text: string;
    icon: React.ReactNode;
}

export default function ContactInfo () {
    const contactNumbers: Numbers[] = [
        { text: "0020-115-005-5525", icon: <AiOutlinePhone size={20} /> },
        { text: "0020-111-662-0299", icon: <AiOutlinePhone size={20} /> },
        { text: "02-22603785", icon: <AiOutlinePhone size={20} /> },
        { text: "02-22603789", icon: <AiOutlinePhone size={20} /> },
    ];
    const contactInfo: Info[] = [
        { text: "sales@tijary.store", icon: <BiEnvelope size={20} /> },
        { text: "Nasr City, Cairo, Egypt", icon: <GrMapLocation size={20} /> },
    ];

    return (
    <div dir="rtl" className="w-full h-auto ">
        <div className="w-[98%] my-5 mx-auto bg-[#F5F5F5] shadow-2xl">
            <div className="w-[95%] mx-auto pb-10">
                <div className="text-[30px] md:text-[48px] font-bold py-7 text-center flex items-center justify-center">
                    <h2 > بيانات</h2>
                    <span  className="text-[#FD5D14]">الاتصال</span>
                </div >
                <div className="w-full flex items-center font-bold">
                    <div className="w-[50%] grid grid-cols-1 md:grid-cols-2 py-5">
                    <ul>
                        {contactNumbers.map((number, i) => (
                            <li key={i} className="flex items-center gap-3 py-1  ">
                                <span className="text-[#FD5D14]">{number.icon}</span>
                                <span className="text-[#555555]">{number.text}</span>
                            </li>
                        ))}
                    </ul>
                    <ul>
                        {contactInfo.map((info, i) => (
                            <li key={i} className="flex items-center gap-3 py-1  ">
                                <span className="text-[#FD5D14]">{info.icon}</span>
                                <span className="text-[#555555]">{info.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="w-[50%]">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.287542543547!2d31.332650075226027!3d30.057291274917212!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583e66437e3279%3A0x892fa762443a84ff!2sbedab!5e0!3m2!1sen!2seg!4v1763899351582!5m2!1sen!2seg"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-[300px] w-full"
                ></iframe>
                
                </div>
                </div>
                

            </div>
        </div>
    </div>
    );
}    