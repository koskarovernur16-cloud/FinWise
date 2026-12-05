// Figma 9.3 Transactions:
//   9.3.0 Transactions — бәрі
//   9.3.1 Income  — Income карточкасын басқанда (көк болады, тек кірістер)
//   9.3.2 Expense — Expense карточкасын басқанда (көк болады, тек шығындар)
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { catColors as c } from '../../constants/categories';
import { money } from '../../utils/format';
import { groupByMonth, timeAndDay } from '../../utils/months';
import { Transactions } from '../../hooks/useTransactions';
import { Category, Item, Navigate } from '../../types';

type Props = {
  tx: Transactions;
  go: Navigate;
  onOpenItem: (item: Item) => void;
};

export default function TransactionScreen({ tx, go, onOpenItem }: Props) {
  // Карточканы қайта басса — қайтадан «All»
  const toggle = (category: Category) =>
    tx.setFilter(tx.filter === category ? 'All' : category);

  const items = tx.data.filter(x => tx.filter === 'All' || x.category === tx.filter);
  const groups = groupByMonth(items);
  let index = 0;

  return (
    <View>
      {/* Жасыл бөлік: Total Balance + Income / Expense */}
      <View style={styles.top}>
        <View style={styles.balanceCard}>
          <Text style={styles.cardLabel}>Total Balance</Text>
          <Text style={styles.balance}>{money(tx.balance)}</Text>
        </View>

        <View style={styles.cards}>
          <SummaryCard
            icon="↗"
            label="Income"
            value={money(tx.income)}
            active={tx.filter === 'Income'}
            onPress={() => toggle('Income')}
          />
          <SummaryCard
            icon="↘"
            label="Expense"
            value={money(tx.expense)}
            active={tx.filter === 'Expense'}
            blueValue
            onPress={() => toggle('Expense')}
          />
        </View>
      </View>

      {/* Ақшыл панель: айлар бойынша тізім */}
      <View style={styles.panel}>
        {groups.length === 0 && <Text style={styles.empty}>No transactions found</Text>}

        {groups.map((g, gi) => (
          <View key={g.key}>
            <View style={styles.monthRow}>
              <Text style={styles.month}>{g.title}</Text>
              {gi === 0 && (
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  <TouchableOpacity style={styles.iconBtn} onPress={() => go('search')}>
                    <Text style={{ fontSize: 12 }}>🔍</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.iconBtn} onPress={() => go('calendar')}>
                    <Text style={{ fontSize: 12 }}>📅</Text>
                  </TouchableOpacity>
                </View>
              )}
            </View>

            {g.items.map(item => (
              <Row key={item.id} item={item} dark={index++ % 2 === 1} onPress={() => onOpenItem(item)} />
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

type CardProps = {
  icon: string;
  label: string;
  value: string;
  active: boolean;
  blueValue?: boolean;
  onPress: () => void;
};

function SummaryCard({ icon, label, value, active, blueValue, onPress }: CardProps) {
  return (
    <TouchableOpacity style={[styles.card, active && { backgroundColor: c.blue }]} onPress={onPress}>
      <Text style={[styles.cardIcon, active && { color: c.white, borderColor: c.white }]}>{icon}</Text>
      <Text style={[styles.cardLabel, active && { color: c.white }]}>{label}</Text>
      <Text
        style={[
          styles.cardValue,
          blueValue && { color: c.blue },
          active && { color: c.white },
        ]}
      >
        {value}
      </Text>
    </TouchableOpacity>
  );
}

// Бір жол: иконка | атауы + уақыт | label | сома
function Row({ item, dark, onPress }: { item: Item; dark: boolean; onPress: () => void }) {
  const isIncome = item.category === 'Income';
  return (
    <TouchableOpacity style={styles.row} onPress={onPress}>
      <View style={[styles.rowIcon, { backgroundColor: dark ? c.blue : c.lightBlue }]}>
        <Text style={{ fontSize: 18 }}>{item.icon}</Text>
      </View>

      <View style={{ flex: 1.4 }}>
        <Text style={styles.rowName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.rowTime}>{timeAndDay(item.date, item.time)}</Text>
      </View>

      <View style={styles.sep} />
      <Text style={styles.rowLabel} numberOfLines={1}>{item.label ?? item.category}</Text>
      <View style={styles.sep} />

      <Text style={[styles.rowAmount, !isIncome && { color: c.blue }]}>
        {isIncome ? '' : '-'}{money(item.amount)}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  top: { backgroundColor: c.green, paddingHorizontal: 20, paddingBottom: 34 },
  balanceCard: {
    backgroundColor: c.panel, borderRadius: 14, paddingVertical: 10, alignItems: 'center',
  },
  balance: { fontSize: 20, fontWeight: 'bold', color: c.dark, marginTop: 2 },
  cards: { flexDirection: 'row', gap: 12, marginTop: 12 },
  card: {
    flex: 1, backgroundColor: c.panel, borderRadius: 14, paddingVertical: 10, alignItems: 'center',
  },
  cardIcon: {
    fontSize: 12, color: c.green, borderWidth: 1.5, borderColor: c.green,
    borderRadius: 5, paddingHorizontal: 4, marginBottom: 4,
  },
  cardLabel: { fontSize: 12, color: c.dark },
  cardValue: { fontSize: 16, fontWeight: 'bold', color: c.dark, marginTop: 2 },

  panel: {
    backgroundColor: c.panel, borderTopLeftRadius: 48, borderTopRightRadius: 48,
    marginTop: -22, paddingHorizontal: 18, paddingTop: 24, paddingBottom: 20, minHeight: 380,
  },
  empty: { textAlign: 'center', color: '#8BA79B', marginVertical: 30 },
  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  month: { fontSize: 14, color: c.dark, fontWeight: '500' },
  iconBtn: {
    width: 28, height: 28, borderRadius: 9, backgroundColor: c.green,
    alignItems: 'center', justifyContent: 'center',
  },

  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  rowIcon: {
    width: 44, height: 44, borderRadius: 16, alignItems: 'center', justifyContent: 'center', marginRight: 10,
  },
  rowName: { fontSize: 13, color: c.dark, fontWeight: '500' },
  rowTime: { fontSize: 9, color: c.blue, fontWeight: '600', marginTop: 2 },
  sep: { width: 1, height: 30, backgroundColor: c.green, marginHorizontal: 6 },
  rowLabel: { flex: 1, fontSize: 10, color: c.dark, textAlign: 'center' },
  rowAmount: { flex: 1.1, fontSize: 12, color: c.dark, textAlign: 'right', fontWeight: '500' },
});
