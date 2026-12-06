import { useCallback } from 'react';

type DocHeaderProps = {
  kicker?: string;
  title: string;
  lead: string;
};

export function DocHeader({ kicker = 'Guide', title, lead }: DocHeaderProps) {
  const copyLink = useCallback(async () => {
    await navigator.clipboard.writeText(window.location.href);
  }, []);

  const copyForAi = useCallback(async () => {
    const article = document.querySelector('.doc')?.textContent?.trim() ?? `${title}\n\n${lead}`;
    await navigator.clipboard.writeText(article);
  }, [title, lead]);

  return (
    <header className="doc-header">
      <div>
        <div className="doc-kicker">{kicker}</div>
        <h1 className="doc-title">{title}</h1>
        <p className="doc-lead">{lead}</p>
      </div>
      <div className="doc-actions">
        <button type="button" className="doc-action" onClick={() => void copyLink()}>
          Copy link
        </button>
        <button type="button" className="doc-action" onClick={() => void copyForAi()}>
          Copy for AI
        </button>
      </div>
    </header>
  );
}
