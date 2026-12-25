import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './styles/base.css';
import './styles/edition.css';
import './styles/profile.css';
import './styles/worlds.css';
import './styles/rankings.css';
import './styles/quiz.css';
import './styles/method.css';
import './styles/quick.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
