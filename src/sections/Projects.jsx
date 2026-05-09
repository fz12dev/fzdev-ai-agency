import { img } from "framer-motion/client";

const projects = [
  {
    img :"https://cdn.dribbble.com/userupload/47417731/file/211f81ce2c9f313f5839cc37a758d9a5.png?resize=752x&vertical=center",
    title: "AI SaaS Dashboard",
    category: "Web Application",
    description:
      "A modern analytics dashboard with charts, authentication, and responsive design.",
  },
  {
    img :"https://browntape.com/wp-content/uploads/2022/06/instamojo-online-store-builder.png",
    title: "Ecommerce Platform",
    category: "Online Store",
    description:
      "A sleek shopping experience with product filtering, cart, and checkout UI.",
  },
  {
    img :"https://i.pinimg.com/736x/6f/b5/36/6fb536ff05fad092b14091c575a01525.jpg",
    title: "Agency Landing Page",
    category: "Marketing Website",
    description:
      "High-converting landing page with animations and strong call-to-actions.",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          {/* <p className="text-purple-400 font-medium mb-3">Featured Work</p> */}
          <h2 className="text-4xl md:text-5xl font-bold">
            Projects We’re Proud Of
          </h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            A selection of high-quality digital products crafted with attention
            to detail and performance.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="rounded-3xl overflow-hidden border border-white/10 bg-white/5 hover:bg-white/10 transition"
            >
              {/* Placeholder Image */}
              <div className="h-52 bg-linear-to-br from-purple-600/30 to-pink-500/20 flex items-center justify-center text-5xl">
               <img src={project.img} alt={project.name} className="h-52 w-full bg-cover" />
              </div>

              {/* Content */}
              <div className="p-8">
                <p className="text-purple-400 text-sm mb-2">
                  {project.category}
                </p>
                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {project.description}
                </p>

                <button className="mt-6 text-white font-medium hover:text-purple-400 transition">
                  View Project →
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;