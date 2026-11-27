'use client';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink pt-[var(--header-h)] text-paper">
      <div className="container-x py-24">
        <p className="label text-red-soft">Error</p>
        <h1 className="display mt-6 max-w-4xl text-h2">Something went wrong!</h1>
        <p className="mt-6 max-w-xl text-lead text-mute">This page could not be loaded right now. Please try again in a moment.</p>
        <button
          type="button"
          onClick={() => {
            reset();
            window.location.reload();
          }}
          className="btn btn-red mt-10"
        >
          Try Again
        </button>
      </div>
    </section>
  );
}
