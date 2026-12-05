// Figma 9.4.0 Categories + 9.4.9 New Category
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { catColors as c } from '../../constants/categories';

type Tile = { id: string; name: string; icon: string };

type Props = {
  categories: Tile[];
  onOpenCategory: (id: string) => void;
  onOpenSavings: () => void;
  onMore: () => void; // «More» → New Category терезесі
};

export default function CategoriesScreen({ categories, onOpenCategory, onOpenSavings, onMore }: Props) {
  // Figma реті: Food, Transport, Medicine, Groceries, Rent, Gifts, Savings, Entertainment, More
  const first = categories.slice(0, 6);
  const rest = categories.slice(6);

  const tiles: (Tile & { onPress: () => void })[] = [
    ...first.map(t => ({ ...t, onPress: () => onOpenCategory(t.id) })),
    { id: 'savings', name: 'Savings', icon: '💰', onPress: onOpenSavings },
    ...rest.map(t => ({ ...t, onPress: () => onOpenCategory(t.id) })),
    { id: 'more', name: 'More', icon: '＋', onPress: onMore },
  ];

  return (
    <View style={styles.grid}>
      {tiles.map((t, i) => (
        <TouchableOpacity key={t.id} style={styles.cell} onPress={t.onPress}>
          <View style={[styles.tile, i === 0 && { backgroundColor: c.blue }]}>
            <Text style={t.id === 'more' ? styles.plus : styles.icon}>{t.icon}</Text>
          </View>
          <Text style={styles.name} numberOfLines={1}>{t.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

export function SavingsGrid({ goals, onOpenGoal }: { goals: Tile[]; onOpenGoal: (id: string) => void }) {
  return (
    <View style={styles.grid}>
      {goals.map((g, i) => (
        <TouchableOpacity key={g.id} style={styles.cell} onPress={() => onOpenGoal(g.id)}>
          <View style={[styles.tile, i === 0 && { backgroundColor: c.blue }]}>
            <Text style={styles.icon}>{g.icon}</Text>
          </View>
          <Text style={styles.name} numberOfLines={1}>{g.name}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'flex-start' },
  cell: { width: '33.33%', alignItems: 'center', marginBottom: 22 },
  tile: {
    width: 82, height: 76, borderRadius: 24, backgroundColor: c.lightBlue,
    alignItems: 'center', justifyContent: 'center',
  },
  icon: { fontSize: 32 },
  plus: { fontSize: 36, color: c.white },
  name: { fontSize: 12, color: c.dark, marginTop: 6, fontWeight: '500' },
});
