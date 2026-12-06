import { useEffect, useState } from 'react';
import type { TocItem } from '../content/nav';

export function Toc({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    setActive(items[0]?.id ?? '');
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));

    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    for (const node of nodes) observer.observe(node);
    return () => observer.disconnect();
  }, [items]);

  if (!items.length) return null;

  return (
    <aside className="toc" aria-label="On this page">
      <div className="toc-title">On this page</div>
      {items.map((item) => (
        <a key={item.id} href={`#${item.id}`} className={active === item.id ? 'active' : undefined}>
          {item.label}
        </a>
      ))}
    </aside>
  );
}
