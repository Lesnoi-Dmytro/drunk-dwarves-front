import RadixConfig from '@/config/RadixConfig.tsx';
import { AppContextProvider } from '@/context/AppContext.tsx';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './config/i18nConfig.ts';
import './index.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppContextProvider>
      <RadixConfig>
        <App />
      </RadixConfig>
    </AppContextProvider>
  </StrictMode>,
);
