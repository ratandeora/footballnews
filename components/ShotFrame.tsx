'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

/** Live, scaled-down preview of a page for the flow diagram. Click opens the real page. */
export function ShotFrame({ href, title }: { href: string; title: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const w = wrap.current;
    const f = frame.current;
    if (!w || !f) return;
    const fit = () => {
      f.style.transform = `scale(${w.clientWidth / 1280})`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(w);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="shot-wrap" ref={wrap}>
      <iframe ref={frame} src={href} title={`${title} preview`} loading="lazy" tabIndex={-1} />
      <Link href={href} aria-label={`Open ${title}`} />
    </div>
  );
}
