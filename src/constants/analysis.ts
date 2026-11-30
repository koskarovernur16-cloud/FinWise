import { Period } from '../types';

export const PERIODS: Period[] = ['Daily', 'Weekly', 'Monthly', 'Yearly'];

export const CHART_VALUES: Record<Period, number[]> = {
  Daily: [45, 75, 55, 90, 65, 100, 70],
  Weekly: [65, 50, 90, 75, 100, 60, 85],
  Monthly: [55, 80, 65, 95, 70, 100, 75],
  Yearly: [70, 60, 85, 65, 95, 80, 100],
};

export const CHART_LABELS: Record<Period, string[]> = {
  Daily: ['M', 'T', 'W', 'T', 'F', 'S', 'S'],
  Weekly: ['1', '2', '3', '4', '5', '6', '7'],
  Monthly: ['1', '5', '10', '15', '20', '25', '30'],
  Yearly: ['J', 'F', 'M', 'A', 'M', 'J', 'J'],
};
