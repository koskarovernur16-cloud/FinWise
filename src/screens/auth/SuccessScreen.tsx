import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Button } from '../../components';
import { colors } from '../../constants/colors';
import { common } from '../../styles/common';
import { Navigate } from '../../types';

type Props = {
  go: Navigate;
};

export default function SuccessScreen({ go }: Props) {
  return (
    <View style={common.content}>
      <Text style={styles.check}>✓</Text>
      <Text style={common.authTitle}>Success!</Text>
      <Text style={common.muted}>Password changed successfully.</Text>
      <Button title="Back to Login" onPress={() => go('login')} />
    </View>
  );
}

const styles = StyleSheet.create({
  check: { color: colors.green, fontSize: 70, textAlign: 'center' },
});
