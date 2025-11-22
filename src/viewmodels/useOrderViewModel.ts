import { useState } from 'react';
import { Alert } from 'react-native';
import { processOrder } from '@services/orderService';

export const useOrderViewModel = () => {
  const [orderId, setOrderId] = useState<string>('');
  const [orderType, setOrderType] = useState<OrderType>('food');
  const [quantity, setQuantity] = useState<string>('1');
  const [priority, setPriority] = useState<Priority>('medium');
  const [loading, setLoading] = useState<boolean>(false);

  const [results, setResults] = useState<ProcessedOrder[]>([]);
  const [activeOrders, setActiveOrders] = useState<OrderProgress[]>([]);

  const runOrderWithProgress = async (order: Order) => {
    const controller = new AbortController();

    const entry: OrderProgress = {
      order_id: order.order_id,
      progress: 0,
      controller,
      isCanceled: false,
    };

    setActiveOrders(prev => [...prev, entry]);

    const res = await processOrder(
      order,
      (pct) => {
        setActiveOrders(prev =>
          prev.map(p =>
            p.order_id === order.order_id ? { ...p, progress: pct } : p
          )
        );
      },
      controller.signal
    );

    setActiveOrders(prev => prev.filter(p => p.order_id !== order.order_id));
    setResults(prev => [res, ...prev]);

    return res;
  };

  const cancelOrder = (order_id: string) => {
    setActiveOrders(prev =>
      prev.map(p =>
        p.order_id === order_id ? { ...p, isCanceled: true } : p
      )
    );

    activeOrders.forEach(o => {
      if (o.order_id === order_id) {
        o.controller.abort();
      }
    });
  };

  const submitSingleOrder = async () => {
    if (!orderId.trim()) {
      Alert.alert('Error', 'Order ID tidak boleh kosong');
      return;
    }

    setLoading(true);

    try {
      const order: Order = {
        order_id: orderId.trim(),
        type: orderType,
        quantity: Number(quantity),
        priority,
      };

      await runOrderWithProgress(order);

      Alert.alert('Success', `Order ${order.order_id} diproses`);
      setOrderId('');
      setOrderType('food');
      setQuantity('1');
      setPriority('medium');
    } finally {
      setLoading(false);
    }
  };

  const submitBatchOrders = async () => {
    setLoading(true);

    try {
      const baseId = `batch-${Date.now()}`;

      const orders: Order[] = [
        { order_id: `${baseId}-1`, type: 'food', quantity: 1, priority: 'medium' },
        { order_id: `${baseId}-2`, type: 'electronics', quantity: 1, priority: 'high' },
        { order_id: `${baseId}-3`, type: 'clothing', quantity: 1, priority: 'low' },
      ];

      await Promise.all(orders.map(o => runOrderWithProgress(o)));

      Alert.alert('Batch selesai!');
    } finally {
      setLoading(false);
    }
  };

  const testSequentialVsConcurrent = async () => {
    setLoading(true);

    try {
      const baseId = `test-${Date.now()}`;

      const orders: Order[] = [
        { order_id: `${baseId}-1`, type: 'food', quantity: 1, priority: 'medium' },
        { order_id: `${baseId}-2`, type: 'electronics', quantity: 1, priority: 'high' },
        { order_id: `${baseId}-3`, type: 'clothing', quantity: 1, priority: 'low' },
      ];

      // Sequential
      const seqStart = Date.now();
      for (const o of orders) {
        await runOrderWithProgress(o);
      }
      const seqSecs = ((Date.now() - seqStart) / 1000).toFixed(2);

      // Concurrent
      const concStart = Date.now();
      await Promise.all(orders.map(o => runOrderWithProgress(o)));
      const concSecs = ((Date.now() - concStart) / 1000).toFixed(2);

      Alert.alert(
        'Perbandingan',
        `Sequential: ${seqSecs}s\nConcurrent: ${concSecs}s`
      );
    } finally {
      setLoading(false);
    }
  };

  const clearResults = () => setResults([]);

  return {
    // state
    orderId,
    setOrderId,
    orderType,
    setOrderType,
    quantity,
    setQuantity,
    priority,
    setPriority,
    loading,

    results,
    activeOrders,

    // actions
    submitSingleOrder,
    submitBatchOrders,
    testSequentialVsConcurrent,
    clearResults,
    cancelOrder,
  };
};
