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

export default function PinScreen({ form, go }: Props) {
  const verify = () => {
    if (form.pin.length !== 6) {
      Alert.alert('Error', 'Enter 6 digits');
      return;
    }
    go('newPassword');
  };

  return (
    <View style={common.content}>
      <Text style={common.authTitle}>Security PIN</Text>

      <Field
        label="6 Digit PIN"
        placeholder="Enter PIN"
        value={form.pin}
        onChange={v => form.setPin(v.replace(/[^0-9]/g, '').slice(0, 6))}
      />

      <Button title="Verify PIN" onPress={verify} />
    </View>
  );
}
