import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { common } from '../styles/common';
import { money } from '../utils/format';
import { Item } from '../types';
import Button from './Button';

type Props = {
  item: Item;
  onClose: () => void;
};

export default function TransactionModal({ item, onClose }: Props) {
  return (
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <Text style={common.heading}>Transaction Details</Text>
        <Text style={styles.icon}>{item.icon}</Text>
        <Text style={common.profileName}>{item.name}</Text>
        <Text style={common.muted}>{item.category}</Text>
        <Text style={styles.amount}>
          {item.category === 'Income' ? '+' : '-'}
          {money(item.amount)}
        </Text>
        <Text style={common.muted}>Date: {item.date}</Text>
        <Button title="Close" onPress={onClose} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.overlay,
    justifyContent: 'center',
    padding: 20,
  },
  modal: {
    backgroundColor: colors.light,
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },
  icon: { fontSize: 40, marginTop: 15 },
  amount: { fontSize: 25, color: colors.green, fontWeight: 'bold', marginVertical: 15 },
});
