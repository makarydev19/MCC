/**
 * Remote image hosts allowed through the Next.js image optimizer.
 * Sanity project documents store plain image URLs (coverImage.url, images[].url)
 * that point at these hosts. Any other host is rendered unoptimized by SmartImage,
 * so an unexpected URL in the CMS never breaks a page.
 */
export const REMOTE_IMAGE_HOSTS = [
  'mcc-egy.com',
  'www.mcc-egy.com',
  'images.pexels.com',
  'freepik.com',
  'img.freepik.com',
  'cdn.sanity.io',
  'i.ibb.co',
  'ibb.co',
  'files.fm',
] as const;
