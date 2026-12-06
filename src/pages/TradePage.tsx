import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';
import { VideoPlayer } from '../components/VideoPlayer';

export function TradePage() {
  return (
    <article className="doc">
      <DocHeader
        title="How to trade"
        lead="Open long or short perpetual positions on CircuitX once your trading account is funded."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          The trade terminal combines chart, order book, and order ticket. Default market on load is{' '}
          <code>STRK-USD</code>. You need trading equity before market or limit orders will send.
        </p>
      </section>

      <section className="doc-section" id="video">
        <h2>Watch the walkthrough</h2>
        <p>See the full order flow: market select, size, leverage, and submission.</p>
        <VideoPlayer src="/videos/trading_video.mp4" title="How to trade on CircuitX" />
      </section>

      <section className="doc-section" id="steps">
        <h2>Place an order</h2>
        <ol className="steps">
          <li>
            <strong>Select a market</strong>
            Use the market picker or Markets page. Filter by crypto, stocks, or TradFi.
          </li>
          <li>
            <strong>Choose direction</strong>
            Pick Long (buy) or Short (sell), then Market / Limit / Trigger.
          </li>
          <li>
            <strong>Set size and leverage</strong>
            Enter notional in USD and adjust leverage with the slider. Cross margin is the default mode.
          </li>
          <li>
            <strong>Submit and confirm</strong>
            Review the ticket, place the order, and track fills under Positions / Open orders.
          </li>
        </ol>
        <div className="callout">
          <strong>Before you trade</strong>
          <p>If the ticket says Deposit to trade, fund the trading account first — Starknet balance alone is not enough.</p>
        </div>
      </section>

      <DocPager current="/trade" />
    </article>
  );
}
