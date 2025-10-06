import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import { Alert, AlertDescription } from "../ui/alert";
import { toast } from "sonner@2.0.3";
import { 
  Calendar, MapPin, User, FileText, DollarSign, Clock, Package,
  AlertTriangle, CheckCircle, Truck, Phone, Mail
} from "lucide-react";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface Order {
  id: string;
  customer: string;
  type: string;
  status: string;
  amount: number;
  date: string;
  details?: {
    generator: string;
    location: string;
    serviceDate: string;
    contact: string;
  };
}

interface OrderDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  order: Order | null;
  onStatusUpdate?: (orderId: string, newStatus: string) => void;
  onOrderUpdate?: (orderId: string, updates: Partial<Order>) => void;
  onOrderDelete?: (orderId: string) => void;
}

function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="popup-close-button"
      onClick={onClick}
      aria-label="Close dialog"
    >
      <svg
        className="block size-full"
        fill="none"
        preserveAspectRatio="none"
        viewBox="0 0 24 24"
      >
        <path d={svgPaths.p3fd9e500} fill="white" />
      </svg>
    </button>
  );
}

export function OrderDetailsDialog({
  open,
  onOpenChange,
  order,
  onStatusUpdate,
  onOrderUpdate,
  onOrderDelete
}: OrderDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    customer: '',
    type: '',
    status: '',
    amount: '',
    serviceDate: '',
    notes: ''
  });

  React.useEffect(() => {
    if (order && open) {
      setEditForm({
        customer: order.customer,
        type: order.type,
        status: order.status,
        amount: order.amount.toString(),
        serviceDate: order.details?.serviceDate || '',
        notes: ''
      });
      setIsEditing(false);
    }
  }, [order, open]);

  if (!order) return null;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in progress':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'pending':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'draft':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getProgressValue = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 100;
      case 'in progress':
        return 60;
      case 'pending':
        return 30;
      case 'draft':
        return 10;
      default:
        return 0;
    }
  };

  const handleSave = () => {
    if (onOrderUpdate) {
      onOrderUpdate(order.id, {
        customer: editForm.customer,
        type: editForm.type,
        status: editForm.status,
        amount: parseFloat(editForm.amount) || 0
      });
    }
    setIsEditing(false);
    toast.success(`Order ${order.id} updated successfully!`);
  };

  const handleStatusChange = (newStatus: string) => {
    if (onStatusUpdate) {
      onStatusUpdate(order.id, newStatus);
      toast.success(`Order ${order.id} status updated to ${newStatus}`);
    }
  };

  const handleDelete = () => {
    if (onOrderDelete && confirm(`Are you sure you want to delete order ${order.id}?`)) {
      onOrderDelete(order.id);
      onOpenChange(false);
      toast.success(`Order ${order.id} deleted successfully`);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 dialog-wrapper overflow-y-auto">
        <div className="popup-header">
          <h3 className="popup-title">Order Details - {order.id}</h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <DialogHeader className="hidden">
          <DialogTitle>Order Details</DialogTitle>
          <DialogDescription>
            View and manage order information
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          {/* Status and Progress */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge className={`px-3 py-1 ${getStatusColor(order.status)}`}>
                {order.status}
              </Badge>
              <div className="flex items-center gap-2">
                <Progress value={getProgressValue(order.status)} className="w-32" />
                <span className="text-sm text-gray-600">{getProgressValue(order.status)}%</span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit Order'}
              </Button>
              {isEditing && (
                <Button size="sm" onClick={handleSave}>
                  Save Changes
                </Button>
              )}
            </div>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="documents">Documents</TabsTrigger>
              <TabsTrigger value="communication">Communication</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Basic Information
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <Label>Customer</Label>
                      {isEditing ? (
                        <Input
                          value={editForm.customer}
                          onChange={(e) => setEditForm(prev => ({ ...prev, customer: e.target.value }))}
                        />
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded">{order.customer}</p>
                      )}
                    </div>
                    
                    <div>
                      <Label>Service Type</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.type} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, type: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Disposal">Disposal</SelectItem>
                            <SelectItem value="Recycling">Recycling</SelectItem>
                            <SelectItem value="Collection">Collection</SelectItem>
                            <SelectItem value="Treatment">Treatment</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded">{order.type}</p>
                      )}
                    </div>

                    <div>
                      <Label>Order Amount</Label>
                      {isEditing ? (
                        <Input
                          type="number"
                          value={editForm.amount}
                          onChange={(e) => setEditForm(prev => ({ ...prev, amount: e.target.value }))}
                        />
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                          <DollarSign className="w-4 h-4" />
                          ${order.amount.toLocaleString()}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label>Order Date</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {order.date}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Service Details */}
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2">
                    <Truck className="w-5 h-5" />
                    Service Details
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <Label>Generator</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded">{order.details?.generator || 'Not specified'}</p>
                    </div>
                    
                    <div>
                      <Label>Service Location</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        {order.details?.location || 'Not specified'}
                      </p>
                    </div>

                    <div>
                      <Label>Service Date</Label>
                      {isEditing ? (
                        <Input
                          type="date"
                          value={editForm.serviceDate}
                          onChange={(e) => setEditForm(prev => ({ ...prev, serviceDate: e.target.value }))}
                        />
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {order.details?.serviceDate || 'Not scheduled'}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label>Contact Information</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {order.details?.contact || 'Not specified'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Status Management */}
              <Separator />
              <div>
                <h4 className="mb-3">Status Management</h4>
                <div className="flex gap-2 flex-wrap">
                  {['Draft', 'Pending', 'In Progress', 'Completed'].map((status) => (
                    <Button
                      key={status}
                      variant={order.status === status ? "default" : "outline"}
                      size="sm"
                      onClick={() => handleStatusChange(status)}
                      disabled={order.status === status}
                    >
                      {status}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quick Actions */}
              <Separator />
              <div>
                <h4 className="mb-3">Quick Actions</h4>
                <div className="flex gap-2 flex-wrap">
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Invoice
                  </Button>
                  <Button variant="outline" size="sm">
                    <Package className="w-4 h-4 mr-2" />
                    Create Manifest
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Notification
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={handleDelete}
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Delete Order
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Timeline Tab */}
            <TabsContent value="timeline" className="space-y-4">
              <h4>Order Timeline</h4>
              <div className="space-y-4">
                {[
                  { date: order.date, event: 'Order Created', status: 'completed', user: 'John Smith' },
                  { date: order.date, event: 'Payment Confirmed', status: 'completed', user: 'System' },
                  { date: order.date, event: 'Service Scheduled', status: order.status === 'Draft' ? 'pending' : 'completed', user: 'Sarah Johnson' },
                  { date: order.details?.serviceDate || 'TBD', event: 'Service Completed', status: order.status === 'Completed' ? 'completed' : 'pending', user: 'Mike Davis' }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full ${item.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <div className="flex-1">
                      <p className="font-medium">{item.event}</p>
                      <p className="text-sm text-gray-600">by {item.user} on {item.date}</p>
                    </div>
                    {item.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-500" />}
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Documents Tab */}
            <TabsContent value="documents" className="space-y-4">
              <h4>Associated Documents</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { name: 'Service Agreement', type: 'PDF', date: order.date, size: '2.4 MB' },
                  { name: 'Waste Manifest', type: 'PDF', date: order.date, size: '1.2 MB' },
                  { name: 'Certificate of Disposal', type: 'PDF', date: order.date, size: '890 KB' },
                  { name: 'Invoice', type: 'PDF', date: order.date, size: '654 KB' }
                ].map((doc, index) => (
                  <div key={index} className="border rounded-lg p-3 hover:bg-gray-50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-5 h-5 text-blue-500" />
                        <div>
                          <p className="font-medium">{doc.name}</p>
                          <p className="text-sm text-gray-600">{doc.type} • {doc.size}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <Button>
                <FileText className="w-4 h-4 mr-2" />
                Upload Document
              </Button>
            </TabsContent>

            {/* Communication Tab */}
            <TabsContent value="communication" className="space-y-4">
              <h4>Communication History</h4>
              <div className="space-y-3">
                {[
                  { date: order.date, type: 'email', subject: 'Service Request Confirmation', from: 'system@company.com' },
                  { date: order.date, type: 'phone', subject: 'Schedule Coordination Call', from: 'Sarah Johnson' },
                  { date: order.date, type: 'email', subject: 'Service Completion Notification', from: 'operations@company.com' }
                ].map((comm, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {comm.type === 'email' ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                        <div>
                          <p className="font-medium">{comm.subject}</p>
                          <p className="text-sm text-gray-600">from {comm.from} on {comm.date}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3">
                <Label>Add Note</Label>
                <Textarea placeholder="Add a note about this order..." />
                <Button>Add Note</Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}