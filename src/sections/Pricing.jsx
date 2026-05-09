const plans = [
  {
    name: "Starter",
    price: "$299",
    description: "Perfect for small businesses and landing pages.",
    features: [
      "1 Custom Landing Page",
      "Responsive Design",
      "Basic SEO",
      "3 Days Delivery",
    ],
  },
  {
    name: "Professional",
    price: "$799",
    description: "Best for startups and growing businesses.",
    features: [
      "Multi-Page Website",
      "Modern UI/UX",
      "Advanced SEO",
      "Performance Optimization",
      "7 Days Delivery",
    ],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "$1499",
    description: "Custom solutions for large-scale businesses.",
    features: [
      "Unlimited Pages",
      "Custom Integrations",
      "Priority Support",
      "Deployment & Maintenance",
    ],
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-purple-400 font-medium mb-3">Pricing</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Simple and Transparent Pricing
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            Choose a package that fits your business goals and budget.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`p-8 rounded-3xl border transition ${
                plan.featured
                  ? "border-purple-500 bg-purple-500/10"
                  : "border-white/10 bg-white/5"
              }`}
            >
              {plan.featured && (
                <div className="inline-block px-3 py-1 mb-6 rounded-full bg-purple-600 text-sm font-medium">
                  Most Popular
                </div>
              )}

              <h3 className="text-2xl font-semibold">{plan.name}</h3>
              <p className="text-4xl font-bold mt-4">{plan.price}</p>
              <p className="text-gray-400 mt-3">{plan.description}</p>

              <ul className="mt-6 space-y-3 text-gray-300">
                {plan.features.map((feature, i) => (
                  <li key={i}>✓ {feature}</li>
                ))}
              </ul>

              <button className="w-full mt-8 py-3 rounded-full bg-purple-600 hover:bg-purple-700 transition font-semibold">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pricing;