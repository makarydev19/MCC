import { LinkButton } from '@/components/ui/LinkButton';

export const metadata = { title: 'Page Not Found | Modern Construction Company' };

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-ink pt-[var(--header-h)] text-paper">
      <div className="container-x py-24">
        <p className="label text-red-soft">404</p>
        <h1 className="display mt-6 max-w-4xl text-h2">This page does not exist</h1>
        <p className="mt-6 max-w-xl text-lead text-mute">It may have been moved or removed.</p>
        <div className="mt-10 flex flex-wrap gap-3">
          <LinkButton href="/">Back home</LinkButton>
          <LinkButton href="/projects" variant="ghost-paper">Our Projects</LinkButton>
        </div>
      </div>
    </section>
  );
}
