import { FaRegDotCircle } from "react-icons/fa";
import Logo from "../assets/Images/tijary-icons.png"


type CardItems = {
    title: string;
    price: string;
    desc: string;
    features: string[];
    UpgradeBtn?: string;
}

type PackageCardsProbs = {
    items: CardItems[];
}


const PackageCards = ({items}: PackageCardsProbs) => {
    return(
        <>
        <div className="w-full">
            <div className="w-[90%] mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {items.map((item, index)=>(
                        <div key={index}
                        className="bg-[#ebebeb] rounded-xl shadow-[0_0_15px_rgba(0,0,0,0.3)] flex flex-col "
                        >
                            <div className="flex justify-between px-6 mt-5">
                                <div className="flex flex-col">          
                                    <h5 className="text-[#fd5d14] font-bold text-[24px]">{item.title}</h5>
                                    <p className="text-[14px] text-[#777777] font-medium">{item.desc}</p>
                                    <p className="text-[24px] font-bold">{item.price}</p>
                                </div>
                                <div>
                                    <img src={Logo} alt="" className="h-7 w-7"/>
                                </div>
                            </div>
                            <div className="flex flex-col bg-white rounded-xl px-3 py-4 m-5">
                                {item.features.map((feature, index)=>(
                                  <div key={index} className="flex gap-1 items-center py-4 font-medium text-[14px]">
                                    <FaRegDotCircle className="text-[#fd5d14]"/><span>{feature}</span>
                                  </div>  
                                ))}
                            </div>
                            <div className="flex justify-center mb-5 mx-5">
                                <button className="flex justify-center items-center py-2 w-full rounded-xl bg-[#Fd5d14] font-bold hover:bg-amber-500 cursor-pointer text-white">
                                    {item.UpgradeBtn}
                                </button>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
        </>
    );
};

export default PackageCards;