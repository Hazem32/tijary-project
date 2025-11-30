import { TijaryForm, ContactInfo } from "../Components";

// ------------------------
// Form options outside the component
// ------------------------
export const contactOptions = [
  "احتاج عرض",
  "برجاء الاتصال",
  "اسعلام",
];

// ------------------------
// Component
// ------------------------
function ContactUs() {
  return (
    <>
      <TijaryForm title=" نموذج " coloredTitle=" الاتصال " options={contactOptions} />
      <ContactInfo />
    </>
  );
}

export default ContactUs;
