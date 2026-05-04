export function Logoipsum({ variant = 1 }: { variant?: 1 | 2 | 3 }) {
  if (variant === 1)
    return (
      <div className="flex items-center gap-2 text-white/70">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="9" height="9" rx="2" fill="currentColor" />
          <rect x="13" y="2" width="9" height="9" rx="2" fill="currentColor" opacity=".55" />
          <rect x="2" y="13" width="9" height="9" rx="2" fill="currentColor" opacity=".55" />
          <rect x="13" y="13" width="9" height="9" rx="2" fill="currentColor" />
        </svg>
        <span className="font-display font-semibold text-base">
          Logo<span className="font-light">ipsum</span>
        </span>
      </div>
    );
  if (variant === 2)
    return (
      <div className="flex items-center gap-2 text-white/70">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="12" cy="12" r="4" fill="currentColor" />
        </svg>
        <span className="font-display font-semibold text-base">
          Logo<span className="font-light">ipsum</span>
        </span>
      </div>
    );
  return (
    <div className="flex items-center gap-2 text-white/70 italic">
      <span className="font-display font-bold text-base tracking-tight">
        Logoips<span className="not-italic">…</span>
      </span>
    </div>
  );
}
