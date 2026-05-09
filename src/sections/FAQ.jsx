const faqs = [
  {
    question: "How long does it take to build a website?",
    answer:
      "Most projects are completed within 3 to 14 days depending on complexity and requirements.",
  },
  {
    question: "Do you provide responsive design?",
    answer:
      "Yes, every website we build is fully responsive and optimized for all devices.",
  },
  {
    question: "Can you redesign my existing website?",
    answer:
      "Absolutely. We can modernize and optimize your current website for better performance and conversions.",
  },
  {
    question: "Do you offer ongoing support?",
    answer:
      "Yes, we provide deployment, maintenance, and long-term technical support.",
  },
];

const FAQ = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-3">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-gray-400">
            Everything you need to know before starting your project with FzDev.
          </p>
        </div>

        {/* FAQ Items */}
        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border border-white/10 bg-white/5"
            >
              <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
              <p className="text-gray-400 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;