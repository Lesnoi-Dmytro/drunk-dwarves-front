// Must stay the first import: it declares the CSS layer order used by the components.
import './index.scss';
import { AppContextProvider } from '@/context/AppContext.tsx';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './config/i18nConfig.ts';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppContextProvider>
      <App />
    </AppContextProvider>
  </StrictMode>,
);
