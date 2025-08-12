import React from "react";

const Skills = () => {
  const skillData = [
    {
      title: "Frontend",
      skills: [
        "HTML, CSS, JS (strong basic knowledge)",
        "React.js, Next.js (App/Pages Router)",
        "Tailwind CSS (Utility-first responsive design)",
        "TypeScript for type-safe scalable apps",
      ],
    },
    {
      title: "Backend",
      skills: [
        "Node.js with Express for API development",
        "RESTful API design & integration",
      ],
    },
    {
      title: "Database",
      skills: [
        "MySQL for relational data handling",
        "MongoDB for NoSQL use cases",
        "Firebase (Realtime DB / Firestore / Auth) when needed",
      ],
    },
    {
      title: "Tools & DevOps",
      skills: [
        "Git & GitHub for version control",
        "Visual Studio Code as primary IDE",
        "Postman for API testing",
        "Docker (optional) for containerization and deployment workflows",
      ],
    },
  ];

  return (
    <section id="Skills" className="min-h-screen bg-[#112240] text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#64FFDA] mb-8 border-b border-gray-600 pb-2">
         My Skills
        </h2>
        <div className="grid gap-8 md:grid-cols-2">
          {skillData.map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
            >
              <h3 className="text-2xl font-semibold mb-4 text-indigo-600">{category.title}</h3>
              <ul className="list-disc pl-5 text-gray-700 space-y-2">
                {category.skills.map((skill, idx) => (
                  <li key={idx} className="leading-relaxed">{skill}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Optional: Key Responsibilities Section */}
        <div className="mt-16 bg-white p-6 rounded-xl shadow-md hover:shadow-lg">
          <h3 className="text-2xl font-semibold mb-4 text-indigo-600">Key Responsibilities</h3>
          <ul className="list-disc pl-5 text-gray-700 space-y-2">
            <li>Develop full stack web applications using MongoDB, Express.js, React.js, Node.js</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
