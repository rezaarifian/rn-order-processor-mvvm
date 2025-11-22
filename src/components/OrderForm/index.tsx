import React from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import styles from './styles';

type Props = {
  orderId: string;
  setOrderId: (v: string) => void;
  orderType: OrderType;
  setOrderType: (v: OrderType) => void;
  quantity: string;
  setQuantity: (v: string) => void;
  priority: Priority;
  setPriority: (v: Priority) => void;
  loading: boolean;
  onSubmit: () => void;
};

type ButtonProps = {
  active: boolean;
  label: string;
  onPress: () => void;
};

const TypeButton: React.FC<ButtonProps> = ({ active, label, onPress }) => (
  <TouchableOpacity style={[styles.badge, active && styles.badgeActive]} onPress={onPress}>
    <Text style={[styles.badgeText, active && styles.badgeTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const PriorityButton: React.FC<ButtonProps> = ({ active, label, onPress }) => (
  <TouchableOpacity
    style={[styles.smallBadge, active && styles.smallBadgeActive]}
    onPress={onPress}
  >
    <Text style={[styles.smallBadgeText, active && styles.smallBadgeTextActive]}>{label}</Text>
  </TouchableOpacity>
);

const OrderForm: React.FC<Props> = ({
  orderId,
  setOrderId,
  orderType,
  setOrderType,
  quantity,
  setQuantity,
  priority,
  setPriority,
  loading,
  onSubmit,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.label}>Order ID</Text>
      <TextInput
        value={orderId}
        onChangeText={setOrderId}
        placeholder="e.g. ORD-001"
        style={styles.input}
      />

      <Text style={[styles.label, { marginTop: 8 }]}>Type</Text>
      <View style={styles.row}>
        <TypeButton
          label="Food"
          active={orderType === 'food'}
          onPress={() => setOrderType('food')}
        />
        <TypeButton
          label="Electronics"
          active={orderType === 'electronics'}
          onPress={() => setOrderType('electronics')}
        />
        <TypeButton
          label="Clothing"
          active={orderType === 'clothing'}
          onPress={() => setOrderType('clothing')}
        />
      </View>

      <Text style={[styles.label, { marginTop: 8 }]}>Quantity</Text>
      <TextInput
        value={quantity}
        onChangeText={setQuantity}
        keyboardType="numeric"
        style={styles.input}
      />

      <Text style={[styles.label, { marginTop: 8 }]}>Priority</Text>
      <View style={styles.row}>
        <PriorityButton
          label="High"
          active={priority === 'high'}
          onPress={() => setPriority('high')}
        />
        <PriorityButton
          label="Medium"
          active={priority === 'medium'}
          onPress={() => setPriority('medium')}
        />
        <PriorityButton
          label="Low"
          active={priority === 'low'}
          onPress={() => setPriority('low')}
        />
      </View>

      <TouchableOpacity style={styles.primaryBtn} onPress={onSubmit} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.primaryBtnText}>Submit Single Order</Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default OrderForm;
