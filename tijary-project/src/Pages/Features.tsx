import Header from "../Components/Header";
import FeaturesCards from "../Components/FeaturesCards";
import { FeaturesImages } from "../assets/Images";

// --- DATA OUTSIDE FUNCTION ---
const featuresData = [
  { image: FeaturesImages["Corporate.jpg"], CardTitle: "هوية المؤسسة", popupImages: [FeaturesImages["PopUp/Corporate-identity.png"]] },
  { image: FeaturesImages["3243130.jpg"], CardTitle: "لوحة البيانات", popupImages: [FeaturesImages["PopUp/Control-Panel.png"]] },
  { image: FeaturesImages["6435775.jpg"], CardTitle: "تعدد اللغات", popupImages: [FeaturesImages["PopUp/Languages.png"]] },
  { image: FeaturesImages["7494976.jpg"], CardTitle: "التجاوب", popupImages: [FeaturesImages["PopUp/Responsive.png"]] },
  { image: FeaturesImages["Notification.jpg"], CardTitle: "تنبيهات", popupImages: [FeaturesImages["PopUp/Notification-1.png"]] },
  { image: FeaturesImages["archive-papert.jpg"], CardTitle: "ارشيف مستندات", popupImages: [FeaturesImages["PopUp/Archive.png"]] },
  { image: FeaturesImages["Paper-Approval.jpg"], CardTitle: "اعتماد", popupImages: [FeaturesImages["PopUp/credence.png"]] },
  { image: FeaturesImages["Search.jpg"], CardTitle: "بحث وفلتر", popupImages: [FeaturesImages["PopUp/Search.png"]] },
  { image: FeaturesImages["Payment-Method.jpg"], CardTitle: "طرق سداد متعدده", popupImages: [FeaturesImages["PopUp/Payment-Method-Integration.png"]] },
  { image: FeaturesImages["Combined-procedures.jpg"], CardTitle: "اجراءات مجمعة", popupImages: [FeaturesImages["PopUp/Combined-procedures.png"]] },
  { image: FeaturesImages["Electronic-payment.jpg"], CardTitle: "السداد الالكتروني", popupImages: [FeaturesImages["PopUp/Electronic-payment.png"]] },
  { image: FeaturesImages["Easy-to-use.jpg"], CardTitle: "سهولة الاستخدام", popupImages: [FeaturesImages["PopUp/Easy.png"]] },
  { image: FeaturesImages["Database-backup.jpg"], CardTitle: "النسخ الاحتياطي لقواعد البيانات", popupImages: [FeaturesImages["PopUp/Database-backup.png"]] },
  { image: FeaturesImages["Monitoringlog.jpg"], CardTitle: "سجل المراقبة", popupImages: [FeaturesImages["PopUp/Monitoring-log.png"]] },
  { image: FeaturesImages["Automatic-actions.jpg"], CardTitle: "اجراءات تلقائية", popupImages: [FeaturesImages["PopUp/Automatic-actions.png"]] },
  { image: FeaturesImages["Database-Archive.jpg"], CardTitle: "ارشفة قواعد بيانات", popupImages: [FeaturesImages["PopUp/Database-Archive.png"]] },
  { image: FeaturesImages["User-Followup.jpg"], CardTitle: "متابعة المستخدمين", popupImages: [FeaturesImages["PopUp/Followup.png"]] },
  { image: FeaturesImages["Export-Data.jpg"], CardTitle: "تصدير البيانات", popupImages: [FeaturesImages["PopUp/Export-Data.png"]] },
  { image: FeaturesImages["Import-data.jpg"], CardTitle: "استيراد البيانات", popupImages: [FeaturesImages["PopUp/Import-data.png"]] },
  { image: FeaturesImages["Data-recovery.jpg"], CardTitle: "استرجاع البيانات", popupImages: [FeaturesImages["PopUp/Data-recovery.png"]] },
  { image: FeaturesImages["Confidentiality.jpg"], CardTitle: "مستويات السرية", popupImages: [FeaturesImages["PopUp/Confidentiality.png"]] },
  { image: FeaturesImages["Reports.jpg"], CardTitle: "تقارير", popupImages: [FeaturesImages["PopUp/Reports.png"]] },
  { image: FeaturesImages["Reminder-message.jpg"], CardTitle: "رسالة تذكير", popupImages: [FeaturesImages["PopUp/Reminder-message.png"]] },
  { image: FeaturesImages["User-Followup.jpg"], CardTitle: "تعيين واعاده تعيين", popupImages: [FeaturesImages["PopUp/Followup.png"]] },
  { image: FeaturesImages["Autocomplete.jpg"], CardTitle: "الاكمال التلقائي", popupImages: [FeaturesImages["PopUp/Autocomplete.png"]] },
  { image: FeaturesImages["Communication.jpg"], CardTitle: "ادوات تواصل", popupImages: [FeaturesImages["PopUp/Communication-tools.png"]] },
  { image: FeaturesImages["reference.jpg"], CardTitle: "صلاحية", popupImages: [FeaturesImages["reference.jpg"]] },
  { image: FeaturesImages["Key-board.jpg"], CardTitle: "مختصرات", popupImages: [FeaturesImages["PopUp/Abbreviations.png"]] },
  { image: FeaturesImages["Data-Management.jpg"], CardTitle: "ادارة البيانات", popupImages: [FeaturesImages["Data-Management.jpg"]] },
  { image: FeaturesImages["Fingerprint.jpg"], CardTitle: "الربط مع أجهزة البصمة", popupImages: [FeaturesImages["PopUp/fingerprint-integration.png"]] },
  { image: FeaturesImages["sms-integration.jpg"], CardTitle: "الربط مع الرسائل القصيرة", popupImages: [FeaturesImages["PopUp/SMS-Integration.png"]] },
  { image: FeaturesImages["social-media-integration.jpg"], CardTitle: "الربط مع شبكات التواصل", popupImages: [FeaturesImages["PopUp/social-media-integration.png"]] },
  { image: FeaturesImages["Payment-Method-In.jpg"], CardTitle: "الربط مع طرق السداد", popupImages: [FeaturesImages["PopUp/Payment-Method-Integration.png"]] },
  { image: FeaturesImages["whatsapp-integration.jpg"], CardTitle: "الربط مع الواتس اب", popupImages: [FeaturesImages["PopUp/whatsapp-integration.png"]] },
  { image: FeaturesImages["Tax-System.jpg"], CardTitle: "الربط مع منظومة الضرائب", popupImages: [FeaturesImages["PopUp/tax-system-integration.png"]] },
];

// --- COMPONENT ---
function Features() {
  return (
    <>
      <Header title="الخصائص العامة " TitleColor="#ffffff" BgImg={FeaturesImages["Carousel-3.jpg"]} />
      <FeaturesCards items={featuresData} />
    </>
  );
}

export default Features;
