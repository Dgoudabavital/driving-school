import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// #region agent log
const sendLog = (payload: Record<string, unknown>) => {
  const body = JSON.stringify(payload);
  navigator.sendBeacon?.(
    'http://127.0.0.1:7242/ingest/8437e595-89c4-4933-9cc9-84a242384ac9',
    new Blob([body], { type: 'application/json' }),
  );

  fetch('http://127.0.0.1:7242/ingest/8437e595-89c4-4933-9cc9-84a242384ac9', {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body,
  }).catch(() => {});

  // Fallback GET beacon in case POST is blocked.
  try {
    const img = new Image();
    img.src = `http://127.0.0.1:7242/ingest/8437e595-89c4-4933-9cc9-84a242384ac9?payload=${encodeURIComponent(body)}&ts=${Date.now()}`;
  } catch {
    // ignore
  }
};

const debugLog = (message: string, data: Record<string, unknown>, hypothesisId: string) =>
  sendLog({
    sessionId: 'debug-session',
    runId: 'run2',
    hypothesisId,
    location: 'src/main.tsx',
    message,
    data,
    timestamp: Date.now(),
  });

window.addEventListener('error', (event) => {
  debugLog('unhandled_error', { message: event.message, filename: event.filename, lineno: event.lineno }, 'H1');
});
// #endregion

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
