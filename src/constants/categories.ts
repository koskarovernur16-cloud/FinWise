// Figma 9.3 Transactions және 9.4 Categories бөлімдерінің деректері мен түстері

// Figma-дағы көк түстер (категория плиткалары, сомалар)
export const catColors = {
  blue: '#0068FF',      // белсенді плитка / Income-Expense карточкасы басылғанда
  lightBlue: '#6DB6FE', // қарапайым плитка, иконка фоны
  green: '#00D09E',     // жоғарғы жасыл бөлік
  panel: '#F1FFF3',     // ақшыл панель
  input: '#DFF7E2',     // input фоны
  dark: '#052224',      // қара мәтін, progress bar
  white: '#FFFFFF',
} as const;

export const EXPENSE_LIMIT = 20000; // progress bar-дағы $20,000.00

export type ExpenseCategory = {
  id: string;
  name: string;
  icon: string;
};

export type Expense = {
  id: number;
  categoryId: string;
  title: string;
  amount: number;
  date: string; // '2026-04-30'
  time: string; // '18:27'
  message?: string;
};

export type SavingGoal = {
  id: string;
  name: string;
  icon: string;
  goal: number;
};

export type Deposit = {
  id: number;
  goalId: string;
  title: string;
  amount: number;
  date: string;
  time: string;
  message?: string;
};

// 9.4.0 — категориялар торы. «Savings» мен «More» бөлек өңделеді
export const DEFAULT_CATEGORIES: ExpenseCategory[] = [
  { id: 'food', name: 'Food', icon: '🍴' },
  { id: 'transport', name: 'Transport', icon: '🚌' },
  { id: 'medicine', name: 'Medicine', icon: '💊' },
  { id: 'groceries', name: 'Groceries', icon: '🛒' },
  { id: 'rent', name: 'Rent', icon: '🔑' },
  { id: 'gifts', name: 'Gifts', icon: '🎁' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎟' },
];

export const NEW_CATEGORY_ICON = '🏷';
export const NEW_GOAL_ICON = '🎯';

let seq = 1;
const e = (categoryId: string, title: string, amount: number, date: string, time: string): Expense => ({
  id: seq++, categoryId, title, amount, date, time,
});

// 9.4.1 – 9.4.7 Figma-дағы мысал шығындар
export const INITIAL_EXPENSES: Expense[] = [
  e('food', 'Dinner', 26.0, '2026-04-30', '18:27'),
  e('food', 'Delivery Pizza', 18.35, '2026-04-24', '15:00'),
  e('food', 'Lunch', 15.4, '2026-04-15', '12:30'),
  e('food', 'Brunch', 12.13, '2026-04-08', '9:30'),
  e('food', 'Dinner', 27.2, '2026-03-31', '20:50'),

  e('transport', 'Fuel', 3.53, '2026-03-30', '18:27'),
  e('transport', 'Car Parts', 26.75, '2026-03-30', '15:00'),
  e('transport', 'New Tires', 373.99, '2026-02-10', '12:47'),
  e('transport', 'Car Wash', 9.74, '2026-02-09', '9:30'),
  e('transport', 'Public Transport', 1.24, '2026-02-01', '7:50'),

  e('groceries', 'Pantry', 53.59, '2026-03-10', '18:27'),
  e('groceries', 'Snacks', 35.03, '2026-03-01', '15:00'),
  e('groceries', 'Canned Food', 11.82, '2026-02-28', '10:47'),
  e('groceries', 'Veggies', 14.79, '2026-02-20', '7:30'),
  e('groceries', 'Groceries', 175.35, '2026-02-01', '18:50'),

  e('rent', 'Rent', 674.4, '2026-04-15', '18:27'),
  e('rent', 'Rent', 674.4, '2026-03-15', '15:00'),
  e('rent', 'Rent', 674.4, '2026-02-15', '11:47'),
  e('rent', 'Rent', 674.4, '2026-01-15', '18:50'),

  e('gifts', 'Perfume', 30.0, '2026-04-28', '10:27'),
  e('gifts', 'Make-Up', 60.35, '2026-04-15', '16:28'),
  e('gifts', 'Teddy Bear', 20.0, '2026-03-10', '8:30'),
  e('gifts', 'Cooking Lessons', 128.0, '2026-03-02', '14:24'),
  e('gifts', 'Toys For Dani', 50.2, '2026-02-18', '11:15'),

  e('medicine', 'Acetaminophen', 2.0, '2026-04-30', '12:11'),
  e('medicine', 'Vitamin C', 8.2, '2026-03-20', '12:30'),
  e('medicine', 'Muscle Pain Cream', 10.13, '2026-03-12', '9:30'),
  e('medicine', 'Aspirin', 2.2, '2026-02-02', '18:30'),

  e('entertainment', 'Cinema', 30.0, '2026-04-29', '20:15'),
  e('entertainment', 'Netflix', 12.27, '2026-04-12', '16:15'),
  e('entertainment', 'Karaoke', 10.0, '2026-04-05', '18:00'),
  e('entertainment', 'Video Game', 60.2, '2026-03-24', '20:50'),
  e('entertainment', 'Netflix', 12.27, '2026-03-12', '16:15'),
];

// 9.4.8 — жинақ мақсаттары
export const DEFAULT_GOALS: SavingGoal[] = [
  { id: 'travel', name: 'Travel', icon: '✈️', goal: 1962.93 },
  { id: 'house', name: 'New House', icon: '🏠', goal: 569200 },
  { id: 'car', name: 'Car', icon: '🚗', goal: 14390 },
  { id: 'wedding', name: 'Wedding', icon: '💍', goal: 34700 },
];

let dseq = 1;
const d = (goalId: string, title: string, amount: number, date: string, time: string): Deposit => ({
  id: dseq++, goalId, title, amount, date, time,
});

export const INITIAL_DEPOSITS: Deposit[] = [
  d('travel', 'Travel Deposit', 217.77, '2026-04-30', '19:56'),
  d('travel', 'Travel Deposit', 217.77, '2026-04-14', '17:42'),
  d('travel', 'Travel Deposit', 217.77, '2026-04-02', '12:30'),

  d('house', 'House Deposit', 477.77, '2026-04-05', '19:56'),
  d('house', 'House Deposit', 102.67, '2026-01-16', '20:25'),
  d('house', 'House Deposit', 45.04, '2026-01-02', '15:56'),

  d('car', 'Car Deposit', 387.32, '2026-07-05', '14:16'),
  d('car', 'Car Deposit', 122.99, '2026-05-30', '21:45'),
  d('car', 'Car Deposit', 85.94, '2026-05-05', '14:25'),

  d('wedding', 'Wedding Deposit', 87.32, '2026-11-15', '18:46'),
  d('wedding', 'Wedding Deposit', 22.99, '2026-09-30', '21:45'),
  d('wedding', 'Wedding Deposit', 185.94, '2026-09-15', '12:25'),
];
