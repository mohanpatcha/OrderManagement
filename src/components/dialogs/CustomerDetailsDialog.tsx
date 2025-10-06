import React from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Separator } from "../ui/separator";
import { X, Building, FileText, DollarSign, Shield, Percent, User, Phone, Mail, MapPin } from "lucide-react";
import { CustomerAttribute } from "../../types";

interface CustomerDetailsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customerName: string;
  customerAttributes: CustomerAttribute;
}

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

export function CustomerDetailsDialog({ 
  open, 
  onOpenChange, 
  customerName, 
  customerAttributes 
}: CustomerDetailsDialogProps) {
  
  // Generate sample contact information based on customer name
  const getCustomerContactInfo = (name: string) => {
    const companyEmail = name.toLowerCase().replace(/\s+/g, '').replace(/[^a-z]/g, '') + '@company.com';
    const phone = `(${Math.floor(Math.random() * 900) + 100}) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`;
    const address = `${Math.floor(Math.random() * 9000) + 1000} ${['Industrial', 'Business', 'Corporate', 'Main', 'Commerce'][Math.floor(Math.random() * 5)]} ${['Ave', 'St', 'Blvd', 'Dr', 'Way'][Math.floor(Math.random() * 5)]}, ${['Detroit, MI', 'Chicago, IL', 'Houston, TX', 'Atlanta, GA', 'Phoenix, AZ'][Math.floor(Math.random() * 5)]} ${Math.floor(Math.random() * 90000) + 10000}`;
    
    return { companyEmail, phone, address };
  };

  const contactInfo = getCustomerContactInfo(customerName);
  const accountStatus = customerAttributes.feeExempt ? 'Premium' : customerAttributes.minimumExempt ? 'Standard Plus' : 'Standard';
  const riskLevel = customerAttributes.poRequired ? 'Low' : 'Medium';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="!max-w-none w-[95vw] h-auto">
        {/* Hidden DialogHeader for screen readers */}
        <DialogHeader className="sr-only">
          <DialogTitle>Customer Details - {customerName}</DialogTitle>
          <DialogDescription>
            View comprehensive customer information including company details, contact information, billing settings, and compliance status.
          </DialogDescription>
        </DialogHeader>

        {/* Custom Header */}
        <div className="popup-header">
          <h3 className="popup-title">Customer Details - {customerName}</h3>
          <CloseButton onClick={() => onOpenChange(false)} />
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          
          {/* Customer Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Company Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Building className="h-4 w-4" />
                  Company Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">Company Name</div>
                  <div className="text-sm font-medium">{customerName}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">Account Status</div>
                  <Badge 
                    variant={accountStatus === 'Premium' ? 'default' : accountStatus === 'Standard Plus' ? 'secondary' : 'outline'}
                    className={accountStatus === 'Premium' ? 'bg-[#64B230] hover:bg-[#5a9e2a]' : ''}
                  >
                    {accountStatus}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">Risk Level</div>
                  <Badge variant={riskLevel === 'Low' ? 'default' : 'secondary'}>
                    {riskLevel}
                  </Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">Price List</div>
                  <div className="text-sm">{customerAttributes.priceList || 'Standard'}</div>
                </div>
              </CardContent>
            </Card>

            {/* Contact Information */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <User className="h-4 w-4" />
                  Contact Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-3 w-3 text-gray-400" />
                  <div className="text-sm">{contactInfo.companyEmail}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-3 w-3 text-gray-400" />
                  <div className="text-sm">{contactInfo.phone}</div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="h-3 w-3 text-gray-400 mt-0.5" />
                  <div className="text-sm">{contactInfo.address}</div>
                </div>
              </CardContent>
            </Card>

            {/* Account Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <DollarSign className="h-4 w-4" />
                  Account Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">YTD Revenue</div>
                  <div className="text-sm font-medium">${(Math.random() * 500000 + 100000).toLocaleString('en-US', { maximumFractionDigits: 0 })}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">Total Orders</div>
                  <div className="text-sm">{Math.floor(Math.random() * 50) + 10}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium">Last Order</div>
                  <div className="text-sm">{new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}</div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Separator />

          {/* Customer Attributes */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Billing & Payment */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <FileText className="h-4 w-4" />
                  Billing & Payment Settings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-medium mb-1">Minimum Exempt</div>
                    <Badge variant={customerAttributes.minimumExempt ? "default" : "secondary"}>
                      {customerAttributes.minimumExempt ? "Yes" : "No"}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-medium mb-1">Fee Exempt</div>
                    <Badge variant={customerAttributes.feeExempt ? "default" : "secondary"}>
                      {customerAttributes.feeExempt ? "Yes" : "No"}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-medium mb-1">PO Required</div>
                    <Badge variant={customerAttributes.poRequired ? "default" : "secondary"}>
                      {customerAttributes.poRequired ? "Yes" : "No"}
                    </Badge>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-medium mb-1">Tax Status</div>
                    <Badge variant="outline">
                      {customerAttributes.taxExemptionStatus || "Not Set"}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Fee Structure */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <Percent className="h-4 w-4" />
                  Fee Structure
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-medium mb-1">EEI Percentage</div>
                    <div className="text-lg font-semibold text-[#64B230]">
                      {customerAttributes.eeIPercentage || 0}%
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 uppercase font-medium mb-1">EAF Percentage</div>
                    <div className="text-lg font-semibold text-[#64B230]">
                      {customerAttributes.eafPercentage || 0}%
                    </div>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium mb-1">Price List Category</div>
                  <div className="text-sm font-medium">{customerAttributes.priceList || "Standard"}</div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Compliance Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="h-4 w-4" />
                Compliance & Regulatory
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium mb-1">EPA ID</div>
                  <div className="text-sm font-mono">{`EPA${Math.random().toString(36).substr(2, 9).toUpperCase()}`}</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium mb-1">DOT Registration</div>
                  <Badge variant="default" className="bg-[#64B230] hover:bg-[#5a9e2a]">Valid</Badge>
                </div>
                <div>
                  <div className="text-xs text-gray-500 uppercase font-medium mb-1">Insurance Status</div>
                  <Badge variant="default" className="bg-[#64B230] hover:bg-[#5a9e2a]">Current</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Footer */}
        <div className="popup-button-container">
          <button
            className="popup-button-filled"
            onClick={() => onOpenChange(false)}
          >
            <span>Close</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}