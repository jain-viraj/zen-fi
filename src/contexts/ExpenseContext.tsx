
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface ExpenseContextType {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  deleteExpense: (id: string) => void;
  totalExpenses: number;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export const useExpenses = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpenseProvider');
  }
  return context;
};

export const ExpenseProvider = ({ children }: { children: ReactNode }) => {
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: '1', amount: 45.50, category: 'Food', description: 'Grocery shopping', date: '2024-05-20' },
    { id: '2', amount: 25.00, category: 'Transportation', description: 'Gas', date: '2024-05-21' },
    { id: '3', amount: 15.99, category: 'Entertainment', description: 'Movie ticket', date: '2024-05-22' }
  ]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    setExpenses(prev => [newExpense, ...prev]);
  };

  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const totalExpenses = expenses.reduce((sum, exp) => sum + exp.amount, 0);

  return (
    <ExpenseContext.Provider value={{ expenses, addExpense, deleteExpense, totalExpenses }}>
      {children}
    </ExpenseContext.Provider>
  );
};
