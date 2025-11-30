import { Header, AppsCards } from "../Components";
import { ApplicationsImages } from "../assets/Images/index";
import Bg from '../assets/Images/Carousel-3.jpg';

// ------------------------
// Static card data outside component
// ------------------------
export const applicationsData = [
  { id: "operation-stations", image: ApplicationsImages["Operation.png"], CardTitle: "محطات التشغيل", button1: "المزيد" },
  { id: "receive-orders", image: ApplicationsImages["customer-service-concept.png"], CardTitle: "تلقي الطلبات", button1: "المزيد" },
  { id: "pos-system", image: ApplicationsImages["POS-Illustration.png"], CardTitle: "نقاط البيع", button1: "المزيد" },
  { id: "branch-management", image: ApplicationsImages["Central.png"], CardTitle: "إدارة للفرع", button1: "المزيد" },
  { id: "offers-magazine", image: ApplicationsImages["Magazine.png"], CardTitle: "مجلة العروض", button1: "المزيد" },
  { id: "menu-app", image: ApplicationsImages["Order-food-bro.png"], CardTitle: "المنيو", button1: "المزيد" },
  { id: "branch-manager", image: ApplicationsImages["Supermarket-workers-cuate.png"], CardTitle: "مدير الفرع", button1: "المزيد" },
  { id: "orders-tracking", image: ApplicationsImages["sales-consulting.png"], CardTitle: "متابعة الطلبات", button1: "المزيد" },
  { id: "price-scanner", image: ApplicationsImages["Consumer-Using-Price-Checker.png"], CardTitle: "قارئ الأسعار", button1: "المزيد" },
  { id: "delivery-app", image: ApplicationsImages["Order-food-pana.png"], CardTitle: "توصيل الطلبات", button1: "المزيد" },
  { id: "stock-inventory", image: ApplicationsImages["Upgrade-cuate.png"], CardTitle: "جرد المخزون", button1: "المزيد" },
  { id: "owner-app", image: ApplicationsImages["Software-engineer-pana.png"], CardTitle: "تطبيق المالك", button1: "المزيد" },
  { id: "queue-system", image: ApplicationsImages["Queue-bro.png"], CardTitle: "ادوار الانتظار", button1: "المزيد" },
  { id: "delivery-agent", image: ApplicationsImages["Take-Away-pana.png"], CardTitle: "مندوب التوصيل", button1: "المزيد" },
  { id: "e-invoice", image: ApplicationsImages["Payment-Information-cuate.png"], CardTitle: "الفاتورة الإلكتروني", button1: "المزيد" },
  { id: "e-receipt", image: ApplicationsImages["receipt-concept.png"], CardTitle: "الإيصال الإلكتروني", button1: "المزيد" },
  { id: "call-center", image: ApplicationsImages["customer-service-concept.png"], CardTitle: "مركز الاتصال", button1: "المزيد" },
  { id: "headquarters", image: ApplicationsImages["process-optimization.png"], CardTitle: "المركز الرئيسي", button1: "المزيد" },
  { id: "customer-app", image: ApplicationsImages["scanning-products-supermarket.png"], CardTitle: "العميل", button1: "المزيد" },
  { id: "loyalty-points", image: ApplicationsImages["brand-loyalty-pana.png"], CardTitle: "نقاط الولاء", button1: "المزيد" },
  { id: "self-service", image: ApplicationsImages["Payment-Services.png"], CardTitle: "الخدمة الذاتيه", button1: "المزيد" },
  { id: "distribution-agent", image: ApplicationsImages["Distribution-Representative-1.png"], CardTitle: "مندوب التوزيع", button1: "المزيد" },
  { id: "evaluation-survey", image: ApplicationsImages["EvaluationandSurvey.png"], CardTitle: "التقييم والاستبيان", button1: "المزيد" },
  { id: "appointments-booking", image: ApplicationsImages["Booking-1.png"], CardTitle: "حجز المواعيد", button1: "المزيد" },
  { id: "agents-technicians", image: ApplicationsImages["Sales-representatives.png"], CardTitle: "المناديب و الفنيين", button1: "المزيد" },
  { id: "customer-orders", image: ApplicationsImages["In-no-time-pana.png"], CardTitle: "طلبيات العميل", button1: "المزيد" },
  { id: "display-screens", image: ApplicationsImages["Cyber-Monday-bro.png"], CardTitle: "شاشات العرض", button1: "المزيد" },
  { id: "display-screens-2", image: ApplicationsImages["Product-hunt-cuate.png"], CardTitle: "شاشات العرض", button1: "المزيد" },
  { id: "operation-commands", image: ApplicationsImages["Operating-commands.png"], CardTitle: "اوامر التشغيل", button1: "المزيد" },
  { id: "payment-methods", image: ApplicationsImages["Payment-Method-1.png"], CardTitle: "طرق السداد", button1: "المزيد" },
  { id: "offers-discounts", image: ApplicationsImages["Managing-Offers.png"], CardTitle: "عروض وتخفيضات", button1: "المزيد" },
  { id: "wholesale", image: ApplicationsImages["wholsale-1.png"], CardTitle: "بيع الجملة والاجل", button1: "المزيد" },
  { id: "payroll-employees", image: ApplicationsImages["Payroll-Affairs.png"], CardTitle: "العاملين والمرتبات", button1: "المزيد" },
  { id: "seasons-management", image: ApplicationsImages["Seasons-Management-2.png"], CardTitle: "إدارة المواسم", button1: "المزيد" },
  { id: "storage-space", image: ApplicationsImages["Storage-Spaces.png"], CardTitle: "المساحه التخزينيه", button1: "المزيد" },
  { id: "delivery-areas", image: ApplicationsImages["Areas-and-delivery.png"], CardTitle: "المناطق و الدليفري", button1: "المزيد" },
  { id: "administration-settings", image: ApplicationsImages["General-Administration-2.png"], CardTitle: "الإدارة و الاعدادات", button1: "المزيد" },
  { id: "odoo-sync", image: ApplicationsImages["Odoo-Sync.png"], CardTitle: "مزامنة أودو وغيرها", button1: "المزيد" },
  { id: "contract-terms", image: ApplicationsImages["Contact-Terms-1.png"], CardTitle: "بنود التعاقد", button1: "المزيد" },
  { id: "info-management", image: ApplicationsImages["Info-Management-1.png"], CardTitle: "البيانات المؤسسية", button1: "المزيد" },
];

// ------------------------
// Component
// ------------------------
function Applications() {
  return (
    <>
      <Header title="تطبيقات و خدمات" TitleColor="#ffffff" BgImg={Bg} />
      <AppsCards items={applicationsData} />
    </>
  );
}

export default Applications;
