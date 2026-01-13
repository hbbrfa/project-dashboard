import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { SummaryCards } from './components/SummaryCards';
import { SalesChart } from './components/SalesChart';
import { OrdersTable } from './components/OrdersTable';
import { ProductPage } from './components/ProductPage';
import { TransactionPage } from './components/TransactionPage';
import { CustomerPage } from './components/CustomerPage';
import { ReportPage } from './components/ReportPage';
import { ShippingPage } from './components/ShippingPage';
import { SettingsPage } from './components/SettingsPage';
import { LoginPage } from './components/LoginPage';
import { SplashScreen } from './components/SplashScreen';
import { useState } from 'react';

export default function App() {
  const [currentPage, setCurrentPage] = useState('Dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('Dashboard'); // Reset to dashboard when logout
  };

  // Show splash screen first
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  // Show login page if not logged in
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="flex h-screen bg-[#0a0f1e] overflow-hidden">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header currentPage={currentPage} onLogout={handleLogout} />
        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1200px] mx-auto space-y-6">
            {currentPage === 'Dashboard' && (
              <>
                <SummaryCards />
                <SalesChart />
                <OrdersTable />
              </>
            )}
            {currentPage === 'Produk' && <ProductPage />}
            {currentPage === 'Transaksi' && <TransactionPage />}
            {currentPage === 'Customer' && <CustomerPage />}
            {currentPage === 'Laporan' && <ReportPage />}
            {currentPage === 'Pengiriman' && <ShippingPage />}
            {currentPage === 'Pengaturan' && <SettingsPage />}
          </div>
        </main>
      </div>
    </div>
  );
}