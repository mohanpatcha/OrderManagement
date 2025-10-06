import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "../ui/dialog";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { X } from "lucide-react";
import { ServiceRequest } from "../../types";

interface ViewServiceRequestDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  serviceRequest: ServiceRequest | null;
}

export function ViewServiceRequestDialog({
  open,
  onOpenChange,
  serviceRequest
}: ViewServiceRequestDialogProps) {
  if (!serviceRequest) return null;

  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-wrapper max-w-md p-0">
        {/* Header with integrated DialogTitle */}
        <div className="popup-header">
          <DialogTitle className="popup-title">View Service Request</DialogTitle>
          <button
            className="popup-close-button"
            onClick={handleClose}
            type="button"
            aria-label="Close dialog"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Visually hidden description for accessibility */}
        <DialogDescription className="sr-only">
          View details of service request {serviceRequest.id}.
        </DialogDescription>

        {/* Content */}
        <div className="px-6 py-4 max-h-[80vh] overflow-y-auto">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {/* Service Request ID - Read Only */}
              <div className="space-y-2">
                <Label htmlFor="serviceRequestId" className="text-sm">
                  Service Request ID
                </Label>
                <Input
                  id="serviceRequestId"
                  type="text"
                  value={serviceRequest.id}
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
                  value={serviceRequest.status}
                  readOnly
                  className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
                />
              </div>
            </div>

            {/* Escalated */}
            <div className="space-y-2">
              <Label className="text-sm">Escalated</Label>
              <div className="flex items-center space-x-2">
                <div className={`w-4 h-4 rounded border ${serviceRequest.escalated ? 'bg-[#64B230] border-[#64B230]' : 'bg-white border-gray-300'}`}>
                  {serviceRequest.escalated && (
                    <svg className="w-3 h-3 text-white ml-0.5 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-700">
                  {serviceRequest.escalated ? 'Priority routing required' : 'Standard routing'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Equipment */}
              <div className="space-y-2">
                <Label htmlFor="equipment" className="text-sm">
                  Equipment
                </Label>
                <Input
                  id="equipment"
                  type="text"
                  value={serviceRequest.equipment || ''}
                  readOnly
                  className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
                />
              </div>

              {/* Impact Type */}
              <div className="space-y-2">
                <Label htmlFor="impactType" className="text-sm">
                  Impact/Non-Impact
                </Label>
                <Input
                  id="impactType"
                  type="text"
                  value={serviceRequest.impactType || ''}
                  readOnly
                  className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
                />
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
                value={serviceRequest.serviceWindow || ''}
                readOnly
                className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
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
                value={serviceRequest.storeNumber || ''}
                readOnly
                className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
              />
            </div>

            {/* Service Request Type */}
            <div className="space-y-2">
              <Label htmlFor="serviceRequestType" className="text-sm">
                Service Request Type
              </Label>
              <Input
                id="serviceRequestType"
                type="text"
                value={serviceRequest.serviceRequestType || ''}
                readOnly
                className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
              />
            </div>

            {/* Transporter */}
            <div className="space-y-2">
              <Label htmlFor="transporter" className="text-sm">
                Transporter
              </Label>
              <Input
                id="transporter"
                type="text"
                value={serviceRequest.transporter || ''}
                readOnly
                className="w-full bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
              />
            </div>

            {/* Special Instructions */}
            <div className="space-y-2">
              <Label htmlFor="specialInstructions" className="text-sm">
                Special Instructions
              </Label>
              <Textarea
                id="specialInstructions"
                value={serviceRequest.specialInstructions || ''}
                readOnly
                className="w-full min-h-[80px] resize-none bg-gray-50 text-gray-700 cursor-not-allowed border-gray-200"
                rows={3}
              />
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="popup-button-container">
          <button
            type="button"
            className="popup-button-filled"
            onClick={handleClose}
          >
            <span>Close</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}