import { Link } from 'react-router';
import { NAV, type NavItem } from '../content/nav';

function flatNav(): NavItem[] {
  return NAV.flatMap((section) => section.items);
}

export function DocPager({ current }: { current: string }) {
  const items = flatNav();
  const index = items.findIndex((item) => item.to === current);
  const prev = index > 0 ? items[index - 1] : undefined;
  const next = index >= 0 && index < items.length - 1 ? items[index + 1] : undefined;

  if (!prev && !next) return null;

  return (
    <nav className="doc-pager" aria-label="Adjacent guides">
      {prev ? (
        <Link className="pager-link" to={prev.to}>
          <span>Previous</span>
          <strong>{prev.label}</strong>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link className="pager-link next" to={next.to}>
          <span>Next</span>
          <strong>{next.label}</strong>
        </Link>
      ) : null}
    </nav>
  );
}
