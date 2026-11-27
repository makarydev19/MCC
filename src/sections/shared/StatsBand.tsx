import { CountsBox } from '@/content/site';

export function StatsBand() {
  return (
    <section aria-label="MCC in numbers" className="border-y border-line bg-bg-2">
      <dl data-stagger="" className="container-x grid grid-cols-2 lg:grid-cols-4">
        {CountsBox.map((c, i) => (
          <div
            key={c.id}
            className={`flex flex-col gap-3 py-10 lg:py-16 ${i % 2 === 1 ? 'border-l border-line pl-5 md:pl-8' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l lg:pl-8' : ''}`}
          >
            <dt className="label order-2 text-fg-2">{c.title}</dt>
            <dd className="display order-1 flex items-start text-numeral tabular-nums">
              <span data-count={c.num}>{c.num}</span>
              <span className="text-red">+</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
