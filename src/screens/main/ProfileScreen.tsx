import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Button } from '../../components';
import { colors } from '../../constants/colors';
import { DEFAULT_EMAIL, DEFAULT_NAME } from '../../constants/data';
import { common } from '../../styles/common';
import { AuthForm } from '../../hooks/useAuthForm';
import { Navigate } from '../../types';

type Props = {
  form: AuthForm;
  go: Navigate;
};

export default function ProfileScreen({ form, go }: Props) {
  const menu = [
    {
      icon: '♙',
      title: 'Personal Information',
      onPress: () =>
        Alert.alert(
          'Personal Information',
          `Name: ${form.name || DEFAULT_NAME}\nEmail: ${form.email || 'Not entered'}`,
        ),
    },
    { icon: '$', title: 'Account Balance', onPress: () => go('balance') },
    { icon: '♧', title: 'Notifications', onPress: () => go('notification') },
    { icon: '◎', title: 'Security', onPress: () => go('fingerprint') },
    {
      icon: 'ⓘ',
      title: 'About App',
      onPress: () => Alert.alert('About App', 'FinWise Personal Finance App'),
    },
  ];

  const logout = () => {
    form.setPassword('');
    go('login');
  };

  return (
    <View style={common.content}>
      <View style={styles.avatar}>
        <Text style={{ fontSize: 38, color: colors.white }}>
          {(form.name || 'A').charAt(0).toUpperCase()}
        </Text>
      </View>

      <Text style={common.profileName}>{form.name || DEFAULT_NAME}</Text>
      <Text style={[common.muted, { textAlign: 'center' }]}>
        {form.email || DEFAULT_EMAIL}
      </Text>

      <View style={common.whiteCard}>
        {menu.map(item => (
          <TouchableOpacity key={item.title} style={styles.row} onPress={item.onPress}>
            <Text style={common.link}>{item.icon}</Text>
            <Text style={styles.rowText}>{item.title}</Text>
            <Text style={common.link}>›</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Button title="Log Out" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 50,
    backgroundColor: colors.green,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    margin: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: 12,
  },
  rowText: { color: colors.dark, fontSize: 11, fontWeight: 'bold', flex: 1 },
});
