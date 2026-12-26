import Link from 'next/link';
import type { AnchorHTMLAttributes } from 'react';

/**
 * Client-side navigation for internal routes ("/", "/labs"); a plain <a> for in-page anchors and mailto.
 * Prefetch is off so the Trader page never loads the tokenisation page's content in the background.
 */
export function SmartLink({ href = '', ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  if (href.startsWith('/')) return <Link href={href} prefetch={false} {...props} />;
  return <a href={href} {...props} />;
}
