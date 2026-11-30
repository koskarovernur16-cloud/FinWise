import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../components';
import { colors } from '../../constants/colors';
import { common } from '../../styles/common';
import { Navigate } from '../../types';

type Props = {
  go: Navigate;
};

export default function FingerprintScreen({ go }: Props) {
  return (
    <View style={common.content}>
      <Text style={styles.icon}>◎</Text>
      <Text style={common.authTitle}>Fingerprint Login</Text>
      <Text style={common.muted}>Biometric login is not connected yet.</Text>
      <Button title="Back to Login" onPress={() => go('login')} />
    </View>
  );
}

const styles = StyleSheet.create({
  icon: { color: colors.green, fontSize: 90, textAlign: 'center', marginVertical: 25 },
});
