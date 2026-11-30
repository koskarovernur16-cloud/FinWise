import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { common } from '../styles/common';
import { money } from '../utils/format';
import { Item } from '../types';

type Props = {
  item: Item;
  onPress: (item: Item) => void;
};

export default function TransactionRow({ item, onPress }: Props) {
  const isIncome = item.category === 'Income';

  return (
    <TouchableOpacity style={styles.row} onPress={() => onPress(item)}>
      <View style={styles.icon}>
        <Text style={{ fontSize: 18 }}>{item.icon}</Text>
      </View>

      <View style={{ flex: 1 }}>
        <Text style={common.transactionName}>{item.name}</Text>
        <Text style={common.muted}>{item.date}</Text>
      </View>

      <View style={{ alignItems: 'flex-end' }}>
        <Text style={common.muted}>{item.category}</Text>
        <Text
          style={{
            fontWeight: 'bold',
            color: isIncome ? colors.green : colors.red,
            fontSize: 11,
          }}
        >
          {isIncome ? '+' : '-'}{money(item.amount)}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  row: {
    backgroundColor: colors.white,
    padding: 11,
    borderRadius: 13,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 38,
    height: 38,
    borderRadius: 20,
    backgroundColor: colors.iconBg,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
});
