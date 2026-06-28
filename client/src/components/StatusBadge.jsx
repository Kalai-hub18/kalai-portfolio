const StatusBadge = ({ className = '' }) => (
  <div className={`flex items-center gap-1.5 ${className}`}>
    <span className="relative flex h-2.5 w-2.5">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-500" />
    </span>
    <span className="text-[11px] text-teal-500 dark:text-teal-400 font-bold tracking-widest uppercase">
      Available for Work
    </span>
  </div>
);

export default StatusBadge;
