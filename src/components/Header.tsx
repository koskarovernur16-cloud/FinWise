import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { Navigate } from '../types';

type Props = {
  title: string;
  go: Navigate;
};

export default function Header({ title, go }: Props) {
  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={() => go('home')}>
        <Text style={styles.back}>‹</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <TouchableOpacity onPress={() => go('notification')}>
        <Text style={styles.icon}>♧</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: colors.green,
    padding: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  back: { color: colors.white, fontSize: 28, width: 35 },
  title: { color: colors.dark, fontWeight: 'bold', fontSize: 15 },
  icon: {
    color: colors.green,
    fontSize: 19,
    backgroundColor: colors.white,
    paddingHorizontal: 9,
    borderRadius: 20,
  },
});
