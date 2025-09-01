const experiences = [
  {
    role: "Java Developer Intern",
    company: "Tech Solutions Inc.",
    period: "Jan 2024 - Jun 2024",
    desc: "Worked on backend systems using Java, Spring Boot, and REST APIs.",
  },
  {
    role: "ML Research Assistant",
    company: "University AI Lab",
    period: "Jul 2024 - Dec 2024",
    desc: "Assisted in developing ML models for natural language processing tasks.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-16 bg-green-50">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-10">Experience</h2>
      <div className="max-w-4xl mx-auto px-6 space-y-6">
        {experiences.map((exp) => (
          <div key={exp.role} className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-xl font-semibold text-green-700">{exp.role}</h3>
            <p className="text-gray-600">{exp.company} • {exp.period}</p>
            <p className="mt-2 text-gray-600">{exp.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
