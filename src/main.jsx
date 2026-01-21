import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App';

import './styled/reset.css';
import './styled/common.css';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
