import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { FilterTabs, TransactionRow } from '../../components';
import { colors } from '../../constants/colors';
import { FILTERS } from '../../constants/data';
import { common } from '../../styles/common';
import { Transactions } from '../../hooks/useTransactions';
import { Item } from '../../types';

type Props = {
  tx: Transactions;
  onOpenItem: (item: Item) => void;
};

export default function SearchScreen({ tx, onOpenItem }: Props) {
  return (
    <View style={common.content}>
      <Text style={common.heading}>Search Transactions</Text>
      <Text style={common.muted}>Find your transactions easily</Text>

      <TextInput
        style={common.input}
        placeholder="Search transaction..."
        placeholderTextColor={colors.placeholder}
        value={tx.search}
        onChangeText={tx.setSearch}
      />

      <FilterTabs values={FILTERS} active={tx.filter} onChange={tx.setFilter} />

      <Text style={common.sectionTitle}>
        Search Results ({tx.visibleData.length})
      </Text>

      {tx.visibleData.length > 0 ? (
        tx.visibleData.map(item => (
          <TransactionRow key={item.id} item={item} onPress={onOpenItem} />
        ))
      ) : (
        <Text style={common.empty}>No results found</Text>
      )}
    </View>
  );
}
