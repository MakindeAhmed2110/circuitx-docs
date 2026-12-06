import { NavLink } from 'react-router';
import { APP_URL, NAV } from '../content/nav';
import { NAV_ICONS } from './Icons';

type SidebarProps = {
  open: boolean;
  query: string;
  onQuery: (value: string) => void;
  onNavigate: () => void;
};

export function Sidebar({ open, query, onQuery, onNavigate }: SidebarProps) {
  const q = query.trim().toLowerCase();

  return (
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <input
        className="sidebar-search"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
        placeholder="Search docs"
        aria-label="Search docs"
      />

      {NAV.map((section) => {
        const items = section.items.filter((item) => !q || item.label.toLowerCase().includes(q));
        if (!items.length) return null;
        return (
          <div className="nav-section" key={section.title}>
            <div className="nav-section-title">{section.title}</div>
            {items.map((item) => {
              const Icon = NAV_ICONS[item.icon];
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
                  onClick={onNavigate}
                >
                  <span className="nav-icon">
                    <Icon />
                  </span>
                  <span className="nav-label">{item.label}</span>
                  {item.badge ? <span className="nav-badge">{item.badge}</span> : null}
                </NavLink>
              );
            })}
          </div>
        );
      })}

      <div className="sidebar-footer">
        <a href="https://x.com/circuitxtrade" target="_blank" rel="noreferrer" aria-label="CircuitX on X">
          ✕
        </a>
        <a href={APP_URL} target="_blank" rel="noreferrer" aria-label="Open CircuitX">
          ↗
        </a>
      </div>
    </aside>
  );
}
