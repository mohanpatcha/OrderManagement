import React, { useState, useEffect } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Switch } from "../ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { NewServiceData } from "../../types";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface NewRecurringServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  newServiceData: NewServiceData;
  setNewServiceData: React.Dispatch<React.SetStateAction<NewServiceData>>;
  onSave: () => void;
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

const customerOptions = [
  { value: 'abc-manufacturing', label: 'ABC Manufacturing' },
  { value: 'tech-solutions', label: 'Tech Solutions Inc.' },
  { value: 'green-energy', label: 'Green Energy Co.' },
  { value: 'industrial-corp', label: 'Industrial Corp' },
  { value: 'healthcare-group', label: 'Healthcare Group' }
];

const serviceTypeOptions = [
  { value: 'hazardous-waste', label: 'Hazardous Waste Disposal' },
  { value: 'electronics-recycling', label: 'Electronics Recycling' },
  { value: 'medical-waste', label: 'Medical Waste Disposal' },
  { value: 'industrial-cleaning', label: 'Industrial Cleaning' },
  { value: 'chemical-disposal', label: 'Chemical Disposal' }
];

const frequencyOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'biweekly', label: 'Bi-weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'semi-annual', label: 'Semi-Annual' },
  { value: 'annual', label: 'Annual' }
];

export function NewRecurringServiceDialog({
  open,
  onOpenChange,
  newServiceData,
  setNewServiceData,
  onSave
}: NewRecurringServiceDialogProps) {
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  // Reset form when dialog opens
  useEffect(() => {
    if (open) {
      setNewServiceData({
        customer: '',
        serviceType: '',
        frequency: '',
        startDate: '',
        endDate: '',
        autoGenerate: true
      });
      setErrors({});
    }
  }, [open, setNewServiceData]);

  const handleFieldChange = (field: keyof NewServiceData, value: string | boolean) => {
    setNewServiceData(prev => ({ ...prev, [field]: value }));
    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!newServiceData.customer) {
      newErrors.customer = 'Customer is required';
    }
    if (!newServiceData.serviceType) {
      newErrors.serviceType = 'Service type is required';
    }
    if (!newServiceData.frequency) {
      newErrors.frequency = 'Frequency is required';
    }
    if (!newServiceData.startDate) {
      newErrors.startDate = 'Start date is required';
    }

    // Validate end date is after start date
    if (newServiceData.startDate && newServiceData.endDate) {
      if (new Date(newServiceData.endDate) <= new Date(newServiceData.startDate)) {
        newErrors.endDate = 'End date must be after start date';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (validateForm()) {
      onSave();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 dialog-wrapper">
        <div className="popup-header">
          <h3 className="popup-title">Add Recurring Service</h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <DialogHeader className="hidden">
          <DialogTitle>Add Recurring Service</DialogTitle>
          <DialogDescription>
            Create a new recurring service that will automatically generate work orders based on the specified schedule.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4 px-6">
          <p className="text-sm text-gray-600 mb-4">
            Create a recurring service that will automatically generate work orders based on your specified schedule.
          </p>
          
          {/* Customer Selection */}
          <div>
            <Label htmlFor="customer">Customer *</Label>
            <Select 
              value={newServiceData.customer} 
              onValueChange={(value) => handleFieldChange('customer', value)}
            >
              <SelectTrigger className={errors.customer ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select customer" />
              </SelectTrigger>
              <SelectContent>
                {customerOptions.map((customer) => (
                  <SelectItem key={customer.value} value={customer.value}>
                    {customer.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.customer && (
              <p className="text-xs text-red-500 mt-1">{errors.customer}</p>
            )}
          </div>

          {/* Service Type Selection */}
          <div>
            <Label htmlFor="service-type">Service Type *</Label>
            <Select 
              value={newServiceData.serviceType} 
              onValueChange={(value) => handleFieldChange('serviceType', value)}
            >
              <SelectTrigger className={errors.serviceType ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select service type" />
              </SelectTrigger>
              <SelectContent>
                {serviceTypeOptions.map((service) => (
                  <SelectItem key={service.value} value={service.value}>
                    {service.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.serviceType && (
              <p className="text-xs text-red-500 mt-1">{errors.serviceType}</p>
            )}
          </div>

          {/* Frequency Selection */}
          <div>
            <Label htmlFor="frequency">Frequency *</Label>
            <Select 
              value={newServiceData.frequency} 
              onValueChange={(value) => handleFieldChange('frequency', value)}
            >
              <SelectTrigger className={errors.frequency ? 'border-red-500' : ''}>
                <SelectValue placeholder="Select frequency" />
              </SelectTrigger>
              <SelectContent>
                {frequencyOptions.map((freq) => (
                  <SelectItem key={freq.value} value={freq.value}>
                    {freq.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.frequency && (
              <p className="text-xs text-red-500 mt-1">{errors.frequency}</p>
            )}
          </div>

          {/* Date Range */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="start-date">Start Date *</Label>
              <Input
                id="start-date"
                type="date"
                value={newServiceData.startDate}
                onChange={(e) => handleFieldChange('startDate', e.target.value)}
                className={errors.startDate ? 'border-red-500' : ''}
              />
              {errors.startDate && (
                <p className="text-xs text-red-500 mt-1">{errors.startDate}</p>
              )}
            </div>
            <div>
              <Label htmlFor="end-date">End Date (Optional)</Label>
              <Input
                id="end-date"
                type="date"
                value={newServiceData.endDate}
                onChange={(e) => handleFieldChange('endDate', e.target.value)}
                className={errors.endDate ? 'border-red-500' : ''}
              />
              {errors.endDate && (
                <p className="text-xs text-red-500 mt-1">{errors.endDate}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">Leave blank for indefinite recurring service</p>
            </div>
          </div>

          {/* Auto Generate Toggle */}
          <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
            <div>
              <Label>Auto-Generate Work Orders</Label>
              <p className="text-xs text-gray-500 mt-1">
                Automatically create work orders based on the schedule
              </p>
            </div>
            <Switch 
              checked={newServiceData.autoGenerate}
              onCheckedChange={(checked) => handleFieldChange('autoGenerate', checked)}
            />
          </div>

          {/* Additional Information */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-xs text-blue-800">
              <strong>Note:</strong> Once created, this recurring service will generate work orders automatically 
              based on your selected frequency. You can modify or pause the service at any time from the recurring services list.
            </p>
          </div>
        </div>
        
        <div className="popup-button-container">
          <button 
            className="popup-button-outline"
            onClick={() => onOpenChange(false)}
          >
            <span>Cancel</span>
          </button>
          <button 
            className="popup-button-filled"
            onClick={handleSave}
          >
            <span>Create Service</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}