import { useState } from 'react';

export function useAuthForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [birth, setBirth] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pin, setPin] = useState('');

  return {
    name, setName,
    email, setEmail,
    phone, setPhone,
    birth, setBirth,
    password, setPassword,
    confirmPassword, setConfirmPassword,
    pin, setPin,
  };
}

export type AuthForm = ReturnType<typeof useAuthForm>;
