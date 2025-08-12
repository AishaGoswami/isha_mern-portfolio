import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '@mantine/core/styles.css'; // Mantine UI styles
import './index.css'; // Tailwind CSS styles
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import { IconHome, IconUser } from '@tabler/icons-react';


ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
