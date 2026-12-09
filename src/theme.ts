import { StyleSheet } from 'react-native';

export const colors = {
  primary: '#0B7A75',
  primaryDark: '#075A56',
  primarySoft: '#E0F2F1',
  accent: '#F2A93B',
  bg: '#F4F8F8',
  card: '#FFFFFF',
  text: '#16302F',
  muted: '#6B8281',
  border: '#D5E3E2',
  danger: '#C62828',
  dangerSoft: '#FDECEA',
  disabled: '#E6ECEC',
};

export const common = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  primaryButton: {
    backgroundColor: colors.primary,
    borderRadius: 12,
    paddingVertical: 13,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  primaryButtonText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  outlineButton: {
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: colors.primary,
  },
  outlineButtonText: { color: colors.primary, fontWeight: '700', fontSize: 15 },
});
