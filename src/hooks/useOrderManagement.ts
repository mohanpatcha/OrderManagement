import { useState } from 'react';
import { toast } from "sonner@2.0.3";
import { generateOrderId } from '../utils/orders';
import { initialOrders } from '../constants/data';

export function useOrderManagement() {
  const [orders, setOrders] = useState(initialOrders);
  // Find the highest order number from existing orders to avoid duplicates
  const getHighestOrderNumber = () => {
    const orderNumbers = initialOrders
      .map(order => parseInt(order.id.replace('WO-2024-', '')))
      .filter(num => !isNaN(num));
    return orderNumbers.length > 0 ? Math.max(...orderNumbers) : 0;
  };
  const [orderCounter, setOrderCounter] = useState(getHighestOrderNumber() + 1);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [orderDetailsOpen, setOrderDetailsOpen] = useState(false);

  const handleOrderStatusUpdate = (orderId: string, newStatus: string, addNotification: (notification: any) => void) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, status: newStatus } : order
      )
    );
    
    addNotification({
      type: 'info',
      title: 'Order Status Updated',
      message: `Order ${orderId} status changed to ${newStatus}`,
      read: false,
      actionUrl: 'tracking',
      relatedId: orderId
    });
  };

  const handleOrderUpdate = (orderId: string, updates: Partial<any>) => {
    setOrders(prev => 
      prev.map(order => 
        order.id === orderId ? { ...order, ...updates } : order
      )
    );
  };

  const handleOrderDelete = (orderId: string) => {
    setOrders(prev => prev.filter(order => order.id !== orderId));
  };

  const handleOrderView = (order: any) => {
    setSelectedOrder(order);
    setOrderDetailsOpen(true);
  };

  const handleOrderEdit = (order: any) => {
    setSelectedOrder(order);
    setOrderDetailsOpen(true);
  };

  const handleOrderCopy = (order: any) => {
    const newOrder = {
      ...order,
      id: generateOrderId(orderCounter),
      status: 'Draft',
      date: new Date().toISOString().split('T')[0]
    };
    setOrders(prev => [newOrder, ...prev]);
    setOrderCounter(prev => prev + 1);
    toast.success(`Order copied as ${newOrder.id}`);
  };

  const handleOrderShare = (order: any) => {
    if (navigator.share) {
      navigator.share({
        title: `Order ${order.id}`,
        text: `Order details for ${order.customer}`,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(`Order ${order.id} - ${order.customer} - $${order.amount.toLocaleString()}`);
      toast.success('Order details copied to clipboard');
    }
  };

  const handleOrderPrint = (order: any) => {
    toast.info(`Printing order ${order.id}...`);
  };

  const createOrder = (status: string, formData: any, addNotification: (notification: any) => void) => {
    // Ensure unique ID by checking existing orders
    let newOrderId = generateOrderId(orderCounter);
    let currentCounter = orderCounter;
    
    // Keep incrementing until we find a unique ID
    while (orders.some(order => order.id === newOrderId)) {
      currentCounter++;
      newOrderId = generateOrderId(currentCounter);
    }
    
    const newOrder = {
      id: newOrderId,
      customer: formData.customer || 'New Customer',
      status: status,
      type: formData.serviceTypes || 'Disposal',
      amount: parseFloat(formData.orderRevenue || '0') || Math.random() * 10000 + 1000,
      date: new Date().toISOString().split('T')[0],
      details: {
        generator: formData.generator || 'Default Generator',
        location: 'Service Location',
        serviceDate: formData.serviceDate || new Date().toISOString().split('T')[0],
        contact: 'Contact Information'
      }
    };

    setOrders(prev => [newOrder, ...prev]);
    setOrderCounter(currentCounter + 1);
    
    // Add notification for order creation
    addNotification({
      type: status === 'Draft' ? 'info' : 'success',
      title: status === 'Draft' ? 'Draft Order Saved' : 'Order Submitted',
      message: `Order ${newOrder.id} has been ${status === 'Draft' ? 'saved as draft' : 'submitted successfully'} with status: ${status}`,
      read: false,
      actionUrl: status === 'Draft' ? 'new-workorder' : 'tracking',
      relatedId: newOrder.id
    });
    
    return newOrder;
  };

  return {
    orders,
    setOrders,
    orderCounter,
    setOrderCounter,
    selectedOrder,
    setSelectedOrder,
    orderDetailsOpen,
    setOrderDetailsOpen,
    handleOrderStatusUpdate,
    handleOrderUpdate,
    handleOrderDelete,
    handleOrderView,
    handleOrderEdit,
    handleOrderCopy,
    handleOrderShare,
    handleOrderPrint,
    createOrder
  };
}