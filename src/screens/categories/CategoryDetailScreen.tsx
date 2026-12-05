// Figma 9.4.1 – 9.4.7: Food, Transport, Groceries, Rent, Gifts, Medicine, Entertainment
// (бір экран — кез келген категорияға жарайды)
import React from 'react';
import { View } from 'react-native';
import { Expense } from '../../constants/categories';
import { money } from '../../utils/format';
import { timeAndDay } from '../../utils/months';
import { EntryRow, MonthList, PillButton } from './ui';

type Props = {
  icon: string;
  expenses: Expense[];
  onAdd: () => void;
  onCalendar: () => void;
};

export default function CategoryDetailScreen({ icon, expenses, onAdd, onCalendar }: Props) {
  return (
    <View>
      <MonthList
        items={expenses}
        onCalendar={onCalendar}
        renderItem={(x, i) => (
          <EntryRow
            icon={icon}
            title={x.title}
            subtitle={timeAndDay(x.date, x.time)}
            amount={`-${money(x.amount)}`}
            dark={i % 2 === 1}
          />
        )}
      />
      <PillButton title="Add Expenses" onPress={onAdd} />
    </View>
  );
}
