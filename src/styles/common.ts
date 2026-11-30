import { StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

// Стили, которые используются сразу в нескольких файлах.
// Стили, нужные только одному компоненту, лежат в самом компоненте.
export const common = StyleSheet.create({
  content: { padding: 17, paddingBottom: 25 },
  authTitle: { fontSize: 21, fontWeight: 'bold', color: colors.dark, marginBottom: 10 },
  whiteText: { color: colors.white, fontSize: 11 },
  input: {
    backgroundColor: colors.inputBg,
    borderRadius: 20,
    height: 43,
    paddingHorizontal: 15,
    color: colors.dark,
    fontSize: 12,
    marginTop: 10,
    marginBottom: 12,
  },
  heading: { fontSize: 19, color: colors.dark, fontWeight: 'bold', marginBottom: 5 },
  muted: { fontSize: 10, color: colors.muted, marginTop: 4 },
  link: { color: colors.green, fontSize: 11, fontWeight: 'bold' },
  sectionTitle: { color: colors.dark, fontWeight: 'bold', fontSize: 13 },
  transactionName: { color: colors.dark, fontSize: 11, fontWeight: 'bold' },
  profileName: { textAlign: 'center', color: colors.dark, fontSize: 17, fontWeight: 'bold', marginVertical: 7 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 },
  twoCards: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginVertical: 12 },
  statCard: { backgroundColor: colors.white, flex: 1, borderRadius: 14, padding: 13 },
  whiteCard: { backgroundColor: colors.white, borderRadius: 15, padding: 15, marginVertical: 10 },
  balanceCard: { backgroundColor: colors.green, padding: 19, borderRadius: 18, marginVertical: 17 },
  bigMoney: { fontSize: 27, fontWeight: 'bold', color: colors.white, marginVertical: 13 },
  empty: { textAlign: 'center', color: colors.muted, marginVertical: 30, fontSize: 12 },
});
