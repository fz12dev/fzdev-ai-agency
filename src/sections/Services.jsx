import FadeIn from "../components/FadeIn";
const services = [
  {
    title: "AI Website Development",
    description:
      "Modern websites built faster with the power of AI and clean development practices.",
    icon: "🤖",
  },
  {
    title: "UI/UX Design",
    description:
      "Beautiful and user-friendly interfaces that convert visitors into customers.",
    icon: "🎨",
  },
  {
    title: "React Development",
    description:
      "Fast and scalable frontend applications using React and Tailwind CSS.",
    icon: "⚛️",
  },
  {
    title: "Performance Optimization",
    description:
      "Optimized websites for speed, responsiveness, and better user experience.",
    icon: "⚡",
  },
  {
    title: "SEO Optimization",
    description:
      "Improve search visibility and reach more customers organically.",
    icon: "📈",
  },
  {
    title: "Deployment & Support",
    description:
      "Seamless deployment and ongoing maintenance for your projects.",
    icon: "🚀",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        < FadeIn>
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-3">Our Services</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            What We Can Build for You
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            From stunning designs to high-performance development, FzDev helps
            businesses launch faster and grow smarter.
          </p>
        </div>
        

        {/* Service Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-4">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Services;