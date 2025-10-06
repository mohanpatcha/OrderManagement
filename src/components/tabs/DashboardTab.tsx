import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tooltip, TooltipContent, TooltipTrigger } from "../ui/tooltip";
import { Badge } from "../ui/badge";
import { Eye, Edit, Copy, Share, Printer, Download, Search, ArrowUpDown, Package, Clock, CheckCircle, DollarSign, Plus, RefreshCw } from "lucide-react";
import { toast } from "sonner@2.0.3";

// Import chart components
import { OrderStatusPieChart } from "../charts/OrderStatusPieChart";
import { OrdersByCsrChart } from "../charts/OrdersByCsrChart";
import { OrdersByAgeChart } from "../charts/OrdersByAgeChart";
import { FacilityServiceChart } from "../charts/FacilityServiceChart";

// Import constants and utilities
import { createOrderStatusData, createOrdersByCsrData, createOrdersByAgeData } from '../../utils/dashboardUtils';

interface DashboardTabProps {
  orders: any[];
  dashboardSearchTerm: string;
  setDashboardSearchTerm: (term: string) => void;
  filteredDashboardOrders: any[];
  handleSort: (key: string) => void;
  exportDashboardOrders: () => void;
  onOrderView: (order: any) => void;
  onOrderEdit: (order: any) => void;
  onOrderCopy: (order: any) => void;
  onOrderShare: (order: any) => void;
  onOrderPrint: (order: any) => void;
  onNewWorkorder?: () => void;
}

export function DashboardTab({
  orders,
  dashboardSearchTerm,
  setDashboardSearchTerm,
  filteredDashboardOrders,
  handleSort,
  exportDashboardOrders,
  onOrderView,
  onOrderEdit,
  onOrderCopy,
  onOrderShare,
  onOrderPrint,
  onNewWorkorder
}: DashboardTabProps) {
  const [selectedChartData, setSelectedChartData] = useState<any[]>([]);
  const [selectedChartTitle, setSelectedChartTitle] = useState('');
  const [showTableView, setShowTableView] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // Calculate dashboard metrics - focus on open orders
  const openOrders = orders.filter(o => !['Completed', 'Canceled'].includes(o.status));
  const totalOpenOrders = openOrders.length;
  const activeOrders = orders.filter(order => ['New', 'Submitted', 'Scheduled', 'Serviced', 'Received', 'Hold'].includes(order.status)).length;
  const completedOrders = orders.filter(order => order.status === 'Completed').length;
  const openOrdersRevenue = openOrders.reduce((sum, order) => sum + order.amount, 0);

  // Create chart data using utility functions
  const orderStatusData = createOrderStatusData(openOrders, totalOpenOrders);
  const ordersByCsrData = createOrdersByCsrData(orders);
  const ordersByAgeData = createOrdersByAgeData(openOrders);

  // Refresh functionality
  const handleRefreshCharts = async () => {
    setIsRefreshing(true);
    
    // Simulate data refresh (you can replace this with actual data fetching)
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Increment refresh key to force re-render of charts
    setRefreshKey(prev => prev + 1);
    setIsRefreshing(false);
    
    // Show success notification
    toast.success("Charts refreshed successfully!");
  };

  // Handle chart click
  const handlePieClick = (data: any, index: number) => {
    const status = orderStatusData[index].name;
    const filteredOrders = openOrders.filter(order => order.status === status);
    setSelectedChartData(filteredOrders);
    setSelectedChartTitle(`${status} Orders`);
    setShowTableView(true);
  };

  const handleBarClick = (data: any, chartType?: 'csr' | 'facility') => {
    let filteredOrders: any[];
    let title: string;
    
    if (chartType === 'csr') {
      filteredOrders = orders.filter(order => (order.details?.salesRep || 'Unassigned') === data.name);
      title = `Orders by ${data.name}`;
    } else if (chartType === 'facility') {
      // Handle facility chart clicks - filter by facility
      if (data.facility) {
        filteredOrders = openOrders.filter(order => 
          order.customer?.toLowerCase().includes(data.facility.toLowerCase()) || 
          order.details?.serviceAddress?.toLowerCase().includes(data.facility.toLowerCase())
        );
        title = `${data.facility} Orders`;
      } else {
        filteredOrders = orders.filter(order => order.type === data.name);
        title = `${data.name} Orders`;
      }
    } else {
      filteredOrders = orders.filter(order => order.type === data.name);
      title = `${data.name} Orders`;
    }
    
    setSelectedChartData(filteredOrders);
    setSelectedChartTitle(title);
    setShowTableView(true);
  };

  if (showTableView) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Button 
              variant="outline" 
              onClick={() => setShowTableView(false)}
              className="mb-4"
            >
              ← Back to Dashboard
            </Button>
            <h2 className="text-lg font-medium">{selectedChartTitle}</h2>
          </div>
          <Button onClick={exportDashboardOrders} variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />Export Excel
          </Button>
        </div>
        
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>{selectedChartTitle} ({selectedChartData.length})</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search orders..."
                  value={dashboardSearchTerm}
                  onChange={(e) => setDashboardSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="cursor-pointer" onClick={() => handleSort('id')}>
                    <div className="flex items-center gap-2">Order ID <ArrowUpDown className="w-4 h-4" /></div>
                  </TableHead>
                  <TableHead className="cursor-pointer" onClick={() => handleSort('customer')}>
                    <div className="flex items-center gap-2">Customer <ArrowUpDown className="w-4 h-4" /></div>
                  </TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {selectedChartData.map((order, index) => (
                  <TableRow key={`${order.id}-${index}`}>
                    <TableCell>
                      <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-800"
                        onClick={() => onOrderView(order)}>
                        {order.id}
                      </Button>
                    </TableCell>
                    <TableCell>{order.customer}</TableCell>
                    <TableCell>{order.type}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="status-indicator">
                        {order.status}
                      </Badge>
                    </TableCell>
                    <TableCell>${order.amount.toLocaleString()}</TableCell>
                    <TableCell>{order.date}</TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Tooltip><TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => onOrderView(order)}>
                            <Eye className="w-4 h-4" />
                          </Button></TooltipTrigger><TooltipContent>View Order Details</TooltipContent></Tooltip>
                        <Tooltip><TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => onOrderEdit(order)}>
                            <Edit className="w-4 h-4" />
                          </Button></TooltipTrigger><TooltipContent>Edit Order</TooltipContent></Tooltip>
                        <Tooltip><TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => onOrderCopy(order)}>
                            <Copy className="w-4 h-4" />
                          </Button></TooltipTrigger><TooltipContent>Copy Order</TooltipContent></Tooltip>
                        <Tooltip><TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => onOrderShare(order)}>
                            <Share className="w-4 h-4" />
                          </Button></TooltipTrigger><TooltipContent>Share Order</TooltipContent></Tooltip>
                        <Tooltip><TooltipTrigger asChild>
                          <Button variant="ghost" size="sm" onClick={() => onOrderPrint(order)}>
                            <Printer className="w-4 h-4" />
                          </Button></TooltipTrigger><TooltipContent>Print Order</TooltipContent></Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-bold text-primary">Order Management Dashboard</h1>
        <div className="flex gap-2">
          <Button 
            onClick={handleRefreshCharts} 
            variant="outline" 
            size="sm"
            disabled={isRefreshing}
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            {isRefreshing ? 'Refreshing...' : 'Refresh Charts'}
          </Button>
          {onNewWorkorder && (
            <Button onClick={onNewWorkorder} className="bg-[#64B230] hover:bg-[#589a28]">
              <Plus className="w-4 h-4 mr-2" />New Workorder
            </Button>
          )}
          <Button onClick={exportDashboardOrders} variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />Export Excel
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <Package className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Open Orders</p>
                <p className="text-xl font-semibold">{totalOpenOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Clock className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Active Orders</p>
                <p className="text-xl font-semibold">{activeOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Completed Orders</p>
                <p className="text-xl font-semibold">{completedOrders}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-4 h-4 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Open Orders Revenue</p>
                <p className="text-xl font-semibold">${openOrdersRevenue.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visual Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <OrderStatusPieChart 
          orderStatusData={orderStatusData}
          onPieClick={handlePieClick}
          refreshKey={refreshKey}
          onRefresh={handleRefreshCharts}
          isRefreshing={isRefreshing}
        />

        <OrdersByCsrChart 
          ordersByCsrData={ordersByCsrData}
          onBarClick={handleBarClick}
          refreshKey={refreshKey}
          onRefresh={handleRefreshCharts}
          isRefreshing={isRefreshing}
        />

        <FacilityServiceChart 
          onBarClick={(data) => handleBarClick(data, 'facility')}
          refreshKey={refreshKey}
          onRefresh={handleRefreshCharts}
          isRefreshing={isRefreshing}
        />

        <OrdersByAgeChart 
          ordersByAgeData={ordersByAgeData}
          refreshKey={refreshKey}
          onRefresh={handleRefreshCharts}
          isRefreshing={isRefreshing}
        />
      </div>

      {/* Quick Table View */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Recent Orders</CardTitle>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search orders..."
                value={dashboardSearchTerm}
                onChange={(e) => setDashboardSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="cursor-pointer" onClick={() => handleSort('id')}>
                  <div className="flex items-center gap-2">Order ID <ArrowUpDown className="w-4 h-4" /></div>
                </TableHead>
                <TableHead className="cursor-pointer" onClick={() => handleSort('customer')}>
                  <div className="flex items-center gap-2">Customer <ArrowUpDown className="w-4 h-4" /></div>
                </TableHead>
                <TableHead>Service Offering</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDashboardOrders.slice(0, 10).map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-800"
                      onClick={() => onOrderView(order)}>
                      {order.id}
                    </Button>
                  </TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.type}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="status-indicator">
                      {order.status}
                    </Badge>
                  </TableCell>
                  <TableCell>${order.amount.toLocaleString()}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Tooltip><TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => onOrderView(order)}>
                          <Eye className="w-4 h-4" />
                        </Button></TooltipTrigger><TooltipContent>View Order Details</TooltipContent></Tooltip>
                      <Tooltip><TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => onOrderEdit(order)}>
                          <Edit className="w-4 h-4" />
                        </Button></TooltipTrigger><TooltipContent>Edit Order</TooltipContent></Tooltip>
                      <Tooltip><TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => onOrderCopy(order)}>
                          <Copy className="w-4 h-4" />
                        </Button></TooltipTrigger><TooltipContent>Copy Order</TooltipContent></Tooltip>
                      <Tooltip><TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => onOrderShare(order)}>
                          <Share className="w-4 h-4" />
                        </Button></TooltipTrigger><TooltipContent>Share Order</TooltipContent></Tooltip>
                      <Tooltip><TooltipTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => onOrderPrint(order)}>
                          <Printer className="w-4 h-4" />
                        </Button></TooltipTrigger><TooltipContent>Print Order</TooltipContent></Tooltip>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}