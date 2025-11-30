import { Carousel, AboutHome, Acts } from "../Components";
import { HomeImages } from "../assets/Images/index";

// ------------------------
// Static data outside component
// ------------------------

// Carousel
export const carouselImages = [
  HomeImages["Slider-1.jpg"],
  HomeImages["Slider-2.jpg"],
];

// AboutHome
export const aboutHomeData = [
  {
    description1:
      "نظام متكامل لإدارة محلات وفروع البيع سواء كانت وحيدة الفرع او متعددة الفروع، يحتوي على جميع العمليات المطلوبة للتشغيل والإدارة الناجحة كما يقوم برفع كفاءة العاملين من خلال تطبيقات سهلة الاستخدام وواضحة النتائج",
    image: HomeImages["Managing-Stores-1.png"],
    subtitle1:
      "يخدم مختلف الأنشطة التجارية والخدمية بما في ذلك محلات البيع بالتجزئة ومنافذ التوزيع والمطاعم والكافيهات والازياء والملابس والأجهزة الكهربائية والمنزلية وقطع الغيار وما يماثلها وغيرها. لأول مرة يحصل المحل ومستخدميه على فوائد إضافية جديدة نتيجة تطوير تطبيقات ذكية وأفكار مبتكرة لتحقيق نقل نوعية في المبيعات والأرباح وتوفير الجهد والتكلفة",
    checks: [
      "دعم دور مدير الفرع وعمليات إدارة الفرع",
      "إدارة العملاء والموردين والأصناف",
      "إدارة تلقي وتوصيل الطلبات",
      "الإدارة المركزية للفروع",
      "إدارة المشتريات والاستلامات",
      "إدارة الإعدادات والتخصيص والتقارير",
    ],
    subtitle2:
      "يقوم تشغيل تجاري على أجهزة الحاسبات المتوسطة بالرغم من أنه تم تطوير إصدارات لاستخدامها على أجهزة المحمول والآيباد والريجسترات، مما يوفر سرعة وأداء متميز بالإضافة الى العديد من المميزات الأخرى.",
  },
];

// Acts - أنظمة وأنشطة
export const actsSystemsData = {
  title: "أنظمة وأنشطة",
  moreCardImage: HomeImages["All-Systems.png"],
  moreCardLink: "/activities",
  items: [
    {
      image: HomeImages["Res-Man.png"],
      icon: HomeImages["restaurant.png"],
      iconTitle: "إدارة المطاعم و الكافيهات",
      button1: "المزيد",
      button2: "الباقات",
    },
    {
      image: HomeImages["Supermarket.png"],
      icon: HomeImages["store.png"],
      iconTitle: "إدارة السوبر ماركت",
      button1: "المزيد",
      button2: "الباقات",
    },
    {
      image: HomeImages["Fashion-Shop.png"],
      icon: HomeImages["fashion.png"],
      iconTitle: "فاشون و إكسسوارات",
      button1: "المزيد",
      button2: "الباقات",
    },
  ],
};

// Acts - تطبيقات و خدمات
export const actsAppsData = {
  title: "تطبيقات و خدمات",
  moreCardImage: HomeImages["All-Progames.png"],
  moreCardLink: "/apps",
  items: [
    {
      image: HomeImages["Central.png"],
      icon: HomeImages["resource-allocation.png"],
      iconTitle: "إدارة للفرع",
      button1: "المزيد",
    },
    {
      image: HomeImages["POS-Illustration.png"],
      icon: HomeImages["application.png"],
      iconTitle: "نقاط البيع",
      button1: "المزيد",
    },
    {
      image: HomeImages["customer-service-concept.png"],
      icon: HomeImages["order.png"],
      iconTitle: "تلقي الطلبات",
      button1: "المزيد",
    },
  ],
};

// ------------------------
// Component
// ------------------------
function Home() {
  return (
    <>
      <Carousel images={carouselImages} />

      <AboutHome items={aboutHomeData} title="نظرة عامة على" />

      <Acts
        title={actsSystemsData.title}
        moreCardImage={actsSystemsData.moreCardImage}
        moreCardLink={actsSystemsData.moreCardLink}
        items={actsSystemsData.items}
      />

      <Acts
        title={actsAppsData.title}
        moreCardImage={actsAppsData.moreCardImage}
        moreCardLink={actsAppsData.moreCardLink}
        items={actsAppsData.items}
      />
    </>
  );
}

export default Home;
