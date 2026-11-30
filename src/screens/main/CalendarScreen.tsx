import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { TransactionRow } from '../../components';
import { colors } from '../../constants/colors';
import { common } from '../../styles/common';
import { formatDate } from '../../utils/date';
import { Item } from '../../types';

type Props = {
  data: Item[];
  onOpenItem: (item: Item) => void;
};

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CalendarScreen({ data, onOpenItem }: Props) {
  const [selectedDate, setSelectedDate] = useState('2026-11-22');
  const [month, setMonth] = useState(10); // 0 = январь, 10 = ноябрь
  const [year, setYear] = useState(2026);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDay = new Date(year, month, 1).getDay();
  const offset = (firstDay + 6) % 7; // неделя начинается с понедельника

  const monthName = new Date(year, month, 1).toLocaleString('en-US', { month: 'long' });
  const dailyData = data.filter(x => x.date === selectedDate);

  const changeMonth = (direction: number) => {
    let next = month + direction;
    let nextYear = year;

    if (next > 11) {
      next = 0;
      nextYear++;
    }
    if (next < 0) {
      next = 11;
      nextYear--;
    }

    setMonth(next);
    setYear(nextYear);
  };

  return (
    <View style={common.content}>
      <Text style={common.heading}>Calendar</Text>
      <Text style={common.muted}>Select a date to view transactions</Text>

      <View style={common.whiteCard}>
        <View style={common.rowBetween}>
          <TouchableOpacity onPress={() => changeMonth(-1)}>
            <Text style={styles.arrow}>‹</Text>
          </TouchableOpacity>

          <Text style={common.sectionTitle}>{monthName} {year}</Text>

          <TouchableOpacity onPress={() => changeMonth(1)}>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {WEEK_DAYS.map(d => (
            <Text key={d} style={styles.weekDay}>{d}</Text>
          ))}

          {Array.from({ length: offset }, (_, i) => (
            <View key={'empty' + i} style={styles.day} />
          ))}

          {Array.from({ length: daysInMonth }, (_, i) => {
            const day = i + 1;
            const date = formatDate(year, month, day);
            const active = selectedDate === date;
            const hasData = data.some(x => x.date === date);

            return (
              <TouchableOpacity
                key={day}
                style={[styles.day, active && styles.daySelected]}
                onPress={() => setSelectedDate(date)}
              >
                <Text style={{ fontSize: 11, color: active ? colors.white : colors.dark }}>
                  {day}
                </Text>
                {hasData && <View style={styles.dot} />}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <Text style={common.sectionTitle}>Selected Date: {selectedDate}</Text>

      {dailyData.length > 0 ? (
        dailyData.map(item => (
          <TransactionRow key={item.id} item={item} onPress={onOpenItem} />
        ))
      ) : (
        <Text style={common.empty}>No transactions on this date.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 15 },
  weekDay: { width: '14.28%', textAlign: 'center', fontSize: 9, color: colors.muted, marginBottom: 10 },
  day: { width: '14.28%', height: 38, justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  daySelected: { backgroundColor: colors.green },
  dot: { width: 4, height: 4, backgroundColor: colors.green, borderRadius: 5, marginTop: 2 },
  arrow: { color: colors.green, fontSize: 25, paddingHorizontal: 12 },
});
