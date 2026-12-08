import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import AdminPanel from './components/AdminPanel.tsx';
import {ErrorBoundary} from './components/ErrorBoundary.tsx';
import {applyContent} from './lib/applyContent.ts';
import {loadOverrides} from './lib/contentStore.ts';
import './index.css';

const isAdmin = new URLSearchParams(window.location.search).has('yonetim');

async function start() {
  applyContent(await loadOverrides());
  createRoot(document.getElementById('root')!).render(
    <ErrorBoundary>{isAdmin ? <AdminPanel /> : <App />}</ErrorBoundary>
  );
}

void start();
