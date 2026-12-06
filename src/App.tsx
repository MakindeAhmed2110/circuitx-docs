import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { DocsLayout } from './components/DocsLayout';
import { ConnectPage } from './pages/ConnectPage';
import { DepositPage } from './pages/DepositPage';
import { FaqPage } from './pages/FaqPage';
import { HomePage } from './pages/HomePage';
import { MarketsPage } from './pages/MarketsPage';
import { ThesisPage } from './pages/ThesisPage';
import { TradePage } from './pages/TradePage';
import { WithdrawPage } from './pages/WithdrawPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DocsLayout />}>
          <Route index element={<HomePage />} />
          <Route path="thesis" element={<ThesisPage />} />
          <Route path="connect" element={<ConnectPage />} />
          <Route path="deposit" element={<DepositPage />} />
          <Route path="trade" element={<TradePage />} />
          <Route path="markets" element={<MarketsPage />} />
          <Route path="withdraw" element={<WithdrawPage />} />
          <Route path="faq" element={<FaqPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
