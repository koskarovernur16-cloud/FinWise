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

export default function ForgotPasswordScreen({ form, go }: Props) {
  const onContinue = () => {
    if (!form.email.includes('@')) {
      Alert.alert('Error', 'Enter a valid email');
      return;
    }
    go('pin');
  };

  return (
    <View style={common.content}>
      <Text style={common.authTitle}>Forgot Password</Text>
      <Text style={common.muted}>Enter your email address.</Text>

      <Field label="Email" placeholder="example@email.com" value={form.email} onChange={form.setEmail} />

      <Button title="Continue" onPress={onContinue} />
      <Button title="Back" onPress={() => go('login')} />
    </View>
  );
}
