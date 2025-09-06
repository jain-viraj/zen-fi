import React from 'react';
import { Button } from '@/components/ui/button';
import { Home, PieChart, Receipt, LogOut } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  userEmail: string;
}

export function Navigation({ currentPage, onNavigate, onLogout, userEmail }: NavigationProps) {
  return (
    <div className="fixed top-0 left-0 h-screen w-64 bg-white border-r p-4 flex flex-col">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800">FinFlow</h2>
        <p className="text-sm text-gray-500 mt-2">{userEmail}</p>
      </div>

      <nav className="flex-1 space-y-2">
        <Button
          variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
          className="w-full justify-start"
          onClick={() => onNavigate('dashboard')}
        >
          <Home className="mr-2 h-5 w-5" />
          Dashboard
        </Button>

        <Button
          variant={currentPage === 'investments' ? 'default' : 'ghost'}
          className="w-full justify-start"
          onClick={() => onNavigate('investments')}
        >
          <PieChart className="mr-2 h-5 w-5" />
          Investments
        </Button>

        <Button
          variant={currentPage === 'tax' ? 'default' : 'ghost'}
          className="w-full justify-start"
          onClick={() => onNavigate('tax')}
        >
          <Receipt className="mr-2 h-5 w-5" />
          Tax Planning
        </Button>
      </nav>

      <Button
        variant="ghost"
        className="mt-auto w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
        onClick={onLogout}
      >
        <LogOut className="mr-2 h-5 w-5" />
        Logout
      </Button>
    </div>
  );
} 