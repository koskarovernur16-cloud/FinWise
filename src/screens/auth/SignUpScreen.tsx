import React from 'react';
import { View, Text, Alert, StyleSheet } from 'react-native';
import { Button, Field } from '../../components';
import { colors } from '../../constants/colors';
import { common } from '../../styles/common';
import { AuthForm } from '../../hooks/useAuthForm';
import { Navigate } from '../../types';

type Props = {
  form: AuthForm;
  go: Navigate;
};

export default function SignUpScreen({ form, go }: Props) {
  const signup = () => {
    const { name, email, phone, birth, password, confirmPassword } = form;

    if (!name || !email || !phone || !birth || !password || !confirmPassword) {
      Alert.alert('Error', 'Fill in all fields');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    Alert.alert('Success', 'Account created!');
    go('login');
  };

  return (
    <View style={common.content}>
      <Text style={styles.logo}>FinWise</Text>
      <Text style={common.authTitle}>Create Account</Text>

      <Field label="Full Name" placeholder="Your name" value={form.name} onChange={form.setName} />
      <Field label="Email" placeholder="Email address" value={form.email} onChange={form.setEmail} />
      <Field label="Phone" placeholder="+7 700 000 0000" value={form.phone} onChange={form.setPhone} />
      <Field label="Date of Birth" placeholder="DD/MM/YYYY" value={form.birth} onChange={form.setBirth} />
      <Field label="Password" placeholder="Create password" value={form.password} onChange={form.setPassword} secure />
      <Field label="Confirm Password" placeholder="Repeat password" value={form.confirmPassword} onChange={form.setConfirmPassword} secure />

      <Button title="Create Account" onPress={signup} />
      <Button title="Back to Login" onPress={() => go('login')} />
    </View>
  );
}

const styles = StyleSheet.create({
  logo: { fontSize: 25, color: colors.green, fontWeight: 'bold', marginBottom: 20 },
});
