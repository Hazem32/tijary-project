import { Link } from "react-router-dom";
import { FaArrowLeftLong } from "react-icons/fa6";
import Bg from "../assets/Images/Section-Back.jpg"

type ActItems = {
  image: string;
  CardTitle: string;
  button1: string;
  id: string;
};

type AppsCardsProps = {
  items: ActItems[];
};

const AppsCards = ({ items}: AppsCardsProps) => {
  return (
    <div dir="rtl" className="w-full h-auto py-5 pb-20 "
        style={{backgroundImage: `url(${Bg})`}}
    >
      <div className="w-[90%] mx-auto">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">

          {items.map((item, index) => (
            <div
              key={index}
              className="bg-[#ebebeb] rounded-3xl shadow-lg  flex flex-col items-center transform transition-all duration-300 hover:-translate-y-2 border border-[#37343426] hover:border-green-400"
            >

              <img src={item.image} className="w-[280px] h-[260px]" />

              <div className="flex flex-col items-center mt-5 ">
                <p className="text-[16px ] font-bold mb-3">{item.CardTitle}</p>
              </div>

              <div className="flex gap-4 text-orange-500 text-[17px] font-semibold mb-5">
                <Link to={`/apps/${item.id}`} className="relative group flex items-center gap-2 cursor-pointer px-3 py-2 hover:bg-[#28a754] hover:rounded-2xl text-[16px] font-bold overflow-hidden">
                  <span className="relative z-10 group-hover:text-white">{item.button1}</span>
                  <FaArrowLeftLong size={12} className="relative z-10 group-hover:text-white" />
                  <span className="absolute bottom-0 left-1/2 w-0 h-1 bg-[#FE8C58] transition-all duration-500 group-hover:w-[80%] group-hover:left-[10%]"></span>
                </Link>

              </div>
            </div>
          ))}


        </div>
      </div>
    </div>
  );
};

export default AppsCards;
