import React from 'react';
import { Button } from "../ui/button";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Alert, AlertDescription } from "../ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Info } from "lucide-react";
import { getAvailableServiceAddresses } from "../../utils/orders";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface ServiceAddressDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedOrderLines: string[];
  bulkServiceAddress: string;
  setBulkServiceAddress: (value: string) => void;
  onAssign: () => void;
  generator: string;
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

export function ServiceAddressDialog({
  open,
  onOpenChange,
  selectedOrderLines,
  bulkServiceAddress,
  setBulkServiceAddress,
  onAssign,
  generator
}: ServiceAddressDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 dialog-wrapper">
        <div className="popup-header">
          <h3 className="popup-title">Assign Service Address</h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <DialogHeader className="hidden">
          <DialogTitle>Assign Service Address</DialogTitle>
          <DialogDescription>
            Assign a service address to selected order lines.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4 px-6">
          <p className="text-sm text-gray-600 mb-4">
            Assign a service address to selected order lines.
          </p>
          
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              {selectedOrderLines.length} order line(s) selected for service address assignment.
            </AlertDescription>
          </Alert>

          <div>
            <Label htmlFor="bulk-service-address">Service Address</Label>
            <Select 
              value={bulkServiceAddress} 
              onValueChange={setBulkServiceAddress}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select service address" />
              </SelectTrigger>
              <SelectContent>
                {getAvailableServiceAddresses(generator).map((address) => (
                  <SelectItem key={address.value} value={address.value}>
                    {address.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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
            onClick={onAssign}
          >
            <span>Assign Address</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}