import { Page } from '../types';

// Страницы, на которых показываются верхний Header и нижняя навигация.
// Если страницы нет в этом списке — она открывается "на весь экран" (логин и т.д.)
export const NAV_PAGE_TITLES: Partial<Record<Page, string>> = {
  home: 'Home',
  balance: 'Account Balance',
  notification: 'Notification',
  analysis: 'Quick Analysis',
  transaction: 'Transaction',
  search: 'Search',
  calendar: 'Calendar',
  profile: 'My Profile',
};

export const TABS: { id: Page; icon: string; label: string }[] = [
  { id: 'home', icon: '⌂', label: 'Home' },
  { id: 'analysis', icon: '▥', label: 'Analysis' },
  { id: 'transaction', icon: '⇄', label: 'Transaction' },
  { id: 'notification', icon: '♧', label: 'Notice' },
  { id: 'profile', icon: '♙', label: 'Profile' },
];
