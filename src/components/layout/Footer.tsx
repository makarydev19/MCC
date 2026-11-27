import Image from 'next/image';
import Link from 'next/link';
import { Links, company } from '@/content/site';
import { ArrowUpRight, Facebook } from '@/components/ui/icons';
import { LinkButton } from '@/components/ui/LinkButton';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-ink text-paper">
      <div className="container-x pt-24 pb-10 lg:pt-36">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-mute">Start a project</p>
            <h2 className="display mt-6 text-h2">
              Let’s build <span className="text-red-soft">together</span>
            </h2>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href="/contact">Contact Us</LinkButton>
              <LinkButton href="/projects" variant="ghost-paper">
                Our Projects
              </LinkButton>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className="label text-mute">Contact</p>
              <ul className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed">
                <li>
                  <a href={`mailto:${company.email}`} className="link-line">
                    {company.email}
                  </a>
                </li>
                <li>
                  <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex gap-2 text-paper/85 hover:text-paper">
                    <span>{company.address}</span>
                    <ArrowUpRight className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="label text-mute">Explore</p>
              <ul className="mt-5 space-y-3 text-[0.9375rem]">
                {Links.slice(1).map((l) => (
                  <li key={l.id}>
                    <Link href={l.href} className="link-line">
                      {l.title}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={company.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-line">
                    <Facebook /> Facebook
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* 3-colour rule from the logo triangle */}
        <div aria-hidden="true" className="mt-20 grid h-1 grid-cols-3">
          <span className="bg-[#2B8FD6]" />
          <span className="bg-[#F2A33A]" />
          <span className="bg-[#6DBE45]" />
        </div>

        <p aria-hidden="true" className="display mt-6 select-none text-center text-[27vw] leading-[0.8] tracking-[-0.06em] text-paper/[0.07] lg:text-[22vw]">
          MCC
        </p>

        <div className="mt-8 flex flex-col items-center justify-between gap-6 border-t border-white/10 pt-8 text-sm text-mute md:flex-row">
          <p>
            © Copyright {year}, All Rights Reserved by <span className="font-semibold text-paper">{company.name}</span>
          </p>
          <a href={company.credit.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-paper">
            <span className="label">{company.credit.label}</span>
            <Image src="/batch-5---design-6-1__2_-removebg-preview.png" alt="Makend" width={56} height={56} className="h-12 w-12 object-contain" />
          </a>
        </div>
      </div>
    </footer>
  );
}
