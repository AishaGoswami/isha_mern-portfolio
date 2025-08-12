import React from 'react';

const About = () => {
  return (
    <section id="About" className="min-h-screen bg-[#112240] text-white px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#64FFDA] mb-8 border-b border-gray-600 pb-2">
          About Me
        </h2>

        {/* Myself */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-white mb-2">👩‍💻 Myself</h3>
          <p className="text-lg leading-7 text-gray-300">
            Hello! I'm <strong className="text-[#64FFDA]">Isha Goswami</strong>, a passionate Full Stack Web Developer.
            I recently completed my <strong>Bachelor of Computer Applications (BCA)</strong> from
            <strong> S.S. Jain Subodh P.G. Mahila Mahavidyalaya, Jaipur</strong>. I specialize in developing
            user-friendly and responsive web applications using the <strong>MERN stack</strong> (MongoDB, Express.js, React, and Node.js).
          </p>
        </div>

        {/* Work */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-white mb-2">💼 Work</h3>
          <p className="text-lg leading-7 text-gray-300">
            Throughout my academic journey, I’ve worked on a variety of real-world projects. I was part of a team that developed
            a <strong>Food Ordering Website</strong>, where I gained practical experience in collaborative full-stack development.
            Additionally, I have independently built:
          </p>
          <ul className="list-disc list-inside mt-3 space-y-2 text-gray-300">
            <li><strong>DevwithDev</strong> — a personal development-focused website</li>
            <li>A modern, responsive <strong>Shopping Website</strong></li>
            <li>Functional apps such as <strong>To-Do App</strong>, <strong>Weather App</strong>,<strong>codding-Quiz-App</strong> and <strong>Scientific Calculator</strong></li>
          </ul>
          <p className="text-lg leading-7 text-gray-300 mt-3">
            These projects enhanced my ability to manage complete development lifecycles—from clean front-end interfaces to efficient back-end systems.
          </p>
        </div>

        {/* Co-Curricular Activity */}
        <div className="mb-8">
          <h3 className="text-2xl font-semibold text-white mb-2">🏅 Co-Curricular Activity</h3>
          <p className="text-lg leading-7 text-gray-300">
            I hold a <strong>three-year certified healthcare diploma</strong>, earned during my senior secondary education.
            I was awarded <strong>First Prize</strong> in the <strong>District-Level Exhibition cum Competition (2020–21)</strong> for my
            innovation and presentation skills.
          </p>
        </div>

        {/* Extracurricular Activity */}
        <div className="mb-4">
          <h3 className="text-2xl font-semibold text-white mb-2">🎯 Extracurricular Activity</h3>
          <p className="text-lg leading-7 text-gray-300">
            Outside of academics and technology, I prioritize both mental and physical well-being.
            I practiced yoga during my school years and now stay consistent with gym workouts to remain focused, disciplined, and energetic.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;

