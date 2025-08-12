import React from 'react';
import { MantineProvider } from '@mantine/core';
import "@mantine/core/styles.css";
import './App.css';
import HomePage from './pages/HomePage';
import FloatingContact from './components/FloatingContact';
import { Toaster } from "react-hot-toast";

function App() {
  return (
      <MantineProvider>
        <HomePage />
        <FloatingContact />
              <Toaster position="top-center" reverseOrder={true} />
      </MantineProvider>
  );
}

export default App;