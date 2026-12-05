export type Page =
  | 'login' | 'signup' | 'forgot' | 'pin'
  | 'newPassword' | 'success' | 'fingerprint'
  | 'home' | 'notification' | 'balance'
  | 'analysis' | 'transaction' | 'search'
  | 'calendar' | 'profile'
  | 'categories'
  | 'splash' | 'onboarding1' | 'onboarding2';

export type Navigate = (page: Page) => void;

export type Period = 'Daily' | 'Weekly' | 'Monthly' | 'Yearly';

export type Category = 'Income' | 'Expense';

export type Filter = 'All' | Category;

export type Item = {
  id: number;
  name: string;
  category: Category;
  amount: number;
  date: string;
  icon: string;
  label?: string; // Figma 9.3: «Monthly», «Pantry», «Rent»... (бос болса — category)
  time?: string;  // «18:27»
};