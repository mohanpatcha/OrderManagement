import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { Checkbox } from "../ui/checkbox";
import { X } from "lucide-react";
import { ServiceRequest } from "../../types";
import { TRANSPORTERS, SERVICE_REQUEST_TYPES } from "../../constants/transporters";

interface EditServiceRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  serviceRequest: ServiceRequest | null;
  onSave: (updatedServiceRequest: Partial<ServiceRequest>) => void;
}

export function EditServiceRequestDialog({
  open,
  onOpenChange,
  serviceRequest,
  onSave
}: EditServiceRequestDialogProps) {
  const [requestedServiceDate, setRequestedServiceDate] = useState('');
  const [technicianNotes, setTechnicianNotes] = useState('');
  const [status, setStatus] = useState<ServiceRequest['status']>('New');
  const [equipment, setEquipment] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [serviceWindow, setServiceWindow] = useState('');
  const [impactType, setImpactType] = useState('');
  const [storeNumber, setStoreNumber] = useState('');
  const [serviceRequestType, setServiceRequestType] = useState('');
  const [transporter, setTransporter] = useState('');
  const [transporterSearchTerm, setTransporterSearchTerm] = useState('');
  const [escalated, setEscalated] = useState(false);

  useEffect(() => {
    if (serviceRequest) {
      setRequestedServiceDate(serviceRequest.requestedServiceDate || '');
      setTechnicianNotes(serviceRequest.technicianNotes || '');
      setStatus(serviceRequest.status);
      setEquipment(serviceRequest.equipment || '');
      setSpecialInstructions(serviceRequest.specialInstructions || '');
      setServiceWindow(serviceRequest.serviceWindow || '');
      setImpactType(serviceRequest.impactType || '');
      setStoreNumber(serviceRequest.storeNumber || '');
      setServiceRequestType(serviceRequest.serviceRequestType || '');
      setTransporter(serviceRequest.transporter || '');
      setTransporterSearchTerm(serviceRequest.transporter || '');
      setEscalated(serviceRequest.escalated || false);
    } else {
      // Reset form when no service request is selected
      setRequestedServiceDate('');
      setTechnicianNotes('');
      setStatus('New');
      setEquipment('');
      setSpecialInstructions('');
      setServiceWindow('');
      setImpactType('');
      setStoreNumber('');
      setServiceRequestType('');
      setTransporter('');
      setTransporterSearchTerm('');
      setEscalated(false);
    }
  }, [serviceRequest]);

  const handleSave = () => {
    if (!requestedServiceDate || !requestedServiceDate.trim()) {
      return;
    }

    // Validate transporter requirement for Broker type
    if (serviceRequestType === 'Broker' && !transporter) {
      return;
    }

    onSave({
      requestedServiceDate,
      technicianNotes,
      status,
      equipment,
      specialInstructions,
      serviceWindow,
      impactType,
      storeNumber,
      serviceRequestType: serviceRequestType as 'FTL' | 'LTL' | 'Broker',
      transporter,
      escalated
    });
  };

  const handleClose = () => {
    onOpenChange(false);
  };

  if (!serviceRequest) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-wrapper max-w-md p-0">
        {/* Green Header */}
        <div className="popup-header">
          <DialogHeader>
            <DialogTitle className="popup-title">
              Edit Service Request - {serviceRequest.id}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Edit service request details including date, status, and technician notes
            </DialogDescription>
          </DialogHeader>
          <button 
            onClick={handleClose}
            className="popup-close-button"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="serviceRequestId">Service Request ID</Label>
              <Input
                id="serviceRequestId"
                value={serviceRequest.id}
                disabled
                className="bg-gray-100"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="status">Status</Label>
              <Select value={status} onValueChange={(value) => setStatus(value as ServiceRequest['status'])}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem key="new" value="New">New</SelectItem>
                  <SelectItem key="submitted" value="Submitted">Submitted</SelectItem>
                  <SelectItem key="pending" value="Pending">Pending</SelectItem>
                  <SelectItem key="approved" value="Approved">Approved</SelectItem>
                  <SelectItem key="completed" value="Completed">Completed</SelectItem>
                  <SelectItem key="cancelled" value="Cancelled">Cancelled</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Escalated - Editable for scheduling team */}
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
            {/* Equipment - Read only for customer service, editable for scheduling */}
            <div className="space-y-2">
              <Label htmlFor="equipment" className="text-sm">
                Equipment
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

            {/* Impact Type - Read only for customer service, editable for scheduling */}
            <div className="space-y-2">
              <Label htmlFor="impactType" className="text-sm">
                Impact/Non-Impact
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

          {/* Service Window - Editable for scheduling team */}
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

          {/* Store Number - Read only */}
          <div className="space-y-2">
            <Label htmlFor="storeNumber" className="text-sm">
              Store Number
            </Label>
            <Input
              id="storeNumber"
              type="text"
              value={storeNumber}
              readOnly
              className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
            />
          </div>

          {/* Service Request Type - Read only */}
          <div className="space-y-2">
            <Label htmlFor="serviceRequestType" className="text-sm">
              Service Request Type
            </Label>
            <Input
              id="serviceRequestType"
              type="text"
              value={serviceRequestType}
              readOnly
              className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
            />
          </div>

          {/* Transporter - Editable for scheduling team */}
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
          </div>

          {/* Requested Service Date - Editable for scheduling team */}
          <div className="space-y-2">
            <Label htmlFor="requestedServiceDate">Requested Service Date <span className="required-asterisk">*</span></Label>
            <Input
              id="requestedServiceDate"
              type="date"
              value={requestedServiceDate}
              onChange={(e) => setRequestedServiceDate(e.target.value)}
              required
            />
          </div>

          {/* Special Instructions - Editable for scheduling team */}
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

          {/* Technician Notes - Editable for scheduling team */}
          <div className="space-y-2">
            <Label htmlFor="technicianNotes">Technician Notes</Label>
            <Textarea
              id="technicianNotes"
              value={technicianNotes}
              onChange={(e) => setTechnicianNotes(e.target.value)}
              placeholder="Enter any special instructions or notes for the technician..."
              rows={4}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
            <div>
              <strong>Created By:</strong> {serviceRequest.createdBy}
            </div>
            <div>
              <strong>Created Date:</strong> {new Date(serviceRequest.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="popup-button-container">
          <button 
            onClick={handleClose}
            className="popup-button-outline"
          >
            <span>Cancel</span>
          </button>
          <button 
            onClick={handleSave}
            className="popup-button-filled"
            disabled={!requestedServiceDate || !requestedServiceDate.trim() || (serviceRequestType === 'Broker' && !transporter)}
          >
            <span>Save Changes</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}