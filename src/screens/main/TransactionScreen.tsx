import React, { useState } from 'react';
import { View, Text, TextInput, Alert } from 'react-native';
import { Button, Field, FilterTabs, TransactionRow } from '../../components';
import { colors } from '../../constants/colors';
import { CATEGORIES, FILTERS } from '../../constants/data';
import { common } from '../../styles/common';
import { money } from '../../utils/format';
import { Transactions } from '../../hooks/useTransactions';
import { Category, Item, Navigate } from '../../types';

type Props = {
  tx: Transactions;
  go: Navigate;
  onOpenItem: (item: Item) => void;
};

export default function TransactionScreen({ tx, go, onOpenItem }: Props) {
  const [addForm, setAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newCategory, setNewCategory] = useState<Category>('Expense');

  const save = () => {
    const amount = Number(newAmount);

    if (!newName.trim() || !newAmount.trim() || !Number.isFinite(amount) || amount <= 0) {
      Alert.alert('Error', 'Enter a valid name and amount');
      return;
    }

    tx.addTransaction(newName.trim(), amount, newCategory);
    setNewName('');
    setNewAmount('');
    setAddForm(false);
    Alert.alert('Success', 'Transaction added!');
  };

  return (
    <View style={common.content}>
      <Text style={common.heading}>Transaction History</Text>
      <Text style={common.muted}>Manage your transactions</Text>

      <View style={common.twoCards}>
        <View style={common.statCard}>
          <Text style={common.muted}>Income</Text>
          <Text style={common.heading}>{money(tx.income)}</Text>
        </View>
        <View style={common.statCard}>
          <Text style={common.muted}>Expense</Text>
          <Text style={common.heading}>{money(tx.expense)}</Text>
        </View>
      </View>

      <TextInput
        style={common.input}
        placeholder="⌕ Search transaction..."
        placeholderTextColor={colors.placeholder}
        value={tx.search}
        onChangeText={tx.setSearch}
      />

      <FilterTabs values={FILTERS} active={tx.filter} onChange={tx.setFilter} />

      <View style={common.rowBetween}>
        <Text style={common.sectionTitle}>All Transactions</Text>
        <Text style={common.muted}>{tx.visibleData.length} items</Text>
      </View>

      {tx.visibleData.map(item => (
        <TransactionRow key={item.id} item={item} onPress={onOpenItem} />
      ))}

      {tx.visibleData.length === 0 && (
        <Text style={common.empty}>No transactions found</Text>
      )}

      {addForm ? (
        <View style={common.whiteCard}>
          <Text style={common.sectionTitle}>Add Transaction</Text>
          <Field label="Name" placeholder="Shopping" value={newName} onChange={setNewName} />
          <Field label="Amount" placeholder="Enter amount" value={newAmount} onChange={setNewAmount} />
          <FilterTabs values={CATEGORIES} active={newCategory} onChange={setNewCategory} />
          <Button title="Save Transaction" onPress={save} />
          <Button title="Cancel" onPress={() => setAddForm(false)} />
        </View>
      ) : (
        <Button title="+ Add Transaction" onPress={() => setAddForm(true)} />
      )}

      <Button title="Open Search Page" onPress={() => go('search')} />
      <Button title="Open Calendar" onPress={() => go('calendar')} />
    </View>
  );
}
