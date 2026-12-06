import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';

export function WithdrawPage() {
  return (
    <article className="doc">
      <DocHeader
        title="Withdraw funds"
        lead="Move equity out of your trading account, then bridge USDC from Arbitrum back toward your Starknet wallet."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          Withdrawal is two stages: first from Hyperliquid trading to your Arbitrum address, then an optional bridge
          from Arbitrum USDC to Starknet. CircuitX shows Arbitrum balances on Portfolio while funds are in transit.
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
            Funds settle to your Arbitrum trading address as USDC.
          </li>
          <li>
            <strong>Check the Arbitrum wallet card</strong>
            Portfolio shows the transit balance until you bridge.
          </li>
        </ol>
      </section>

      <section className="doc-section" id="bridge">
        <h2>Back to Starknet</h2>
        <p>
          Bridging from Arbitrum requires a small amount of ETH on that address for gas. Approve and deposit when
          prompted; CircuitX does not sponsor Arbitrum gas.
        </p>
        <div className="callout">
          <strong>Important</strong>
          <p>If USDC is on Arbitrum but ETH is zero, top up ETH first, then use Bridge on the Arbitrum wallet card.</p>
        </div>
      </section>

      <DocPager current="/withdraw" />
    </article>
  );
}
