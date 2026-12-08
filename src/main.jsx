import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');
// The production build ships prerendered HTML (for SEO); hydrate it. In dev, render fresh.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);
