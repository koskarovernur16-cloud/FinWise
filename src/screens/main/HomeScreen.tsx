import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TransactionRow } from '../../components';
import { colors } from '../../constants/colors';
import { DEFAULT_NAME } from '../../constants/data';
import { common } from '../../styles/common';
import { money } from '../../utils/format';
import { Transactions } from '../../hooks/useTransactions';
import { Filter, Item, Navigate } from '../../types';

type Props = {
  name: string;
  tx: Transactions;
  go: Navigate;
  onOpenItem: (item: Item) => void;
};

export default function HomeScreen({ name, tx, go, onOpenItem }: Props) {
  const openTransactions = (filter: Filter) => {
    tx.setFilter(filter);
    go('transaction');
  };

  return (
    <View style={common.content}>
      <Text style={common.heading}>Hello, {name || DEFAULT_NAME} 👋</Text>
      <Text style={common.muted}>Welcome to FinWise</Text>

      <TouchableOpacity style={common.balanceCard} onPress={() => go('balance')}>
        <Text style={common.whiteText}>Total Balance</Text>
        <Text style={common.bigMoney}>{money(tx.balance)}</Text>
        <Text style={common.whiteText}>**** **** **** 2026</Text>
        <Text style={common.whiteText}>Tap to view details →</Text>
      </TouchableOpacity>

      <View style={common.twoCards}>
        <TouchableOpacity style={common.statCard} onPress={() => openTransactions('Income')}>
          <Text style={common.muted}>Income</Text>
          <Text style={common.heading}>{money(tx.income)}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={common.statCard} onPress={() => openTransactions('Expense')}>
          <Text style={common.muted}>Expense</Text>
          <Text style={common.heading}>{money(tx.expense)}</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.analysisLink} onPress={() => go('analysis')}>
        <Text style={common.sectionTitle}>Quick Analysis →</Text>
        <Text style={common.muted}>View Daily, Weekly, Monthly, Yearly</Text>
      </TouchableOpacity>

      <View style={common.rowBetween}>
        <Text style={common.sectionTitle}>Recent Transactions</Text>
        <TouchableOpacity onPress={() => openTransactions('All')}>
          <Text style={common.link}>See All</Text>
        </TouchableOpacity>
      </View>

      {tx.data.slice(0, 3).map(item => (
        <TransactionRow key={item.id} item={item} onPress={onOpenItem} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  analysisLink: {
    backgroundColor: colors.mint,
    borderRadius: 15,
    padding: 15,
    marginVertical: 12,
  },
});
