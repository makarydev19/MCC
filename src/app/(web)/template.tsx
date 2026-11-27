import { PageCurtain } from '@/animations/PageCurtain';

/** Remounts on every navigation: plays the enter curtain (client navigations only). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <PageCurtain />
      {children}
    </>
  );
}
