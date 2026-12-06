import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';
import { VideoPlayer } from '../components/VideoPlayer';

export function DepositPage() {
  return (
    <article className="doc">
      <DocHeader
        title="How to deposit"
        lead="Move USDC or STRK from your Starknet wallet into your CircuitX trading balance so you can open positions."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          Deposits bridge funds from Starknet into the trading account used for perps. You sign once on Starknet; gas is
          paid in STRK from that account.
        </p>
      </section>

      <section className="doc-section" id="video">
        <h2>Watch the walkthrough</h2>
        <p>Follow the on-screen deposit flow from portfolio to confirmation.</p>
        <VideoPlayer src="/videos/deposit_video.mp4" title="How to deposit on CircuitX" />
      </section>

      <section className="doc-section" id="steps">
        <h2>Deposit steps</h2>
        <ol className="steps">
          <li>
            <strong>Open Portfolio or the trade fund modal</strong>
            Choose <code>Deposit</code>, then select <code>To trading account</code>.
          </li>
          <li>
            <strong>Pick the asset</strong>
            Deposit with <code>USDC</code> or <code>STRK</code>. USDC credits trading as USDC.
          </li>
          <li>
            <strong>Enter an amount</strong>
            Use Max if you want the full Starknet wallet balance, then confirm.
          </li>
          <li>
            <strong>Sign the Starknet transaction</strong>
            Approve the signature. Bridging usually completes within a few minutes.
          </li>
          <li>
            <strong>Check trading equity</strong>
            Your trading balance updates when the deposit settles — then you can trade.
          </li>
        </ol>
        <div className="callout">
          <strong>Note</strong>
          <p>Keep a little STRK in the Starknet wallet for gas. Deposits fail if the account cannot pay fees.</p>
        </div>
      </section>

      <DocPager current="/deposit" />
    </article>
  );
}
