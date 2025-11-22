import React from 'react';
import { ScrollView, Text } from 'react-native';

import { useOrderViewModel } from '@viewmodels/useOrderViewModel';

import OrderForm from '@components/OrderForm';
import BatchActions from '@components/BatchActions';
import ResultList from '@components/ResultList';
import OrderProgressCard from '@components/OrderProgress';

import styles from './styles';

const OrderScreen: React.FC = () => {
  const vm = useOrderViewModel();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.padding16}>
      <Text style={styles.title}>Order Processing Systems</Text>

      <OrderForm
        orderId={vm.orderId}
        setOrderId={vm.setOrderId}
        orderType={vm.orderType}
        setOrderType={vm.setOrderType}
        quantity={vm.quantity}
        setQuantity={vm.setQuantity}
        priority={vm.priority}
        setPriority={vm.setPriority}
        loading={vm.loading}
        onSubmit={vm.submitSingleOrder}
      />

      <BatchActions
        onBatch={vm.submitBatchOrders}
        onTest={vm.testSequentialVsConcurrent}
        onClear={vm.clearResults}
        loading={vm.loading}
      />

      <ResultList results={vm.results} />

      {vm.activeOrders.map(item => (
        <OrderProgressCard
          key={item.order_id}
          item={item}
          onCancel={() => vm.cancelOrder(item.order_id)}
        />
      ))}
    </ScrollView>
  );
};

export default OrderScreen;
