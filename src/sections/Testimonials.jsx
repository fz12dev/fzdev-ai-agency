const testimonials = [
  {
    name: "Aarav Sharma",
    role: "Startup Founder",
    review:
      "FzDev transformed our idea into a stunning website. Fast delivery and excellent quality.",
  },
  {
    name: "Priya Patel",
    role: "Business Owner",
    review:
      "Professional design, smooth development, and great communication throughout the project.",
  },
  {
    name: "Rohan Mehta",
    role: "Marketing Director",
    review:
      "Our conversion rate improved significantly after launching the new website built by FzDev.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            What Clients Say About FzDev
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Real feedback from clients who trusted us to build high-quality digital experiences.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="p-8 rounded-3xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              <div className="text-3xl mb-6">⭐️⭐️⭐️⭐️⭐️</div>
              <p className="text-gray-300 leading-relaxed mb-6">
                “{item.review}”
              </p>
              <h3 className="text-xl font-semibold">{item.name}</h3>
              <p className="text-gray-400 text-sm mt-1">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;