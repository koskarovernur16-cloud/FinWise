import React, { useState } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

import SplashScreen from './src/register/launch';
import SlideOne from './src/register/0.1.OnBoarding';
import SlideTwo from './src/register/0.2.OnBoarding';

import { BottomNav, Header, TransactionModal } from './src/components';
import {
  FingerprintScreen,
  ForgotPasswordScreen,
  LoginScreen,
  NewPasswordScreen,
  PinScreen,
  SignUpScreen,
  SuccessScreen,
} from './src/screens/auth';
import {
  AnalysisScreen,
  BalanceScreen,
  CalendarScreen,
  HomeScreen,
  NotificationScreen,
  ProfileScreen,
  SearchScreen,
  TransactionScreen,
} from './src/screens/main';

import { CategoriesFlow } from './src/screens/categories';

import { colors } from './src/constants/colors';
import { NAV_PAGE_TITLES } from './src/constants/navigation';
import { useAuthForm } from './src/hooks/useAuthForm';
import { useTransactions } from './src/hooks/useTransactions';
import { useCategories } from './src/hooks/useCategories';
import { Item, Page } from './src/types';

export default function App() {
  const [page, setPage] = useState<Page>('splash');
  const [selectedItem, setSelectedItem] = useState<Item | null>(null);

  const form = useAuthForm();
  const tx = useTransactions();
  const cats = useCategories(); // Categories бөлімі (басқа бетке өтсе де деректер сақталады)

  const go = (next: Page) => {
    setPage(next);
    setSelectedItem(null);
  };

  const title = NAV_PAGE_TITLES[page];
  const showNav = title !== undefined;

  const renderScreen = () => {
    switch (page) {
      case 'splash':
      case 'onboarding1':
      case 'onboarding2':
        return null; // рисуются отдельно, на весь экран (см. ниже)
      case 'login':
        return <LoginScreen form={form} go={go} />;
      case 'signup':
        return <SignUpScreen form={form} go={go} />;
      case 'forgot':
        return <ForgotPasswordScreen form={form} go={go} />;
      case 'pin':
        return <PinScreen form={form} go={go} />;
      case 'newPassword':
        return <NewPasswordScreen form={form} go={go} />;
      case 'success':
        return <SuccessScreen go={go} />;
      case 'fingerprint':
        return <FingerprintScreen go={go} />;
      case 'home':
        return <HomeScreen name={form.name} tx={tx} go={go} onOpenItem={setSelectedItem} />;
      case 'notification':
        return <NotificationScreen />;
      case 'balance':
        return <BalanceScreen tx={tx} onOpenItem={setSelectedItem} />;
      case 'analysis':
        return <AnalysisScreen tx={tx} go={go} onOpenItem={setSelectedItem} />;
      case 'transaction':
        return <TransactionScreen tx={tx} go={go} onOpenItem={setSelectedItem} />;
      case 'search':
        return <SearchScreen tx={tx} onOpenItem={setSelectedItem} />;
      case 'calendar':
        return <CalendarScreen data={tx.data} onOpenItem={setSelectedItem} />;
      case 'profile':
        return <ProfileScreen form={form} go={go} />;
      case 'categories':
        return <CategoriesFlow tx={tx} cats={cats} go={go} />;
    }
  };

  // Заставка и онбординг — на весь экран, без рамки "телефона"
  if (page === 'splash' || page === 'onboarding1' || page === 'onboarding2') {
    return (
      <>
        <StatusBar style="dark" />

        {page === 'splash' && (
          <SplashScreen onFinish={() => go('onboarding1')} />
        )}

        {page === 'onboarding1' && (
          <SlideOne onNext={() => go('onboarding2')} />
        )}

        {page === 'onboarding2' && (
          <SlideTwo onNext={() => go('login')} />
        )}
      </>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.phone}>
          {/* Categories өз header-ін салады (тақырыбы ішкі бетке қарай өзгереді) */}
          {showNav && page !== 'categories' && <Header title={title} go={go} />}

          {renderScreen()}

          {selectedItem && (
            <TransactionModal item={selectedItem} onClose={() => setSelectedItem(null)} />
          )}

          {showNav && <BottomNav page={page} go={go} />}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  scroll: { flexGrow: 1, alignItems: 'center', paddingVertical: 20 },
  phone: {
    width: 340,
    minHeight: 600,
    backgroundColor: colors.light,
    borderRadius: 24,
    overflow: 'hidden',
  },
});