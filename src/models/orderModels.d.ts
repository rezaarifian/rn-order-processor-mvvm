type OrderType = 'food' | 'electronics' | 'clothing';
type Priority = 'high' | 'medium' | 'low';

type Order = {
  order_id: string;
  type: OrderType;
  quantity: number;
  priority: Priority;
}

type ProcessedOrder = {
  status: 'completed' | 'canceled';
  order_id: string;
  type: OrderType;
  processing_time: string;
  discount: number;
  message: string;
  timestamp: string;
}

type OrderProgress = {
  order_id: string;
  progress: number;
  isCanceled: boolean;
  controller: AbortController;
}
