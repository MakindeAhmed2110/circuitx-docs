import { Link } from 'react-router';
import { DocHeader } from '../components/DocHeader';
import { DocPager } from '../components/DocPager';

export function FaqPage() {
  return (
    <article className="doc">
      <DocHeader
        title="FAQ"
        lead="Quick answers about balances, accounts, and how CircuitX fits together."
      />

      <section className="doc-section" id="overview">
        <h2>Overview</h2>
        <p>
          CircuitX is a perpetual trading app on Starknet. Funding happens from your Starknet wallet; trading happens
          on the linked trading account after deposit.
        </p>
      </section>

      <section className="doc-section" id="balances">
        <h2>Balances</h2>
        <h3>Why is trading balance $0 if I have USDC on Starknet?</h3>
        <p>
          Those are separate balances. Deposit from Portfolio (or the trade fund modal) to move Starknet funds into
          trading equity.
        </p>
        <h3>Where did my withdrawal go?</h3>
        <p>
          Trading withdrawals leave your trading balance first and may show as in-transit on Portfolio. Use Bridge when
          you are ready to return USDC to your Starknet wallet.
        </p>
      </section>

      <section className="doc-section" id="security">
        <h2>Security</h2>
        <h3>What secures my login?</h3>
        <p>
          Authentication runs through Privy. Use the same email or wallet method each time to recover the same Starknet
          and trading accounts.
        </p>
        <h3>Is CircuitX post-quantum?</h3>
        <p>
          CircuitX is built on Starknet — the chain driving a post-quantum, AI-ready L1 — with mainnet trading live
          today and a post-quantum testnet path on a ~45-day horizon. See the{' '}
          <Link className="inline" to="/thesis">
            post-quantum thesis
          </Link>{' '}
          for the full founder note.
        </p>
      </section>

      <DocPager current="/faq" />
    </article>
  );
}
