const skills = [
  { name: "Java", level: 90 },
  { name: "Spring Boot", level: 50 },
  { name: "Python", level: 60 },
  { name: "PostgreSQL", level: 75 },
  { name: "MySQL", level: 80 },
  { name: "Machine Learning", level: 85 },
  { name: "Docker", level: 25 },
  { name: "Git", level: 55 },
];

export default function Skills() {
  return (
    <section id="about" className="py-16 bg-green-50">
      <h2 className="text-3xl font-bold text-center text-green-800 mb-10">
        Core Technologies
      </h2>

      <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto px-6">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="bg-white p-6 rounded-2xl shadow-md text-center"
          >
            <h3 className="font-semibold text-green-700">{skill.name}</h3>
            <div className="w-full bg-green-100 rounded-full h-3 mt-4">
              <div
                className="bg-green-600 h-3 rounded-full"
                style={{ width: `${skill.level}%` }}
              ></div>
            </div>
            <p className="mt-2 text-sm text-gray-600">{skill.level}%</p>
          </div>
        ))}
      </div>
    </section>
  );
}
