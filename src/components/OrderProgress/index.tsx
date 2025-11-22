import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from './styles';

type Props = {
  item: OrderProgress;
  onCancel: () => void;
}

const OrderProgressCard: React.FC<Props> = ({ item, onCancel }) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{item.order_id}</Text>

      <View style={styles.barBackground}>
        <View style={[styles.barFill, { width: `${item.progress}%` }]} />
      </View>

      <Text style={styles.percent}>{item.progress}%</Text>

      {!item.isCanceled && item.progress < 100 && (
        <TouchableOpacity style={styles.cancelBtn} onPress={onCancel}>
          <Text style={styles.cancelText}>Cancel</Text>
        </TouchableOpacity>
      )}

      {item.isCanceled && <Text style={styles.canceled}>Canceled</Text>}
    </View>
  );
};

export default OrderProgressCard;
