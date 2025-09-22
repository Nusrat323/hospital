import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "What services does Afroza Begum General Hospital offer?",
    answer: "We provide comprehensive healthcare including cardiology, neurology, pediatrics, radiology, laboratory, surgery, emergency care, and outpatient services.",
  },
  {
    question: "Do you have 24/7 emergency services?",
    answer: "Yes, our hospital offers round-the-clock emergency services with highly skilled staff and advanced medical equipment.",
  },
  {
    question: "How can I make an appointment?",
    answer: "You can contact us via phone or email, or visit the hospital in person to schedule an appointment with the desired department.",
  },
  
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-extrabold text-red-600 text-center mb-16">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <button
                className="flex justify-between items-center w-full px-6 py-4 text-left text-lg md:text-xl font-semibold text-red-600 focus:outline-none"
                onClick={() => toggle(index)}
              >
                {faq.question}
                {openIndex === index ? (
                  <FaChevronUp className="text-gray-600" />
                ) : (
                  <FaChevronDown className="text-gray-600" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-gray-700">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
