import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

const NotFoundPage = () => (
  <div className="aurora-bg flex min-h-screen flex-col items-center justify-center px-5 text-center">
    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-electric-cyan/30 bg-electric-cyan/10 text-electric-cyan">
      <Compass className="h-8 w-8" />
    </div>
    <p className="mt-6 font-mono text-sm uppercase tracking-[0.28em] text-electric-purple">
      Error 404
    </p>
    <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
      Page Not Found
    </h1>
    <p className="mt-3 max-w-md text-sm text-slate-400">
      The route you requested does not exist or has been moved.
    </p>
    <Link to="/" className="btn-primary mt-8">
      <ArrowLeft className="h-4 w-4" />
      Return Home
    </Link>
  </div>
);

export default NotFoundPage;
