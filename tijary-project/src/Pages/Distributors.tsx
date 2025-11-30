import { Form, ContactInfo } from "../Components";

// ------------------------
// Form options outside the component
// ------------------------
export const distributorsOptions = [
  "احتاج عرض",
  "برجاء الاتصال",
  "اسعلام",
];

// ------------------------
// Component
// ------------------------
function Distributors() {
  return (
    <>
      <Form
        title=" نموذج "
        coloredTitle=" الى الموزعين "
        desc="نرحب بانضمامكم إلى شبكة الموزعين المعتمدين لدينا. من خلال تعبئة هذا النموذج، يمكنك التواصل معنا للحصول على تفاصيل التعاون التجاري، العروض الحصرية، والدعم التسويقي الذي نقدمه لموزعينا في مختلف المناطق. فريقنا سيتواصل معك في أقرب وقت ممكن بعد استلام بياناتك."
        options={distributorsOptions}
      />
      <ContactInfo />
    </>
  );
}

export default Distributors;
