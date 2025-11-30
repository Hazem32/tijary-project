import { MdKeyboardArrowUp } from "react-icons/md";
import { useState, useEffect } from "react";

export default function GoUpButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 300);
    const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 10
    if (isAtBottom){
      setVisible(false)
    }
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  const smoothScrollToTop = (duration: number) => {
    const step = window.scrollY / (duration / 40); 
    const interval = setInterval(() => {
      const current = window.scrollY;
      if (current > 0) {
        window.scrollTo(0, current - step);
      } else {
        clearInterval(interval);
      }
    }, 16);
  };

  const handleClick = () => {
    smoothScrollToTop(2000); 
  };

  return (
    <>
      {visible && (
        <button
          onClick={handleClick}
          className="fixed bottom-6 right-6 bg-[#FD5D14] text-white w-11 h-11 flex items-center justify-center  hover:bg-[#EA8F1A] transition"
        >
          <MdKeyboardArrowUp size={40} />
        </button>
      )}
    </>
  );
}
