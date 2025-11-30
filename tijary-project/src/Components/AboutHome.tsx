import { FaCheck } from "react-icons/fa";

type AboutHomeItems = {
    description1?: string;
    description2?: string;
    image?: string;
    subtitle1?: string;
    subtitle2?: string;
    checks?: string[];
};

type AboutHomeProbs = {
    items: AboutHomeItems[];
    title?: string;
};

const AboutHome = ({ items, title }: AboutHomeProbs) => {
    return (
        <>
            <div dir="rtl" className="w-full flex my-10 flex-col">
                <div className="w-[90%] mx-auto">
                   {title && (
                    <div className="text-[48px]  flex flex-col sm:flex-row font-bold">
                        <h2>{title}</h2>
                        <span className="text-[#FD5D14] pr-3">منظومة تجاري </span>
                    </div>
                   )} 

                    {items.map((item, index) => (
                        <div key={index} className="w-full flex flex-col lg:flex-row justify-between mt-0">
                            
                            <div className="flex gap-8">
                            <div className="w-full lg:w-[60%]">
                                
                                {item.description1 && (
                                    <h5 className="text-[#777777] text-[20px] font-bold text-justify ">
                                        {item.description1}
                                    </h5>
                                )}

                                {item.subtitle1 && (
                                    <p className="text-[#777] text-[16px] mt-5">
                                        {item.subtitle1}
                                    </p>
                                )}

                                {item.checks && item.checks.length > 0 && (
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mt-6">
                                        {item.checks.map((check, i) => (
                                            <div key={i} className="flex items-center gap-2 text-[16px] font-bold text-[#777]">
                                                <FaCheck className="text-[#FD5D14] text-xl" />
                                                <span>{check}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {item.subtitle2 && (
                                    <p className="text-[#777] text-[16px] mt-5">
                                        {item.subtitle2}
                                    </p>
                                )}

                                {item.description2 && (
                                    <h5 className="text-[#777777] text-[20px] font-bold text-justify mt-5 ">
                                        {item.description2}
                                    </h5>
                                )}

                            </div>

                            <div className="relative lg:block hidden h-full max-h-[400px]">
                                <div className="-z-10 inset-0 w-[500px] h-full max-h-[600px] absolute -top-10
                                            bg-[radial-gradient(circle,#777777_1px,transparent_1px)] 
                                            bg-size-[3px_3px] rounded-3xl
                                            gradient(ellipse_50%_50%_at_50%_50%,#000_80%,transparent_100%)]">
                                </div>
                                <div className="h-full max-h-[600px]">
                                    <img
                                        className="w-[500px] h-full max-h-[600px] rounded-4xl object-cover"
                                        src={item.image}
                                        alt=""
                                    />
                                </div>
                            </div>
                            </div>

                        </div>
                    ))}

                </div>
            </div>
        </>
    );
};

export default AboutHome;
