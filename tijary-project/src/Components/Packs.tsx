import IntroImg from "../assets/Images/salon-vs-coffiure.png"
import Bg from "../assets/Images/Section-Background.png"
import { FaCheck } from "react-icons/fa6";
import PackageCards from "./PackageCards";

type PackIntro = {
    Img: string;
    Desc: string;
}


type PackMiddle = {
    ListRight: string[];
    ListLeft: string[];
}


type PackInfo = {
    title1?: string;
    coloredTitle?: string;
    desc1?: string;
    sub1?: string;
    checks1?: string[];
    title2: string;
    desc2?: string;
    checks2?: string[];
}

const packsIntro: PackIntro[] = [
    {Img: IntroImg, Desc: `لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي (بمعنى أن الغاية هي الشكل وليس المحتوى) ويُستخدم في صناعات المطابع ودور النشر. كان لوريم إيبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن كتيّب بمثابة دليل أو مرجع شكلي لهذه الأحرف. خمسة قرون من الزمن لم تقضي على هذا النص، بل انه حتى صار مستخدماً وبشكله الأصلي في الطباعة والتنضيد الإلكتروني. انتشر بشكل كبير في ستينيّات هذا القرن مع إصدار رقائق "ليتراسيت" (Letraset) البلاستيكية تحوي مقاطع من هذا النص، وعاد لينتشر مرة أخرى مؤخراَ مع ظهور برامج النشر الإلكتروني مثل "ألدوس بايج مايكر" (Aldus PageMaker) والتي حوت أيضاً على نسخ من نص لوريم إيبسوم.`},
];

const packsMiddle: PackMiddle[] = [
    { ListRight: [
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
    ], ListLeft: [
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
        "> لوريم إيبسوم(Lorem Ipsum) هو ببساطة نص شكلي",
    ]},
];

const packsInfo: PackInfo[] = [
    {   title1:"تطبيقات",
        coloredTitle: "وبرامج",
        desc1: "لوريم إيبسوم هو ببساطة نص شكلي بمعنى أن الغاية هي الشكل وليس المحتوى ويُستخدم في صناعات المطابع ودور النشر. كان لوريم إيبسوم ولايزال المعيار للنص الشكلي منذ القرن الخامس عشر عندما قامت مطبعة مجهولة برص مجموعة من الأحرف بشكل عشوائي أخذتها من نص، لتكوّن كتيّب بمثابة دليل أو مرجع شكلي لهذه الأحرف.",
        sub1: `خمسة قرون من الزمن لم تقضي على هذا النص، بل انه حتى صار مستخدماً وبشكله الأصلي في الطباعة والتنضيد الإلكتروني. انتشر بشكل كبير في ستينيّات هذا القرن مع إصدار رقائق "ليتراسيت"`,
        checks1: [
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
        ],
        title2: "باقات",
        desc2: "",
        checks2: [
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
            "هناك حقيقة مثبتة منذ زمن طويل",
        ],
    }
];

const Packs = ({}) => {
    return(
        <>
        <div dir="rtl" className="w-full ">
            <div className="bg-gray-200 pt-5">
                <div className="w-[90%] mx-auto">
                    <img src={packsIntro[0].Img} alt="" className="w-full"/>
                    <p className="text-justify px-3 py-3 text-[#777777]">{packsIntro[0].Desc}</p>
                </div>
                <div
                dir="rtl"
                className="w-full h-auto flex items-center justify-center bg-cover mt-2 relative py-10"
                style={{ backgroundImage: `url(${Bg})` }}
                >
                <div className="w-[90%] flex flex-col md:flex-row justify-between font-bold">

                    {/* Right List */}
                    <div className="flex flex-col gap-2 text-right md:pt-5">
                    {packsMiddle[0].ListRight.map((li, i) => (
                        <span key={i} className="hover:text-[#FD5D14] cursor-pointer">{li}</span>
                    ))}
                    </div>

                    {/* Left List */}
                    <div className="flex flex-col gap-2 text-right md:pt-5 mt-4 md:mt-0">
                    {packsMiddle[0].ListLeft.map((li, i) => (
                        <span key={i} className="hover:text-[#FD5D14] cursor-pointer">{li}</span>
                    ))}
                    </div>

                </div>
                </div>

            </div>

            <div className="w-[90%] mx-auto">
                <div>
                    <div className="flex font-bold text-[48px] gap-2 py-2"><h2>{packsInfo[0].title1}</h2><span className="text-[#FD5D14]">{packsInfo[0].coloredTitle}</span></div>
                    <h5 className="text-[#777777] text-[20px] font-bold py-2 text-justify">{packsInfo[0].desc1}</h5>
                    <p className="text-[#777777] text-[16px] py-2 text-justify">{packsInfo[0].sub1}</p>
                    {packsInfo[0].checks1 && packsInfo[0].checks1.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 py-2">
                            {packsInfo[0].checks1.map((check, i) => (
                            <div key={i} className="flex items-center gap-2 text-[16px] font-bold text-[#777777]">
                                <FaCheck strokeWidth={12} className="text-[#FD5D14]"/>
                                <span>{check}</span>
                            </div>
                            ))}
                        </div>
                    )}
                </div>
                <div className="mt-5">
                    <div className="flex font-bold text-[48px] gap-2 py-2 items-center justify-center text-[#FD5D14]"><h2>{packsInfo[0].title2}</h2></div>
                    {/* {packsInfo[0].checks2 && packsInfo[0].checks2.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 ">
                            {packsInfo[0].checks2.map((check, i) => (
                            <div key={i} className="flex items-center gap-2 text-[16px] font-bold text-[#777777]">
                                <FaCheck strokeWidth={12} className="text-[#FD5D14]"/>
                                <span>{check}</span>
                            </div>
                            ))}
                        </div>
                    )} */}
                    <PackageCards 
                        items={[
                            {title:"بداية", desc:"باقة للمشاريع الصغيرة", price:"200", features:[
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                            ], UpgradeBtn:"اتصل بنا"},
                                                        {title:"بداية", desc:"باقة للمشاريع الصغيرة", price:"200", features:[
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                            ], UpgradeBtn:"اتصل بنا"},
                                                        {title:"بداية", desc:"باقة للمشاريع الصغيرة", price:"200", features:[
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                                "مميزات عديدة يمكنك الحصول عليها عبر تجاري",
                            ], UpgradeBtn:"اتصل بنا"},
                        ]}
                    />
                </div>
            </div>
        </div>
        </>
    )
}

export default Packs;