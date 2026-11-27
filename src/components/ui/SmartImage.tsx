import Image, { type ImageProps } from 'next/image';
import { REMOTE_IMAGE_HOSTS } from '@/libs/imageHosts';

/**
 * next/image that accepts any CMS URL: local paths and allow-listed hosts are optimized,
 * anything else is passed through unoptimized instead of throwing at render time.
 */
export function isOptimizable(src: string) {
  if (src.startsWith('/')) return true;
  try {
    const host = new URL(src).hostname;
    return (REMOTE_IMAGE_HOSTS as readonly string[]).includes(host);
  } catch {
    return false;
  }
}

type Props = Omit<ImageProps, 'src'> & { src: string | null | undefined };

export function SmartImage({ src, alt, ...rest }: Props) {
  if (!src) return null;
  return <Image src={src} alt={alt} unoptimized={!isOptimizable(src) || rest.unoptimized} {...rest} />;
}
