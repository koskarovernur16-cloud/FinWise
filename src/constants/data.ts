import { Category, Filter, Item } from '../types';

export const STARTING_BALANCE = 7793;
export const DEFAULT_NAME = 'Adilbek';
export const DEFAULT_EMAIL = 'user@email.com';

export const CATEGORIES: Category[] = ['Income', 'Expense'];
export const FILTERS: Filter[] = ['All', 'Income', 'Expense'];

export const initialData: Item[] = [
  { id: 1, name: 'Shopping', category: 'Expense', amount: 120, date: '2026-11-22', icon: '🛍' },
  { id: 2, name: 'Salary', category: 'Income', amount: 2000, date: '2026-11-22', icon: '💰' },
  { id: 3, name: 'Food', category: 'Expense', amount: 45, date: '2026-11-21', icon: '🍔' },
  { id: 4, name: 'Transport', category: 'Expense', amount: 20, date: '2026-11-20', icon: '🚕' },
  { id: 5, name: 'Gift', category: 'Income', amount: 150, date: '2026-11-19', icon: '🎁' },
  { id: 6, name: 'Clothes', category: 'Expense', amount: 80, date: '2026-11-18', icon: '👕' },
  { id: 7, name: 'Freelance', category: 'Income', amount: 500, date: '2026-11-15', icon: '💵' },
];

export const NOTIFICATIONS = [
  { icon: '▣', title: 'Reminder', text: 'Time to pay your monthly bills.' },
  { icon: '◉', title: 'New Update', text: 'Your account has been updated.' },
  { icon: '$', title: 'Transaction', text: 'A new transaction completed.' },
  { icon: '✓', title: 'Security Alert', text: 'Your account is safe.' },
  { icon: '$', title: 'Income Received', text: 'You received a payment.' },
  { icon: '✓', title: 'Payment Success', text: 'Your payment was successful.' },
];
