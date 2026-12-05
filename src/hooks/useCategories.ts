import { useState } from 'react';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_GOALS,
  Deposit,
  Expense,
  ExpenseCategory,
  INITIAL_DEPOSITS,
  INITIAL_EXPENSES,
  NEW_CATEGORY_ICON,
  NEW_GOAL_ICON,
  SavingGoal,
} from '../constants/categories';

// Categories бөлімінің (Figma 9.4) барлық логикасы:
// категориялар, әр категорияның шығындары, жинақ мақсаттары мен салымдар
export function useCategories() {
  const [categories, setCategories] = useState<ExpenseCategory[]>(DEFAULT_CATEGORIES);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [goals, setGoals] = useState<SavingGoal[]>(DEFAULT_GOALS);
  const [deposits, setDeposits] = useState<Deposit[]>(INITIAL_DEPOSITS);

  const expensesOf = (categoryId: string) =>
    expenses.filter(x => x.categoryId === categoryId);

  const depositsOf = (goalId: string) =>
    deposits.filter(x => x.goalId === goalId);

  const savedFor = (goalId: string) =>
    depositsOf(goalId).reduce((sum, x) => sum + x.amount, 0);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses(old => [{ ...expense, id: Date.now() }, ...old]);
  };

  const addDeposit = (deposit: Omit<Deposit, 'id'>) => {
    setDeposits(old => [{ ...deposit, id: Date.now() }, ...old]);
  };

  // 9.4.9 New Category. false қайтарса — мұндай атау бар немесе бос
  const addCategory = (name: string) => {
    const clean = name.trim();
    if (!clean) return false;
    const exists = categories.some(c => c.name.toLowerCase() === clean.toLowerCase());
    if (exists) return false;
    setCategories(old => [
      ...old,
      { id: `custom-${Date.now()}`, name: clean, icon: NEW_CATEGORY_ICON },
    ]);
    return true;
  };

  // Savings → «Add More»: жаңа жинақ мақсаты
  const addGoal = (name: string, goal: number) => {
    const clean = name.trim();
    if (!clean || !(goal > 0)) return false;
    const exists = goals.some(g => g.name.toLowerCase() === clean.toLowerCase());
    if (exists) return false;
    setGoals(old => [...old, { id: `goal-${Date.now()}`, name: clean, icon: NEW_GOAL_ICON, goal }]);
    return true;
  };

  return {
    categories,
    goals,
    expensesOf,
    depositsOf,
    savedFor,
    addExpense,
    addDeposit,
    addCategory,
    addGoal,
  };
}

export type Categories = ReturnType<typeof useCategories>;
