import React from "react";

const projects = [
  {
    title: "To-Do App",
    description: "A simple to-do list application using React and Tailwind CSS.",
    image: require("../assets/Todo.png"), // Add screenshot in src/assets
    liveUrl: "https://aishagoswami.github.io/Todo-App/",
    githubUrl: "https://github.com/AishaGoswami/Todo-App",
  },
  {
    title: "Quiz App",
    description: "A quiz app with multiple languages and difficulty levels.",
    image: require("../assets/CodeMasterWithVinayak.png"),
    liveUrl: "https://aishagoswami.github.io/CodeMasterWithVinayak/",
    githubUrl: "https://github.com/AishaGoswami/CodeMasterWithVinayak.git",
  },
  {
    title: "Fancy Website",
    description: "A quiz app with multiple languages and difficulty levels.",
    image: require("../assets/Fancy.png"),
    liveUrl: "https://codepen.io/isha-Goswami-the-animator/pen/JodmxQN",
    githubUrl: "https://github.com/AishaGoswami/BOOTSTRAP_PROJECT2.git",
  },
  {
    title: "Scientific Calculator",
    description: "A quiz app with multiple languages and difficulty levels.",
    image: require("../assets/Scientificalculator.png"),
    liveUrl: "https://codepen.io/isha-Goswami-the-animator/pen/MYgLXYo",
    codepenbUrl: "https://github.com/AishaGoswami/Quiz-App",
  },
  {
    title: "Shopping App",
    description: "A quiz app with multiple languages and difficulty levels.",
    image: require("../assets/Shopping.png"),
    liveUrl: "https://codepen.io/isha-Goswami-the-animator/pen/XJmRBPd",
    githubUrl: "",
  },
  {
    title: "Dev Web",
    description: ".",
    image: require("../assets/Dev.png"),
    liveUrl: "https://codepen.io/isha-Goswami-the-animator/pen/jEbmPqa",
    githubUrl: "https://github.com/AishaGoswami/Quiz-App",
  },
  // Add more projects as needed
];
const Projects = () => {
  return (
    <section id="Projects" className="bg-[#0A192F] text-black p-8">
      <div className="px-16 mx-20 my-5 font-mono">
        <h1 className="text-4xl mb-5 font-bold text-center text-white"><span className="text-[#64FFDA]"></span>Projects</h1>
         {/* Certified */}
                 <div className="" id="projects">
      <h2 className="text-3xl font-bold text-center mb-10">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-gray-100 rounded-lg shadow-lg p-4 hover:shadow-xl transition duration-300">
            <img src={project.image} alt={project.title} className="w-full h-48 object-cover rounded-md mb-4" />
            <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
            <p className="text-sm text-gray-700 mb-4">{project.description}</p>
            <div className="flex gap-4">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
              >
                Live Demo
              </a>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900 transition"
              >
                GitHub
              </a>
            </div>
          </div>
        ))}
      </div>
    </div> 
      </div>
    </section>
  );
};

export default Projects;
