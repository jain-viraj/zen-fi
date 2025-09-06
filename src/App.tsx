import React, { useState } from 'react';
import { LoginPage } from '@/components/auth/LoginPage';
import { Navigation } from '@/components/layout/Navigation';
import { ExpenseProvider } from '@/contexts/ExpenseContext';
import { IncomeProvider, useIncome } from '@/contexts/IncomeContext';
import { Toaster } from '@/components/ui/toaster';
import { Card } from '@/components/ui/card';
import ExpenseTracker from '@/components/ExpenseTracker';
import FinancialTools from '@/components/FinancialTools';
import { InvestmentTracker } from '@/components/InvestmentTracker';
import { TaxOptimizer } from '@/components/TaxOptimizer';
import { TrendingUp, TrendingDown } from 'lucide-react';

// Custom Rupee icon component
const RupeeIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 3h12"/>
    <path d="M6 8h12"/>
    <path d="M6 13l8.5 8"/>
    <path d="M15 13c-2.5 0-5-1.5-5-4"/>
  </svg>
);

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleLogin = (email: string) => {
    setIsAuthenticated(true);
    setUserEmail(email);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserEmail('');
    setCurrentPage('dashboard');
  };

  if (!isAuthenticated) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <IncomeProvider>
      <ExpenseProvider>
        <div className="min-h-screen bg-gray-50">
          <Navigation
            currentPage={currentPage}
            onNavigate={setCurrentPage}
            onLogout={handleLogout}
            userEmail={userEmail}
          />
          <div className="ml-64 p-8">
            <AppContent currentPage={currentPage} setCurrentPage={setCurrentPage} />
          </div>
        </div>
        <Toaster />
      </ExpenseProvider>
    </IncomeProvider>
  );
}

function AppContent({ currentPage, setCurrentPage }: { currentPage: string; setCurrentPage: (page: string) => void }) {
  const { incomeSources, totalMonthlyIncome } = useIncome();

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return (
          <div className="space-y-6">
            {/* Total Income Display */}
            <Card className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <RupeeIcon />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-green-800">₹{totalMonthlyIncome.toLocaleString()}</h2>
                    <p className="text-green-600 font-medium">Total Monthly Income</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-green-600">From {incomeSources.length} source{incomeSources.length !== 1 ? 's' : ''}</p>
                  <p className="text-xs text-green-500">
                    {incomeSources.map(s => s.name).join(', ')}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-6">Expense Dashboard</h2>
              <ExpenseTracker />
            </Card>
            <FinancialTools />
          </div>
        );
      case 'investments':
        return (
          <div className="space-y-6 pb-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Investment Portfolio</h2>
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                ← Back to Dashboard
              </button>
            </div>
            <InvestmentTracker />
          </div>
        );
      case 'tax':
        return (
          <div className="space-y-6 pb-8">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold">Tax Planning</h2>
              <button 
                onClick={() => setCurrentPage('dashboard')}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                ← Back to Dashboard
              </button>
            </div>
            <TaxOptimizer />
          </div>
        );
      default:
        return null;
    }
  };

  return renderPage();
}

export default App;
