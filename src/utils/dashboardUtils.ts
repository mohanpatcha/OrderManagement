import { STATUS_COLOR_MAP, ORDER_AGE_COLORS } from '../constants/dashboardCharts';

export function getStatusColor(status: string): string {
  return STATUS_COLOR_MAP[status] || '#6b7280';
}

export function calculateOrderAge(orderDate: string): string {
  const today = new Date();
  const orderDateObj = new Date(orderDate);
  const diffTime = Math.abs(today.getTime() - orderDateObj.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  if (diffDays < 15) return '<15';
  if (diffDays <= 30) return '16-30';
  if (diffDays <= 45) return '31-45';
  if (diffDays <= 60) return '46-60';
  return '>60';
}

export function createOrderStatusData(openOrders: any[], totalOpenOrders: number) {
  // Define allowed statuses for the pie chart (excluding Pending and In Progress)
  const allowedStatuses = ['New', 'Submitted', 'Scheduled', 'Serviced', 'Received', 'Hold'];
  
  // Filter orders to only include allowed statuses
  const filteredOrders = openOrders.filter(order => allowedStatuses.includes(order.status));
  const filteredTotal = filteredOrders.length;
  
  const statusCounts = filteredOrders.reduce((acc, order) => {
    const status = order.status;
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(statusCounts)
    .map(([name, count]) => ({
      name,
      value: count,
      percentage: filteredTotal > 0 ? Math.round((count / filteredTotal) * 100) : 0,
      color: getStatusColor(name)
    }))
    .sort((a, b) => b.value - a.value);
}

export function createOrdersByCsrData(orders: any[]) {
  const csrData = orders.reduce((acc, order) => {
    const csr = order.details?.salesRep || 'Unassigned';
    acc[csr] = (acc[csr] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return Object.entries(csrData).map(([name, count]) => ({
    name,
    orders: count
  })).slice(0, 6); // Limit to top 6
}

export function createOrdersByAgeData(openOrders: any[]) {
  // Define the new age ranges
  const ageRanges = ['<15', '16-30', '31-45', '46-60', '>60'];
  
  // Define allowed statuses (excluding Pending and In Progress)
  const allowedStatuses = ['New', 'Submitted', 'Scheduled', 'Serviced', 'Received', 'Hold'];
  
  // Filter orders to only include allowed statuses
  const filteredOrders = openOrders.filter(order => allowedStatuses.includes(order.status));
  
  // Initialize the data structure for stacked bars
  const ageData = ageRanges.reduce((acc, range) => {
    acc[range] = {
      name: range,
      New: 0,
      Submitted: 0,
      Scheduled: 0,
      Serviced: 0,
      Received: 0,
      Hold: 0
    };
    return acc;
  }, {} as Record<string, any>);

  // Process each filtered order and categorize by age and status
  filteredOrders.forEach(order => {
    const ageCategory = calculateOrderAge(order.date);
    const status = order.status;
    
    if (ageData[ageCategory] && ageData[ageCategory].hasOwnProperty(status)) {
      ageData[ageCategory][status]++;
    }
  });

  // Convert to array format for recharts
  return ageRanges.map(range => ageData[range]);
}

export function renderCustomLabel(props: any) {
  const { x, y, width, height, value } = props;
  if (width < 40 || value < 1.5) return null; // Don't show label if bar segment is too small

  // If you are using React, make sure to import React at the top of the file:
  // import React from 'react';

  return React.createElement(
    'text',
    {
      x: x + width / 2,
      y: y + height / 2,
      textAnchor: 'middle',
      dominantBaseline: 'middle',
      fill: 'white',
      fontSize: 12,
      fontWeight: 600
    },
    `${value}M`
  );
}