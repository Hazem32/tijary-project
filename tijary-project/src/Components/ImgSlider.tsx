import img1 from "../assets/Images/Corporate.jpg";
import img2 from "../assets/Images/Confidentiality.jpg";
import img3 from "../assets/Images/Communication.jpg";

import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function ImageSlider() {
  const images = [img1, img2, img3];
  const [active, setActive] = useState(Math.floor(images.length / 2));

  const next = () => {
    setActive((prev) => (prev - 1 + images.length) % images.length);
  };

  const prev = () => {
    setActive((prev) => (prev + 1) % images.length);
  };

  return (
    <div dir="rtl" className="flex justify-center items-center ">
      <div className="relative w-[420px] sm:w-[500px] h-[330px] overflow-visible">

        <div className="relative w-full h-full flex justify-center items-center">
          {images.map((src, i) => {
            const offset = i - active;

            return (
              <img
                key={i}
                src={src}
                alt=""
                onClick={() => setActive(i)}
                className={`absolute rounded-xl cursor-pointer object-cover transition-all duration-500 shadow-[0_0_30px_rgba(0,0,0,0.3)]
                  
                  ${offset === 0 
                    ? "w-[78%] h-[78%] z-30 scale-105 border-[3px] border-[#FD5D14]/80 shadow-[0_0_20px_rgba(0,0,0,0.3)]"
                    : ""}

                  ${offset === 1
                    ? "w-[60%] h-[60%] -translate-x-[60%] opacity-70 z-20 shadow-[0_0_20px_rgba(0,0,0,0.3)] border border-gray-500"
                    : ""}

                  ${offset === -1
                    ? "w-[60%] h-[60%] translate-x-[60%] opacity-70 z-20 shadow-[0_0_20px_rgba(0,0,0,0.3)] border border-gray-500"
                    : ""}

                  ${Math.abs(offset) > 1
                    ? "opacity-0 scale-75 z-10"
                    : ""}
                `}
              />
            );
          })}
        </div>


        <div className="flex justify-center items-center mt-4 gap-5 cursor-pointer">


          <button
            onClick={next}
            className="text-gray-600 hover:text-[#FD5D14] transition text-xl cursor-pointer"
          >
            <FaChevronRight />
          </button>


          <div className="flex gap-3">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`
                  w-3 h-3 rounded-full transition-all cursor-pointer
                  ${active === i 
                    ? "bg-[#FD5D14] scale-125 shadow-md" 
                    : "bg-gray-300 hover:bg-gray-400 hover:scale-110"}
                `}
              />
            ))}
          </div>

          <button
            onClick={prev}
            className="text-gray-600 hover:text-[#FD5D14] transition text-xl cursor-pointer"
          >
            <FaChevronLeft />
          </button>

        </div>
      </div>
    </div>
  );
}
