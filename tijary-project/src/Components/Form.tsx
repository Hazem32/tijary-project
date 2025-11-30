import { Formik, Form, Field, ErrorMessage } from "formik";
import { FiMail } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import emailjs from "@emailjs/browser"
import * as yup from "yup";



type FormProbs = {
    title: string;
    coloredTitle: string;
    desc?: string;
    options: string[];
};

const initialValues = {
    name:"",
    phone:"",
    email:"",
    directory:"",
    addtionalInfo:"",
    details:"",
}



const validationSchema = yup.object().shape({
    name: yup.string().required("الاسم مطلوب"),
    phone: yup
    .string()
    .matches(/^01[0-9]{9}$/, "رقم الهاتف غير صحيح")
    .required("رقم الهاتف مطلوب"),
    email: yup.string().email("البريد الإلكتروني غير صحيح").required("البريد الإلكتروني مطلوب"),
    directory: yup.string().required("الجهة مطلوبة"),
    addtionalInfo: yup.string(),
    details: yup.string().required("تفاصيل الطلب مطلوبة"),
});

export default function TijaryForm({title, coloredTitle, options, desc}:FormProbs) {
    return (
        <>
        <div dir="rtl" className="w-full h-auto ">
            <div className="w-[98%] my-5 mx-auto bg-[#F5F5F5] shadow-2xl">
                <div className="w-[95%] mx-auto">
                <div className="flex items-center justify-center text-[30px] md:text-[48px] font-bold py-7 ">
                    <h2>{title}</h2>
                    <span className="text-[#FD5D14] pr-3">{""}{coloredTitle}</span>
                </div>
                <div className=" flex items-center justify-center text-center pb-5 text-[#777777]">
                    <p className="text-[16px] max-w-[700px] leading-loose">{desc}</p>
                </div>
                <Formik
                    initialValues={initialValues}
                    validationSchema={validationSchema}
                    onSubmit={(values, { resetForm }) => {
                        const templateParams = {
                        reservation_name: values.name,
                        reservation_mobile: values.phone,
                        reservation_email: values.email,
                        reservation_company: values.directory,
                        reservation_details: values.details,
                        };

                        emailjs
                        .send(
                            "service_t74bpgu", 
                            "template_qk9vj14", 
                            templateParams,
                            "CfuTDQOXCIaDddgnK" 
                        )
                        .then(() => {
                            alert("✅ تم إرسال النموذج بنجاح");
                            resetForm();
                        })
                        .catch((error) => {
                            alert("❌ حدث خطأ: " + JSON.stringify(error));
                        });
                    }}
                >
                    {({ values }) => (
                    <Form className="grid grid-cols-1 md:grid-cols-2 gap-2 pb-5">
                        <div>
                        <Field name="name" placeholder="اسم" className="w-full border border-[#F5F5F5] bg-white p-3.5 focus:border-4 focus:border-[#e59b79] focus:outline-none"/>
                        <ErrorMessage name="name" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                        <Field name="phone" placeholder="موبايل" className="w-full border border-[#F5F5F5] bg-white p-3.5 focus:border-4 focus:border-[#e59b79] focus:outline-none"/>
                        <ErrorMessage name="phone" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                        <Field name="email" placeholder="ايميل" className="w-full border border-[#F5F5F5] bg-white p-3.5 focus:border-4 focus:border-[#e59b79] focus:outline-none"/>
                        <ErrorMessage name="email" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div>
                        <Field name="directory" placeholder="جهة" className="w-full border border-[#F5F5F5] bg-white p-3.5 focus:border-4 focus:border-[#e59b79] focus:outline-none"/>
                        <ErrorMessage name="directory" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className="relative">
                        <Field
                            as="select"
                            name="subject"
                            className="w-full border border-[#F5F5F5] bg-white p-3.5 
                                    focus:border-4 focus:border-[#e59b79] focus:outline-none
                                    text-[#777777] appearance-none"
                        >
                            <option value="" hidden>
                            موضوع
                            </option>
                            <option value="عرض">{options[0]}</option>
                            <option value="اتصال">{options[1]}</option>
                            <option value="استعلام">{options[2]}</option>
                        </Field>
                        <span className="absolute inset-y-0 left-2 flex items-center pointer-events-none text-[#777777]">
                            ▼
                        </span>
                        </div>
                        <div>
                        <Field name="addtionalInfo" placeholder="بيانات اتصال اضافية" className="w-full border border-[#F5F5F5] bg-white p-3.5 focus:border-4 focus:border-[#e59b79] focus:outline-none"/>
                        <ErrorMessage name="addtionalInfo" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className="md:col-span-2">
                        <Field as="textarea" name="details" placeholder="تفاصيل " className="w-full border border-[#F5F5F5] bg-white p-3.5 h-32 focus:border-4 focus:border-[#e59b79] focus:outline-none "/>
                        <ErrorMessage name="details" component="div" className="text-red-500 text-sm" />
                        </div>
                        <div className="md:col-span-2 flex flex-col md:flex-row gap-2 mt-5 pb-5">
                        
                        <button
                        type="submit"
                        className="w-full bg-[#FD5D14] text-white py-2 text-[16px] font-bold cursor-pointer flex justify-center items-center gap-3 relative group overflow-hidden transition-all duration-500"
                        >
                        <FiMail className="text-2xl z-10" />
                        <span className="relative z-10 group-hover:text-[#198754]">ارسل رسالة</span>
                        <span className="absolute bottom-0 left-1/2 w-0 h-1 bg-[#198754] transition-all duration-500 group-hover:w-[80%] group-hover:left-[10%]"></span>
                        </button>


                        <button
                                    type="button"
                                    onClick={() => {
                                    const text = `
                            الاسم: ${values.name}
                            الموبايل: ${values.phone}
                            البريد: ${values.email}
                            الجهة: ${values.directory}
                            تفاصيل: ${values.details}
                                    `;  

                                    window.open(
                                        `https://wa.me/201150055525?text=${encodeURIComponent(text)}`,
                                        "_blank"
                                    );
                                    }}
                                    className="w-full bg-[#29a71a] text-white py-2 text-[16px] font-bold flex justify-center items-center gap-3 group relative overflow-hidden"
                                >
                                    <FaWhatsapp className="text-2xl z-10" />
                                    <span className="relative z-10 group-hover:text-[#FD5D14]">
                                    ارسل واتس اب
                                    </span>
                                </button>
                        </div>
                    </Form>
                    )}
                </Formik>
                </div>
            </div>
        </div>
        </>
    );
}