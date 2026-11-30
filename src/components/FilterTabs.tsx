import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

type Props<T extends string> = {
  values: T[];
  active: T;
  onChange: (value: T) => void;
};

// Универсальные табы: работает с любым списком строк (Period, Filter, Category)
export default function FilterTabs<T extends string>({ values, active, onChange }: Props<T>) {
  return (
    <View style={styles.tabs}>
      {values.map(v => (
        <TouchableOpacity
          key={v}
          style={[styles.tab, active === v && styles.tabActive]}
          onPress={() => onChange(v)}
        >
          <Text
            style={{
              fontSize: 10,
              color: active === v ? colors.dark : colors.mutedDark,
              fontWeight: active === v ? 'bold' : 'normal',
            }}
          >
            {v}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  tabs: {
    flexDirection: 'row',
    backgroundColor: colors.inputBg,
    padding: 4,
    borderRadius: 22,
    marginVertical: 15,
    gap: 4,
  },
  tab: { flex: 1, alignItems: 'center', padding: 10, borderRadius: 20 },
  tabActive: { backgroundColor: colors.green },
});
