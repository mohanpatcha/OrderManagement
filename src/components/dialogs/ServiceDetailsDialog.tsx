import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Separator } from "../ui/separator";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Alert, AlertDescription } from "../ui/alert";
import { toast } from "sonner@2.0.3";
import { 
  RefreshCw, Calendar, Clock, User, Settings, FileText, AlertTriangle,
  Play, Pause, Archive, Edit, Trash2, CheckCircle
} from "lucide-react";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface RecurringService {
  id: string;
  customer: string;
  serviceType: string;
  frequency: string;
  nextService: string;
  status: string;
  autoGenerate: boolean;
}

interface ServiceDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service: RecurringService | null;
  onServiceUpdate?: (serviceId: string, updates: Partial<RecurringService>) => void;
  onServiceDelete?: (serviceId: string) => void;
  onServicePause?: (serviceId: string) => void;
  onServiceResume?: (serviceId: string) => void;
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

export function ServiceDetailsDialog({
  open,
  onOpenChange,
  service,
  onServiceUpdate,
  onServiceDelete,
  onServicePause,
  onServiceResume
}: ServiceDetailsDialogProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    customer: '',
    serviceType: '',
    frequency: '',
    nextService: '',
    autoGenerate: false
  });

  React.useEffect(() => {
    if (service && open) {
      setEditForm({
        customer: service.customer,
        serviceType: service.serviceType,
        frequency: service.frequency,
        nextService: service.nextService,
        autoGenerate: service.autoGenerate
      });
      setIsEditing(false);
    }
  }, [service, open]);

  if (!service) return null;

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'active':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'paused':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'archived':
        return 'bg-gray-100 text-gray-800 border-gray-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const handleSave = () => {
    if (onServiceUpdate) {
      onServiceUpdate(service.id, {
        customer: editForm.customer,
        serviceType: editForm.serviceType,
        frequency: editForm.frequency,
        nextService: editForm.nextService,
        autoGenerate: editForm.autoGenerate
      });
    }
    setIsEditing(false);
    toast.success(`Service ${service.id} updated successfully!`);
  };

  const handlePause = () => {
    if (onServicePause) {
      onServicePause(service.id);
      toast.success(`Service ${service.id} paused`);
    }
  };

  const handleResume = () => {
    if (onServiceResume) {
      onServiceResume(service.id);
      toast.success(`Service ${service.id} resumed`);
    }
  };

  const handleDelete = () => {
    if (onServiceDelete && confirm(`Are you sure you want to delete recurring service ${service.id}?`)) {
      onServiceDelete(service.id);
      onOpenChange(false);
      toast.success(`Service ${service.id} deleted successfully`);
    }
  };

  const calculateNextOccurrences = (frequency: string, startDate: string) => {
    const start = new Date(startDate);
    const occurrences = [];
    
    for (let i = 0; i < 5; i++) {
      const date = new Date(start);
      
      switch (frequency.toLowerCase()) {
        case 'weekly':
          date.setDate(start.getDate() + (i * 7));
          break;
        case 'bi-weekly':
          date.setDate(start.getDate() + (i * 14));
          break;
        case 'monthly':
          date.setMonth(start.getMonth() + i);
          break;
        case 'quarterly':
          date.setMonth(start.getMonth() + (i * 3));
          break;
        case 'semi-annual':
          date.setMonth(start.getMonth() + (i * 6));
          break;
        case 'annual':
          date.setFullYear(start.getFullYear() + i);
          break;
        default:
          date.setMonth(start.getMonth() + i);
      }
      
      occurrences.push(date.toISOString().split('T')[0]);
    }
    
    return occurrences;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] p-0 dialog-wrapper overflow-y-auto">
        <div className="popup-header">
          <h3 className="popup-title">Recurring Service - {service.id}</h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <DialogHeader className="hidden">
          <DialogTitle>Recurring Service Details</DialogTitle>
          <DialogDescription>
            Manage recurring service settings and schedule
          </DialogDescription>
        </DialogHeader>
        
        <div className="p-6 space-y-6">
          {/* Status and Actions */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge className={`px-3 py-1 ${getStatusColor(service.status)}`}>
                <RefreshCw className="w-3 h-3 mr-1" />
                {service.status}
              </Badge>
              <div className="flex items-center gap-2">
                <Switch 
                  checked={service.autoGenerate}
                  disabled={!isEditing}
                />
                <span className="text-sm text-gray-600">
                  Auto-generation {service.autoGenerate ? 'enabled' : 'disabled'}
                </span>
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit Service'}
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
              <TabsTrigger value="schedule">Schedule</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Basic Information */}
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Service Information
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
                        <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                          <User className="w-4 h-4" />
                          {service.customer}
                        </p>
                      )}
                    </div>
                    
                    <div>
                      <Label>Service Type</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.serviceType} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, serviceType: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Hazardous Waste Disposal">Hazardous Waste Disposal</SelectItem>
                            <SelectItem value="Electronics Recycling">Electronics Recycling</SelectItem>
                            <SelectItem value="Medical Waste Disposal">Medical Waste Disposal</SelectItem>
                            <SelectItem value="Industrial Cleaning">Industrial Cleaning</SelectItem>
                            <SelectItem value="Chemical Disposal">Chemical Disposal</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded">{service.serviceType}</p>
                      )}
                    </div>

                    <div>
                      <Label>Frequency</Label>
                      {isEditing ? (
                        <Select 
                          value={editForm.frequency} 
                          onValueChange={(value) => setEditForm(prev => ({ ...prev, frequency: value }))}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Weekly">Weekly</SelectItem>
                            <SelectItem value="Bi-weekly">Bi-weekly</SelectItem>
                            <SelectItem value="Monthly">Monthly</SelectItem>
                            <SelectItem value="Quarterly">Quarterly</SelectItem>
                            <SelectItem value="Semi-Annual">Semi-Annual</SelectItem>
                            <SelectItem value="Annual">Annual</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                          <RefreshCw className="w-4 h-4" />
                          {service.frequency}
                        </p>
                      )}
                    </div>

                    <div>
                      <Label>Next Service Date</Label>
                      {isEditing ? (
                        <Input
                          type="date"
                          value={editForm.nextService}
                          onChange={(e) => setEditForm(prev => ({ ...prev, nextService: e.target.value }))}
                        />
                      ) : (
                        <p className="text-sm bg-gray-50 p-2 rounded flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {service.nextService}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Service Statistics */}
                <div className="space-y-4">
                  <h4 className="flex items-center gap-2">
                    <Settings className="w-5 h-5" />
                    Service Statistics
                  </h4>
                  
                  <div className="grid grid-cols-1 gap-4">
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-gray-600">Total Services Completed</p>
                      <p className="text-2xl font-semibold">24</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-gray-600">Success Rate</p>
                      <p className="text-2xl font-semibold text-green-600">98.5%</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-gray-600">Average Service Time</p>
                      <p className="text-2xl font-semibold">2.3 hrs</p>
                    </div>
                    <div className="border rounded-lg p-3">
                      <p className="text-sm text-gray-600">Total Revenue</p>
                      <p className="text-2xl font-semibold">$45,600</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Service Management */}
              <Separator />
              <div>
                <h4 className="mb-3">Service Management</h4>
                <div className="flex gap-2 flex-wrap">
                  {service.status === 'Active' ? (
                    <Button variant="outline" size="sm" onClick={handlePause}>
                      <Pause className="w-4 h-4 mr-2" />
                      Pause Service
                    </Button>
                  ) : (
                    <Button size="sm" onClick={handleResume}>
                      <Play className="w-4 h-4 mr-2" />
                      Resume Service
                    </Button>
                  )}
                  <Button variant="outline" size="sm">
                    <Calendar className="w-4 h-4 mr-2" />
                    Schedule Now
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={handleDelete}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Service
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Schedule Tab */}
            <TabsContent value="schedule" className="space-y-4">
              <h4>Service Schedule</h4>
              <div className="space-y-4">
                <Alert>
                  <Calendar className="w-4 h-4" />
                  <AlertDescription>
                    Next service is scheduled for <strong>{service.nextService}</strong>
                  </AlertDescription>
                </Alert>

                <div className="space-y-3">
                  <h5>Upcoming Services</h5>
                  {calculateNextOccurrences(service.frequency, service.nextService).map((date, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${index === 0 ? 'bg-green-500' : 'bg-gray-300'}`} />
                        <div>
                          <p className="font-medium">Service #{index + 1}</p>
                          <p className="text-sm text-gray-600">{date}</p>
                        </div>
                      </div>
                      {index === 0 && (
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          Next
                        </Badge>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* History Tab */}
            <TabsContent value="history" className="space-y-4">
              <h4>Service History</h4>
              <div className="space-y-3">
                {[
                  { date: '2025-01-01', status: 'completed', workorder: 'WO-2025-001', technician: 'John Smith' },
                  { date: '2024-12-01', status: 'completed', workorder: 'WO-2024-155', technician: 'Sarah Johnson' },
                  { date: '2024-11-01', status: 'completed', workorder: 'WO-2024-132', technician: 'Mike Davis' },
                  { date: '2024-10-01', status: 'completed', workorder: 'WO-2024-098', technician: 'Lisa Chen' },
                  { date: '2024-09-01', status: 'completed', workorder: 'WO-2024-067', technician: 'Tom Wilson' }
                ].map((record, index) => (
                  <div key={index} className="border rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <div>
                          <p className="font-medium">Service completed on {record.date}</p>
                          <p className="text-sm text-gray-600">Work Order: {record.workorder} • Technician: {record.technician}</p>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-4">
              <h4>Service Settings</h4>
              <div className="space-y-4">
                <div className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Label>Auto-Generate Work Orders</Label>
                    <Switch 
                      checked={editForm.autoGenerate}
                      onCheckedChange={(checked) => {
                        setEditForm(prev => ({ ...prev, autoGenerate: checked }));
                        if (onServiceUpdate) {
                          onServiceUpdate(service.id, { autoGenerate: checked });
                        }
                        toast.success(`Auto-generation ${checked ? 'enabled' : 'disabled'}`);
                      }}
                    />
                  </div>
                  <p className="text-sm text-gray-600">
                    Automatically create work orders based on the service schedule
                  </p>
                </div>

                <div className="border rounded-lg p-4">
                  <Label>Notification Settings</Label>
                  <div className="mt-2 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Email notifications</span>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">SMS reminders</span>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Calendar sync</span>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <Label>Service Preferences</Label>
                  <div className="mt-2 space-y-3">
                    <div>
                      <Label className="text-sm">Preferred Technician</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select technician" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="john">John Smith</SelectItem>
                          <SelectItem value="sarah">Sarah Johnson</SelectItem>
                          <SelectItem value="mike">Mike Davis</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-sm">Service Window</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select time window" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="morning">Morning (8AM - 12PM)</SelectItem>
                          <SelectItem value="afternoon">Afternoon (12PM - 5PM)</SelectItem>
                          <SelectItem value="flexible">Flexible</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </DialogContent>
    </Dialog>
  );
}