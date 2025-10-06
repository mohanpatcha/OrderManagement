import React, { useState, useEffect } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Alert, AlertDescription } from "../ui/alert";
import { FormData, OrderDetailLine } from "../../types";
import { 
  containerTypes, containerSizeMapping, uomOptions, disposalProfiles, programOptions
} from "../../constants/data";
import { getAvailableServiceAddresses, getAvailableItems } from "../../utils/orders";
import { toast } from "sonner@2.0.3";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface OrderDetailDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  editingOrderDetail: OrderDetailLine | null;
  formData: FormData;
  onSave: (orderDetail: Partial<OrderDetailLine>) => void;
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

export function OrderDetailDialog({
  open,
  onOpenChange,
  editingOrderDetail,
  formData,
  onSave
}: OrderDetailDialogProps) {
  const [orderDetailForm, setOrderDetailForm] = useState({
    profile: '',
    item: '',
    containers: '',
    type: '',
    containerSize: '',
    quantity: '',
    shippingUom: '',
    billingUom: '',
    serviceAddress: '',
    program: 'Rx',
    unitPrice: ''
  });

  const [validationErrors, setValidationErrors] = useState<string[]>([]);

  // Reset form when dialog opens/closes or editing item changes
  useEffect(() => {
    if (open) {
      // Clear validation errors when dialog opens
      setValidationErrors([]);
      
      if (editingOrderDetail) {
        setOrderDetailForm({
          profile: editingOrderDetail.profile || '',
          item: editingOrderDetail.item || '',
          containers: editingOrderDetail.containers || '',
          type: editingOrderDetail.type || '',
          containerSize: editingOrderDetail.containerSize || '',
          quantity: editingOrderDetail.quantity || '',
          shippingUom: editingOrderDetail.shippingUom || '',
          billingUom: editingOrderDetail.billingUom || '',
          serviceAddress: editingOrderDetail.serviceAddress || '',
          program: editingOrderDetail.program || 'Rx',
          unitPrice: editingOrderDetail.unitPrice || ''
        });
      } else {
        setOrderDetailForm({
          profile: '',
          item: '',
          containers: '',
          type: '',
          containerSize: '',
          quantity: '',
          shippingUom: '',
          billingUom: '',
          serviceAddress: '',
          program: 'Rx',
          unitPrice: ''
        });
      }
    }
  }, [open, editingOrderDetail]);

  const handleInputChange = (field: string, value: string) => {
    setOrderDetailForm(prev => ({ ...prev, [field]: value }));
    // Clear validation errors when user starts typing/selecting
    if (validationErrors.length > 0) {
      setValidationErrors([]);
    }
  };

  const validateForm = () => {
    const errors: string[] = [];

    if (!orderDetailForm.profile.trim()) {
      errors.push('Profile is required');
    }
    if (!orderDetailForm.item.trim()) {
      errors.push('Item is required');
    }
    if (!orderDetailForm.containers.trim()) {
      errors.push('Count of Containers is required');
    } else if (isNaN(Number(orderDetailForm.containers)) || Number(orderDetailForm.containers) <= 0) {
      errors.push('Count of Containers must be a positive number');
    }
    if (!orderDetailForm.type.trim()) {
      errors.push('Type of Container is required');
    }
    if (!orderDetailForm.containerSize.trim()) {
      errors.push('Container Size is required');
    }
    if (!orderDetailForm.quantity.trim()) {
      errors.push('Quantity is required');
    } else if (isNaN(Number(orderDetailForm.quantity)) || Number(orderDetailForm.quantity) <= 0) {
      errors.push('Quantity must be a positive number');
    }
    if (!orderDetailForm.shippingUom.trim()) {
      errors.push('Shipping UOM is required');
    }
    if (!orderDetailForm.billingUom.trim()) {
      errors.push('Billing UOM is required');
    }
    if (!orderDetailForm.serviceAddress.trim()) {
      errors.push('Service Address is required');
    }
    if (orderDetailForm.unitPrice.trim() && (isNaN(Number(orderDetailForm.unitPrice)) || Number(orderDetailForm.unitPrice) < 0)) {
      errors.push('Unit Price must be a valid number');
    }

    return errors;
  };

  const handleSave = () => {
    // Validate form before saving
    const errors = validateForm();
    if (errors.length > 0) {
      setValidationErrors(errors);
      toast.error('Please fill in all required fields correctly');
      return;
    }

    // Clear any existing validation errors
    setValidationErrors([]);

    // Calculate line price (quantity * unit price)
    const quantity = parseFloat(orderDetailForm.quantity) || 0;
    const unitPrice = parseFloat(orderDetailForm.unitPrice) || 0;
    const linePrice = (quantity * unitPrice).toFixed(2);

    const orderDetail: Partial<OrderDetailLine> = {
      profile: orderDetailForm.profile,
      item: orderDetailForm.item,
      containers: orderDetailForm.containers,
      type: orderDetailForm.type,
      containerSize: orderDetailForm.containerSize,
      quantity: orderDetailForm.quantity,
      shippingUom: orderDetailForm.shippingUom,
      billingUom: orderDetailForm.billingUom,
      serviceAddress: orderDetailForm.serviceAddress,
      program: orderDetailForm.program,
      unitPrice: orderDetailForm.unitPrice,
      linePrice: linePrice
    };

    // Add ID if editing, otherwise let parent component generate it
    if (editingOrderDetail?.id) {
      orderDetail.id = editingOrderDetail.id;
    }

    onSave(orderDetail);
    onOpenChange(false);
  };

  const availableServiceAddresses = getAvailableServiceAddresses(formData.generator);
  const availableItems = getAvailableItems(orderDetailForm.profile);

  // Check if form is valid for enabling/disabling submit button
  const isFormValid = () => {
    return orderDetailForm.profile.trim() && 
           orderDetailForm.item.trim() && 
           orderDetailForm.containers.trim() && 
           !isNaN(Number(orderDetailForm.containers)) && 
           Number(orderDetailForm.containers) > 0 &&
           orderDetailForm.type.trim() && 
           orderDetailForm.containerSize.trim() && 
           orderDetailForm.quantity.trim() && 
           !isNaN(Number(orderDetailForm.quantity)) && 
           Number(orderDetailForm.quantity) > 0 &&
           orderDetailForm.shippingUom.trim() && 
           orderDetailForm.billingUom.trim() && 
           orderDetailForm.serviceAddress.trim() &&
           (!orderDetailForm.unitPrice.trim() || 
            (!isNaN(Number(orderDetailForm.unitPrice)) && Number(orderDetailForm.unitPrice) >= 0));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl p-0 dialog-wrapper">
        <DialogHeader className="hidden">
          <DialogTitle>
            {editingOrderDetail ? 'Edit Order Detail' : 'Add Order Detail'}
          </DialogTitle>
          <DialogDescription>
            {editingOrderDetail ? 'Modify the details of this order line item.' : 'Add a new order detail line item with container information, profile, and pricing.'}
          </DialogDescription>
        </DialogHeader>
        <div className="popup-header">
          <h3 className="popup-title">
            {editingOrderDetail ? 'Edit Order Detail' : 'Add Order Detail'}
          </h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <div className="p-6 space-y-4">
          {/* Validation Error Alert */}
          {validationErrors.length > 0 && (
            <Alert variant="destructive">
              <AlertDescription>
                <div className="space-y-1">
                  <div className="font-medium">Please correct the following errors:</div>
                  <ul className="list-disc list-inside space-y-0.5">
                    {validationErrors.map((error, index) => (
                      <li key={index} className="text-sm">{error}</li>
                    ))}
                  </ul>
                </div>
              </AlertDescription>
            </Alert>
          )}

          {/* First Row - Profile and Item (moved to top) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="profile" className="text-sm">
                Profile<span className="required-asterisk">*</span>
              </Label>
              <Select 
                value={orderDetailForm.profile} 
                onValueChange={(value) => {
                  handleInputChange('profile', value);
                  handleInputChange('item', ''); // Reset item when profile changes
                }}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select profile" />
                </SelectTrigger>
                <SelectContent>
                  {disposalProfiles.map((profile) => (
                    <SelectItem key={profile.value} value={profile.value}>
                      {profile.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="item" className="text-sm">
                Item<span className="required-asterisk">*</span>
              </Label>
              <Select 
                value={orderDetailForm.item} 
                onValueChange={(value) => handleInputChange('item', value)}
                disabled={!orderDetailForm.profile}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder={orderDetailForm.profile ? "Select item" : "Select profile first"} />
                </SelectTrigger>
                <SelectContent>
                  {availableItems.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="containers" className="text-sm">
                Count of Containers<span className="required-asterisk">*</span>
              </Label>
              <Input
                id="containers"
                value={orderDetailForm.containers}
                onChange={(e) => handleInputChange('containers', e.target.value)}
                placeholder="Enter container count"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="type" className="text-sm">
                Type of Container<span className="required-asterisk">*</span>
              </Label>
              <Select 
                value={orderDetailForm.type} 
                onValueChange={(value) => {
                  handleInputChange('type', value);
                  handleInputChange('containerSize', ''); // Reset container size when type changes
                }}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select container type" />
                </SelectTrigger>
                <SelectContent>
                  {containerTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Container Size and Shipping UOM Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="containerSize" className="text-sm">
                Container Size<span className="required-asterisk">*</span>
              </Label>
              <Select 
                value={orderDetailForm.containerSize} 
                onValueChange={(value) => handleInputChange('containerSize', value)}
                disabled={!orderDetailForm.type}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder={orderDetailForm.type ? "Select container size" : "Select container type first"} />
                </SelectTrigger>
                <SelectContent>
                  {orderDetailForm.type && containerSizeMapping[orderDetailForm.type as keyof typeof containerSizeMapping]?.map((size) => (
                    <SelectItem key={size.value} value={size.value}>
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="shippingUom" className="text-sm">
                Shipping UOM<span className="required-asterisk">*</span>
              </Label>
              <Select value={orderDetailForm.shippingUom} onValueChange={(value) => handleInputChange('shippingUom', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select Shipping UOM" />
                </SelectTrigger>
                <SelectContent>
                  {uomOptions.map((uom) => (
                    <SelectItem key={uom.value} value={uom.value}>
                      {uom.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Third Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="quantity" className="text-sm">
                Quantity<span className="required-asterisk">*</span>
              </Label>
              <Input
                id="quantity"
                type="number"
                step="0.01"
                value={orderDetailForm.quantity}
                onChange={(e) => handleInputChange('quantity', e.target.value)}
                placeholder="Enter quantity"
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="billingUom" className="text-sm">
                Billing UOM<span className="required-asterisk">*</span>
              </Label>
              <Select value={orderDetailForm.billingUom} onValueChange={(value) => handleInputChange('billingUom', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select Billing UOM" />
                </SelectTrigger>
                <SelectContent>
                  {uomOptions.map((uom) => (
                    <SelectItem key={uom.value} value={uom.value}>
                      {uom.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Fourth Row */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="program" className="text-sm">
                Service Type
              </Label>
              <Select value={orderDetailForm.program} onValueChange={(value) => handleInputChange('program', value)}>
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select program" />
                </SelectTrigger>
                <SelectContent>
                  {programOptions.map((program) => (
                    <SelectItem key={program.value} value={program.value}>
                      {program.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="unitPrice" className="text-sm">
                Unit Price
              </Label>
              <Input
                id="unitPrice"
                type="number"
                step="0.01"
                value={orderDetailForm.unitPrice}
                onChange={(e) => handleInputChange('unitPrice', e.target.value)}
                placeholder="0.00"
                className="mt-1"
              />
            </div>
          </div>

          {/* Fifth Row - Service Address (Process Code removed) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="serviceAddress" className="text-sm">Service Address<span className="required-asterisk">*</span></Label>
              <Select 
                value={orderDetailForm.serviceAddress} 
                onValueChange={(value) => handleInputChange('serviceAddress', value)}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select service address" />
                </SelectTrigger>
                <SelectContent>
                  {availableServiceAddresses.map((addr) => (
                    <SelectItem key={addr.value} value={addr.value}>
                      {addr.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div></div> {/* Empty div to maintain grid layout */}
          </div>

          {/* Buttons */}
          <div className="popup-button-container">
            <button className="popup-button-outline" onClick={() => onOpenChange(false)}>
              <span>Cancel</span>
            </button>
            <button 
              className={`popup-button-filled ${!isFormValid() ? 'opacity-50 cursor-not-allowed' : ''}`}
              onClick={handleSave}
              disabled={!isFormValid()}
            >
              <span>{editingOrderDetail ? 'Update' : 'Add'} Order Detail</span>
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}