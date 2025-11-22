import React from 'react';
import { View, Text } from 'react-native';
import styles from './styles';

const ResultCard: React.FC<{ r: ProcessedOrder }> = ({ r }) => {
  const color = r.type === 'food' ? '#f59e0b' : r.type === 'electronics' ? '#8b5cf6' : '#ec4899';

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.orderId}>{r.order_id}</Text>
        <View style={[styles.typeBadge, { backgroundColor: color }]}>
          <Text style={styles.typeText}>{r.type}</Text>
        </View>
      </View>

      <Text>Time: {r.processing_time}s</Text>
      <Text>Discount: {r.discount}%</Text>
      <Text>{r.timestamp}</Text>
      <Text>{r.message}</Text>
    </View>
  );
};

export default ResultCard;
