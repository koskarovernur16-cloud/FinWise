import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { TABS } from '../constants/navigation';
import { Navigate, Page } from '../types';

type Props = {
  page: Page;
  go: Navigate;
};

export default function BottomNav({ page, go }: Props) {
  return (
    <View style={styles.bottom}>
      {TABS.map(tab => (
        <TouchableOpacity
          key={tab.id}
          style={styles.item}
          onPress={() => go(tab.id)}
        >
          <Text style={[styles.icon, page === tab.id && { color: colors.green }]}>
            {tab.icon}
          </Text>
          <Text
            style={[
              styles.label,
              page === tab.id && { color: colors.green, fontWeight: 'bold' },
            ]}
          >
            {tab.label}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  bottom: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingVertical: 13,
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  item: { alignItems: 'center', flex: 1 },
  icon: { fontSize: 20, color: colors.muted },
  label: { fontSize: 8, color: colors.muted, marginTop: 4 },
});
