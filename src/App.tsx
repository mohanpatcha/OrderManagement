import React, { useState, lazy, Suspense } from 'react';
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./components/ui/tooltip";
import { toast } from "sonner@2.0.3";
import { 
  Download, Search, ArrowUpDown, Eye, Edit, Copy, Share, Printer, Plus
} from "lucide-react";
import imgCoreLogo1 from "figma:asset/f93cb792342052f033906d3dd08355bbf0336d3a.png";

// Import types and constants
import { FormData, OrderDetailLine, ServiceRequest, TrackingFilters, SortConfig, UserPermissions } from "./types";
import { initialManifests, initialInvoices, initialServiceRequests } from "./constants/data";
import { getDashboardMetrics, exportToCSV, generateProjectNumber } from "./utils/orders";

// Import hooks
import { useOrderManagement } from "./hooks/useOrderManagement";
import { useServiceManagement } from "./hooks/useServiceManagement";
import { useDiscrepancyManagement } from "./hooks/useDiscrepancyManagement";
import { useNotificationManagement } from "./hooks/useNotificationManagement";

// Import essential components
import { NotificationPanel } from "./components/NotificationPanel";
import { DashboardTab } from "./components/tabs/DashboardTab";
import { NewWorkorderForm } from "./components/NewWorkorderForm";
import { OrderTrackingTab } from "./components/tabs/OrderTrackingTab";
import { RecurringServicesTab } from "./components/tabs/RecurringServicesTab";
import { MassOperationsTab } from "./components/tabs/MassOperationsTab";
import { DiscrepanciesTab } from "./components/tabs/DiscrepanciesTab";

// Lazy load only dialogs that are opened on demand
const ServiceAddressDialog = lazy(() => import("./components/dialogs/ServiceAddressDialog").then(module => ({ default: module.ServiceAddressDialog })));
const NewRecurringServiceDialog = lazy(() => import("./components/dialogs/NewRecurringServiceDialog").then(module => ({ default: module.NewRecurringServiceDialog })));
const OrderDetailsDialog = lazy(() => import("./components/dialogs/OrderDetailsDialog").then(module => ({ default: module.OrderDetailsDialog })));
const ServiceDetailsDialog = lazy(() => import("./components/dialogs/ServiceDetailsDialog").then(module => ({ default: module.ServiceDetailsDialog })));
const DiscrepancyDetailsDialog = lazy(() => import("./components/dialogs/DiscrepancyDetailsDialog").then(module => ({ default: module.DiscrepancyDetailsDialog })));
const CreateServiceRequestDialog = lazy(() => import("./components/dialogs/CreateServiceRequestDialog").then(module => ({ default: module.CreateServiceRequestDialog })));
const ViewServiceRequestDialog = lazy(() => import("./components/dialogs/ViewServiceRequestDialog").then(module => ({ default: module.ViewServiceRequestDialog })));
const EditServiceRequestDialog = lazy(() => import("./components/dialogs/EditServiceRequestDialog").then(module => ({ default: module.EditServiceRequestDialog })));

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  
  // Use custom hooks for state management
  const orderManagement = useOrderManagement();
  const serviceManagement = useServiceManagement();
  const discrepancyManagement = useDiscrepancyManagement();
  const notificationManagement = useNotificationManagement();

  // Form state
  const [formData, setFormData] = useState<FormData>({
    appointmentRequired: false,
    readyToBill: false,
    recurrence: false,
    orderTemplate: false,
    isProject: false,
    customer: '',
    serviceOffering: '',
    salesRep: '',
    insideSalesRep: '',
    generator: '',
    serviceAddress: '123 Main Street, Anytown, ST 12345',
    generatorRequirements: '',
    orderInstructions: '',
    projectId: '',
    existingProjectId: '',
    generatedProjectNumber: '',
    workorderNumber: 'WO-2024-NEW',
    statusCode: 'DRAFT',
    workorderDate: '2025-07-16',
    customerSalesChannel: 'Direct Sales',
    paymentTerms: 'Net 30',
    accountSalesRep: 'Auto-assigned based on territory',
    tam: '',
    cxr: 'Patcha, Mohan (Current)',
    requestedStartDate: '',
    requestedEndDate: '',
    scheduledDate: '',
    serviceDate: '',
    orderRevenue: '',
    minimumExempt: false,
    feeExempt: false,
    poRequired: false,
    poNumber: '',
    taxExemptionStatus: '',
    eeIPercentage: '',
    eafPercentage: '',
    priceList: '',
    source: {
      type: 'user',
      method: 'manual',
      createdBy: 'Patcha, Mohan',
      createdAt: new Date().toISOString()
    }
  });

  // Other state
  const [selectedOrders, setSelectedOrders] = useState<string[]>([]);
  const [massUpdateDialogOpen, setMassUpdateDialogOpen] = useState(false);
  const [bulkOperationProgress, setBulkOperationProgress] = useState(0);
  const [orderDetailLines, setOrderDetailLines] = useState<OrderDetailLine[]>([]);
  const [serviceAddressDialogOpen, setServiceAddressDialogOpen] = useState(false);
  const [bulkServiceAddress, setBulkServiceAddress] = useState('');
  const [serviceRequests, setServiceRequests] = useState<ServiceRequest[]>(initialServiceRequests);
  const [manifests, setManifests] = useState(initialManifests);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [projectCounter, setProjectCounter] = useState(1);
  const [dashboardSearchTerm, setDashboardSearchTerm] = useState("");
  const [trackingSearchTerm, setTrackingSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: '', direction: 'asc' });
  const [trackingSortConfig, setTrackingSortConfig] = useState<SortConfig>({ key: '', direction: 'asc' });
  const [trackingFilters, setTrackingFilters] = useState<TrackingFilters>({
    status: '', customer: '', type: '', dateFrom: '', dateTo: ''
  });
  const [filterDialogOpen, setFilterDialogOpen] = useState(false);
  const [createServiceRequestDialogOpen, setCreateServiceRequestDialogOpen] = useState(false);
  const [viewServiceRequestDialogOpen, setViewServiceRequestDialogOpen] = useState(false);
  const [editServiceRequestDialogOpen, setEditServiceRequestDialogOpen] = useState(false);
  const [selectedServiceRequest, setSelectedServiceRequest] = useState<ServiceRequest | null>(null);

  // User role - for demo purposes, we'll simulate different roles
  const [userRole] = useState<'Customer Service' | 'Manager - Customer Service' | 'Scheduling Team'>('Customer Service');

  // Program state - sample program selection
  const [selectedProgram] = useState('Haz');

  // User permissions
  const [userPermissions] = useState<UserPermissions>({
    canAddInvoice: true, canEditManifest: true, canGenerateCDs: true,
    canOverrideMinimumExempt: true, canOverrideFeeExempt: true,
    canOverrideEEI: true, canOverrideEAF: true
  });

  // Helper functions
  const handleGenerateProjectNumber = () => {
    const newProjectNumber = generateProjectNumber(projectCounter);
    setFormData(prev => ({ ...prev, generatedProjectNumber: newProjectNumber }));
    setProjectCounter(prev => prev + 1);
    toast.success("Project number generated!", {
      description: `New project number: ${newProjectNumber}`
    });
  };

  const resetFormData = () => {
    setFormData({
      appointmentRequired: false,
      readyToBill: false,
      recurrence: false,
      orderTemplate: false,
      isProject: false,
      customer: '',
      serviceOffering: '',
      salesRep: '',
      insideSalesRep: '',
      generator: '',
      serviceAddress: '',
      generatorRequirements: '',
      orderInstructions: '',
      projectId: '',
      existingProjectId: '',
      generatedProjectNumber: '',
      workorderNumber: 'WO-2024-NEW',
      statusCode: 'DRAFT',
      workorderDate: new Date().toISOString().split('T')[0],
      customerSalesChannel: 'Direct Sales',
      paymentTerms: 'Net 30',
      accountSalesRep: 'Auto-assigned based on territory',
      tam: '',
      cxr: 'Patcha, Mohan (Current)',
      requestedStartDate: '',
      requestedEndDate: '',
      scheduledDate: '',
      serviceDate: '',
      orderRevenue: '',
      minimumExempt: false,
      feeExempt: false,
      poRequired: false,
      poNumber: '',
      taxExemptionStatus: '',
      eeIPercentage: '',
      eafPercentage: '',
      priceList: '',
      source: {
        type: 'user',
        method: 'manual',
        createdBy: 'Patcha, Mohan',
        createdAt: new Date().toISOString()
      }
    });
    setOrderDetailLines([]);
  };

  const handleIsProjectToggle = (checked: boolean) => {
    setFormData(prev => ({ 
      ...prev, isProject: checked, projectId: '', existingProjectId: '', generatedProjectNumber: ''
    }));
    if (checked) handleGenerateProjectNumber();
  };

  const handleAddManifest = () => {
    const newManifest = {
      id: `MAN-2024-${String(manifests.length + 1).padStart(3, '0')}`,
      type: 'Hazardous Waste', status: 'Draft',
      createdDate: new Date().toISOString().split('T')[0]
    };
    setManifests(prev => [newManifest, ...prev]);
    toast.success(`New shipping document ${newManifest.id} generated!`);
  };

  const handleGenerateCD = (type: 'disposal' | 'recycle') => {
    const cdType = type === 'disposal' ? 'Certificate of Disposal' : 'Certificate of Recycling';
    toast.success(`${cdType} generated successfully!`);
  };

  const handleAddInvoice = () => {
    const newInvoice = {
      id: `INV-2024-${String(invoices.length + 1).padStart(3, '0')}`,
      amount: parseFloat(formData.orderRevenue) || 0, status: 'Draft',
      createdDate: new Date().toISOString().split('T')[0], createdBy: 'Patcha, Mohan'
    };
    setInvoices(prev => [newInvoice, ...prev]);
    notificationManagement.addNotification({
      type: 'success', title: 'Invoice Created',
      message: `Invoice ${newInvoice.id} has been created for $${newInvoice.amount.toLocaleString()}`,
      read: false, actionUrl: 'new-workorder', relatedId: newInvoice.id
    });
    toast.success(`Invoice ${newInvoice.id} created successfully!`);
  };

  const handleCreateServiceRequest = (data: { 
    serviceRequestId: string;
    escalated: boolean;
    status: string;
    equipment: string;
    specialInstructions: string;
    serviceWindow: string;
    impactType: string;
    storeNumber: string;
    serviceRequestType: string;
    transporter: string;
  }) => {
    const newServiceRequest: ServiceRequest = {
      id: data.serviceRequestId,
      requestedServiceDate: '', // No longer collected in dialog
      technicianNotes: '', // No longer collected in dialog
      status: data.status as 'New' | 'Submitted' | 'Pending' | 'Approved' | 'Completed' | 'Cancelled',
      createdBy: 'Patcha, Mohan',
      createdAt: new Date().toISOString(),
      serviceRequestType: data.serviceRequestType as 'FTL' | 'LTL' | 'Broker',
      transporter: data.transporter,
      storeNumber: data.storeNumber,
      equipment: data.equipment,
      specialInstructions: data.specialInstructions,
      serviceWindow: data.serviceWindow,
      impactType: data.impactType,
      escalated: data.escalated
    };

    setServiceRequests(prev => [newServiceRequest, ...prev]);
    
    notificationManagement.addNotification({
      type: 'success',
      title: 'Service Request Created',
      message: `Service request ${data.serviceRequestId} has been created${data.escalated ? ' (Priority)' : ''}`,
      read: false,
      actionUrl: 'recurring',
      relatedId: data.serviceRequestId
    });
  };

  // Service Request viewing and editing handlers
  const handleViewServiceRequest = (serviceRequestId: string) => {
    const serviceRequest = serviceRequests.find(sr => sr.id === serviceRequestId);
    if (serviceRequest) {
      setSelectedServiceRequest(serviceRequest);
      
      // Determine which dialog to show based on user role
      if (userRole === 'Customer Service' || userRole === 'Manager - Customer Service') {
        setViewServiceRequestDialogOpen(true);
      } else {
        setEditServiceRequestDialogOpen(true);
      }
    }
  };

  const handleSaveServiceRequest = (updatedServiceRequest: Partial<ServiceRequest>) => {
    if (!selectedServiceRequest) return;
    
    setServiceRequests(prev =>
      prev.map(sr =>
        sr.id === selectedServiceRequest.id
          ? { ...sr, ...updatedServiceRequest }
          : sr
      )
    );
    
    toast.success(`Service Request ${selectedServiceRequest.id} updated successfully!`);
    setEditServiceRequestDialogOpen(false);
    setSelectedServiceRequest(null);
  };

  // Optimized filtered orders for dashboard - only calculate when tab is active
  const filteredDashboardOrders = React.useMemo(() => {
    if (activeTab !== 'dashboard') return [];
    
    let filtered = orderManagement.orders.filter(order =>
      order.id.toLowerCase().includes(dashboardSearchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(dashboardSearchTerm.toLowerCase()) ||
      order.status.toLowerCase().includes(dashboardSearchTerm.toLowerCase()) ||
      order.type.toLowerCase().includes(dashboardSearchTerm.toLowerCase())
    );

    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[sortConfig.key as keyof typeof a];
        let bValue = b[sortConfig.key as keyof typeof b];
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = (bValue as string).toLowerCase();
        }
        if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [orderManagement.orders, dashboardSearchTerm, sortConfig, activeTab]);

  // Optimized filtered orders for tracking - only calculate when tab is active
  const filteredTrackingOrders = React.useMemo(() => {
    if (activeTab !== 'tracking') return [];
    
    let filtered = orderManagement.orders.filter(order => {
      const matchesSearch = 
        order.id.toLowerCase().includes(trackingSearchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(trackingSearchTerm.toLowerCase()) ||
        order.status.toLowerCase().includes(trackingSearchTerm.toLowerCase()) ||
        order.type.toLowerCase().includes(trackingSearchTerm.toLowerCase());
      
      const matchesStatusFilter = !trackingFilters.status || order.status === trackingFilters.status;
      const matchesCustomerFilter = !trackingFilters.customer || order.customer.toLowerCase().includes(trackingFilters.customer.toLowerCase());
      const matchesTypeFilter = !trackingFilters.type || order.type === trackingFilters.type;
      
      // Date filtering
      let matchesDateFilter = true;
      if (trackingFilters.dateFrom || trackingFilters.dateTo) {
        const orderDate = new Date(order.date);
        if (trackingFilters.dateFrom) {
          matchesDateFilter = matchesDateFilter && orderDate >= new Date(trackingFilters.dateFrom);
        }
        if (trackingFilters.dateTo) {
          matchesDateFilter = matchesDateFilter && orderDate <= new Date(trackingFilters.dateTo);
        }
      }
      
      return matchesSearch && matchesStatusFilter && matchesCustomerFilter && matchesTypeFilter && matchesDateFilter;
    });

    if (trackingSortConfig.key) {
      filtered.sort((a, b) => {
        let aValue = a[trackingSortConfig.key as keyof typeof a];
        let bValue = b[trackingSortConfig.key as keyof typeof b];
        if (typeof aValue === 'string') {
          aValue = aValue.toLowerCase();
          bValue = (bValue as string).toLowerCase();
        }
        if (aValue < bValue) return trackingSortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return trackingSortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    return filtered;
  }, [orderManagement.orders, trackingSearchTerm, trackingSortConfig, trackingFilters, activeTab]);

  const handleSort = (key: string) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const handleTrackingSort = (key: string) => {
    let direction = 'asc';
    if (trackingSortConfig.key === key && trackingSortConfig.direction === 'asc') direction = 'desc';
    setTrackingSortConfig({ key, direction });
  };

  const exportDashboardOrders = () => {
    exportToCSV(filteredDashboardOrders, "orders_export.csv",
      "Order ID,Customer,Type,Status,Amount,Date",
      (order) => `${order.id},${order.customer},${order.type},${order.status},${order.amount},${order.date}`
    );
  };

  const exportTrackingOrders = () => {
    exportToCSV(filteredTrackingOrders, "order_tracking_export.csv",
      "Order ID,Customer,Type,Status,Progress,Owner,Next Action,Due Date",
      (order) => {
        const progressPercent = order.status === 'Received' ? 100 : 
                              order.status === 'Serviced' ? 80 : 
                              order.status === 'Scheduled' ? 60 :
                              order.status === 'Submitted' ? 40 :
                              order.status === 'New' ? 20 : 
                              order.status === 'Hold' ? 10 : 0;
        const owner = "John Smith"; // Sample owner
        const nextAction = order.status === 'New' ? 'Review and Process' :
                          order.status === 'Submitted' ? 'Schedule Service' :
                          order.status === 'Scheduled' ? 'Complete Service' :
                          order.status === 'Serviced' ? 'Process Receipt' :
                          order.status === 'Received' ? 'Generate Invoice' :
                          order.status === 'Hold' ? 'Resolve Issues' :
                          'Review';
        const dueDate = new Date(Date.now() + Math.random() * 7 * 24 * 60 * 60 * 1000).toLocaleDateString();
        return `${order.id},${order.customer},${order.type},${order.status},${progressPercent}%,${owner},${nextAction},${dueDate}`;
      }
    );
  };

  const metrics = getDashboardMetrics(orderManagement.orders);

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-lg border-b border-gray-200">
          <div className="flex items-center justify-between px-6 py-4 shadow-lg">
            <div className="flex items-center gap-4">
              <img src={imgCoreLogo1} alt="CORE Logo" className="h-8" />
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Welcome Patcha, Mohan</span>
              <NotificationPanel
                notifications={notificationManagement.notifications}
                notificationsPanelOpen={notificationManagement.notificationsPanelOpen}
                setNotificationsPanelOpen={notificationManagement.setNotificationsPanelOpen}
                unreadNotificationsCount={notificationManagement.unreadNotificationsCount}
                markAllNotificationsAsRead={notificationManagement.markAllNotificationsAsRead}
                clearAllNotifications={notificationManagement.clearAllNotifications}
                handleNotificationAction={(notification) => 
                  notificationManagement.handleNotificationAction(notification, setActiveTab)
                }
                deleteNotification={notificationManagement.deleteNotification}
              />
            </div>
          </div>
        </div>

        {/* Tabs wrapper including green bar and content */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          {/* Green bar with tabs */}
          <div className="bg-[#64B230] px-6 py-2">
            <TabsList className="grid w-full grid-cols-6 bg-transparent border-0 h-8">
              <TabsTrigger 
                value="dashboard" 
                className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white data-[state=inactive]:text-white/80 border-0 h-8"
              >
                Dashboard
              </TabsTrigger>
              <TabsTrigger 
                value="new-workorder"
                className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white data-[state=inactive]:text-white/80 border-0 h-8"
              >
                New Workorder
              </TabsTrigger>
              <TabsTrigger 
                value="tracking"
                className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white data-[state=inactive]:text-white/80 border-0 h-8"
              >
                Order Tracking
              </TabsTrigger>
              <TabsTrigger 
                value="recurring"
                className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white data-[state=inactive]:text-white/80 border-0 h-8"
              >
                Recurring Services
              </TabsTrigger>
              <TabsTrigger 
                value="mass-operations"
                className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white data-[state=inactive]:text-white/80 border-0 h-8"
              >
                Mass Operations
              </TabsTrigger>
              <TabsTrigger 
                value="discrepancies"
                className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white data-[state=inactive]:text-white/80 border-0 h-8"
              >
                Discrepancies
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Main Content */}
          <div className="px-6 py-6">

            {/* Dashboard Tab */}
            <TabsContent value="dashboard" className="space-y-6">
              <DashboardTab
                orders={orderManagement.orders}
                dashboardSearchTerm={dashboardSearchTerm}
                setDashboardSearchTerm={setDashboardSearchTerm}
                filteredDashboardOrders={filteredDashboardOrders}
                handleSort={handleSort}
                exportDashboardOrders={exportDashboardOrders}
                onOrderView={orderManagement.handleOrderView}
                onOrderEdit={orderManagement.handleOrderEdit}
                onOrderCopy={orderManagement.handleOrderCopy}
                onOrderShare={orderManagement.handleOrderShare}
                onOrderPrint={orderManagement.handleOrderPrint}
                onNewWorkorder={() => setActiveTab("new-workorder")}
              />

              {/* Demo button for Create Service Request Dialog */}
              <Card>
                <CardHeader>
                  <CardTitle>Service Requests</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Manage service requests</span>
                    <Button
                      onClick={() => setCreateServiceRequestDialogOpen(true)}
                      className="flex items-center gap-2"
                    >
                      <Plus className="h-4 w-4" />
                      Create Service Request
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* New Workorder Tab */}
            <TabsContent value="new-workorder" className="space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-[24px] font-bold text-primary">New Workorder</h1>
                <div className="flex gap-2">
                  
                  <Button variant="outline" onClick={() => {
                    // Less strict validation for draft - only check if customer is selected
                    if (!formData.customer) {
                      toast.error("Please select a customer", { 
                        description: "Customer is required to save the order." 
                      });
                      return;
                    }
                    
                    const order = orderManagement.createOrder('Draft', formData, notificationManagement.addNotification);
                    toast.success("Order saved as draft!", { 
                      description: `Order ${order.id} has been saved. You can continue editing or submit later.` 
                    });
                  }}>Save as Draft</Button>
                  <Button onClick={() => {
                    // Validate required fields before submission
                    const requiredFields = [];
                    if (!formData.customer) requiredFields.push('Customer');
                    if (!formData.serviceOffering) requiredFields.push('Service Offering');
                    if (!formData.generator) requiredFields.push('Generator');
                    
                    if (requiredFields.length > 0) {
                      toast.error("Please fill in required fields", { 
                        description: `Missing: ${requiredFields.join(', ')}` 
                      });
                      return;
                    }
                    
                    // Check if at least one order detail line exists
                    if (orderDetailLines.length === 0) {
                      toast.error("Cannot submit order", { 
                        description: "Please add at least one order detail line before submitting." 
                      });
                      return;
                    }
                    
                    const order = orderManagement.createOrder('Submitted', formData, notificationManagement.addNotification);
                    toast.success("Order submitted successfully!", { 
                      description: `Order ${order.id} has been submitted and added to Order Tracking.` 
                    });
                    
                    // Reset form after successful submission
                    resetFormData();
                    
                    // Navigate to tracking tab to show the submitted order
                    setTimeout(() => {
                      setActiveTab("tracking");
                    }, 2000);
                  }}>Submit Order</Button>
                </div>
              </div>
              <NewWorkorderForm 
                formData={formData} setFormData={setFormData} orderDetailLines={orderDetailLines}
                setOrderDetailLines={setOrderDetailLines} serviceRequests={serviceRequests}
                setServiceRequests={setServiceRequests} manifests={manifests} setManifests={setManifests}
                invoices={invoices} setInvoices={setInvoices} userPermissions={userPermissions}
                onGenerateProjectNumber={handleGenerateProjectNumber} onIsProjectToggle={handleIsProjectToggle}
                onAddManifest={handleAddManifest} onGenerateCD={handleGenerateCD} onAddInvoice={handleAddInvoice}
              />
            </TabsContent>

            {/* Order Tracking Tab */}
            <TabsContent value="tracking" className="space-y-6">
              <OrderTrackingTab
                orders={orderManagement.orders} trackingSearchTerm={trackingSearchTerm} 
                setTrackingSearchTerm={setTrackingSearchTerm} filteredTrackingOrders={filteredTrackingOrders}
                handleTrackingSort={handleTrackingSort} setFilterDialogOpen={setFilterDialogOpen}
                exportTrackingOrders={exportTrackingOrders} setSelectedOrder={orderManagement.setSelectedOrder}
                setOrderDetailsOpen={orderManagement.setOrderDetailsOpen}
              />
            </TabsContent>

            {/* Recurring Services Tab */}
            <TabsContent value="recurring" className="space-y-6">
              <RecurringServicesTab
                recurringServices={serviceManagement.recurringServices}
                setRecurringServices={serviceManagement.setRecurringServices}
                setNewServiceDialogOpen={serviceManagement.setNewServiceDialogOpen}
                onServiceView={serviceManagement.handleServiceView}
                onServiceEdit={serviceManagement.handleServiceEdit}
                onServiceSchedule={serviceManagement.handleServiceSchedule}
                onServicePause={serviceManagement.handleServicePause}
                onServiceResume={serviceManagement.handleServiceResume}
                onServiceArchive={serviceManagement.handleServiceArchive}
              />
            </TabsContent>

            {/* Mass Operations Tab */}
            <TabsContent value="mass-operations" className="space-y-6">
              <MassOperationsTab
                orders={orderManagement.orders} selectedOrders={selectedOrders} setSelectedOrders={setSelectedOrders}
                bulkOperationProgress={bulkOperationProgress} setBulkOperationProgress={setBulkOperationProgress}
                setMassUpdateDialogOpen={setMassUpdateDialogOpen}
              />
            </TabsContent>

            {/* Discrepancies Tab */}
            <TabsContent value="discrepancies" className="space-y-6">
              <DiscrepanciesTab
                discrepancies={discrepancyManagement.discrepancies}
                setSelectedDiscrepancy={discrepancyManagement.setSelectedDiscrepancy}
                setDiscrepancyDetailsOpen={discrepancyManagement.setDiscrepancyDetailsOpen}
              />
            </TabsContent>
          </div>
        </Tabs>

        {/* Dialogs - Only render when open */}
        {serviceAddressDialogOpen && (
          <Suspense fallback={null}>
            <ServiceAddressDialog open={serviceAddressDialogOpen} onOpenChange={setServiceAddressDialogOpen}
              selectedOrderLines={[]} bulkServiceAddress={bulkServiceAddress} setBulkServiceAddress={setBulkServiceAddress}
              onAssign={() => {}} generator={formData.generator} />
          </Suspense>
        )}
        {serviceManagement.newServiceDialogOpen && (
          <Suspense fallback={null}>
            <NewRecurringServiceDialog open={serviceManagement.newServiceDialogOpen}
              onOpenChange={serviceManagement.setNewServiceDialogOpen} newServiceData={serviceManagement.newServiceData}
              setNewServiceData={serviceManagement.setNewServiceData}
              onSave={() => serviceManagement.handleSaveNewRecurringService(notificationManagement.addNotification)} />
          </Suspense>
        )}
        {orderManagement.orderDetailsOpen && (
          <Suspense fallback={null}>
            <OrderDetailsDialog open={orderManagement.orderDetailsOpen} onOpenChange={orderManagement.setOrderDetailsOpen}
              order={orderManagement.selectedOrder}
              onStatusUpdate={(id, status) => orderManagement.handleOrderStatusUpdate(id, status, notificationManagement.addNotification)}
              onOrderUpdate={orderManagement.handleOrderUpdate} onOrderDelete={orderManagement.handleOrderDelete} />
          </Suspense>
        )}
        {serviceManagement.serviceDetailsOpen && (
          <Suspense fallback={null}>
            <ServiceDetailsDialog open={serviceManagement.serviceDetailsOpen} onOpenChange={serviceManagement.setServiceDetailsOpen}
              service={serviceManagement.selectedService} onServiceUpdate={serviceManagement.handleServiceUpdate}
              onServiceDelete={serviceManagement.handleServiceDelete} onServicePause={serviceManagement.handleServicePause}
              onServiceResume={serviceManagement.handleServiceResume} />
          </Suspense>
        )}
        {discrepancyManagement.discrepancyDetailsOpen && (
          <Suspense fallback={null}>
            <DiscrepancyDetailsDialog open={discrepancyManagement.discrepancyDetailsOpen}
              onOpenChange={discrepancyManagement.setDiscrepancyDetailsOpen} discrepancy={discrepancyManagement.selectedDiscrepancy}
              onDiscrepancyUpdate={discrepancyManagement.handleDiscrepancyUpdate}
              onDiscrepancyResolve={(id, resolution) => discrepancyManagement.handleDiscrepancyResolve(id, resolution, notificationManagement.addNotification)}
              onDiscrepancyDelete={discrepancyManagement.handleDiscrepancyDelete} />
          </Suspense>
        )}
        {createServiceRequestDialogOpen && (
          <Suspense fallback={null}>
            <CreateServiceRequestDialog 
              open={createServiceRequestDialogOpen} 
              onOpenChange={setCreateServiceRequestDialogOpen}
              onCreateServiceRequest={handleCreateServiceRequest}
            />
          </Suspense>
        )}
        {viewServiceRequestDialogOpen && (
          <Suspense fallback={null}>
            <ViewServiceRequestDialog
              open={viewServiceRequestDialogOpen}
              onOpenChange={setViewServiceRequestDialogOpen}
              serviceRequest={selectedServiceRequest}
            />
          </Suspense>
        )}
        {editServiceRequestDialogOpen && (
          <Suspense fallback={null}>
            <EditServiceRequestDialog
              open={editServiceRequestDialogOpen}
              onOpenChange={setEditServiceRequestDialogOpen}
              serviceRequest={selectedServiceRequest}
              onSave={handleSaveServiceRequest}
            />
          </Suspense>
        )}

        {/* Footer */}
        <div className="bg-[#ACACAC] p-4 text-center text-sm text-black">
          © All rights reserved by Clean Earth.
        </div>
      </div>
    </TooltipProvider>
  );
}