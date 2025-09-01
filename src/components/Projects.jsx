const projects = [
  {
    title: "E-commerce Backend",
    desc: "Developed a scalable backend system using Java Spring Boot and PostgreSQL.",
    link: "https://github.com/yourusername/ecommerce-backend",
  },
  {
    title: "ML Stock Predictor",
    desc: "Built a machine learning model to predict stock prices using Python and Scikit-learn.",
    link: "https://github.com/yourusername/ml-stock-predictor",
  },
  {
    title: "Portfolio Website",
    desc: "This personal portfolio built with React, Vite, and Tailwind CSS.",
    link: "https://yourportfolio.vercel.app",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 bg-gradient-to-b from-green-50 to-green-100">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-10">Projects</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
        {projects.map((p) => (
          <div key={p.title} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition">
            <h3 className="text-xl font-semibold text-green-700">{p.title}</h3>
            <p className="mt-2 text-gray-600">{p.desc}</p>
            <a href={p.link} target="_blank" rel="noreferrer" className="inline-block mt-4 text-green-600 font-medium hover:underline">
              View Project →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
