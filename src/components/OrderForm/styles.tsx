import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  section: { marginBottom: 18, padding: 12, backgroundColor: '#fff', borderRadius: 8 },
  label: { fontWeight: '600', marginBottom: 6 },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#fff',
  },
  row: { flexDirection: 'row', gap: 8 },

  badge: {
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  badgeActive: { backgroundColor: '#111827' },
  badgeText: { color: '#111' },
  badgeTextActive: { color: '#fff' },

  smallBadge: {
    padding: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  smallBadgeActive: { backgroundColor: '#111827' },
  smallBadgeText: { color: '#111' },
  smallBadgeTextActive: { color: '#fff' },

  primaryBtn: {
    marginTop: 12,
    backgroundColor: '#2563eb',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontWeight: '700' },
});

export default styles;
