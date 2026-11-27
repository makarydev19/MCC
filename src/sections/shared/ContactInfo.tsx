import { company } from '@/content/site';
import { Facebook, Mail, Pin } from '@/components/ui/icons';

export function ContactInfo() {
  const items = [
    { icon: <Mail />, label: 'Email', value: company.email, href: `mailto:${company.email}`, external: false },
    { icon: <Pin />, label: 'Office', value: company.address, href: company.mapsUrl, external: true },
    { icon: <Facebook width={22} height={22} />, label: 'Facebook', value: 'MCC on Facebook', href: company.facebook, external: true },
  ];
  return (
    <ul data-stagger="" className="grid gap-px border border-line bg-line sm:grid-cols-3">
      {items.map((it) => (
        <li key={it.label} className="bg-bg">
          <a
            href={it.href}
            {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex h-full flex-col gap-6 p-6 transition-colors hover:bg-bg-2 lg:p-8"
          >
            <span className="text-red">{it.icon}</span>
            <span className="label text-fg-2">{it.label}</span>
            <span className="text-lg leading-snug group-hover:text-red">{it.value}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
