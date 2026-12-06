import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';

export function WithdrawPage() {
  return (
    <article className="doc">
      <DocHeader
        title="Withdraw funds"
        lead="Move equity out of your trading account, then bridge USDC back to your Starknet wallet."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          Withdrawal is two stages: first out of your CircuitX trading balance, then an optional bridge back to
          Starknet. Portfolio shows any in-transit balance until the bridge completes.
        </p>
      </section>

      <section className="doc-section" id="steps">
        <h2>Withdraw steps</h2>
        <ol className="steps">
          <li>
            <strong>Open Portfolio → Withdraw</strong>
            Enter the USDC amount to pull from trading equity.
          </li>
          <li>
            <strong>Confirm the trading withdrawal</strong>
            Funds leave your trading balance and appear as an in-transit balance on Portfolio.
          </li>
          <li>
            <strong>Check Portfolio</strong>
            Review the transit card until you are ready to bridge back to Starknet.
          </li>
        </ol>
      </section>

      <section className="doc-section" id="bridge">
        <h2>Back to Starknet</h2>
        <p>
          Use <code>Bridge</code> on the transit balance when you want USDC back in your Starknet wallet. Follow the
          on-screen prompts to approve and complete the transfer.
        </p>
        <div className="callout">
          <strong>Tip</strong>
          <p>Keep a little STRK in your Starknet wallet for gas once funds return onchain.</p>
        </div>
      </section>

      <DocPager current="/withdraw" />
    </article>
  );
}
