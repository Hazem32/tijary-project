import Form from "../Components/Form";
import ContactInfo from "../Components/ContactInfo";

function Team () {
 return(
    <>
    <Form title=" نموذج " coloredTitle=" الانضمام لفريق العمل " desc="هل تمتلك الشغف والطموح للانضمام إلى فريق عملنا؟ نحن نبحث دائمًا عن الكفاءات المتميزة التي تسعى للتطور والإبداع في بيئة عمل احترافية. من خلال هذا النموذج يمكنك تقديم بياناتك للتواصل معك عند توفر فرص تناسب مؤهلاتك وخبراتك." options={[
        "احتاج عرض",
        "برجاء الاتصال",
        "اسعلام",
    ]}/>
    <ContactInfo/>
    </>
 )   
}

export default Team;