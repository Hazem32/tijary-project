import { Header, ActivityCards } from "../Components";
import { ActivitiesImages } from "../assets/Images/index";
import Bg from '../assets/Images/Carousel-3.jpg';

// ------------------------
// Static data outside component
// ------------------------
export const activitiesData = [
  { image: ActivitiesImages["barber-Shop.png"], icon: ActivitiesImages["barber.png"], iconTitle:"صالونات الحلاقة والتجميل", button1:"المزيد", button2:"الباقات", link:"/Packages" },
  { image: ActivitiesImages["Supermarket.png"], icon: ActivitiesImages["store.png"], iconTitle:"إدارة السوبر ماركت", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Res-Man.png"], icon: ActivitiesImages["restaurant.png"], iconTitle:"إدارة المطاعم و الكافيهات", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Online-bro.png"], icon: ActivitiesImages["advertising.png"], iconTitle:"صفحات البيع أون لاين", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Food-Concept.png"], icon: ActivitiesImages["advertising.png"], iconTitle:"المواد الغذائية و الجملة", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Fashion-Shop.png"], icon: ActivitiesImages["wholesaler.png"], iconTitle:"منافذ بيع المؤسسات", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["fashion-1.png"], icon: ActivitiesImages["fashion.png"], iconTitle:"فاشون و إكسسوارات", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["paint-Shop.png"], icon: ActivitiesImages["painting.png"], iconTitle:"دهانات و ديكور", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Create-bro.png"], icon: ActivitiesImages["hand-tool.png"], iconTitle:"عدد ومستلزمات بناء", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Processing-bro.png"], icon: ActivitiesImages["repair-tool.png"], iconTitle:"قطع غيار", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["school-icons.png"], icon: ActivitiesImages["stationery.png"], iconTitle:"المكتبات", button1:"المزيد", button2:"الباقات" },
  { image: ActivitiesImages["Food-Hub.png"], icon: ActivitiesImages["stand.png"], iconTitle:"عربات الوجبات السريعه", button1:"المزيد", button2:"الباقات" },
];

// ------------------------
// Component
// ------------------------
function Activities() {
  return (
    <>
      <Header title="أنظمة و أنشطة" TitleColor="#ffffff" BgImg={Bg} />

      <ActivityCards items={activitiesData} />
    </>
  );
}

export default Activities;
