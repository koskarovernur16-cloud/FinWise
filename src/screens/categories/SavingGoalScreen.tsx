// Figma 9.4.8: Travel, New House, Car, Wedding — мақсат, жиналған сома, салымдар тізімі
import React, { ReactNode } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { catColors as c, Deposit, SavingGoal } from '../../constants/categories';
import { money } from '../../utils/format';
import { timeAndDay } from '../../utils/months';
import { EntryRow, MonthList, PillButton, ProgressBar } from './ui';

type Props = {
  goal: SavingGoal;
  saved: number;
  deposits: Deposit[];
  onAdd: () => void;
  onCalendar: () => void;
};

export default function SavingGoalScreen({ goal, saved, deposits, onAdd, onCalendar }: Props) {
  const percent = (saved / goal.goal) * 100;

  return (
    <View>
      <View style={styles.top}>
        <View style={{ flex: 1 }}>
          <Text style={styles.label}>◰ Goal</Text>
          <Text style={styles.goal}>{money(goal.goal)}</Text>
          <Text style={[styles.label, { marginTop: 12 }]}>↗ Amount Saved</Text>
          <Text style={styles.saved}>{money(saved)}</Text>
        </View>

        <View style={styles.card}>
          <Ring percent={percent}>
            <Text style={{ fontSize: 30 }}>{goal.icon}</Text>
          </Ring>
          <Text style={styles.cardName}>{goal.name}</Text>
        </View>
      </View>

      <ProgressBar percent={percent} right={money(goal.goal)} />
      <Text style={styles.hint}>☑ {percent.toFixed(1)}% Of Your Goal Saved, Keep Going.</Text>

      <MonthList
        items={deposits}
        onCalendar={onCalendar}
        renderItem={(x, i) => (
          <EntryRow
            icon={goal.icon}
            title={x.title}
            subtitle={timeAndDay(x.date, x.time)}
            amount={money(x.amount)}
            dark={i % 2 === 1}
          />
        )}
      />

      <PillButton title="Add Savings" onPress={onAdd} />
    </View>
  );
}

// Иконка айналасындағы шеңбер: жиналған пайызға қарай ширектері боялады
function Ring({ percent, children }: { percent: number; children: ReactNode }) {
  const on = (q: number) => (percent >= q ? c.blue : c.white);
  return (
    <View
      style={[
        styles.ring,
        {
          borderTopColor: on(0.01),
          borderRightColor: on(25),
          borderBottomColor: on(50),
          borderLeftColor: on(75),
        },
      ]}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', marginBottom: 18 },
  label: { fontSize: 11, color: c.dark },
  goal: { fontSize: 20, fontWeight: 'bold', color: c.dark, marginTop: 2 },
  saved: { fontSize: 20, fontWeight: 'bold', color: c.green, marginTop: 2 },
  card: {
    width: 130, height: 124, borderRadius: 30, backgroundColor: c.lightBlue,
    alignItems: 'center', justifyContent: 'center',
  },
  ring: {
    width: 78, height: 78, borderRadius: 39, borderWidth: 3,
    alignItems: 'center', justifyContent: 'center',
  },
  cardName: { color: c.white, fontSize: 12, marginTop: 4 },
  hint: { fontSize: 11, color: c.dark, marginTop: 8, marginBottom: 18 },
});
