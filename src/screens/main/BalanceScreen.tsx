import React from 'react';
import { View, Text } from 'react-native';
import { TransactionRow } from '../../components';
import { common } from '../../styles/common';
import { money } from '../../utils/format';
import { Transactions } from '../../hooks/useTransactions';
import { Item } from '../../types';

type Props = {
  tx: Transactions;
  onOpenItem: (item: Item) => void;
};

export default function BalanceScreen({ tx, onOpenItem }: Props) {
  return (
    <View style={common.content}>
      <View style={common.balanceCard}>
        <Text style={common.whiteText}>Total Balance</Text>
        <Text style={common.bigMoney}>{money(tx.balance)}</Text>
        <Text style={common.whiteText}>Income: {money(tx.income)}</Text>
        <Text style={common.whiteText}>Expense: {money(tx.expense)}</Text>
      </View>

      <Text style={common.sectionTitle}>Transactions</Text>
      {tx.data.map(item => (
        <TransactionRow key={item.id} item={item} onPress={onOpenItem} />
      ))}
    </View>
  );
}
