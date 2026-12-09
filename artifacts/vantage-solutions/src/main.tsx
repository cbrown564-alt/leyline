import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';

import './index.css';
import './styles/base.css';
import './styles/poster.css';
import './styles/programme.css';

createRoot(document.getElementById('root')!).render(<StrictMode><App /></StrictMode>);
