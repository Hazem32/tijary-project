import { FaArrowLeftLong } from "react-icons/fa6";
import MoreCards from "./MoreCards";

type ActItems = {
  image: string;
  icon: string;
  iconTitle: string;
  button1: string;
  button2?: string;
};

type ActsProps = {
  items: ActItems[];
  title: string;
  moreCardImage: string;
  moreCardLink: string;
};

const Acts = ({ items, title, moreCardImage, moreCardLink }: ActsProps) => {
  return (
    <div dir="rtl" className="w-full h-auto my-5">
      <div className="w-[90%] mx-auto">

        <div className="flex justify-center">
          <div className="bg-[#FE8C58] rounded-xl flex justify-center w-full md:w-[50%] py-5 mt-10 md:mt-0 text-white text-[20px] md:text-[48px] font-bold">
            <a href=""><h1>{title}</h1></a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-5">

          {items.map((item, index) => (
            <div
              key={index}
              className="bg-[#f4f4f4] rounded-3xl shadow-lg  flex flex-col items-center transform transition-all duration-300 hover:-translate-y-2 border border-[#37343426] hover:border-green-400"
            >

              <img src={item.image} className="w-[260px]" />

              <div className="flex flex-col items-center -mt-10 mb-5">
                <span className="border rounded-full border-green-400 p-2 bg-white">
                  <img src={item.icon} className="w-fit" />
                </span>
                <p className="text-[16px ] font-bold mb-2">{item.iconTitle}</p>
              </div>

              <div className="flex gap-4 text-orange-500 text-[17px] font-semibold mb-5">
                <button className="relative group flex items-center gap-2 cursor-pointer px-3 py-2 hover:bg-[#28a754] hover:rounded-2xl text-[16px] font-bold overflow-hidden">
                  <span className="relative z-10 group-hover:text-white">{item.button1}</span>
                  <FaArrowLeftLong size={12} className="relative z-10 group-hover:text-white" />
                  <span className="absolute bottom-0 left-1/2 w-0 h-1 bg-[#FE8C58] transition-all duration-500 group-hover:w-[80%] group-hover:left-[10%]"></span>
                </button>


            {item.button2 && (
                <button className="relative group flex items-center gap-2 cursor-pointer px-3 py-2 hover:bg-[#28a754] hover:rounded-2xl text-[16px] font-bold overflow-hidden">
                  <span className="relative z-10 group-hover:text-white">{item.button2}</span>
                  <FaArrowLeftLong size={12} className="relative z-10 group-hover:text-white" />
                  <span className="absolute bottom-0 left-1/2 w-0 h-1 bg-[#FE8C58] transition-all duration-500 group-hover:w-[80%] group-hover:left-[10%]"></span>
                </button>

            )}
              </div>
            </div>
          ))}

          <MoreCards 
            image={moreCardImage}
            link={moreCardLink}
          />

        </div>
      </div>
    </div>
  );
};

export default Acts;
