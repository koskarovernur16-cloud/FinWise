import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { colors } from '../../constants/colors';
import { NOTIFICATIONS } from '../../constants/data';
import { common } from '../../styles/common';

export default function NotificationScreen() {
  return (
    <View style={common.content}>
      <Text style={common.sectionTitle}>Today</Text>

      {NOTIFICATIONS.map((n, i) => (
        <TouchableOpacity
          key={i}
          style={styles.notice}
          onPress={() => Alert.alert(n.title, n.text)}
        >
          <Text style={styles.icon}>{n.icon}</Text>
          <View style={{ flex: 1 }}>
            <Text style={common.transactionName}>{n.title}</Text>
            <Text style={common.muted}>{n.text}</Text>
          </View>
          <Text style={common.link}>›</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  notice: {
    backgroundColor: colors.white,
    borderRadius: 13,
    padding: 13,
    marginVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  icon: {
    backgroundColor: colors.green,
    color: colors.white,
    padding: 10,
    borderRadius: 25,
    fontSize: 15,
  },
});
