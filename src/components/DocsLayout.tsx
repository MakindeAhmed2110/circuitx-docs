import { useEffect, useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router';
import { APP_URL, PAGE_TOC } from '../content/nav';
import { IconMenu } from './Icons';
import { Sidebar } from './Sidebar';
import { Toc } from './Toc';

export function DocsLayout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState('');
  const toc = PAGE_TOC[location.pathname] ?? [];

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, [location.pathname]);

  return (
    <div className="docs-shell">
      <header className="topbar">
        <div className="topbar-left">
          <button
            type="button"
            className="menu-btn"
            aria-label="Open navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <IconMenu />
          </button>
          <Link to="/" className="brand" aria-label="CircuitX documentation home">
            <img src="/favicon-512.png" alt="" className="brand-mark" />
            <span className="brand-name">CircuitX</span>
            <span className="brand-divider" />
            <span className="brand-docs">Docs</span>
          </Link>
        </div>
        <div className="topbar-right">
          <a className="cta" href={APP_URL} target="_blank" rel="noreferrer">
            Open CircuitX
          </a>
        </div>
      </header>

      <div className="docs-body">
        <div
          className={menuOpen ? 'sidebar-backdrop open' : 'sidebar-backdrop'}
          onClick={() => setMenuOpen(false)}
          aria-hidden
        />
        <Sidebar open={menuOpen} query={query} onQuery={setQuery} onNavigate={() => setMenuOpen(false)} />
        <main className="main">
          <Outlet />
        </main>
        <Toc items={toc} />
      </div>
    </div>
  );
}
