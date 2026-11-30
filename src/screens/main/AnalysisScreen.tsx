import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { FilterTabs, TransactionRow } from '../../components';
import { colors } from '../../constants/colors';
import { CHART_LABELS, CHART_VALUES, PERIODS } from '../../constants/analysis';
import { common } from '../../styles/common';
import { money } from '../../utils/format';
import { Transactions } from '../../hooks/useTransactions';
import { Item, Navigate, Period } from '../../types';

type Props = {
  tx: Transactions;
  go: Navigate;
  onOpenItem: (item: Item) => void;
};

export default function AnalysisScreen({ tx, go, onOpenItem }: Props) {
  const [period, setPeriod] = useState<Period>('Daily');

  const values = CHART_VALUES[period];
  const labels = CHART_LABELS[period];

  return (
    <View style={common.content}>
      <Text style={common.heading}>Financial Analysis</Text>
      <Text style={common.muted}>Your financial overview</Text>

      <FilterTabs values={PERIODS} active={period} onChange={setPeriod} />

      <View style={styles.incomeCard}>
        <Text style={common.whiteText}>{period} Income</Text>
        <Text style={styles.incomeMoney}>{money(tx.income)}</Text>
        <Text style={common.whiteText}>Your total income</Text>
      </View>

      <View style={common.whiteCard}>
        <Text style={common.muted}>Total Expense</Text>
        <Text style={common.heading}>{money(tx.expense)}</Text>
        <Text style={{ color: colors.red, fontSize: 10 }}>Your total spending</Text>
      </View>

      <View style={common.whiteCard}>
        <Text style={common.sectionTitle}>Income & Expense Chart</Text>

        <View style={styles.chart}>
          {values.map((v, i) => (
            <View key={i} style={styles.chartColumn}>
              <View style={styles.bars}>
                <View style={[styles.incomeBar, { height: v * 0.85 }]} />
                <View style={[styles.expenseBar, { height: v * 0.48 }]} />
              </View>
              <Text style={common.muted}>{labels[i]}</Text>
            </View>
          ))}
        </View>

        <View style={styles.legend}>
          <Text style={{ color: colors.green, fontSize: 10 }}>● Income</Text>
          <Text style={{ color: colors.blue, fontSize: 10 }}>● Expense</Text>
        </View>
      </View>

      <View style={common.rowBetween}>
        <Text style={common.sectionTitle}>Recent Transactions</Text>
        <TouchableOpacity onPress={() => go('transaction')}>
          <Text style={common.link}>See All</Text>
        </TouchableOpacity>
      </View>

      {tx.data.slice(0, 4).map(item => (
        <TransactionRow key={item.id} item={item} onPress={onOpenItem} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  incomeCard: { backgroundColor: colors.green, borderRadius: 16, padding: 18, marginBottom: 12 },
  incomeMoney: { color: colors.white, fontSize: 25, fontWeight: 'bold', marginVertical: 10 },
  chart: {
    height: 155,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    borderBottomWidth: 1,
    borderBottomColor: colors.chartLine,
    marginTop: 15,
  },
  chartColumn: { flex: 1, alignItems: 'center' },
  bars: { height: 125, flexDirection: 'row', alignItems: 'flex-end', gap: 3 },
  incomeBar: { width: 9, backgroundColor: colors.green, borderRadius: 4 },
  expenseBar: { width: 9, backgroundColor: colors.blue, borderRadius: 4 },
  legend: { flexDirection: 'row', justifyContent: 'center', gap: 25, marginTop: 15 },
});
