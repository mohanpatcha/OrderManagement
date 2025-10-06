import React, { useState, useEffect, useMemo } from 'react';
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Switch } from "./ui/switch";
import { Alert, AlertDescription } from "./ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "./ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { toast } from "sonner@2.0.3";
import { 
  Plus, MapPin, User, Calendar, FileText, DollarSign, Truck, Edit, Trash2, Settings, Shield, Clock, Eye, Info, Package, Download,
  MoreHorizontal, ArrowUpDown, Filter, ChevronUp, Printer, Copy, Pause, Play, X, Search
} from "lucide-react";
import { FormData, OrderDetailLine, ServiceRequest, UserPermissions, AuditEntry, CustomerAttribute } from "../types";
import { 
  generators, serviceAddresses, disposalProfiles, tamOptions, containerTypes, uomOptions, 
  existingProjectIds, customerAttributes, initialAuditEntries, holdReasons, cancelReasons,
  programOptions, serviceOfferings, ServiceOffering
} from "../constants/data";
import { getServiceAddressLabel, getAvailableServiceAddresses, getAvailableItems } from "../utils/orders";
import { OrderDetailDialog } from "./dialogs/OrderDetailDialog";
import { ServiceAddressDialog } from "./dialogs/ServiceAddressDialog";
import { CustomerAttributeOverrideDialog } from "./dialogs/CustomerAttributeOverrideDialog";
import { CreateServiceRequestDialog } from "./dialogs/CreateServiceRequestDialog";
import { EditServiceRequestDialog } from "./dialogs/EditServiceRequestDialog";
import { HoldHistoryDialog } from "./dialogs/HoldHistoryDialog";
import svgPaths from "../imports/svg-6ao0wyvzck";

interface NewWorkorderFormProps {
  formData: FormData;
  setFormData: (data: FormData) => void;
  orderDetailLines: OrderDetailLine[];
  setOrderDetailLines: (lines: OrderDetailLine[]) => void;
  serviceRequests: ServiceRequest[];
  setServiceRequests: (requests: ServiceRequest[]) => void;
  manifests: any[];
  setManifests: (manifests: any[]) => void;
  invoices: any[];
  setInvoices: (invoices: any[]) => void;
  userPermissions: UserPermissions;
  onGenerateProjectNumber: () => void;
  onIsProjectToggle: (checked: boolean) => void;
  onAddManifest: () => void;
  onGenerateCD: (type: 'disposal' | 'recycle') => void;
  onAddInvoice: () => void;
}

export function NewWorkorderForm({ 
  formData, 
  setFormData, 
  orderDetailLines,
  setOrderDetailLines,
  serviceRequests,
  setServiceRequests,
  manifests,
  setManifests,
  invoices,
  setInvoices,
  userPermissions,
  onGenerateProjectNumber,
  onIsProjectToggle,
  onAddManifest,
  onGenerateCD,
  onAddInvoice
}: NewWorkorderFormProps) {
  // State management
  const [activeTab, setActiveTab] = useState("workorder-info");
  const [orderDetailViewMode, setOrderDetailViewMode] = useState<'table' | 'grouped'>('table');
  const [orderDetailDialogOpen, setOrderDetailDialogOpen] = useState(false);
  const [editingOrderDetail, setEditingOrderDetail] = useState<OrderDetailLine | null>(null);
  const [serviceAddressDialogOpen, setServiceAddressDialogOpen] = useState(false);
  const [attributeOverrideDialogOpen, setAttributeOverrideDialogOpen] = useState(false);
  const [overrideAttribute, setOverrideAttribute] = useState<{
    name: string;
    currentValue: boolean;
    newValue: boolean;
  } | null>(null);

  // Enhanced Order Detail states
  const [selectedOrderLines, setSelectedOrderLines] = useState<string[]>([]);
  const [bulkServiceAddress, setBulkServiceAddress] = useState('');
  const [auditEntries, setAuditEntries] = useState<AuditEntry[]>(initialAuditEntries);
  const [orderDetailSortConfig, setOrderDetailSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' }>({ key: '', direction: 'asc' });
  const [orderDetailFilters, setOrderDetailFilters] = useState<{ [key: string]: string }>({});
  const [orderDetailSearchTerm, setOrderDetailSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [orderMenuOpen, setOrderMenuOpen] = useState(false);
  const [holdDialogOpen, setHoldDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [holdReason, setHoldReason] = useState('');
  const [cancelReason, setCancelReason] = useState('');
  const [serviceRequestDialogOpen, setServiceRequestDialogOpen] = useState(false);
  const [editServiceRequestDialogOpen, setEditServiceRequestDialogOpen] = useState(false);
  const [editingServiceRequest, setEditingServiceRequest] = useState<ServiceRequest | null>(null);
  const [selectedServiceRequests, setSelectedServiceRequests] = useState<string[]>([]);
  const [holdHistoryDialogOpen, setHoldHistoryDialogOpen] = useState(false);


  // Customer attributes
  const [currentCustomerAttributes, setCurrentCustomerAttributes] = useState<CustomerAttribute>({
    minimumExempt: false,
    feeExempt: false,
    poRequired: false,
    taxExemptionStatus: '',
    eeIPercentage: 0,
    eafPercentage: 0,
    priceList: ''
  });
function CloseButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="popup-close-button"
      onClick={onClick}
      aria-label="Close dialog"
    >
      <X className="h-6 w-6 text-white" />
    </button>
  );
}
  // Load customer attributes when customer changes
  useEffect(() => {
    if (formData.customer) {
      const customerKey = formData.customer.toLowerCase().replace(/\s+/g, '-');
      const attributes = customerAttributes[customerKey as keyof typeof customerAttributes];
      if (attributes) {
        setCurrentCustomerAttributes({
          ...attributes,
          taxExemptionStatus: attributes.taxExemptionStatus || '',
          eeIPercentage: attributes.eeIPercentage || 0,
          eafPercentage: attributes.eafPercentage || 0,
          priceList: attributes.priceList || ''
        });
        setFormData({
          ...formData,
          minimumExempt: attributes.minimumExempt,
          feeExempt: attributes.feeExempt,
          poRequired: attributes.poRequired,
          taxExemptionStatus: attributes.taxExemptionStatus || '',
          eeIPercentage: attributes.eeIPercentage?.toString() || '',
          eafPercentage: attributes.eafPercentage?.toString() || '',
          priceList: attributes.priceList || ''
        });
      }
    }
  }, [formData.customer]);

  // Handler functions
  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleGeneratorChange = (value: string) => {
    setFormData({ 
      ...formData, 
      generator: value,
      serviceAddress: ''
    });
  };

  const handleAddOrderDetail = () => {
    setEditingOrderDetail(null);
    setOrderDetailDialogOpen(true);
  };

  const handleEditOrderDetail = (detail: OrderDetailLine) => {
    setEditingOrderDetail(detail);
    setOrderDetailDialogOpen(true);
  };

  const handleDeleteOrderDetail = (detailId: string) => {
    setOrderDetailLines(orderDetailLines.filter(detail => detail.id !== detailId));
    toast.success("Order detail deleted successfully!");
  };

  const handleSaveOrderDetail = (orderDetail: Partial<OrderDetailLine>) => {
    if (editingOrderDetail) {
      // Update existing order detail
      setOrderDetailLines(prev => prev.map(detail => 
        detail.id === editingOrderDetail.id 
          ? { ...detail, ...orderDetail } 
          : detail
      ));
      toast.success("Order detail updated successfully!");
    } else {
      // Add new order detail
      const newOrderDetail: OrderDetailLine = {
        id: `od-${Date.now()}`,
        profile: orderDetail.profile || '',
        item: orderDetail.item || '',
        containers: orderDetail.containers || '',
        type: orderDetail.type || '',
        containerSize: orderDetail.containerSize || '',
        quantity: orderDetail.quantity || '',
        shippingUom: orderDetail.shippingUom || '',
        billingUom: orderDetail.billingUom || '',
        program: orderDetail.program || 'Rx',
        serviceAddress: orderDetail.serviceAddress || '',
        unitPrice: orderDetail.unitPrice || '',
        linePrice: orderDetail.linePrice || '0.00'
      };
      setOrderDetailLines(prev => [...prev, newOrderDetail]);
      toast.success("Order detail added successfully!");
    }
    setEditingOrderDetail(null);
    setOrderDetailDialogOpen(false);
  };

  const handleAttributeOverride = (attributeName: string, newValue: boolean) => {
    const currentValue = currentCustomerAttributes[attributeName as keyof CustomerAttribute];
    setOverrideAttribute({
      name: attributeName,
      currentValue,
      newValue
    });
    setAttributeOverrideDialogOpen(true);
  };

  const handleConfirmAttributeOverride = (reason: string) => {
    if (!overrideAttribute) return;

    // Add audit entry
    const auditEntry: AuditEntry = {
      id: `audit-${Date.now()}`,
      field: overrideAttribute.name,
      oldValue: overrideAttribute.currentValue.toString(),
      newValue: overrideAttribute.newValue.toString(),
      changedBy: 'Patcha, Mohan',
      changedAt: new Date().toISOString(),
      reason
    };

    setAuditEntries(prev => [auditEntry, ...prev]);

    // Update form data
    setFormData({
      ...formData,
      [overrideAttribute.name]: overrideAttribute.newValue
    });

    // Update current customer attributes
    setCurrentCustomerAttributes(prev => ({
      ...prev,
      [overrideAttribute.name]: overrideAttribute.newValue
    }));

    toast.success(`${overrideAttribute.name} override applied successfully!`);
    setAttributeOverrideDialogOpen(false);
    setOverrideAttribute(null);
  };

  const handleOrderTemplateToggle = (checked: boolean) => {
    setFormData({ ...formData, orderTemplate: checked });
    toast.success(`Order template ${checked ? 'enabled' : 'disabled'}!`);
  };

  // Order Detail sorting and filtering
  const handleOrderDetailSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (orderDetailSortConfig.key === key && orderDetailSortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setOrderDetailSortConfig({ key, direction });
  };

  const handleOrderDetailFilter = (key: string, value: string) => {
    setOrderDetailFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const clearAllFilters = () => {
    setOrderDetailFilters({});
    setOrderDetailSearchTerm('');
  };

  // Manifest generation functionality
  const handleGenerateShippingDocument = () => {
    if (selectedOrderLines.length === 0) {
      toast.error("Please select order lines to generate shipping document.");
      return;
    }

    // Generate tracking number in the format requested (e.g., 123456789JJK)
    const trackingNumber = `${Date.now().toString().slice(-9)}JJK`;
    
    // Create manifest header
    const newManifest = {
      id: `MAN-2024-${String(manifests.length + 1).padStart(3, '0')}`,
      trackingNumber,
      type: 'Hazardous Waste',
      status: 'Required',
      createdDate: new Date().toISOString().split('T')[0],
      orderLines: selectedOrderLines
    };

    // Update manifests
    setManifests(prev => [newManifest, ...prev]);

    // Update order detail lines with manifest tracking number and line number
    setOrderDetailLines(prev =>
      prev.map((detail, index) => {
        const selectedIndex = selectedOrderLines.indexOf(detail.id);
        if (selectedIndex !== -1) {
          return { 
            ...detail, 
            manifestTrackingNumber: trackingNumber,
            manifestLineNumber: selectedIndex + 1
          };
        }
        return detail;
      })
    );

    toast.success(`Shipping document ${newManifest.id} generated with tracking number: ${trackingNumber}`);
    setSelectedOrderLines([]);
  };

  // Order menu actions
  const handleHoldOrder = () => {
    setOrderMenuOpen(false);
    setHoldDialogOpen(true);
  };

  const handleCancelOrder = () => {
    setOrderMenuOpen(false);
    setCancelDialogOpen(true);
  };

  const handleCopyOrder = () => {
    toast.success("Order copied successfully! New workorder draft created.");
    setOrderMenuOpen(false);
  };

  const handlePrintOrder = () => {
    toast.success("Print workorder initiated.");
    setOrderMenuOpen(false);
  };

  const handleViewHoldHistory = () => {
    setOrderMenuOpen(false);
    setHoldHistoryDialogOpen(true);
  };

  const handleConfirmHold = () => {
    if (holdReason) {
      toast.success(`Order placed on hold: ${holdReason}`);
      setHoldDialogOpen(false);
      setHoldReason('');
    }
  };

  const handleConfirmCancel = () => {
    if (cancelReason) {
      toast.success(`Order cancelled: ${cancelReason}`);
      setCancelDialogOpen(false);
      setCancelReason('');
    }
  };

  // Service Request functionality
  const handleCreateServiceRequestClick = () => {
    if (selectedOrderLines.length === 0) {
      toast.error("Please select order lines to create a service request.");
      return;
    }
    setServiceRequestDialogOpen(true);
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
      orderLines: selectedOrderLines,
      requestedServiceDate: '', // No longer collected
      technicianNotes: '', // No longer collected
      status: data.status as ServiceRequest['status'],
      createdAt: new Date().toISOString(),
      createdBy: 'Patcha, Mohan',
      serviceRequestType: data.serviceRequestType as 'FTL' | 'LTL' | 'Broker',
      transporter: data.transporter,
      storeNumber: data.storeNumber,
      equipment: data.equipment,
      specialInstructions: data.specialInstructions,
      serviceWindow: data.serviceWindow,
      impactType: data.impactType,
      escalated: data.escalated
    };
    
    setServiceRequests(prev => [...prev, newServiceRequest]);
    
    // Update order detail lines with service request ID
    setOrderDetailLines(prev =>
      prev.map(detail =>
        selectedOrderLines.includes(detail.id)
          ? { ...detail, serviceRequestId: newServiceRequest.id }
          : detail
      )
    );
    
    toast.success(`Service Request ${data.serviceRequestId} created successfully!`);
    setSelectedOrderLines([]);
  };

  // Service Request editing
  const handleEditServiceRequest = (serviceRequestId: string) => {
    const serviceRequest = serviceRequests.find(sr => sr.id === serviceRequestId);
    if (serviceRequest) {
      setEditingServiceRequest(serviceRequest);
      setEditServiceRequestDialogOpen(true);
    }
  };

  const handleSaveServiceRequest = (updatedServiceRequest: Partial<ServiceRequest>) => {
    if (!editingServiceRequest) return;
    
    setServiceRequests(prev =>
      prev.map(sr =>
        sr.id === editingServiceRequest.id
          ? { ...sr, ...updatedServiceRequest }
          : sr
      )
    );
    
    toast.success(`Service Request ${editingServiceRequest.id} updated successfully!`);
    setEditServiceRequestDialogOpen(false);
    setEditingServiceRequest(null);
  };

  // Bulk Service Request operations
  const handleSubmitServiceRequests = () => {
    const serviceRequestsToSubmit = serviceRequests.filter(sr => 
      selectedServiceRequests.includes(sr.id) && sr.status === 'New'
    );
    
    if (serviceRequestsToSubmit.length === 0) {
      toast.error("Please select Service Requests with 'New' status to submit.");
      return;
    }

    setServiceRequests(prev =>
      prev.map(sr =>
        selectedServiceRequests.includes(sr.id) && sr.status === 'New'
          ? { ...sr, status: 'Submitted' }
          : sr
      )
    );

    toast.success(`${serviceRequestsToSubmit.length} Service Request(s) submitted successfully!`);
    setSelectedServiceRequests([]);
  };

  const handleCancelServiceRequests = () => {
    const serviceRequestsToCancel = serviceRequests.filter(sr => 
      selectedServiceRequests.includes(sr.id)
    );
    
    if (serviceRequestsToCancel.length === 0) {
      toast.error("Please select Service Requests to cancel.");
      return;
    }

    setServiceRequests(prev =>
      prev.map(sr =>
        selectedServiceRequests.includes(sr.id)
          ? { ...sr, status: 'Cancelled' }
          : sr
      )
    );

    toast.success(`${serviceRequestsToCancel.length} Service Request(s) cancelled successfully!`);
    setSelectedServiceRequests([]);
  };

  // Get service request info for an order line
  const getServiceRequestInfo = (serviceRequestId?: string) => {
    if (!serviceRequestId) return null;
    return serviceRequests.find(sr => sr.id === serviceRequestId);
  };

  // Filter and sort order detail lines
  const filteredAndSortedOrderDetails = useMemo(() => {
    let filtered = [...orderDetailLines];
    
    // Apply search term filter
    if (orderDetailSearchTerm) {
      filtered = filtered.filter(detail => 
        Object.values(detail).some(value => 
          value?.toString().toLowerCase().includes(orderDetailSearchTerm.toLowerCase())
        )
      );
    }
    
    // Apply column filters
    Object.entries(orderDetailFilters).forEach(([key, value]) => {
      if (value) {
        filtered = filtered.filter(detail => {
          const fieldValue = detail[key as keyof OrderDetailLine]?.toString().toLowerCase() || '';
          return fieldValue.includes(value.toLowerCase());
        });
      }
    });

    // Apply sorting
    if (orderDetailSortConfig.key) {
      filtered.sort((a, b) => {
        const aValue = a[orderDetailSortConfig.key as keyof OrderDetailLine]?.toString() || '';
        const bValue = b[orderDetailSortConfig.key as keyof OrderDetailLine]?.toString() || '';
        
        if (aValue < bValue) return orderDetailSortConfig.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return orderDetailSortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [orderDetailLines, orderDetailFilters, orderDetailSortConfig, orderDetailSearchTerm]);

  return (
    <div className="space-y-3 w-full">
      {/* Workorder Information Header */}
      <div className="relative">
        <Card className="border-l-4 border-l-[#64B230]">
          <CardHeader className="pb-1">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Workorder Information</CardTitle>
              {/* Order Menu */}
              <DropdownMenu open={orderMenuOpen} onOpenChange={setOrderMenuOpen}>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem onClick={handleHoldOrder}>
                    <Pause className="w-4 h-4 mr-2" />
                    Hold
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleViewHoldHistory}>
                    <Clock className="w-4 h-4 mr-2" />
                    View Hold History
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleCancelOrder}>
                    <X className="w-4 h-4 mr-2" />
                    Cancel
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleCopyOrder}>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handlePrintOrder}>
                    <Printer className="w-4 h-4 mr-2" />
                    Print Workorder
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardHeader>
          <CardContent className="pt-2">
            {/* Workorder Header Info */}
            <div className="grid grid-cols-6 gap-4 mb-4">
              <div>
                <Label className="text-xs text-gray-500">WORKORDER #</Label>
                <div className="text-sm">WO-2024-NEW</div>
              </div>
              <div>
                <Label className="text-xs text-gray-500">STATUS CODE</Label>
                <div className="text-sm">DRAFT</div>
              </div>
              <div>
                <Label className="text-xs text-gray-500">WORKORDER'S DATE</Label>
                <div className="text-sm">July 16, 2025</div>
              </div>
              <div>
                <Label className="text-xs text-gray-500">SALES CHANNEL</Label>
                <div className="text-sm">Direct Sales</div>
              </div>
              <div>
                <Label className="text-xs text-gray-500">PAYMENT TERMS</Label>
                <div className="text-sm">Net 30</div>
              </div>
              <div>
                <Label className="text-xs text-gray-500">JOB</Label>
                <div className="text-sm">{formData.isProject && formData.generatedProjectNumber ? formData.generatedProjectNumber : formData.projectId || '-'}</div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label className="text-xs text-gray-500">ORDER TEMPLATE?</Label>
                <div className="text-sm">No</div>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs text-gray-500">SOURCE</Label>
                <div className="text-sm">Manual</div>
              </div>
              <div>
                <Label className="text-xs text-gray-500">CREATED BY</Label>
                <div className="text-sm">Patcha, Mohan</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabbed Content */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="workorder-info">Workorder Information</TabsTrigger>
          <TabsTrigger value="order-details">Order Details</TabsTrigger>
        </TabsList>

        {/* Workorder Information Tab */}
        <TabsContent value="workorder-info" className="space-y-3 mt-3">
          {/* Basic Information - Project Management Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Basic Information */}
            <Card>
              <CardHeader className="pb-1">
                <CardTitle className="text-base">Basic Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="readyToBill"
                    checked={formData.readyToBill}
                    onCheckedChange={(checked) => handleInputChange('readyToBill', checked)}
                  />
                  <Label htmlFor="readyToBill" className="text-sm">Ready to Bill</Label>
                </div>

                <div>
                  <Label htmlFor="customer" className="text-sm">Customer<span className="required-asterisk">*</span></Label>
                  <Select value={formData.customer} onValueChange={(value) => handleInputChange('customer', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select customer" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem key="abc-manufacturing" value="abc-manufacturing">ABC Manufacturing</SelectItem>
                      <SelectItem key="xyz-corp" value="xyz-corp">XYZ Corp</SelectItem>
                      <SelectItem key="tech-solutions" value="tech-solutions">Tech Solutions</SelectItem>
                      <SelectItem key="green-energy" value="green-energy">Green Energy Co</SelectItem>
                      <SelectItem key="healthcare-group" value="healthcare-group">Healthcare Group</SelectItem>
                      <SelectItem key="industrial-corp" value="industrial-corp">Industrial Corp</SelectItem>
                      <SelectItem key="pharmaceutical-inc" value="pharmaceutical-inc">Pharmaceutical Inc</SelectItem>
                      <SelectItem key="bio-tech-labs" value="bio-tech-labs">Bio-Tech Labs</SelectItem>
                      <SelectItem key="energy-solutions" value="energy-solutions">Energy Solutions</SelectItem>
                      <SelectItem key="medical-systems" value="medical-systems">Medical Systems</SelectItem>
                      <SelectItem key="chemical-processing" value="chemical-processing">Chemical Processing</SelectItem>
                      <SelectItem key="waste-solutions-inc" value="waste-solutions-inc">Waste Solutions Inc</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="governmentContract" className="text-sm">Government Contract #</Label>
                  <Select value={formData.governmentContract || 'none'} onValueChange={(value) => handleInputChange('governmentContract', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select government contract" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem key="none" value="none">None</SelectItem>
                      <SelectItem key="GC-2024-001" value="GC-2024-001">GC-2024-001 - Federal Waste Management</SelectItem>
                      <SelectItem key="GC-2024-002" value="GC-2024-002">GC-2024-002 - State Environmental Services</SelectItem>
                      <SelectItem key="GC-2024-003" value="GC-2024-003">GC-2024-003 - DOD Hazmat Disposal</SelectItem>
                      <SelectItem key="GC-2024-004" value="GC-2024-004">GC-2024-004 - EPA Compliance Program</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="serviceOffering" className="text-sm">Service Offering<span className="required-asterisk">*</span></Label>
                  <Select value={formData.serviceOffering} onValueChange={(value) => handleInputChange('serviceOffering', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select service offering" />
                    </SelectTrigger>
                    <SelectContent>
                      {serviceOfferings.map((offering) => (
                        <SelectItem key={offering.code} value={offering.code}>
                          <div className="flex flex-col">
                            <span className="font-medium">{offering.code}</span>
                            <span className="text-sm text-gray-600">{offering.shortDescription}</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {formData.serviceOffering && (
                    <div className="mt-2 p-3 bg-[rgba(255,255,226,1)] rounded-md">
                      <div className="text-xs text-gray-500 uppercase font-medium mb-1">Service Description</div>
                      <div className="text-sm text-gray-700">
                        {serviceOfferings.find(offering => offering.code === formData.serviceOffering)?.longDescription}
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <Label htmlFor="generator" className="text-sm">Generator<span className="required-asterisk">*</span></Label>
                    {formData.generator && (
                      <a 
                        href="#"
                        className="text-primary hover:text-primary/80 text-sm"
                        onClick={(e) => {
                          e.preventDefault();
                          toast.info(`Navigating to Generator: ${formData.generator}`);
                        }}
                      >
                        View Generator
                      </a>
                    )}
                  </div>
                  <Select value={formData.generator} onValueChange={handleGeneratorChange}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select generator" />
                    </SelectTrigger>
                    <SelectContent>
                      {generators.map((gen) => (
                        <SelectItem key={gen.value} value={gen.value}>
                          {gen.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="serviceAddress" className="text-sm">Default Service Address<span className="required-asterisk">*</span></Label>
                  <Select value={formData.serviceAddress} onValueChange={(value) => handleInputChange('serviceAddress', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="No service addr set as new order type" />
                    </SelectTrigger>
                    <SelectContent>
                      {getAvailableServiceAddresses(formData.generator).map((addr) => (
                        <SelectItem key={addr.value} value={addr.value}>
                          {addr.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="orderInstructions" className="text-sm">Order Instructions</Label>
                  <Textarea
                    id="orderInstructions"
                    value={formData.orderInstructions}
                    onChange={(e) => handleInputChange('orderInstructions', e.target.value)}
                    rows={3}
                    className="mt-1"
                    placeholder="Enter order instructions"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Project Management */}
            <Card>
              <CardHeader className="pb-1">
                <CardTitle className="text-base">Project Management</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="isProject"
                    checked={formData.isProject}
                    onCheckedChange={onIsProjectToggle}
                  />
                  <Label htmlFor="isProject" className="text-sm">This is a Project</Label>
                </div>

                <div>
                  <Label htmlFor="projectId" className="text-sm">Project ID Option</Label>
                  <Select 
                    value={formData.projectId} 
                    onValueChange={(value) => handleInputChange('projectId', value)}
                    disabled={!formData.isProject}
                  >
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose project ID option" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem key="existing" value="existing">Use Existing Project ID</SelectItem>
                      <SelectItem key="generate" value="generate">Generate New Project Number</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {formData.projectId === 'existing' && (
                  <div>
                    <Label htmlFor="existingProjectId" className="text-sm">Select Existing Project ID</Label>
                    <Select 
                      value={formData.existingProjectId} 
                      onValueChange={(value) => handleInputChange('existingProjectId', value)}
                      disabled={!formData.isProject}
                    >
                      <SelectTrigger className="mt-1">
                        <SelectValue placeholder="Select existing project" />
                      </SelectTrigger>
                      <SelectContent>
                        {existingProjectIds.map((project) => (
                          <SelectItem key={project.value} value={project.value}>
                            {project.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <div className="flex items-end space-x-2">
                  <div className="flex-1">
                    <Label htmlFor="generatedProjectNumber" className="text-sm">Generated Project Number</Label>
                    <Input
                      id="generatedProjectNumber"
                      value={formData.generatedProjectNumber}
                      readOnly
                      className="mt-1 bg-gray-50"
                      placeholder="Generated project number will appear here"
                    />
                  </div>
                  <Button 
                    onClick={onGenerateProjectNumber}
                    variant="outline"
                    size="sm"
                    disabled={!formData.isProject}
                    className="h-9 bg-[#64B230] text-white hover:bg-[#5a9e29]"
                  >
                    Generate
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Customer Attributes - Account Team Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            {/* Customer Attributes */}
            <Card>
              <CardHeader className="pb-1">
                <CardTitle className="text-base">Customer Attributes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                <div>
                  <Label className="text-sm text-gray-500">Select customer first</Label>
                </div>
                
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="minimumExempt"
                    checked={formData.minimumExempt}
                    onCheckedChange={(checked) => {
                      if (!formData.customer) return;
                      if (checked !== currentCustomerAttributes.minimumExempt && userPermissions.canOverrideMinimumExempt) {
                        handleAttributeOverride('minimumExempt', checked);
                      } else if (checked === currentCustomerAttributes.minimumExempt) {
                        handleInputChange('minimumExempt', checked);
                      }
                    }}
                    disabled={!formData.customer}
                  />
                  <Label htmlFor="minimumExempt" className="text-sm">Minimum Exempt</Label>
                  {formData.minimumExempt !== currentCustomerAttributes.minimumExempt && formData.customer && (
                    <Shield className="w-4 h-4 text-yellow-500" title="Override applied" />
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="feeExempt"
                    checked={formData.feeExempt}
                    onCheckedChange={(checked) => {
                      if (!formData.customer) return;
                      if (checked !== currentCustomerAttributes.feeExempt && userPermissions.canOverrideFeeExempt) {
                        handleAttributeOverride('feeExempt', checked);
                      } else if (checked === currentCustomerAttributes.feeExempt) {
                        handleInputChange('feeExempt', checked);
                      }
                    }}
                    disabled={!formData.customer}
                  />
                  <Label htmlFor="feeExempt" className="text-sm">Fee Exempt</Label>
                  {formData.feeExempt !== currentCustomerAttributes.feeExempt && formData.customer && (
                    <Shield className="w-4 h-4 text-yellow-500" title="Override applied" />
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="poRequired"
                    checked={formData.poRequired}
                    onCheckedChange={(checked) => handleInputChange('poRequired', checked)}
                    disabled={!formData.customer}
                  />
                  <Label htmlFor="poRequired" className="text-sm">PO Required</Label>
                </div>

                <div>
                  <Label htmlFor="poNumber" className="text-sm">PO Number</Label>
                  <Input
                    id="poNumber"
                    value={formData.poNumber}
                    onChange={(e) => handleInputChange('poNumber', e.target.value)}
                    className="mt-1"
                    placeholder="Enter PO number"
                    disabled={!formData.poRequired}
                  />
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="isTaxfee" disabled />
                  <Label htmlFor="isTaxfee" className="text-sm">Tax Exempt</Label>
                  
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="eeIPercentage" className="text-sm">E&I</Label>
                    <Input
                      id="eeIPercentage"
                      value="18%"
                      readOnly
                      className="mt-1 bg-gray-50"
                    />
                  </div>
                  <div>
                    <Label htmlFor="eafPercentage" className="text-sm">EAF</Label>
                    <Input
                      id="eafPercentage"
                      value="5.5%"
                      readOnly
                      className="mt-1 bg-gray-50"
                    />
                  </div>
                </div>

                <div className="text-xs text-gray-500">
                  Can be overridden by Customer Service Manager
                </div>

                <div>
                  <Label htmlFor="priceList" className="text-sm">Price List</Label>
                  <Input
                    id="priceList"
                    value={formData.priceList}
                    onChange={(e) => handleInputChange('priceList', e.target.value)}
                    className="mt-1"
                    placeholder="Price list"
                  />
                </div>
              </CardContent>
            </Card>

            {/* Account Team */}
            <Card>
              <CardHeader className="pb-1">
                <CardTitle className="text-base">Account Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pt-2">
                <div>
                  <Label htmlFor="salesRep" className="text-sm">Sales Rep<span className="required-asterisk">*</span></Label>
                  <Input
                    id="salesRep"
                    value="Auto-assigned based on territory"
                    readOnly
                    className="mt-1 bg-gray-50 text-gray-600"
                  />
                </div>

                <div>
                  <Label htmlFor="tam" className="text-sm">TAM<span className="required-asterisk">*</span></Label>
                  <Select value={formData.tam} onValueChange={(value) => handleInputChange('tam', value)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select TAM" />
                    </SelectTrigger>
                    <SelectContent>
                      {tamOptions.map((tam) => (
                        <SelectItem key={tam.value} value={tam.value}>
                          {tam.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="cxr" className="text-sm">CXR<span className="required-asterisk">*</span></Label>
                  <Input
                    id="cxr"
                    value="Patcha, Mohan (Current)"
                    readOnly
                    className="mt-1 bg-gray-50 text-gray-600"
                  />
                </div>
                
              </CardContent>
            </Card>
          </div>

          {/* Service Row */}
          <div className="grid grid-cols-1 lg:grid-cols-1 gap-3">
            

            {/* Service */}
            <Card>
              <CardHeader className="pb-1">
                <CardTitle className="text-base">Service</CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                {/* Appointment Required - Full width top row */}
                <div className="flex items-center space-x-2 mb-3">
                  <Checkbox
                    id="appointmentRequired"
                    checked={formData.appointmentRequired}
                    onCheckedChange={(checked) => handleInputChange('appointmentRequired', checked)}
                  />
                  <Label htmlFor="appointmentRequired" className="text-sm">Appointment Required?</Label>
                </div>

                {/* 4 Column Grid for Date Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-3">
                  <div>
                    <Label htmlFor="requestedStartDate" className="text-sm">Request Start Date<span className="required-asterisk">*</span></Label>
                    <Input
                      id="requestedStartDate"
                      type="date"
                      value={formData.requestedStartDate}
                      onChange={(e) => handleInputChange('requestedStartDate', e.target.value)}
                      className="mt-1"
                      placeholder="mm/dd/yyyy"
                    />
                  </div>

                  <div>
                    <Label htmlFor="requestedEndDate" className="text-sm">Request End Date<span className="required-asterisk">*</span></Label>
                    <Input
                      id="requestedEndDate"
                      type="date"
                      value={formData.requestedEndDate}
                      onChange={(e) => handleInputChange('requestedEndDate', e.target.value)}
                      className="mt-1"
                      placeholder="mm/dd/yyyy"
                    />
                  </div>

                  <div>
                    <Label htmlFor="scheduledDate" className="text-sm">Schedule Date</Label>
                    <Input
                      id="scheduledDate"
                      type="date"
                      value={formData.scheduledDate}
                      onChange={(e) => handleInputChange('scheduledDate', e.target.value)}
                      className="mt-1"
                      placeholder="mm/dd/yyyy"
                    />
                  </div>

                  <div>
                    <Label htmlFor="serviceDate" className="text-sm">Service Date</Label>
                    <Input
                      id="serviceDate"
                      type="date"
                      value={formData.serviceDate}
                      onChange={(e) => handleInputChange('serviceDate', e.target.value)}
                      className="mt-1"
                      placeholder="mm/dd/yyyy"
                    />
                  </div>
                </div>

                {/* Bottom Row - 2 Column Grid for Generator Requirements and Oracle Location */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div>
                    <Label htmlFor="generatorRequirements" className="text-sm">Generator Requirements</Label>
                    <Textarea
                      id="generatorRequirements"
                      value={formData.generatorRequirements}
                      onChange={(e) => handleInputChange('generatorRequirements', e.target.value)}
                      rows={2}
                      className="mt-1"
                      placeholder="Enter generator requirements"
                    />
                  </div>

                  <div>
                    <Label htmlFor="oracleLocation" className="text-sm">Oracle Location<span className="required-asterisk">*</span></Label>
                    <Input
                      id="oracleLocation"
                      value={formData.oracleLocation || ''}
                      onChange={(e) => handleInputChange('oracleLocation', e.target.value)}
                      className="mt-1"
                      placeholder="Enter Oracle location"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Order Details Tab */}
        <TabsContent value="order-details" className="space-y-3 mt-3">
          {/* Order Detail Line Entry */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Order Detail Line Entry</CardTitle>
                <div className="flex items-center gap-2">
                  <Button 
                    onClick={handleAddOrderDetail}
                    size="sm"
                    className="text-xs px-3 py-1 h-8 bg-[#64B230] hover:bg-[#5a9e29]"
                  >
                    Add Line
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="pt-2">
              {orderDetailLines.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p className="text-sm">No order details added yet</p>
                  <p className="text-xs text-gray-400 mt-1">Click "Add Line" to add order details</p>
                </div>
              ) : (
                <>
                  {/* Combined Controls and Action Bar */}
                  <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                    {/* View Controls - Left Side */}
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">View:</span>
                      <div className="flex items-center gap-1">
                        <Button
                          variant={orderDetailViewMode === 'table' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setOrderDetailViewMode('table')}
                          className="text-xs px-3 py-1 h-8"
                        >
                          Table
                        </Button>
                        <Button
                          variant={orderDetailViewMode === 'grouped' ? 'default' : 'outline'}
                          size="sm"
                          onClick={() => setOrderDetailViewMode('grouped')}
                          className="text-xs px-3 py-1 h-8"
                        >
                          Grouped
                        </Button>
                      </div>
                    </div>

                    {/* Action Buttons - Right Side */}
                    <div className="flex items-center gap-3">
                      {selectedOrderLines.length > 0 && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={handleCreateServiceRequestClick}
                          className="text-sm px-4 py-2 h-10 flex items-center gap-2"
                        >
                          <Calendar className="w-4 h-4" />
                          Create Service Request ({selectedOrderLines.length})
                        </Button>
                      )}
                      {selectedOrderLines.length > 0 && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={() => setServiceAddressDialogOpen(true)}
                          className="text-sm px-4 py-2 h-10 flex items-center gap-2"
                        >
                          <MapPin className="w-4 h-4" />
                          Bulk Assign Address
                        </Button>
                      )}
                      {selectedOrderLines.length > 0 && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={handleGenerateShippingDocument}
                          className="text-sm px-4 py-2 h-10 flex items-center gap-2"
                        >
                          <FileText className="w-4 h-4" />
                          Generate Shipping Document ({selectedOrderLines.length})
                        </Button>
                      )}

                      {selectedServiceRequests.length > 0 && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          onClick={handleCancelServiceRequests}
                          className="text-sm px-4 py-2 h-10 flex items-center gap-2"
                        >
                          <X className="w-4 h-4" />
                          Cancel Service Requests ({selectedServiceRequests.length})
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowFilters(!showFilters)}
                        className="text-sm px-4 py-2 h-10 flex items-center gap-2"
                      >
                        <Filter className="w-4 h-4" />
                        Show Filters
                      </Button>
                    </div>
                  </div>

                  {/* Search and Filters */}
                  {showFilters && (
                    <div className="flex items-center justify-between mb-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <div className="relative">
                          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <Input
                            placeholder="Search order details..."
                            value={orderDetailSearchTerm}
                            onChange={(e) => setOrderDetailSearchTerm(e.target.value)}
                            className="pl-9 pr-4 h-8 w-64 text-sm"
                          />
                        </div>
                        {(Object.values(orderDetailFilters).some(v => v) || orderDetailSearchTerm) && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={clearAllFilters}
                            className="text-xs px-2 py-1 h-8 text-gray-500"
                          >
                            Clear All
                          </Button>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">
                          {filteredAndSortedOrderDetails.length} results
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Table */}
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead className="w-8 p-2">
                            <Checkbox
                              checked={selectedOrderLines.length === filteredAndSortedOrderDetails.length && filteredAndSortedOrderDetails.length > 0}
                              onCheckedChange={(checked) => {
                                if (checked) {
                                  setSelectedOrderLines(filteredAndSortedOrderDetails.map(detail => detail.id));
                                } else {
                                  setSelectedOrderLines([]);
                                }
                              }}
                            />
                          </TableHead>
                          <TableHead className="text-xs p-2 w-12">Line</TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('profile')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Profile
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('item')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Item
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('containers')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Containers
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('type')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Type
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('containerSize')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Size
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('quantity')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Qty
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">Shipping UOM
                                    </TableHead>
                                    <TableHead>
                                      Billing UOM</TableHead>
                          <TableHead className="text-xs p-2">Service Request ID Status</TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('program')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Program
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('serviceAddress')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Service Address
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleOrderDetailSort('manifestTrackingNumber')}
                              className="h-auto p-0 text-xs hover:bg-transparent"
                            >
                              Shipping Document - Line#
                              <ArrowUpDown className="w-3 h-3 ml-1" />
                            </Button>
                          </TableHead>
                          <TableHead className="text-xs p-2 text-right">Unit Price</TableHead>
                          <TableHead className="text-xs p-2 text-right">Line Price</TableHead>
                          <TableHead className="text-xs p-2 w-16">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredAndSortedOrderDetails.map((detail, index) => (
                          <TableRow key={detail.id} className="hover:bg-gray-50">
                            <TableCell className="p-2">
                              <Checkbox
                                checked={selectedOrderLines.includes(detail.id)}
                                onCheckedChange={(checked) => {
                                  if (checked) {
                                    setSelectedOrderLines(prev => [...prev, detail.id]);
                                  } else {
                                    setSelectedOrderLines(prev => prev.filter(id => id !== detail.id));
                                  }
                                }}
                              />
                            </TableCell>
                            <TableCell className="p-2 text-xs text-center">{index + 1}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.profile}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.item}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.containers}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.type}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.containerSize || '-'}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.quantity}</TableCell>
                            <TableCell className="p-2 text-xs">{detail.shippingUom}</TableCell>
                                    <TableCell>{detail.billingUom}</TableCell>
                            <TableCell className="p-2 text-xs">
                              {detail.serviceRequestId ? (
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() => handleEditServiceRequest(detail.serviceRequestId!)}
                                    className="text-blue-600 hover:text-blue-800 underline cursor-pointer"
                                  >
                                    {getServiceRequestInfo(detail.serviceRequestId)?.id || detail.serviceRequestId} - {getServiceRequestInfo(detail.serviceRequestId)?.status || 'Unknown'}
                                  </button>
                                  <Checkbox
                                    checked={selectedServiceRequests.includes(detail.serviceRequestId)}
                                    onCheckedChange={(checked) => {
                                      if (checked) {
                                        setSelectedServiceRequests(prev => [...prev, detail.serviceRequestId!]);
                                      } else {
                                        setSelectedServiceRequests(prev => prev.filter(id => id !== detail.serviceRequestId));
                                      }
                                    }}
                                    className="w-3 h-3"
                                  />
                                </div>
                              ) : (
                                '-'
                              )}
                            </TableCell>
                            <TableCell className="p-2">
                              <Badge 
                                variant={detail.program === 'Haz' ? 'destructive' : 'secondary'}
                                className="text-xs"
                              >
                                {detail.program}
                              </Badge>
                            </TableCell>
                            <TableCell className="p-2 text-xs max-w-32 truncate" title={detail.serviceAddress}>
                              {detail.serviceAddress}
                            </TableCell>
                            <TableCell className="p-2 text-xs">
                              {detail.manifestTrackingNumber && detail.manifestLineNumber 
                                ? `${detail.manifestTrackingNumber} - ${detail.manifestLineNumber}`
                                : detail.manifestTrackingNumber || '-'
                              }
                            </TableCell>
                            <TableCell className="p-2 text-xs text-right">${detail.unitPrice}</TableCell>
                            <TableCell className="p-2 text-xs text-right">${detail.linePrice}</TableCell>
                            <TableCell className="p-2">
                              <div className="flex items-center gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleEditOrderDetail(detail)}
                                  className="h-6 w-6 p-0"
                                >
                                  <Edit className="w-3 h-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => handleDeleteOrderDetail(detail.id)}
                                  className="h-6 w-6 p-0 text-red-600 hover:text-red-800"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  {/* Summary */}
                  <div className="flex justify-between items-center mt-4 p-3 bg-gray-50 rounded-lg">
                    <div className="text-sm text-gray-600">
                      Total Lines: {orderDetailLines.length}
                    </div>
                    <div className="text-sm">
                      Total Value: ${orderDetailLines.reduce((sum, detail) => sum + parseFloat(detail.linePrice || '0'), 0).toFixed(2)}
                    </div>
                  </div>
                </>
              )}
            </CardContent>
          </Card>

          {/* Manifest Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
            <Card>
              <CardHeader className="pb-1">
                <CardTitle className="text-base flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  Shipping Documents
                </CardTitle>
              </CardHeader>
              <CardContent className="pt-2">
                {manifests.length === 0 ? (
                  <div className="text-center py-6 text-gray-500">
                    <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No shipping documents generated</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {manifests.slice(0, 3).map((manifest) => (
                      <div key={manifest.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <div className="text-sm">{manifest.id}</div>
                          {manifest.trackingNumber ? (
                            <a 
                              href="#"
                              className="text-xs text-primary hover:text-primary/80 underline"
                              onClick={(e) => {
                                e.preventDefault();
                                toast.info(`Navigating to Edit Manifest: ${manifest.trackingNumber}`);
                              }}
                            >
                              {manifest.trackingNumber}
                            </a>
                          ) : (
                            <div className="text-xs text-gray-500">{manifest.type}</div>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => onGenerateCD('disposal')}
                            size="sm"
                            className="bg-[#64B230] text-white hover:bg-[#5a9e29] text-xs h-7 px-3 font-medium shadow-sm"
                          >
                            Disposed CD
                          </Button>
                          <Button
                            onClick={() => onGenerateCD('recycle')}
                            size="sm"
                            className="bg-[#64B230] text-white hover:bg-[#5a9e29] text-xs h-7 px-3 font-medium shadow-sm"
                          >
                            Recycle CD
                          </Button>
                          <Button
                            onClick={() => toast.success("Certificate of Receipt generated successfully!")}
                            size="sm"
                            className="bg-[#64B230] text-white hover:bg-[#5a9e29] text-xs h-7 px-3 font-medium shadow-sm"
                          >
                            Received CD
                          </Button>
                        </div>
                      </div>
                    ))}
                    {manifests.length > 3 && (
                      <div className="text-xs text-gray-500 text-center pt-2">
                        And {manifests.length - 3} more...
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Invoice Section */}
            <Card>
              <CardHeader className="pb-1">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <DollarSign className="w-4 h-4" />
                    Invoice
                  </CardTitle>
                  <Button
                    onClick={onAddInvoice}
                    size="sm"
                    className="bg-[#64B230] text-white hover:bg-[#5a9e29]"
                    disabled={!userPermissions.canAddInvoice}
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    Add Invoice
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="pt-2">
                {invoices.length === 0 ? (
                  <div className="text-center py-6 text-gray-500">
                    <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">No invoices created</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {invoices.slice(0, 3).map((invoice) => (
                      <div key={invoice.id} className="flex items-center justify-between p-2 border rounded">
                        <div>
                          <div className="text-sm">{invoice.id}</div>
                          <div className="text-xs text-gray-500">${invoice.amount.toLocaleString()}</div>
                        </div>
                        <Badge variant="secondary" className="bg-gray-100 text-gray-800 hover:bg-gray-200">
                          {invoice.status}
                        </Badge>
                      </div>
                    ))}
                    {invoices.length > 3 && (
                      <div className="text-xs text-gray-500 text-center pt-2">
                        And {invoices.length - 3} more...
                      </div>
                    )}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialogs */}
      <OrderDetailDialog
        open={orderDetailDialogOpen}
        onOpenChange={setOrderDetailDialogOpen}
        editingOrderDetail={editingOrderDetail}
        formData={formData}
        onSave={handleSaveOrderDetail}
      />

      <ServiceAddressDialog
        open={serviceAddressDialogOpen}
        onOpenChange={setServiceAddressDialogOpen}
        selectedOrderLines={selectedOrderLines}
        bulkServiceAddress={bulkServiceAddress}
        setBulkServiceAddress={setBulkServiceAddress}
        onAssign={() => {
          setSelectedOrderLines([]);
          toast.success("Service address assigned to selected order lines!");
        }}
        generator={formData.generator}
      />

      <CustomerAttributeOverrideDialog
        open={attributeOverrideDialogOpen}
        onOpenChange={setAttributeOverrideDialogOpen}
        overrideAttribute={overrideAttribute}
        onConfirm={handleConfirmAttributeOverride}
      />

      <CreateServiceRequestDialog
        open={serviceRequestDialogOpen}
        onOpenChange={setServiceRequestDialogOpen}
        onCreateServiceRequest={handleCreateServiceRequest}
      />

      <EditServiceRequestDialog
        open={editServiceRequestDialogOpen}
        onOpenChange={setEditServiceRequestDialogOpen}
        serviceRequest={editingServiceRequest}
        onSave={handleSaveServiceRequest}
      />

      {/* Hold Dialog */}
      <Dialog open={holdDialogOpen} onOpenChange={setHoldDialogOpen}>
        <DialogContent className="max-w-2xl p-0 dialog-wrapper">
          <DialogHeader className="hidden">
            <DialogTitle className="sr-only">Hold Order</DialogTitle>
            <DialogDescription className="sr-only">
              Place this workorder on hold by selecting a reason
            </DialogDescription>
          </DialogHeader>
          
          <div className="popup-header">
            <h3 className="popup-title">Hold Order</h3>
            <CloseButton onClick={() => onOpenChange(false)} />
          </div>
          <div className="p-6">
            <Label htmlFor="holdReason" className="text-sm">Reason for hold</Label>
            <Select value={holdReason} onValueChange={setHoldReason}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                {holdReasons.map((reason) => (
                  <SelectItem key={reason} value={reason}>
                    {reason}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="popup-button-container">
            <button 
              className="popup-button-outline"
              onClick={() => setHoldDialogOpen(false)}
            >
              <span>Cancel</span>
            </button>
            <button 
              className="popup-button-filled"
              onClick={handleConfirmHold}
              disabled={!holdReason}
            >
              <span>Hold Order</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Cancel Dialog */}
      <Dialog open={cancelDialogOpen} onOpenChange={setCancelDialogOpen}>
        <DialogContent className="dialog-wrapper p-0">
          <DialogHeader>
            <DialogTitle className="sr-only">Cancel Order</DialogTitle>
            <DialogDescription className="sr-only">
              Cancel this workorder by selecting a cancellation reason
            </DialogDescription>
          </DialogHeader>
          
          <div className="popup-header">
            <h3 className="popup-title">Cancel Order</h3>
            <button 
              className="popup-close-button"
              onClick={() => setCancelDialogOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          <div className="p-6">
            <Label htmlFor="cancelReason" className="text-sm">Reason for cancellation</Label>
            <Select value={cancelReason} onValueChange={setCancelReason}>
              <SelectTrigger className="mt-1">
                <SelectValue placeholder="Select reason" />
              </SelectTrigger>
              <SelectContent>
                {cancelReasons.map((reason) => (
                  <SelectItem key={reason} value={reason}>
                    {reason}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="popup-button-container">
            <button 
              className="popup-button-outline"
              onClick={() => setCancelDialogOpen(false)}
            >
              <span>Cancel</span>
            </button>
            <button 
              className="popup-button-filled"
              onClick={handleConfirmCancel}
              disabled={!cancelReason}
            >
              <span>Cancel Order</span>
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Hold History Dialog */}
      <HoldHistoryDialog 
        open={holdHistoryDialogOpen}
        onOpenChange={setHoldHistoryDialogOpen}
        workorderId={formData.workorderNumber}
      />


    </div>
  );
}