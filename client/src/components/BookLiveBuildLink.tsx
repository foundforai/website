import type { CSSProperties, ReactNode } from 'react';
import { LIVE_BUILD_BOOKING_URL, LIVE_BUILD_CTA_LABEL } from '@/data/site';

/**
 * External booking link. Matches other off-site anchors on this site:
 * a new tab, with rel="noopener noreferrer".
 */
export default function BookLiveBuildLink({
  className,
  style,
  children,
  onClick,
  testId,
}: {
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  onClick?: () => void;
  testId?: string;
}) {
  return (
    <a
      href={LIVE_BUILD_BOOKING_URL}
      className={className}
      style={style}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      data-testid={testId}
    >
      {children ?? LIVE_BUILD_CTA_LABEL}
    </a>
  );
}
