import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

type CarouselProps = {
  images: string[];
  texts?: string[];
  interval?: number;
};

const defaultTexts = [
  "برنامج تجاري بيقدملك افضل الحلول لادارة نشاطك التجارى بكل دقة وسهولة",
  "عايز تدير حساباتك بشكل منتظم ",
];

const Carousel: React.FC<CarouselProps> = ({
  images,
  texts = defaultTexts,
  interval = 6000,
}) => {
  const [index, setIndex] = useState(0);
  const timeoutRef = useRef<number | null>(null);

  const resetTimeout = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => resetTimeout();
  }, [index, interval, images.length]);

  return (
    <div dir="rtl" className="relative w-full h-[50vh] sm:h-[60vh]  overflow-hidden">

      <div className="relative w-full h-full">
        {images.map((src, i) => (
          <div
            key={i}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === i ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={src}
              className="w-full h-full object-cover object-center sm:object-center md:object-center lg:object-center"
              alt=""
            />
            <div className="absolute inset-0 bg-gray-600/40"></div>
          </div>
        ))}
      </div>

      <div className="absolute top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center w-[60%]">
        <h2
          className={`text-base sm:text-2xl md:text-2xl lg:text-[32px] font-bold transition-opacity duration-1000 ${
            texts[index % texts.length] ? "opacity-100" : "opacity-0"
          }`}
        >
          {texts[index % texts.length]}
        </h2>
      </div>

      <div className="absolute top-2/3 left-1/2 -translate-x-1/2 mt-5">
        <Link to="/contactus" className="relative group px-3 py-2 sm:px-6 sm:py-3 md:px-12 md:py-3 text-sm sm:text-base md:text-lg bg-[#FD5D14] text-white overflow-hidden font-bold uppercase transition-all duration-500 cursor-pointer">
          <span className="relative z-10 group-hover:text-[#198754]">اتصل بنا</span>
          <span className="absolute bottom-0 left-1/2 w-0 h-1 bg-[#198754] transition-all duration-500 group-hover:w-[80%] group-hover:left-[10%]"></span>
        </Link>
      </div>

      <button
        onClick={() =>
          setIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1))
        }
        className="group absolute left-2 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 md:p-4 text-xl sm:text-2xl md:text-2xl text-white cursor-pointer"
      >
        <IoIosArrowBack className="group-hover:text-gray-300 transition" />
      </button>

      <button
        onClick={() => setIndex((prev) => (prev + 1) % images.length)}
        className="group absolute right-2 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 p-2 sm:p-3 md:p-4 text-xl sm:text-2xl md:text-2xl text-white cursor-pointer"
      >
        <IoIosArrowForward className="group-hover:text-gray-300 transition" />
      </button>
    </div>
  );
};

export default Carousel;
