const Contact = () => {
  return (
    <section id="contact" className="py-24 px-6">
      <div className="max-w-4xl mx-auto text-center">
        
        {/* Heading */}
        <p className="text-purple-400 font-medium mb-3">Contact</p>
        <h2 className="text-4xl md:text-5xl font-bold">
          Let’s Build Something Amazing
        </h2>
        <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
          Ready to launch your next project? Get in touch with FzDev and let’s
          turn your ideas into a high-performing digital experience.
        </p>

        {/* Contact Card */}
        <div className="mt-12 p-10 rounded-3xl border border-white/10 bg-white/5">
          <p className="text-gray-300 text-lg">
            mfaiz06123@gmail.com
          </p>
          <p className="text-gray-400 mt-4">
            Available for freelance projects, startup collaborations, and
            long-term partnerships.
          </p>

          <button className="mt-8 px-8 py-4 rounded-full bg-purple-600 hover:bg-purple-700 transition font-semibold">
            Start Your Project
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;