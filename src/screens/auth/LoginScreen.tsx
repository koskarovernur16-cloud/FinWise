import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { Button, Field } from '../../components';
import { colors } from '../../constants/colors';
import { common } from '../../styles/common';
import { AuthForm } from '../../hooks/useAuthForm';
import { Navigate } from '../../types';

type Props = {
  form: AuthForm;
  go: Navigate;
};

export default function LoginScreen({ form, go }: Props) {
  const login = () => {
    if (!form.email.trim() || !form.password) {
      Alert.alert('Error', 'Enter email and password');
      return;
    }
    go('home');
  };

  return (
    <>
      <View style={styles.header}>
        <Text style={styles.logo}>FinWise</Text>
        <Text style={common.authTitle}>Welcome Back!</Text>
        <Text style={common.whiteText}>Login to your account</Text>
      </View>

      <View style={common.content}>
        <Field label="Email Address" placeholder="example@email.com" value={form.email} onChange={form.setEmail} />
        <Field label="Password" placeholder="Enter password" value={form.password} onChange={form.setPassword} secure />

        <TouchableOpacity onPress={() => go('forgot')}>
          <Text style={common.link}>Forgot Password?</Text>
        </TouchableOpacity>

        <Button title="Log In" onPress={login} />
        <Button title="Sign Up" onPress={() => go('signup')} />
        <Button title="◎ Fingerprint Login" onPress={() => go('fingerprint')} />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.green, alignItems: 'center', padding: 30 },
  logo: { fontSize: 26, fontWeight: 'bold', color: colors.white, marginBottom: 20 },
});
