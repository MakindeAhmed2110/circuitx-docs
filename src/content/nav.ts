export type NavItem = {
  to: string;
  label: string;
  icon: 'home' | 'thesis' | 'wallet' | 'deposit' | 'trade' | 'markets' | 'withdraw' | 'faq';
  badge?: string;
};

export type NavSection = {
  title: string;
  items: NavItem[];
};

export const APP_URL = 'https://circuitx.trade';

export const NAV: NavSection[] = [
  {
    title: 'Getting started',
    items: [
      { to: '/', label: 'Documentation home', icon: 'home' },
      { to: '/thesis', label: 'Post-quantum thesis', icon: 'thesis', badge: 'New' },
      { to: '/connect', label: 'Connect your wallet', icon: 'wallet' },
    ],
  },
  {
    title: 'Trade',
    items: [
      { to: '/deposit', label: 'How to deposit', icon: 'deposit', badge: 'Video' },
      { to: '/trade', label: 'How to trade', icon: 'trade', badge: 'Video' },
      { to: '/markets', label: 'Markets overview', icon: 'markets', badge: 'Video' },
      { to: '/withdraw', label: 'Withdraw funds', icon: 'withdraw' },
    ],
  },
  {
    title: 'Reference',
    items: [{ to: '/faq', label: 'FAQ', icon: 'faq' }],
  },
];

export type TocItem = { id: string; label: string };

export const PAGE_TOC: Record<string, TocItem[]> = {
  '/': [
    { id: 'overview', label: 'Overview' },
    { id: 'what-you-can-do', label: 'What you can do' },
    { id: 'start-here', label: 'Start here' },
  ],
  '/thesis': [
    { id: 'overview', label: 'Overview' },
    { id: 'why-starknet', label: 'Why Starknet' },
    { id: 'what-we-are-building', label: 'What we are building' },
    { id: 'already-shipping', label: 'Already shipping' },
    { id: 'founder-note', label: 'Founder note' },
  ],
  '/connect': [
    { id: 'overview', label: 'Overview' },
    { id: 'steps', label: 'Connection steps' },
    { id: 'accounts', label: 'Your two accounts' },
  ],
  '/deposit': [
    { id: 'overview', label: 'Overview' },
    { id: 'video', label: 'Watch the walkthrough' },
    { id: 'steps', label: 'Deposit steps' },
  ],
  '/trade': [
    { id: 'overview', label: 'Overview' },
    { id: 'video', label: 'Watch the walkthrough' },
    { id: 'steps', label: 'Place an order' },
  ],
  '/markets': [
    { id: 'overview', label: 'Overview' },
    { id: 'video', label: 'Watch the walkthrough' },
    { id: 'categories', label: 'Categories' },
  ],
  '/withdraw': [
    { id: 'overview', label: 'Overview' },
    { id: 'steps', label: 'Withdraw steps' },
    { id: 'bridge', label: 'Back to Starknet' },
  ],
  '/faq': [
    { id: 'overview', label: 'Overview' },
    { id: 'balances', label: 'Balances' },
    { id: 'security', label: 'Security' },
  ],
};
