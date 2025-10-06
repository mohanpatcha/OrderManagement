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
import { Alert, AlertDescription } from "../ui/alert";
import { toast } from "sonner@2.0.3";
import { 
  AlertTriangle, Clock, CheckCircle, User, FileText, MessageSquare,
  Calendar, Package, Mail, Phone, Edit, Save, X
} from "lucide-react";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface Discrepancy {
  id: string;
  type: string;
  orderId: string;
  customer: string;
  description: string;
  status: string;
  priority: string;
  reportedDate: string;
  reportedBy: string;
  assignedTo: string;
  category: string;
  impact: string;
}

interface DiscrepancyDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  discrepancy: Discrepancy | null;
  onDiscrepancyUpdate?: (discrepancyId: string, updates: Partial<Discrepancy>) => void;
  onDiscrepancyResolve?: (discrepancyId: string, resolution: string) => void;
  onDiscrepancyDelete?: (discrepancyId: string) => void;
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

export function DiscrepancyDetailsDialog({
  open,
  onOpenChange,
  discrepancy,
  onDiscrepancyUpdate,
  onDiscrepancyResolve,
  onDiscrepancyDelete
}: DiscrepancyDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [resolution, setResolution] = useState('');
  const [editForm, setEditForm] = useState({
    type: '',
    status: '',
    priority: '',
    assignedTo: '',
    description: ''
  });

  React.useEffect(() => {
    if (discrepancy && open) {
      setEditForm({
        type: discrepancy.type,
        status: discrepancy.status,
        priority: discrepancy.priority,
        assignedTo: discrepancy.assignedTo,
        description: discrepancy.description
      });
      setIsEditing(false);
      setResolution('');
    }
  }, [discrepancy, open]);

  if (!discrepancy) return null;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'resolved':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'in review':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'open':
        return 'bg-red-100 text-red-800 border-red-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority.toLowerCase()) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status.toLowerCase()) {
      case 'resolved':
        return <CheckCircle className="w-4 h-4" />;
      case 'in review':
        return <Clock className="w-4 h-4" />;
      case 'open':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  const handleSave = () => {
    if (onDiscrepancyUpdate) {
      onDiscrepancyUpdate(discrepancy.id, editForm);
    }
    setIsEditing(false);
    toast.success(`Discrepancy ${discrepancy.id} updated successfully!`);
  };

  const handleResolve = () => {
    if (!resolution.trim()) {
      toast.error('Please provide a resolution description');
      return;
    }
    
    if (onDiscrepancyResolve) {
      onDiscrepancyResolve(discrepancy.id, resolution);
    }
    
    toast.success(`Discrepancy ${discrepancy.id} resolved successfully!`);
    setResolution('');
  };

  const handleDelete = () => {
    if (onDiscrepancyDelete && confirm(`Are you sure you want to delete discrepancy ${discrepancy.id}?`)) {
      onDiscrepancyDelete(discrepancy.id);
      onOpenChange(false);
      toast.success(`Discrepancy ${discrepancy.id} deleted successfully`);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 dialog-wrapper overflow-y-auto">
        <div className="popup-header">
          <h3 className="popup-title">Discrepancy Details - {discrepancy.id}</h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <DialogHeader className="hidden">
          <DialogTitle>Discrepancy Details</DialogTitle>
          <DialogDescription>
            View and manage discrepancy information
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          {/* Status and Priority */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge className={`px-3 py-1 flex items-center gap-1 ${getStatusColor(discrepancy.status)}`}>
                {getStatusIcon(discrepancy.status)}
                {discrepancy.status}
              </Badge>
              <Badge className={`px-3 py-1 ${getPriorityColor(discrepancy.priority)}`}>
                {discrepancy.priority} Priority
              </Badge>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit Discrepancy'}
              </Button>
              {isEditing && (
                <Button size="sm" onClick={handleSave}>
                  <Save className="w-4 h-4 mr-2" />
                  Save Changes
                </Button>
              )}
            </div>
          </div>

          <Tabs defaultValue="overview" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="timeline">Timeline</TabsTrigger>
              <TabsTrigger value="resolution">Resolution</TabsTrigger>
              <TabsTrigger value="communication">Communication</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Discrepancy Information */}
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    Discrepancy Information
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <Label>Type</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.type} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, type: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Quantity Mismatch">Quantity Mismatch</SelectItem>
                            <SelectItem value="Service Delay">Service Delay</SelectItem>
                            <SelectItem value="Documentation Error">Documentation Error</SelectItem>
                            <SelectItem value="Quality Issue">Quality Issue</SelectItem>
                            <SelectItem value="Billing Discrepancy">Billing Discrepancy</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded">{discrepancy.type}</p>
                      )}
                    </div>
                    
                    <div>
                      <Label>Related Order</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        <Button variant="link" className="p-0 h-auto text-blue-600 hover:text-blue-800">
                          {discrepancy.orderId}
                        </Button>
                      </p>
                    </div>

                    <div>
                      <Label>Customer</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {discrepancy.customer}
                      </p>
                    </div>

                    <div>
                      <Label>Category</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded">{discrepancy.category}</p>
                    </div>

                    <div>
                      <Label>Impact</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded">{discrepancy.impact}</p>
                    </div>
                  </div>
                </div>

                {/* Assignment and Timeline */}
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Assignment & Timeline
                  </h4>
                  
                  <div className="space-y-3">
                    <div>
                      <Label>Assigned To</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.assignedTo} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, assignedTo: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Sarah Johnson">Sarah Johnson</SelectItem>
                            <SelectItem value="Mike Davis">Mike Davis</SelectItem>
                            <SelectItem value="Tom Wilson">Tom Wilson</SelectItem>
                            <SelectItem value="Lisa Chen">Lisa Chen</SelectItem>
                            <SelectItem value="Alex Brown">Alex Brown</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {discrepancy.assignedTo}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label>Reported By</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <User className="w-4 h-4" />
                        {discrepancy.reportedBy}
                      </p>
                    </div>

                    <div>
                      <Label>Reported Date</Label>
                      <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        {discrepancy.reportedDate}
                      </p>
                    </div>

                    <div>
                      <Label>Priority</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.priority} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, priority: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="High">High</SelectItem>
                            <SelectItem value="Medium">Medium</SelectItem>
                            <SelectItem value="Low">Low</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge className={`${getPriorityColor(discrepancy.priority)}`}>
                          {discrepancy.priority}
                        </Badge>
                      )}
                    </div>

                    <div>
                      <Label>Status</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.status} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, status: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Open">Open</SelectItem>
                            <SelectItem value="In Review">In Review</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <Badge className={`${getStatusColor(discrepancy.status)}`}>
                          {discrepancy.status}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-3">
                <h4>Description</h4>
                {isEditing ? (
                  <Textarea
                    value={editForm.description}
                    onChange={(e) => setEditForm(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    placeholder="Describe the discrepancy..."
                  />
                ) : (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm">{discrepancy.description}</p>
                  </div>
                )}
              </div>

              {/* Quick Actions */}
              <Separator />
              <div>
                <h4 className="mb-3">Quick Actions</h4>
                <div className="flex gap-2 flex-wrap">
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    View Order Details
                  </Button>
                  <Button variant="outline" size="sm">
                    <Mail className="w-4 h-4 mr-2" />
                    Email Customer
                  </Button>
                  <Button variant="outline" size="sm">
                    <Phone className="w-4 h-4 mr-2" />
                    Schedule Call
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={handleDelete}
                  >
                    <X className="w-4 h-4 mr-2" />
                    Delete Discrepancy
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Timeline Tab */}
            <TabsContent value="timeline" className="space-y-4">
              <h4>Discrepancy Timeline</h4>
              <div className="space-y-4">
                {[
                  { 
                    date: discrepancy.reportedDate, 
                    event: 'Discrepancy Reported', 
                    status: 'completed', 
                    user: discrepancy.reportedBy,
                    description: `${discrepancy.type} reported for order ${discrepancy.orderId}`
                  },
                  { 
                    date: discrepancy.reportedDate, 
                    event: 'Assigned for Review', 
                    status: 'completed', 
                    user: 'System',
                    description: `Assigned to ${discrepancy.assignedTo} for investigation`
                  },
                  { 
                    date: discrepancy.reportedDate, 
                    event: 'Initial Assessment', 
                    status: discrepancy.status === 'Open' ? 'pending' : 'completed', 
                    user: discrepancy.assignedTo,
                    description: 'Initial assessment and priority assignment completed'
                  },
                  { 
                    date: 'TBD', 
                    event: 'Resolution', 
                    status: discrepancy.status === 'Resolved' ? 'completed' : 'pending', 
                    user: discrepancy.assignedTo,
                    description: 'Final resolution and closure'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start gap-4 p-3 border rounded-lg">
                    <div className={`w-3 h-3 rounded-full mt-1 ${item.status === 'completed' ? 'bg-green-500' : 'bg-gray-300'}`} />
                    <div className="flex-1">
                      <p className="font-medium">{item.event}</p>
                      <p className="text-sm text-gray-600 mb-1">{item.description}</p>
                      <p className="text-xs text-gray-500">by {item.user} on {item.date}</p>
                    </div>
                    {item.status === 'completed' && <CheckCircle className="w-5 h-5 text-green-500" />}
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Resolution Tab */}
            <TabsContent value="resolution" className="space-y-4">
              <h4>Resolution</h4>
              {discrepancy.status === 'Resolved' ? (
                <Alert>
                  <CheckCircle className="w-4 h-4" />
                  <AlertDescription>
                    This discrepancy has been resolved. Resolution details are available in the communication history.
                  </AlertDescription>
                </Alert>
              ) : (
                <div className="space-y-4">
                  <Alert>
                    <AlertTriangle className="w-4 h-4" />
                    <AlertDescription>
                      This discrepancy is currently {discrepancy.status.toLowerCase()}. Provide a resolution to close the case.
                    </AlertDescription>
                  </Alert>
                  
                  <div className="space-y-3">
                    <Label>Resolution Description</Label>
                    <Textarea
                      value={resolution}
                      onChange={(e) => setResolution(e.target.value)}
                      rows={4}
                      placeholder="Describe how this discrepancy was resolved..."
                    />
                    <Button onClick={handleResolve} disabled={!resolution.trim()}>
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Resolve Discrepancy
                    </Button>
                  </div>
                </div>
              )}

              {/* Resolution History */}
              <div className="space-y-3">
                <h5>Resolution History</h5>
                <div className="space-y-2">
                  {[
                    { date: discrepancy.reportedDate, action: 'Investigation started', user: discrepancy.assignedTo },
                    { date: discrepancy.reportedDate, action: 'Customer contacted for clarification', user: discrepancy.assignedTo },
                    { date: discrepancy.reportedDate, action: 'Internal review completed', user: discrepancy.assignedTo }
                  ].map((action, index) => (
                    <div key={index} className="text-sm border-l-2 border-gray-200 pl-3">
                      <p className="font-medium">{action.action}</p>
                      <p className="text-gray-600">by {action.user} on {action.date}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Communication Tab */}
            <TabsContent value="communication" className="space-y-4">
              <h4>Communication History</h4>
              <div className="space-y-3">
                {[
                  { 
                    date: discrepancy.reportedDate, 
                    type: 'email', 
                    subject: 'Discrepancy Report Confirmation', 
                    from: 'system@company.com',
                    to: discrepancy.reportedBy
                  },
                  { 
                    date: discrepancy.reportedDate, 
                    type: 'email', 
                    subject: 'Assignment Notification', 
                    from: 'system@company.com',
                    to: discrepancy.assignedTo
                  },
                  { 
                    date: discrepancy.reportedDate, 
                    type: 'phone', 
                    subject: 'Customer Follow-up Call', 
                    from: discrepancy.assignedTo,
                    to: discrepancy.customer
                  }
                ].map((comm, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {comm.type === 'email' ? <Mail className="w-4 h-4" /> : <Phone className="w-4 h-4" />}
                        <div>
                          <p className="font-medium">{comm.subject}</p>
                          <p className="text-sm text-gray-600">from {comm.from} to {comm.to} on {comm.date}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Add Communication */}
              <div className="border-t pt-4 space-y-3">
                <h5>Add Communication</h5>
                <div className="space-y-2">
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Communication type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="phone">Phone Call</SelectItem>
                      <SelectItem value="meeting">Meeting</SelectItem>
                      <SelectItem value="note">Internal Note</SelectItem>
                    </SelectContent>
                  </Select>
                  <Input placeholder="Subject" />
                  <Textarea placeholder="Communication details..." rows={3} />
                  <Button>
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Add Communication
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}