import React, { useState } from 'react';
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";
import { Alert, AlertDescription } from "../ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Separator } from "../ui/separator";
import { AlertTriangle, Shield, Clock } from "lucide-react";
import { AuditEntry } from "../../types";
import svgPaths from "../../imports/svg-6ao0wyvzck";

interface CustomerAttributeOverrideDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  attributeName: string;
  currentValue: boolean;
  newValue: boolean;
  onConfirm: (reason: string) => void;
  auditHistory?: AuditEntry[];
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

export function CustomerAttributeOverrideDialog({
  open,
  onOpenChange,
  attributeName,
  currentValue,
  newValue,
  onConfirm,
  auditHistory
}: CustomerAttributeOverrideDialogProps) {
  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleConfirm = async () => {
    if (!reason.trim()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onConfirm(reason.trim());
      setReason('');
      onOpenChange(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatAttributeName = (name: string) => {
    switch (name) {
      case 'minimumExempt':
        return 'Minimum Exempt';
      case 'feeExempt':
        return 'Fee Exempt';
      default:
        return name;
    }
  };

  const formatValue = (value: boolean) => value ? 'Yes' : 'No';

  const attributeHistory = (auditHistory || []).filter(entry => entry.field === attributeName);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[80vh] p-0 dialog-wrapper">
        <div className="popup-header">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-white" />
            <h3 className="popup-title">Override Customer Attribute</h3>
          </div>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>
        
        <DialogHeader className="hidden">
          <DialogTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Override Customer Attribute
          </DialogTitle>
          <DialogDescription>
            Override a customer attribute with proper reason and audit trail logging.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4 px-6 max-h-[60vh] overflow-y-auto">
          <p className="text-sm text-gray-600 mb-4">
            You are about to override a customer attribute. This action will be logged in the audit trail.
          </p>
          
          {/* Override Details */}
          <Alert className="border-orange-200 bg-orange-50">
            <AlertTriangle className="h-4 w-4 text-orange-600" />
            <AlertDescription className="text-orange-800">
              <div className="space-y-2">
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <Label className="text-xs text-orange-600 uppercase tracking-wide">Attribute</Label>
                    <p className="font-medium">{formatAttributeName(attributeName)}</p>
                  </div>
                  <div>
                    <Label className="text-xs text-orange-600 uppercase tracking-wide">Current Value</Label>
                    <p className="font-medium">
                      <Badge variant={currentValue ? 'default' : 'secondary'}>
                        {formatValue(currentValue)}
                      </Badge>
                    </p>
                  </div>
                  <div>
                    <Label className="text-xs text-orange-600 uppercase tracking-wide">New Value</Label>
                    <p className="font-medium">
                      <Badge variant={newValue ? 'default' : 'secondary'}>
                        {formatValue(newValue)}
                      </Badge>
                    </p>
                  </div>
                </div>
              </div>
            </AlertDescription>
          </Alert>

          {/* Reason Input */}
          <div>
            <Label htmlFor="override-reason">
              Override Reason <span className="text-red-500">*</span>
            </Label>
            <Textarea
              id="override-reason"
              placeholder="Please provide a detailed reason for this override..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
              className="mt-1"
            />
            <p className="text-xs text-gray-500 mt-1">
              This reason will be recorded in the audit trail.
            </p>
          </div>

          {/* Audit History */}
          {attributeHistory.length > 0 && (
            <>
              <Separator />
              <div>
                <h4 className="font-medium mb-3 flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  Recent Changes to {formatAttributeName(attributeName)}
                </h4>
                <div className="space-y-3 max-h-48 overflow-y-auto">
                  {attributeHistory.slice(0, 5).map((entry) => (
                    <div key={entry.id} className="border border-gray-200 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="text-xs">
                            {formatValue(entry.oldValue === 'true')} → {formatValue(entry.newValue === 'true')}
                          </Badge>
                          <span className="text-sm font-medium">{entry.changedBy}</span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {new Date(entry.changedAt).toLocaleString()}
                        </span>
                      </div>
                      {entry.reason && (
                        <p className="text-sm text-gray-600 italic">"{entry.reason}"</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Permissions Notice */}
          <Alert>
            <Shield className="h-4 w-4" />
            <AlertDescription>
              You have the necessary permissions to override this customer attribute. 
              All changes are tracked and auditable.
            </AlertDescription>
          </Alert>
        </div>

        <div className="popup-button-container">
          <button 
            className="popup-button-outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            <span>Cancel</span>
          </button>
          <button 
            className="popup-button-filled bg-orange-600 hover:bg-orange-700"
            onClick={handleConfirm}
            disabled={!reason.trim() || isSubmitting}
            style={{ backgroundColor: isSubmitting ? '#9ca3af' : '#ea580c' }}
          >
            <span>{isSubmitting ? 'Confirming...' : 'Confirm Override'}</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}