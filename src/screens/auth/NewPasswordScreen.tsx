import React from 'react';
import { View, Text, Alert } from 'react-native';
import { Button, Field } from '../../components';
import { common } from '../../styles/common';
import { AuthForm } from '../../hooks/useAuthForm';
import { Navigate } from '../../types';

type Props = {
  form: AuthForm;
  go: Navigate;
};

export default function NewPasswordScreen({ form, go }: Props) {
  const change = () => {
    if (form.password.length < 6 || form.password !== form.confirmPassword) {
      Alert.alert('Error', 'Check your passwords');
      return;
    }
    go('success');
  };

  return (
    <View style={common.content}>
      <Text style={common.authTitle}>New Password</Text>

      <Field label="Password" placeholder="New password" value={form.password} onChange={form.setPassword} secure />
      <Field label="Confirm Password" placeholder="Repeat password" value={form.confirmPassword} onChange={form.setConfirmPassword} secure />

      <Button title="Change Password" onPress={change} />
    </View>
  );
}
