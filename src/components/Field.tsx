import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';
import { common } from '../styles/common';

type Props = {
  label: string;
  placeholder: string;
  value: string;
  onChange: (value: string) => void;
  secure?: boolean;
};

export default function Field({ label, placeholder, value, onChange, secure }: Props) {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        style={common.input}
        placeholder={placeholder}
        placeholderTextColor={colors.placeholder}
        value={value}
        onChangeText={onChange}
        secureTextEntry={secure}
        autoCapitalize="none"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: 14 },
  label: { color: colors.dark, fontSize: 11, marginBottom: 6, marginLeft: 7 },
});
