// Figma «Add Expenses» (9.4.1–9.4.7 оң жақтағы экран) және «Add Savings» (9.4.8)
// Екеуінің өрістері бірдей: Date, Category, Amount, Title, Message, Save
import React, { useState } from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { todayString } from '../../utils/date';
import { isValidDate, prettyDate } from '../../utils/months';
import { FormInput, PillButton, SelectField } from './ui';

export type NewEntry = {
  categoryId: string;
  title: string;
  amount: number;
  date: string;
  message?: string;
};

type Props = {
  options: { id: string; name: string }[];
  initialCategoryId: string;
  titleLabel: string;        // «Expense Title»
  titlePlaceholder: string;  // «Dinner», «Travel Deposit»
  onSave: (entry: NewEntry) => void;
};

export default function AddEntryScreen({ options, initialCategoryId, titleLabel, titlePlaceholder, onSave }: Props) {
  const [date, setDate] = useState(todayString());
  const [categoryId, setCategoryId] = useState<string | null>(initialCategoryId);
  const [amount, setAmount] = useState('');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const save = () => {
    const value = Number(amount.replace('$', '').replace(',', '.'));

    if (!isValidDate(date)) {
      Alert.alert('Error', 'Enter the date as YYYY-MM-DD, for example 2026-04-30');
      return;
    }
    if (!categoryId) {
      Alert.alert('Error', 'Select the category');
      return;
    }
    if (!Number.isFinite(value) || value <= 0) {
      Alert.alert('Error', 'Enter a valid amount');
      return;
    }

    onSave({
      categoryId,
      title: title.trim() || titlePlaceholder,
      amount: Math.round(value * 100) / 100,
      date,
      message: message.trim() || undefined,
    });
  };

  return (
    <View>
      <FormInput label="Date" value={date} onChange={setDate} placeholder="2026-04-30" rightIcon="📅" />
      {isValidDate(date) && <Text style={styles.dateHint}>{prettyDate(date)}</Text>}

      <SelectField label="Category" value={categoryId} options={options} onSelect={setCategoryId} />

      <FormInput label="Amount" value={amount} onChange={setAmount} placeholder="$26,00" keyboardType="decimal-pad" />

      <FormInput label={titleLabel} value={title} onChange={setTitle} placeholder={titlePlaceholder} />

      <FormInput label="" value={message} onChange={setMessage} placeholder="Enter Message" multiline />

      <PillButton title="Save" onPress={save} />
    </View>
  );
}

const styles = StyleSheet.create({
  dateHint: { fontSize: 10, color: '#0068FF', marginTop: -10, marginBottom: 12, marginLeft: 8 },
});
