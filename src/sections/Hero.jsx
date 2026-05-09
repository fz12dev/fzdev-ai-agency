import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen pt-24 flex items-center">
      <div className="max-w-7xl mx-auto px-6 text-center">
        
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-block px-4 py-2 mb-6 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-400 text-sm"
        >
          🚀 AI-Powered Web Solutions
        </motion.div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold leading-tight"
        >
          Build Smarter with{" "}
          <span className="bg-linear-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            FzDev
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-gray-400 leading-relaxed"
        >
          We design and develop modern, high-performing websites powered by AI
          to help startups and businesses grow faster.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button className="px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 transition font-semibold">
            Start Your Project
          </button>

          <button className="px-8 py-4 rounded-full border border-white/20 hover:bg-white/5 transition font-semibold">
            View Our Work
          </button>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto"
        >
          <div>
            <h3 className="text-3xl font-bold">50+</h3>
            <p className="text-gray-400 mt-2">Projects Delivered</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">100%</h3>
            <p className="text-gray-400 mt-2">Client Satisfaction</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold">24/7</h3>
            <p className="text-gray-400 mt-2">Support Available</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;