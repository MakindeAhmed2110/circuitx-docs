import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';
import { APP_URL } from '../content/nav';

export function ConnectPage() {
  return (
    <article className="doc">
      <DocHeader
        title="Connect your wallet"
        lead="CircuitX uses Privy to create a Starknet wallet and a trading account tied to the same login."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          When you connect, CircuitX generates two linked accounts: a Starknet wallet for onchain funding, and an EVM
          trading wallet used for perpetual positions. Log in the same way next time to recover the same pair.
        </p>
      </section>

      <section className="doc-section" id="steps">
        <h2>Connection steps</h2>
        <ol className="steps">
          <li>
            <strong>Open CircuitX</strong>
            Go to{' '}
            <a className="inline" href={APP_URL} target="_blank" rel="noreferrer">
              circuitx.trade
            </a>{' '}
            and click <code>Connect wallet</code>.
          </li>
          <li>
            <strong>Choose email or wallet</strong>
            Continue with email OTP or an EVM wallet login through Privy.
          </li>
          <li>
            <strong>Wait for setup</strong>
            CircuitX creates your Starknet account and trading account, then links the app signer.
          </li>
          <li>
            <strong>You are ready</strong>
            Once setup finishes, your header balance and portfolio views unlock.
          </li>
        </ol>
      </section>

      <section className="doc-section" id="accounts">
        <h2>Your two accounts</h2>
        <ul>
          <li>
            <strong>Starknet wallet</strong> — holds STRK/USDC on Starknet. Used for deposits into trading.
          </li>
          <li>
            <strong>Trading account</strong> — the Hyperliquid balance you trade with. Funded from Starknet via the
            deposit bridge.
          </li>
        </ul>
        <div className="callout">
          <strong>Tip</strong>
          <p>
            Seeing $0 while you still hold USDC on Starknet usually means the trading account is empty. Deposit first.
          </p>
        </div>
      </section>

      <DocPager current="/connect" />
    </article>
  );
}
