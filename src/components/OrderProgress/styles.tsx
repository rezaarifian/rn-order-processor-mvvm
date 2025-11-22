import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  title: { fontWeight: '600', marginBottom: 6 },
  barBackground: {
    width: '100%',
    height: 10,
    backgroundColor: '#eee',
    borderRadius: 6,
    overflow: 'hidden',
  },
  barFill: {
    height: '100%',
    backgroundColor: '#2563eb',
  },
  percent: { marginTop: 6 },
  cancelBtn: {
    marginTop: 10,
    padding: 8,
    backgroundColor: '#ef4444',
    borderRadius: 6,
    alignItems: 'center',
  },
  cancelText: { color: '#fff', fontWeight: '600' },
  canceled: { marginTop: 10, color: '#ef4444', fontWeight: '700' },
});

export default styles;
