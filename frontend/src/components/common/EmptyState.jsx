import { Inbox } from 'lucide-react';

const EmptyState = ({ title = 'Nothing here yet', description = '', action = null }) => (
  <div className="glass-panel flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center">
    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/70 bg-navy-900/80 text-slate-400">
      <Inbox className="h-6 w-6" />
    </div>
    <h3 className="font-display text-base font-semibold text-white">{title}</h3>
    {description && <p className="mt-1.5 max-w-md text-sm text-slate-400">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);

export default EmptyState;
