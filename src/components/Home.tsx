import React from 'react';
import { Typewriter } from 'react-simple-typewriter';
import profilePic from '../assets/isha.jpeg'; // <-- Save your first photo in src/assets as profile.jpg

const Home = () => {
  return (
    <section
      id="Home"
      className="min-h-screen bg-[#0A192F] text-white flex items-center justify-center px-6"
    >
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-10">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <img
            src={profilePic}
            alt="Isha Goswami"
            className="w-64 h-74 object-cover rounded-full border-4 border-[#64FFDA] shadow-lg"
          />
        </div>

        {/* Text Content */}
        <div className="text-center md:text-left space-y-4">
          <h1 className="text-4xl font-bold text-[#64FFDA]">
            Hello, I'm Isha Goswami
          </h1>

          <p className="text-xl text-white-600 mt-4">
            <Typewriter
              words={[
                'I am a Full Stack Developer',
                'I am a Frontend Developer',
                'I am a Backend Developer',
                'I am a React Developer',
                'I am a UI Designer',
              ]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={75}
              deleteSpeed={50}
              delaySpeed={1}
            />
          </p>

          {/* Resume Button */}
          <a
            href="MERN_C.V.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded shadow-md mt-6 inline-block"
          >
            Check Resume
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
