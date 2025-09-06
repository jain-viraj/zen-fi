import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface IncomeSource {
  id: string;
  name: string;
  amount: number;
  type: 'salary' | 'freelance' | 'investment' | 'business' | 'other';
  frequency: 'monthly' | 'quarterly' | 'yearly';
}

interface IncomeContextType {
  incomeSources: IncomeSource[];
  addIncomeSource: (income: Omit<IncomeSource, 'id'>) => void;
  updateIncomeSource: (id: string, field: keyof IncomeSource, value: any) => void;
  deleteIncomeSource: (id: string) => void;
  totalMonthlyIncome: number;
  totalYearlyIncome: number;
}

const IncomeContext = createContext<IncomeContextType | undefined>(undefined);

export const useIncome = () => {
  const context = useContext(IncomeContext);
  if (context === undefined) {
    throw new Error('useIncome must be used within an IncomeProvider');
  }
  return context;
};

interface IncomeProviderProps {
  children: ReactNode;
}

export const IncomeProvider: React.FC<IncomeProviderProps> = ({ children }) => {
  const [incomeSources, setIncomeSources] = useState<IncomeSource[]>([
    {
      id: '1',
      name: 'Primary Salary',
      amount: 50000,
      type: 'salary',
      frequency: 'monthly'
    }
  ]);

  const addIncomeSource = (income: Omit<IncomeSource, 'id'>) => {
    const newIncome: IncomeSource = {
      ...income,
      id: Date.now().toString()
    };
    setIncomeSources(prev => [...prev, newIncome]);
  };

  const updateIncomeSource = (id: string, field: keyof IncomeSource, value: any) => {
    setIncomeSources(prev => prev.map(income => 
      income.id === id ? { ...income, [field]: value } : income
    ));
  };

  const deleteIncomeSource = (id: string) => {
    setIncomeSources(prev => prev.filter(income => income.id !== id));
  };

  const totalMonthlyIncome = incomeSources.reduce((total, source) => {
    let monthlyAmount = source.amount;
    if (source.frequency === 'quarterly') {
      monthlyAmount = source.amount / 3;
    } else if (source.frequency === 'yearly') {
      monthlyAmount = source.amount / 12;
    }
    return total + monthlyAmount;
  }, 0);

  const totalYearlyIncome = totalMonthlyIncome * 12;

  const value: IncomeContextType = {
    incomeSources,
    addIncomeSource,
    updateIncomeSource,
    deleteIncomeSource,
    totalMonthlyIncome,
    totalYearlyIncome
  };

  return (
    <IncomeContext.Provider value={value}>
      {children}
    </IncomeContext.Provider>
  );
}; 