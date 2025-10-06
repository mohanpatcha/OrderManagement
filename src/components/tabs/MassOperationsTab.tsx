import React from 'react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Checkbox } from "../ui/checkbox";
import { Progress } from "../ui/progress";
import { toast } from "sonner@2.0.3";
import { exportToCSV } from "../../utils/orders";
import { 
  Settings, RefreshCw, Download, FileText
} from "lucide-react";

interface Order {
  id: string;
  customer: string;
  type: string;
  status: string;
  amount: number;
  date: string;
}

interface MassOperationsTabProps {
  orders: Order[];
  selectedOrders: string[];
  setSelectedOrders: React.Dispatch<React.SetStateAction<string[]>>;
  bulkOperationProgress: number;
  setBulkOperationProgress: React.Dispatch<React.SetStateAction<number>>;
  setMassUpdateDialogOpen: (open: boolean) => void;
}

export function MassOperationsTab({
  orders,
  selectedOrders,
  setSelectedOrders,
  bulkOperationProgress,
  setBulkOperationProgress,
  setMassUpdateDialogOpen
}: MassOperationsTabProps) {
  const handleBulkStatusUpdate = () => {
    if (selectedOrders.length === 0) {
      toast.error("Please select orders first");
      return;
    }
    toast.info("Starting bulk status update...");
    setBulkOperationProgress(0);
    const interval = setInterval(() => {
      setBulkOperationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          toast.success(`Updated status for ${selectedOrders.length} orders`);
          setSelectedOrders([]);
          return 0;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleExportSelected = () => {
    if (selectedOrders.length === 0) {
      toast.error("Please select orders first");
      return;
    }
    exportToCSV(
      orders.filter(order => selectedOrders.includes(order.id)),
      "selected_orders.csv",
      "Order ID,Customer,Type,Status,Amount,Date",
      (order) => `${order.id},${order.customer},${order.type},${order.status},$${order.amount},${order.date}`
    );
  };

  const handleGenerateManifests = () => {
    if (selectedOrders.length === 0) {
      toast.error("Please select orders first");
      return;
    }
    toast.info("Generating manifests...");
    setBulkOperationProgress(0);
    const interval = setInterval(() => {
      setBulkOperationProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          toast.success(`Generated manifests for ${selectedOrders.length} orders`);
          setSelectedOrders([]);
          return 0;
        }
        return prev + 15;
      });
    }, 300);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-bold text-primary">Mass Operations</h1>
        <div className="flex gap-2">
          <Button 
            onClick={() => setMassUpdateDialogOpen(true)}
            disabled={selectedOrders.length === 0}
          >
            <Settings className="w-4 h-4 mr-2" />
            Mass Update
          </Button>
        </div>
      </div>

      {/* Operation Status */}
      {bulkOperationProgress > 0 && bulkOperationProgress < 100 && (
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Bulk Operation in Progress</span>
                <span className="text-sm text-gray-600">{bulkOperationProgress}%</span>
              </div>
              <Progress value={bulkOperationProgress} />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleBulkStatusUpdate}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <RefreshCw className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium">Update Status</h3>
                <p className="text-sm text-gray-600">Bulk update order status</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleExportSelected}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Download className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-medium">Export Selected</h3>
                <p className="text-sm text-gray-600">Export selected orders</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer" onClick={handleGenerateManifests}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <h3 className="font-medium">Generate Manifests</h3>
                <p className="text-sm text-gray-600">Bulk create manifests</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Order Selection Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Select Orders for Mass Operations</CardTitle>
            <div className="flex items-center gap-2">
              {selectedOrders.length > 0 && (
                <Badge variant="secondary">
                  {selectedOrders.length} selected
                </Badge>
              )}
              <Button 
                variant="outline" 
                size="sm"
                onClick={() => setSelectedOrders([])}
              >
                Clear Selection
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">
                  <Checkbox 
                    checked={selectedOrders.length === orders.length}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedOrders(orders.map(order => order.id));
                      } else {
                        setSelectedOrders([]);
                      }
                    }}
                  />
                </TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((order, index) => (
                <TableRow key={`${order.id}-${index}`}>
                  <TableCell>
                    <Checkbox 
                      checked={selectedOrders.includes(order.id)}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedOrders(prev => [...prev, order.id]);
                        } else {
                          setSelectedOrders(prev => prev.filter(id => id !== order.id));
                        }
                      }}
                    />
                  </TableCell>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.type}</TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {order.status}
                    </span>
                  </TableCell>
                  <TableCell>${order.amount.toLocaleString()}</TableCell>
                  <TableCell>{order.date}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}