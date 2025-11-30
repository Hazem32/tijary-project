import { Link } from "react-router-dom";
type MoreCardsProps = {
  image: string;
  link: string;
};

const MoreCards = ({ image, link }: MoreCardsProps) => {
  return (
    <Link to={link} >
      <div className="bg-[#f4f4f4] rounded-xl shadow-lg p-5 flex h-full items-center transform transition-all duration-300 hover:-translate-y-2 border border-[#37343426] hover:border-green-400">
        <img src={image} alt="اضغط للمزيد" className="w-full h-52 object-cover rounded-lg" />
      </div>
    </Link>
  );
};

export default MoreCards;
