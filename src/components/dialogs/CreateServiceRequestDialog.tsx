import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { X } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { TRANSPORTERS, SERVICE_REQUEST_TYPES } from "../../constants/transporters";

interface CreateServiceRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onCreateServiceRequest?: (data: {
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
  }) => void;
}

export function CreateServiceRequestDialog({
  open,
  onOpenChange,
  onCreateServiceRequest
}: CreateServiceRequestDialogProps) {
  // Generate Service Request ID
  const [serviceRequestId] = useState(`SR-${Date.now()}`);
  const [escalated, setEscalated] = useState(false);
  const [status] = useState('New'); // Read-only, always starts as 'New'
  const [equipment, setEquipment] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [serviceWindow, setServiceWindow] = useState('');
  const [impactType, setImpactType] = useState('');
  const [storeNumber, setStoreNumber] = useState('');
  const [serviceRequestType, setServiceRequestType] = useState('');
  const [transporter, setTransporter] = useState('');
  const [transporterSearchTerm, setTransporterSearchTerm] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!equipment) {
      toast.error("Please select equipment type");
      return;
    }

    if (!impactType) {
      toast.error("Please select impact type");
      return;
    }

    if (!serviceRequestType) {
      toast.error("Please select service request type");
      return;
    }

    // Validate transporter requirement for Broker type
    if (serviceRequestType === 'Broker' && !transporter) {
      toast.error("Transporter is required for Broker service request type");
      return;
    }

    // Create the service request
    const serviceRequestData = {
      serviceRequestId,
      escalated,
      status,
      equipment,
      specialInstructions,
      serviceWindow,
      impactType,
      storeNumber,
      serviceRequestType,
      transporter
    };

    if (onCreateServiceRequest) {
      onCreateServiceRequest(serviceRequestData);
    }

    // Show success message
    toast.success(`Service request ${serviceRequestId} created successfully!`);

    // Reset form and close dialog
    resetForm();
    onOpenChange(false);
  };

  const resetForm = () => {
    setEscalated(false);
    setEquipment('');
    setSpecialInstructions('');
    setServiceWindow('');
    setImpactType('');
    setStoreNumber('');
    setServiceRequestType('');
    setTransporter('');
    setTransporterSearchTerm('');
  };

  const handleCancel = () => {
    // Reset form and close dialog
    resetForm();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-wrapper max-w-md p-0">
        {/* Header with integrated DialogTitle */}
        <div className="popup-header">
          <DialogTitle className="popup-title">Create Service Request</DialogTitle>
          <button
            className="popup-close-button"
            onClick={handleCancel}
            type="button"
            aria-label="Close dialog"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Visually hidden description for accessibility */}
        <DialogDescription className="sr-only">
          Create a new service request by providing the requested service date and any technician notes.
        </DialogDescription>

        {/* Content */}
        <div className="px-6 py-4 max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Service Request ID - Read Only */}
              <div className="space-y-2">
                <Label htmlFor="serviceRequestId" className="text-sm">
                  Service Request ID
                </Label>
                <Input
                  id="serviceRequestId"
                  type="text"
                  value={serviceRequestId}
                  readOnly
                  className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
                />
              </div>

              {/* Status - Read Only */}
              <div className="space-y-2">
                <Label htmlFor="status" className="text-sm">
                  Status
                </Label>
                <Input
                  id="status"
                  type="text"
                  value={status}
                  readOnly
                  className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
                />
              </div>
            </div>

            {/* Service Request Type */}
            <div className="space-y-2">
              <Label htmlFor="serviceRequestType" className="text-sm">
                Service Request Type <span className="required-asterisk">*</span>
              </Label>
              <Select value={serviceRequestType} onValueChange={setServiceRequestType}>
                <SelectTrigger>
                  <SelectValue placeholder="Select service request type" />
                </SelectTrigger>
                <SelectContent>
                  {SERVICE_REQUEST_TYPES.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Transporter */}
            <div className="space-y-2">
              <Label htmlFor="transporter" className="text-sm">
                Transporter {serviceRequestType === 'Broker' && <span className="required-asterisk">*</span>}
              </Label>
              <div className="relative">
                <Input
                  id="transporterSearch"
                  type="text"
                  placeholder="Search transporters..."
                  value={transporterSearchTerm}
                  onChange={(e) => setTransporterSearchTerm(e.target.value)}
                  className="w-full"
                />
                {transporterSearchTerm && (
                  <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg max-h-40 overflow-y-auto">
                    {TRANSPORTERS
                      .filter(t => 
                        t.label.toLowerCase().includes(transporterSearchTerm.toLowerCase())
                      )
                      .slice(0, 10)
                      .map((transporterOption) => (
                        <div
                          key={transporterOption.id}
                          className="px-3 py-2 cursor-pointer hover:bg-gray-100 text-sm"
                          onClick={() => {
                            setTransporter(transporterOption.label);
                            setTransporterSearchTerm(transporterOption.label);
                          }}
                        >
                          {transporterOption.label}
                        </div>
                      ))
                    }
                    {TRANSPORTERS.filter(t => 
                      t.label.toLowerCase().includes(transporterSearchTerm.toLowerCase())
                    ).length === 0 && (
                      <div className="px-3 py-2 text-sm text-gray-500">
                        No transporters found
                      </div>
                    )}
                  </div>
                )}
              </div>
              {transporter && !transporterSearchTerm.includes(transporter) && (
                <div className="text-sm text-gray-600 mt-1">
                  Selected: {transporter}
                </div>
              )}
            </div>

            {/* Escalated */}
            <div className="flex items-center space-x-2">
              <Checkbox
                id="escalated"
                checked={escalated}
                onCheckedChange={(checked) => setEscalated(!!checked)}
              />
              <Label htmlFor="escalated" className="text-sm">
                Escalated (Priority routing required)
              </Label>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Equipment */}
              <div className="space-y-2">
                <Label htmlFor="equipment" className="text-sm">
                  Equipment <span className="required-asterisk">*</span>
                </Label>
                <Select value={equipment} onValueChange={setEquipment}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select equipment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem key="roll-off" value="Roll Off">Roll Off</SelectItem>
                    <SelectItem key="tanker" value="Tanker">Tanker</SelectItem>
                    <SelectItem key="straight-truck" value="Straight Truck">Straight Truck</SelectItem>
                    <SelectItem key="dry-van" value="Dry Van">Dry Van</SelectItem>
                    <SelectItem key="end-dump" value="End Dump">End Dump</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Impact Type */}
              <div className="space-y-2">
                <Label htmlFor="impactType" className="text-sm">
                  Impact/Non-Impact <span className="required-asterisk">*</span>
                </Label>
                <Select value={impactType} onValueChange={setImpactType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select impact type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem key="impact" value="Impact">Impact (affects recurring schedule)</SelectItem>
                    <SelectItem key="non-impact" value="Non Impact">Non Impact (one-time service)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Service Window */}
            <div className="space-y-2">
              <Label htmlFor="serviceWindow" className="text-sm">
                Service Window
              </Label>
              <Input
                id="serviceWindow"
                type="text"
                placeholder="e.g., M-TH 8am-4pm, Fri 8am-Noon"
                value={serviceWindow}
                onChange={(e) => setServiceWindow(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Store Number */}
            <div className="space-y-2">
              <Label htmlFor="storeNumber" className="text-sm">
                Store Number
              </Label>
              <Input
                id="storeNumber"
                type="text"
                placeholder="Enter store number"
                value={storeNumber}
                onChange={(e) => setStoreNumber(e.target.value)}
                className="w-full"
              />
            </div>

            {/* Special Instructions */}
            <div className="space-y-2">
              <Label htmlFor="specialInstructions" className="text-sm">
                Special Instructions
              </Label>
              <Textarea
                id="specialInstructions"
                placeholder="e.g., person to see, floor to arrive at, special notes"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="w-full min-h-[80px] resize-none"
                rows={3}
              />
            </div>


          </form>
        </div>

        {/* Buttons */}
        <div className="popup-button-container">
          <button
            type="button"
            className="popup-button-outline"
            onClick={handleCancel}
          >
            <span>Cancel</span>
          </button>
          <button
            type="submit"
            className="popup-button-filled"
            onClick={handleSubmit}
            disabled={!equipment || !impactType || !serviceRequestType || (serviceRequestType === 'Broker' && !transporter)}
          >
            <span>Add to Order</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}