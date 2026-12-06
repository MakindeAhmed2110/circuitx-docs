import { Link } from 'react-router';
import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';
import { APP_URL } from '../content/nav';

export function ThesisPage() {
  return (
    <article className="doc">
      <DocHeader
        kicker="Thesis"
        title="Post-quantum perps on Starknet"
        lead="CircuitX is building perpetual markets on the chain positioned for a world where cryptography is tested faster than expected — and security has to hold against what comes next."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          Starknet is being built as post-quantum and AI-ready infrastructure — not as a slogan, as an architecture
          meant to last. CircuitX takes that seriously: if leverage and liquidity are going to live onchain for decades,
          they should live on rails that can survive quantum and AI-accelerated attack surfaces.
        </p>
        <p>
          Most perpetual venues chased short-term liquidity elsewhere. We stayed with Starknet and started shipping the
          exchange now, so traders can use a native Starknet wallet today while the post-quantum stack hardens underneath.
        </p>
        <div className="callout">
          <strong>The bet</strong>
          <p>
            Post-quantum money needs post-quantum markets. CircuitX is the perp DEX layer of that thesis on Starknet.
          </p>
        </div>
      </section>

      <section className="doc-section" id="why-starknet">
        <h2>Why Starknet</h2>
        <p>
          STARKs lean on hash-based security rather than the elliptic-curve assumptions that dominate much of crypto.
          As AI pressures code and cryptography faster than expected, that distinction stops being academic.
        </p>
        <ul>
          <li>
            <strong>Post-quantum direction</strong> — Starknet L1 is explicitly building for quantum-resistant security
            and long-horizon durability.
          </li>
          <li>
            <strong>AI-ready posture</strong> — infrastructure designed for a future where adversaries and tooling scale
            with machine intelligence, not just human auditors.
          </li>
          <li>
            <strong>Native account model</strong> — CircuitX trades from a Starknet wallet flow, not a detour that
            abandons the chain thesis at the app layer.
          </li>
        </ul>
        <p>
          Leaving Starknet for temporary TVL was the wrong trade. Liquidity rotates. Cryptographic reality does not.
        </p>
      </section>

      <section className="doc-section" id="what-we-are-building">
        <h2>What we are building</h2>
        <p>
          CircuitX is a perpetual DEX for crypto, stocks, and TradFi — live on mainnet for trading, with a post-quantum
          testnet path in motion alongside Starknet&apos;s own ~45-day L1 testnet timeline.
        </p>
        <ul>
          <li>
            <strong>Live mainnet product</strong> — connect, deposit from Starknet, trade perps, withdraw, and browse
            300+ markets at{' '}
            <a className="inline" href={APP_URL} target="_blank" rel="noreferrer">
              circuitx.trade
            </a>
            .
          </li>
          <li>
            <strong>Native Starknet wallet UX</strong> — Privy-linked Starknet + trading accounts so users fund and trade
            without abandoning the Starknet surface.
          </li>
          <li>
            <strong>Cross-asset perps</strong> — crypto, stocks, and TradFi in one book, not a crypto-only silo.
          </li>
          <li>
            <strong>Post-quantum roadmap</strong> — product live now; deeper post-quantum / privacy stack advancing toward
            testnet in under 45 days.
          </li>
        </ul>
      </section>

      <section className="doc-section" id="already-shipping">
        <h2>Already shipping</h2>
        <p>This is not a whitepaper-only thesis. The exchange surface is already usable:</p>
        <div className="card-grid">
          <Link className="guide-card" to="/connect">
            <span>Live</span>
            <strong>Connect & accounts</strong>
            <p>Starknet + trading accounts from one login.</p>
          </Link>
          <Link className="guide-card" to="/deposit">
            <span>Live</span>
            <strong>Deposit</strong>
            <p>Bridge Starknet funds into trading equity.</p>
          </Link>
          <Link className="guide-card" to="/trade">
            <span>Live</span>
            <strong>Trade</strong>
            <p>Longs, shorts, leverage — mainnet perps.</p>
          </Link>
          <Link className="guide-card" to="/markets">
            <span>Live</span>
            <strong>Markets</strong>
            <p>Crypto, stocks, and TradFi in one list.</p>
          </Link>
        </div>
        <div className="callout">
          <strong>Timeline</strong>
          <p>
            Starknet&apos;s post-quantum L1 testnet is targeted in ~45 days. CircuitX mainnet trading is available now;
            our post-quantum testnet chapter lands on that same horizon.
          </p>
        </div>
      </section>

      <section className="doc-section" id="founder-note">
        <h2>Founder note</h2>
        <p>
          Permanent markets on temporary cryptography are a contradiction. If finance is going to live onchain for a
          century-scale window, proofs, accounts, and venues have to assume quantum and AI pressure — not hope those
          problems stay theoretical.
        </p>
        <p>
          CircuitX exists to put perpetual leverage on Starknet while that future is still being built in public. Trade
          today. Harden toward post-quantum tomorrow. Same chain thesis end to end.
        </p>
      </section>

      <DocPager current="/thesis" />
    </article>
  );
}
