// src/components/HomePage.jsx
import React from 'react';
import Header from '../components/Header';
import Mail from '../components/Mail';
import Social from '../components/Social';
import Home from '../components/Home';
import About from '../components/About';
import Certificates from '../components/Certificates';
import Projects from '../components/Projects';
import Contacts from '../components/Contacts';
import Skills from '../components/Skills';

 // ✅ Make sure the path is correct

const HomePage = () => {
  return (
    <>
      <Header />
      <Mail />
      <Social />
      <Home /> {/* ✅ This will now show your header */}
      <About />
      <Certificates />
      <Projects />
      <Skills/>
      <Contacts />
    </>
  );
};

export default HomePage;
