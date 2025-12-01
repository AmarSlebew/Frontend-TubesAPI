export default function Card({ children, className = "" }) {
  return (
    <div
      className={`rounded-2xl border border-white/8 bg-surface/95 shadow-sm transition hover:border-primary/20 ${className}`}
    >
      {children}
    </div>
  );
}
