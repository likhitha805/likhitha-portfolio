import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorState = ({ title = 'Unable to load content', message, onRetry }) => (
  <div className="glass-panel mx-auto flex max-w-xl flex-col items-center justify-center rounded-2xl border border-rose-500/25 px-6 py-12 text-center">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
      <AlertTriangle className="h-6 w-6" />
    </div>
    <h3 className="font-display text-lg font-semibold text-white">{title}</h3>
    <p className="mt-2 text-sm leading-relaxed text-slate-400">
      {message || 'Please check that the backend server and MongoDB database are running.'}
    </p>
    {onRetry && (
      <button onClick={onRetry} className="btn-secondary mt-6 py-2.5 text-xs">
        <RefreshCw className="h-4 w-4" />
        Try Again
      </button>
    )}
  </div>
);

export default ErrorState;
