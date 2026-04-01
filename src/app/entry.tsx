import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './components';
import '../shared/styles/global.scss';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root элемент с id "root" не найден');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>
);
