import { useState } from "react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { GoArrowUpRight, GoArrowDownLeft } from "react-icons/go";
import Bg from "../assets/Images/Section-Back.jpg";

type ActItems = {
  image: string;
  CardTitle: string;
  popupImages: string[];    
};

type FeaturesCardsProps = {
  items: ActItems[];
};

const FeaturesCards = ({ items }: FeaturesCardsProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);  
  const [slideIndex, setSlideIndex] = useState(0); 

  const openPopup = (index: number) => {
    setActiveIndex(index);
    setSlideIndex(0);
    setIsOpen(true);
  };

  const prevSlide = () => {
    setSlideIndex((prev) =>
      prev === 0 ? items[activeIndex].popupImages.length - 1 : prev - 1
    );
  };

  const nextSlide = () => {
    setSlideIndex((prev) =>
      prev === items[activeIndex].popupImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div
      dir="rtl"
      className="w-full h-auto py-5 pb-20"
      style={{ backgroundImage: `url(${Bg})` }}
    >
      <div className="w-[70%] md:w-[90%] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {items.map((item, index) => (
            <div
              key={index}
              onClick={() => openPopup(index)}
              className="bg-white cursor-pointer overflow-hidden rounded-3xl hover:shadow-[0_0_25px_rgba(0,0,0,0.5)] flex flex-col items-center transform transition-all duration-300 group hover:-translate-y-2 border border-[#37343426] hover:border-green-400"
            >
              <div className="relative w-[325px] overflow-hidden shadow-lg group">
                <div className="absolute inset-0 w-full bg-black/20 opacity-0 group-hover:opacity-100 duration-300 z-99"></div>
                <div className="absolute w-24 h-24 rounded-full bg-[#28a754] translate-y-3/4 right-29 z-999 hidden group-hover:block duration-300">
                <GoArrowUpRight size={50} className="text-white  absolute bottom-[50%]  transform right-0"/>
                <GoArrowDownLeft size={50} className="text-white  absolute top-[50%] left-0 "/>
                </div>
              <img
                src={item.image}
                className="w-full group-hover:scale-105 duration-300 h-[260px]"
              />
              </div>
              <div className="flex flex-col items-center justify-center text-center mt-5">
                <p className="text-[24px] font-bold mb-3 group-hover:text-[#28a754]">
                  {item.CardTitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
          <div className="relative bg-white rounded-xl p-4 max-w-3xl w-full shadow-xl">

            <button
              className="absolute top-3 left-3 text-3xl text-gray-600 hover:text-red-500"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>

            <img
              src={items[activeIndex].popupImages[slideIndex]}
              className="w-full max-h-[80vh] object-contain rounded-lg"
            />

            <button
              onClick={prevSlide}
              className="absolute top-1/2 right-4 text-black hover:text-orange-400 text-4xl transform -translate-y-1/2   "
            >
              <IoIosArrowForward size={40}/>
            </button>

            <button
              onClick={nextSlide}
              className="absolute top-1/2 left-4  text-4xl transform -translate-y-1/2  text-black hover:text-orange-400 "
            >
              <IoIosArrowBack size={40}/>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default FeaturesCards;