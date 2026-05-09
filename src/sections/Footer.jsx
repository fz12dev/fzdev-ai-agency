const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-8 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        
        <h3 className="text-2xl font-bold">
          <span className="text-white">Fz</span>
          <span className="text-purple-500">Dev</span>
        </h3>

        <p className="text-gray-400 text-sm text-center">
          © 2026 FzDev. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;