export const processOrder = (
  order: Order,
  onProgress: (percent: number) => void,
  signal: AbortSignal
): Promise<ProcessedOrder> => {
  return new Promise((resolve, reject) => {
    let totalTime =
      order.type === 'food' ? 2000 :
      order.type === 'electronics' ? 5000 :
      order.type === 'clothing' ? 3000 : 1000;

    let discount =
      order.priority === 'high' ? 15 :
      order.priority === 'medium' ? 10 :
      order.priority === 'low' ? 5 : 0;

    let start = Date.now();

    let interval = setInterval(() => {
      if (signal.aborted) {
        clearInterval(interval);
        return resolve({
          order_id: order.order_id,
          status: 'canceled',
          type: order.type,
          processing_time: '0',
          discount: 0,
          message: `Order ${order.order_id} berhasil di batalkan`,
          timestamp: new Date().toLocaleTimeString(),
        });
      }

      let elapsed = Date.now() - start;
      let progress = Math.min(100, Math.floor((elapsed / totalTime) * 100));
      onProgress(progress);

      if (progress >= 100) {
        clearInterval(interval);

        return resolve({
          order_id: order.order_id,
          status: 'completed',
          type: order.type,
          processing_time: (elapsed / 1000).toFixed(2),
          discount,
           message: `Order ${order.order_id} berhasil diproses`,
          timestamp: new Date().toLocaleTimeString(),
        });
      }
    }, 100);
  });
};

