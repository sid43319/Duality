import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './styles/character.css';
import './styles/fingerprint.css';
import './styles/quiz.css';
import './styles/rankings.css';
import './styles/arc.css';
import './styles/webs.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

import './styles/villains.css';
import './styles/bruce.css';
import './styles/edition.css';
import './styles/profile.css';
