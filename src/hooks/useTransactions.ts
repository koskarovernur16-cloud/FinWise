import { useMemo, useState } from 'react';
import { Category, Filter, Item } from '../types';
import { initialData, STARTING_BALANCE } from '../constants/data';
import { todayString } from '../utils/date';

const sumByCategory = (items: Item[], category: Category) =>
  items
    .filter(x => x.category === category)
    .reduce((sum, x) => sum + x.amount, 0);

// Вся логика транзакций: список, фильтр, поиск, суммы, добавление
export function useTransactions() {
  const [data, setData] = useState<Item[]>(initialData);
  const [filter, setFilter] = useState<Filter>('All');
  const [search, setSearch] = useState('');

  const income = useMemo(() => sumByCategory(data, 'Income'), [data]);
  const expense = useMemo(() => sumByCategory(data, 'Expense'), [data]);
  const balance = STARTING_BALANCE + income - expense;

  const visibleData = useMemo(
    () =>
      data.filter(item => {
        const matchesFilter = filter === 'All' || item.category === filter;
        const matchesSearch = item.name
          .toLowerCase()
          .includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
      }),
    [data, filter, search],
  );

  // extra — міндетті емес: Categories беті иконка, күн, уақыт, label жібереді
  const addTransaction = (
    name: string,
    amount: number,
    category: Category,
    extra: Partial<Pick<Item, 'icon' | 'date' | 'time' | 'label'>> = {},
  ) => {
    const item: Item = {
      id: Date.now(),
      name,
      category,
      amount,
      date: todayString(),
      icon: category === 'Income' ? '💰' : '🛍',
      ...extra,
    };
    setData(old => [item, ...old]);
  };

  return {
    data,
    filter, setFilter,
    search, setSearch,
    income, expense, balance,
    visibleData,
    addTransaction,
  };
}

export type Transactions = ReturnType<typeof useTransactions>;
