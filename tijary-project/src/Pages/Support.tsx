import Form from "../Components/Form";
import ContactInfo from "../Components/ContactInfo";
import Faq from "../Components/Faq";

function support() {
    return(
        <>
        <Form title="طلب دعم" coloredTitle="فني" options={[
            "مشكلة تقنية",
            "استفسار عن منتج",
            "طلب صيانة",
        ]}/>    
        <ContactInfo/>
        <Faq/>
        </>
    );
}

export default support;