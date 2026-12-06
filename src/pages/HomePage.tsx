import { Link } from 'react-router';
import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';
import { APP_URL } from '../content/nav';

export function HomePage() {
  return (
    <article className="doc">
      <DocHeader
        kicker="Documentation"
        title="CircuitX docs"
        lead="Learn how to connect, fund, and trade on the first post-quantum perpetual DEX on Starknet — crypto, stocks, and TradFi from a native wallet."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          CircuitX lets you trade perpetual markets directly from a Starknet wallet. These docs cover the live product
          flow: account setup, deposits into your trading balance, placing orders, browsing markets, and withdrawing.
        </p>
        <p>
          We are building the first post-quantum-oriented perp DEX on Starknet — mainnet trading is live now, while the
          deeper post-quantum testnet path tracks Starknet L1&apos;s ~45-day horizon. Read the{' '}
          <Link className="inline" to="/thesis">
            full thesis
          </Link>
          .
        </p>
        <div className="callout">
          <strong>Live app</strong>
          <p>
            Prefer to click through while you read? Open{' '}
            <a className="inline" href={APP_URL} target="_blank" rel="noreferrer">
              circuitx.trade
            </a>
            .
          </p>
        </div>
      </section>

      <section className="doc-section" id="what-you-can-do">
        <h2>What you can do</h2>
        <ul>
          <li>Connect with email or an EVM wallet via Privy, then link your Starknet + trading accounts.</li>
          <li>Deposit USDC or STRK from Starknet into your Hyperliquid trading balance.</li>
          <li>Trade crypto, stocks, and TradFi perps with leverage.</li>
          <li>Withdraw trading funds and bridge USDC back toward Starknet when you are done.</li>
        </ul>
      </section>

      <section className="doc-section" id="start-here">
        <h2>Start here</h2>
        <div className="card-grid">
          <Link className="guide-card" to="/thesis">
            <span>00</span>
            <strong>Post-quantum thesis</strong>
            <p>Why Starknet, and what CircuitX is already shipping.</p>
          </Link>
          <Link className="guide-card" to="/connect">
            <span>01</span>
            <strong>Connect your wallet</strong>
            <p>Create linked Starknet and trading accounts in one login.</p>
          </Link>
          <Link className="guide-card" to="/deposit">
            <span>02</span>
            <strong>How to deposit</strong>
            <p>Move funds from Starknet into your trading balance.</p>
          </Link>
          <Link className="guide-card" to="/trade">
            <span>03</span>
            <strong>How to trade</strong>
            <p>Open longs and shorts across CircuitX markets.</p>
          </Link>
        </div>
      </section>

      <DocPager current="/" />
    </article>
  );
}
