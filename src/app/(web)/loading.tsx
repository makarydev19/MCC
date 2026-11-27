export default function Loading() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-ink" role="status" aria-label="Loading">
      <svg viewBox="0 0 120 104" className="h-14 w-16 animate-pulse" fill="none" strokeWidth="6" strokeLinecap="round" aria-hidden="true">
        <path d="M60 4 L8 98" stroke="#2B8FD6" />
        <path d="M60 4 L112 98" stroke="#F2A33A" />
        <path d="M8 98 L112 98" stroke="#6DBE45" />
      </svg>
    </div>
  );
}
