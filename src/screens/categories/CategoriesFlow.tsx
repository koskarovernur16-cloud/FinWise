// Categories бөлімінің (Figma 9.4) ішкі навигациясы.
// App.tsx тек 'categories' бетін ашады, ал ішіндегі экрандарды осы файл ауыстырады:
//
//   grid ──► category (Food...) ──► addExpense
//    │ └──► [More] → New Category терезесі
//    └──► savings ──► goal (Travel...) ──► addSaving
//                └──► [Add More] → жаңа мақсат терезесі
import React, { useState } from 'react';
import { View, Alert } from 'react-native';
import { Transactions } from '../../hooks/useTransactions';
import { Categories } from '../../hooks/useCategories';
import { Navigate } from '../../types';
import { nowTime } from '../../utils/months';
import { BalanceSummary, NameModal, Panel, PillButton, TopBar } from './ui';
import CategoriesScreen, { SavingsGrid } from './CategoriesScreen';
import CategoryDetailScreen from './CategoryDetailScreen';
import AddEntryScreen, { NewEntry } from './AddEntryScreen';
import SavingGoalScreen from './SavingGoalScreen';

type Route =
  | { name: 'grid' }
  | { name: 'category'; id: string }
  | { name: 'addExpense'; id: string }
  | { name: 'savings' }
  | { name: 'goal'; id: string }
  | { name: 'addSaving'; id: string };

type Props = {
  tx: Transactions;   // ортақ транзакциялар (баланс, шығын)
  cats: Categories;   // менің бөлімімнің деректері
  go: Navigate;
};

export default function CategoriesFlow({ tx, cats, go }: Props) {
  const [route, setRoute] = useState<Route>({ name: 'grid' });
  const [modal, setModal] = useState<'category' | 'goal' | null>(null);

  const category = 'id' in route ? cats.categories.find(c => c.id === route.id) : undefined;
  const goal = 'id' in route ? cats.goals.find(g => g.id === route.id) : undefined;

  // ← батырмасы
  const back = () => {
    switch (route.name) {
      case 'grid': return go('home');
      case 'category': return setRoute({ name: 'grid' });
      case 'addExpense': return setRoute({ name: 'category', id: route.id });
      case 'savings': return setRoute({ name: 'grid' });
      case 'goal': return setRoute({ name: 'savings' });
      case 'addSaving': return setRoute({ name: 'goal', id: route.id });
    }
  };

  const title = (() => {
    switch (route.name) {
      case 'grid': return 'Categories';
      case 'category': return category?.name ?? 'Category';
      case 'addExpense': return 'Add Expenses';
      case 'savings': return 'Savings';
      case 'goal': return goal?.name ?? 'Saving';
      case 'addSaving': return 'Add Savings';
    }
  })();

  const showSummary = route.name === 'grid' || route.name === 'category' || route.name === 'savings';

  const saveExpense = (e: NewEntry) => {
    const cat = cats.categories.find(c => c.id === e.categoryId);
    const time = nowTime();
    cats.addExpense({ ...e, time });
    // Transaction беті мен балансқа да қосылады
    tx.addTransaction(e.title, e.amount, 'Expense', {
      icon: cat?.icon,
      label: cat?.name,
      date: e.date,
      time,
    });
    setRoute({ name: 'category', id: e.categoryId });
    Alert.alert('Saved', 'Expense added!');
  };

  const saveDeposit = (e: NewEntry) => {
    cats.addDeposit({ ...e, goalId: e.categoryId, time: nowTime() });
    setRoute({ name: 'goal', id: e.categoryId });
    Alert.alert('Saved', 'Savings added!');
  };

  const renderBody = () => {
    switch (route.name) {
      case 'grid':
        return (
          <CategoriesScreen
            categories={cats.categories}
            onOpenCategory={id => setRoute({ name: 'category', id })}
            onOpenSavings={() => setRoute({ name: 'savings' })}
            onMore={() => setModal('category')}
          />
        );
      case 'category':
        return (
          <CategoryDetailScreen
            icon={category?.icon ?? '🏷'}
            expenses={cats.expensesOf(route.id)}
            onAdd={() => setRoute({ name: 'addExpense', id: route.id })}
            onCalendar={() => go('calendar')}
          />
        );
      case 'addExpense':
        return (
          <AddEntryScreen
            options={cats.categories}
            initialCategoryId={route.id}
            titleLabel="Expense Title"
            titlePlaceholder={category?.name ?? 'Expense'}
            onSave={saveExpense}
          />
        );
      case 'savings':
        return (
          <View>
            <SavingsGrid goals={cats.goals} onOpenGoal={id => setRoute({ name: 'goal', id })} />
            <View style={{ height: 60 }} />
            <PillButton title="Add More" onPress={() => setModal('goal')} />
          </View>
        );
      case 'goal':
        return goal ? (
          <SavingGoalScreen
            goal={goal}
            saved={cats.savedFor(goal.id)}
            deposits={cats.depositsOf(goal.id)}
            onAdd={() => setRoute({ name: 'addSaving', id: goal.id })}
            onCalendar={() => go('calendar')}
          />
        ) : null;
      case 'addSaving':
        return (
          <AddEntryScreen
            options={cats.goals}
            initialCategoryId={route.id}
            titleLabel="Expense Title"
            titlePlaceholder={`${goal?.name ?? 'Saving'} Deposit`}
            onSave={saveDeposit}
          />
        );
    }
  };

  return (
    <View>
      <TopBar title={title} onBack={back} onBell={() => go('notification')}>
        {showSummary && <BalanceSummary balance={tx.balance} expense={tx.expense} />}
      </TopBar>

      <Panel>{renderBody()}</Panel>

      {modal === 'category' && (
        <NameModal
          title="New Category"
          onCancel={() => setModal(null)}
          onSave={name => {
            if (cats.addCategory(name)) setModal(null);
            else Alert.alert('Error', 'Enter a new category name');
          }}
        />
      )}

      {modal === 'goal' && (
        <NameModal
          title="New Saving Goal"
          withAmount
          onCancel={() => setModal(null)}
          onSave={(name, amount) => {
            if (cats.addGoal(name, Number(amount.replace(',', '.')))) setModal(null);
            else Alert.alert('Error', 'Enter a new name and goal amount');
          }}
        />
      )}
    </View>
  );
}
