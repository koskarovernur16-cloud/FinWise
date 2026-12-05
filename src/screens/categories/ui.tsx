// Categories бөлімінің (Figma 9.4) ортақ кішкентай бөлшектері:
// жасыл header, баланс + progress bar, ақшыл панель, тізім жолы, айлар тізімі,
// батырма, форма өрістері және «New Category» терезесі.
import React, { ReactNode, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardTypeOptions } from 'react-native';
import { catColors as c, EXPENSE_LIMIT } from '../../constants/categories';
import { money } from '../../utils/format';
import { groupByMonth } from '../../utils/months';

/* ---------- Жасыл header: ← Тақырып 🔔 ---------- */
type TopBarProps = {
  title: string;
  onBack: () => void;
  onBell: () => void;
  children?: ReactNode; // header астындағы баланс т.б.
};

export function TopBar({ title, onBack, onBell, children }: TopBarProps) {
  return (
    <View style={s.top}>
      <View style={s.topRow}>
        <TouchableOpacity onPress={onBack} hitSlop={10}>
          <Text style={s.back}>←</Text>
        </TouchableOpacity>
        <Text style={s.title}>{title}</Text>
        <TouchableOpacity onPress={onBell} style={s.bell}>
          <Text style={s.bellIcon}>🔔</Text>
        </TouchableOpacity>
      </View>
      {children}
    </View>
  );
}

/* ---------- Progress bar: [30%|        $20,000.00] ---------- */
export function ProgressBar({ percent, right }: { percent: number; right: string }) {
  const p = Math.max(0, Math.min(100, Math.round(percent)));
  return (
    <View style={s.bar}>
      <View style={[s.barFill, { width: `${Math.max(p, 16)}%` as const }]}>
        <Text style={s.barPercent}>{p}%</Text>
      </View>
      <Text style={s.barRight}>{right}</Text>
    </View>
  );
}

/* ---------- Total Balance | Total Expense + progress ---------- */
export function BalanceSummary({ balance, expense }: { balance: number; expense: number }) {
  const percent = (expense / EXPENSE_LIMIT) * 100;
  return (
    <View style={s.summary}>
      <View style={s.summaryRow}>
        <View style={{ flex: 1 }}>
          <Text style={s.summaryLabel}>↗ Total Balance</Text>
          <Text style={s.summaryBalance}>{money(balance)}</Text>
        </View>
        <View style={s.divider} />
        <View style={{ flex: 1, paddingLeft: 14 }}>
          <Text style={s.summaryLabel}>↘ Total Expense</Text>
          <Text style={s.summaryExpense}>-{money(expense)}</Text>
        </View>
      </View>
      <ProgressBar percent={percent} right={money(EXPENSE_LIMIT)} />
      <Text style={s.hint}>
        ☑ {Math.round(percent)}% Of Your Expenses, {percent < 50 ? 'Looks Good.' : 'Be Careful!'}
      </Text>
    </View>
  );
}

/* ---------- Ақшыл, үсті дөңгеленген панель ---------- */
export function Panel({ children }: { children: ReactNode }) {
  return <View style={s.panel}>{children}</View>;
}

/* ---------- Тізімнің бір жолы ---------- */
type RowProps = {
  icon: string;
  title: string;
  subtitle: string;
  amount: string;
  dark?: boolean; // Figma-дағыдай иконка фоны кезектесіп ашық/қою
};

export function EntryRow({ icon, title, subtitle, amount, dark }: RowProps) {
  return (
    <View style={s.row}>
      <View style={[s.rowIcon, { backgroundColor: dark ? c.blue : c.lightBlue }]}>
        <Text style={{ fontSize: 18 }}>{icon}</Text>
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.rowTitle}>{title}</Text>
        <Text style={s.rowSub}>{subtitle}</Text>
      </View>
      <Text style={s.rowAmount}>{amount}</Text>
    </View>
  );
}

/* ---------- Айлар бойынша тізім (April, March ...) ---------- */
type MonthListProps<T> = {
  items: T[];
  onCalendar: () => void;
  renderItem: (item: T, index: number) => ReactNode;
};

export function MonthList<T extends { id: number; date: string; time?: string }>({
  items, onCalendar, renderItem,
}: MonthListProps<T>) {
  const groups = groupByMonth(items);
  let index = 0;

  if (groups.length === 0) {
    return <Text style={s.empty}>No entries yet</Text>;
  }

  return (
    <View>
      {groups.map((g, gi) => (
        <View key={g.key}>
          <View style={s.monthRow}>
            <Text style={s.month}>{g.title}</Text>
            {gi === 0 && (
              <TouchableOpacity style={s.calendar} onPress={onCalendar}>
                <Text style={{ fontSize: 13 }}>📅</Text>
              </TouchableOpacity>
            )}
          </View>
          {g.items.map(item => (
            <View key={item.id}>{renderItem(item, index++)}</View>
          ))}
        </View>
      ))}
    </View>
  );
}

/* ---------- Жасыл дөңгелек батырма ---------- */
export function PillButton({ title, onPress, light }: { title: string; onPress: () => void; light?: boolean }) {
  return (
    <TouchableOpacity style={[s.pill, light && { backgroundColor: c.input }]} onPress={onPress}>
      <Text style={s.pillText}>{title}</Text>
    </TouchableOpacity>
  );
}

/* ---------- Форма өрісі ---------- */
type InputProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  rightIcon?: string;
  multiline?: boolean;
};

export function FormInput({ label, value, onChange, placeholder, keyboardType, rightIcon, multiline }: InputProps) {
  return (
    <View style={{ marginBottom: 14 }}>
      {label ? <Text style={s.label}>{label}</Text> : null}
      <View style={[s.inputBox, multiline && { height: 110, alignItems: 'flex-start' }]}>
        <TextInput
          style={[s.input, multiline && { height: 100, textAlignVertical: 'top', paddingTop: 10 }]}
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={multiline ? c.green : '#8BA79B'}
          keyboardType={keyboardType}
          multiline={multiline}
        />
        {rightIcon ? <Text style={s.inputIcon}>{rightIcon}</Text> : null}
      </View>
    </View>
  );
}

/* ---------- Ашылмалы тізім (Category: Select the category ⌄) ---------- */
type SelectProps = {
  label: string;
  value: string | null;
  options: { id: string; name: string }[];
  onSelect: (id: string) => void;
};

export function SelectField({ label, value, options, onSelect }: SelectProps) {
  const [open, setOpen] = useState(false);
  const selected = options.find(o => o.id === value);

  return (
    <View style={{ marginBottom: 14 }}>
      <Text style={s.label}>{label}</Text>
      <TouchableOpacity style={s.inputBox} onPress={() => setOpen(!open)}>
        <Text style={[s.input, { paddingTop: 12 }, !selected && { color: '#8BA79B' }]}>
          {selected ? selected.name : 'Select the category'}
        </Text>
        <Text style={s.chevron}>{open ? '⌃' : '⌄'}</Text>
      </TouchableOpacity>
      {open && (
        <View style={s.dropdown}>
          {options.map(o => (
            <TouchableOpacity
              key={o.id}
              style={s.option}
              onPress={() => {
                onSelect(o.id);
                setOpen(false);
              }}
            >
              <Text style={[s.optionText, o.id === value && { fontWeight: 'bold' }]}>{o.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </View>
  );
}

/* ---------- 9.4.9 «New Category» терезесі (Save / Cancel) ---------- */
type NameModalProps = {
  title: string;
  onSave: (name: string, amount: string) => void;
  onCancel: () => void;
  withAmount?: boolean; // жинақ мақсаты үшін — мақсат сомасы
};

export function NameModal({ title, onSave, onCancel, withAmount }: NameModalProps) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');

  return (
    <View style={s.overlay}>
      <View style={s.modal}>
        <Text style={s.modalTitle}>{title}</Text>
        <TextInput
          style={s.modalInput}
          placeholder="Write..."
          placeholderTextColor={c.green}
          value={name}
          onChangeText={setName}
          autoFocus
        />
        {withAmount && (
          <TextInput
            style={s.modalInput}
            placeholder="Goal amount, $"
            placeholderTextColor={c.green}
            value={amount}
            onChangeText={setAmount}
            keyboardType="decimal-pad"
          />
        )}
        <PillButton title="Save" onPress={() => onSave(name, amount)} />
        <PillButton title="Cancel" light onPress={onCancel} />
      </View>
    </View>
  );
}

/* ---------- Стильдер ---------- */
const s = StyleSheet.create({
  top: { backgroundColor: c.green, paddingHorizontal: 22, paddingTop: 18, paddingBottom: 26 },
  topRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  back: { fontSize: 22, color: c.white, width: 32 },
  title: { fontSize: 16, fontWeight: 'bold', color: c.dark },
  bell: {
    width: 28, height: 28, borderRadius: 14, backgroundColor: c.input,
    alignItems: 'center', justifyContent: 'center',
  },
  bellIcon: { fontSize: 12 },

  summary: { marginTop: 22 },
  summaryRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  summaryLabel: { fontSize: 10, color: c.dark },
  summaryBalance: { fontSize: 20, fontWeight: 'bold', color: c.white, marginTop: 2 },
  summaryExpense: { fontSize: 20, fontWeight: 'bold', color: c.blue, marginTop: 2 },
  divider: { width: 1, height: 34, backgroundColor: c.panel },
  hint: { fontSize: 11, color: c.dark, marginTop: 8 },

  bar: {
    height: 24, borderRadius: 12, backgroundColor: c.white,
    flexDirection: 'row', alignItems: 'center', overflow: 'hidden',
  },
  barFill: {
    height: '100%', backgroundColor: c.dark, borderRadius: 12,
    justifyContent: 'center', paddingLeft: 12,
  },
  barPercent: { color: c.white, fontSize: 10 },
  barRight: { flex: 1, textAlign: 'right', paddingRight: 12, fontSize: 11, fontStyle: 'italic', color: c.dark },

  panel: {
    backgroundColor: c.panel, borderTopLeftRadius: 48, borderTopRightRadius: 48,
    marginTop: -20, paddingHorizontal: 22, paddingTop: 26, paddingBottom: 24, minHeight: 420,
  },

  row: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  rowIcon: {
    width: 48, height: 48, borderRadius: 18, alignItems: 'center', justifyContent: 'center', marginRight: 12,
  },
  rowTitle: { fontSize: 13, color: c.dark, fontWeight: '500' },
  rowSub: { fontSize: 10, color: c.blue, fontWeight: '600', marginTop: 2 },
  rowAmount: { fontSize: 13, color: c.blue, fontWeight: '500' },

  monthRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  month: { fontSize: 14, color: c.dark, fontWeight: '500' },
  calendar: {
    width: 30, height: 30, borderRadius: 10, backgroundColor: c.green,
    alignItems: 'center', justifyContent: 'center',
  },
  empty: { textAlign: 'center', color: '#8BA79B', marginVertical: 30 },

  pill: {
    alignSelf: 'center', backgroundColor: c.green, borderRadius: 20,
    paddingVertical: 10, minWidth: 170, alignItems: 'center', marginTop: 10,
  },
  pillText: { fontSize: 14, color: c.dark, fontWeight: '500' },

  label: { fontSize: 14, color: c.dark, fontWeight: '500', marginBottom: 6, marginLeft: 6 },
  inputBox: {
    backgroundColor: c.input, borderRadius: 18, height: 42,
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 14,
  },
  input: { flex: 1, height: 42, fontSize: 14, color: c.dark },
  inputIcon: { fontSize: 14 },
  chevron: { fontSize: 16, color: c.green },
  dropdown: { backgroundColor: c.white, borderRadius: 14, marginTop: 6, paddingVertical: 4 },
  option: { paddingVertical: 10, paddingHorizontal: 16 },
  optionText: { fontSize: 13, color: c.dark },

  overlay: {
    position: 'absolute', top: 0, bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(5,34,36,0.45)', justifyContent: 'center', padding: 28,
  },
  modal: { backgroundColor: c.white, borderRadius: 20, paddingHorizontal: 22, paddingVertical: 30 },
  modalTitle: { fontSize: 18, fontWeight: 'bold', color: c.dark, textAlign: 'center', marginBottom: 14 },
  modalInput: {
    backgroundColor: c.input, borderRadius: 18, height: 40, paddingHorizontal: 16,
    fontSize: 13, color: c.dark, marginBottom: 8,
  },
});
