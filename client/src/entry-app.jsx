/**
 * VaultGuard - Zero-Knowledge Password Manager
 * App target entry (Browser Extension & Android Capacitor builds).
 * Excludes web marketing/blog pages and SSG helpers.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { isExtension } from './utils/platform';
import AppTargetRoutes from './routes/AppTargetRoutes.jsx';

if (isExtension) {
  document.documentElement.classList.add('is-extension');
  document.body.classList.add('is-extension');
}

const rootEl = document.getElementById('root');

createRoot(rootEl).render(
  <StrictMode>
    <AppTargetRoutes />
  </StrictMode>
);
