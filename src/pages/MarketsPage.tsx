import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';
import { VideoPlayer } from '../components/VideoPlayer';

export function MarketsPage() {
  return (
    <article className="doc">
      <DocHeader
        title="Markets overview"
        lead="Browse every CircuitX perpetual in one list — crypto, stocks, and TradFi — then jump straight into the terminal."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          The Markets page shows live price, 24h change, volume, open interest, and funding. Tap any row to open that
          market in the trade view.
        </p>
      </section>

      <section className="doc-section" id="video">
        <h2>Watch the walkthrough</h2>
        <p>A quick tour of search, category tabs, and market navigation.</p>
        <VideoPlayer src="/videos/circuitx_markets.mp4" title="CircuitX markets overview" />
      </section>

      <section className="doc-section" id="categories">
        <h2>Categories</h2>
        <ul>
          <li>
            <strong>All</strong> — every listed perpetual.
          </li>
          <li>
            <strong>Crypto</strong> — majors and alts such as BTC, ETH, STRK, SOL.
          </li>
          <li>
            <strong>Stocks</strong> — equity perps like NVDA, AAPL, and related names.
          </li>
          <li>
            <strong>TradFi</strong> — indices, FX, and commodities such as SP500, GOLD, and FX pairs.
          </li>
        </ul>
        <div className="callout">
          <strong>Mobile</strong>
          <p>On phones, Markets keeps market, price, and change visible. Use the bottom nav Stocks / TradFi shortcuts to filter fast.</p>
        </div>
      </section>

      <DocPager current="/markets" />
    </article>
  );
}
