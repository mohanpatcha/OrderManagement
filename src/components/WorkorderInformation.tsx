import React from 'react';
import { Switch } from "./ui/switch";
import { FormData } from "../types";

interface WorkorderInformationProps {
  formData: FormData;
  onOrderTemplateToggle: (checked: boolean) => void;
}

export function WorkorderInformation({ formData, onOrderTemplateToggle }: WorkorderInformationProps) {
  return (
    <div className="relative w-full">
      {/* Main container with green border */}
      <div className="bg-white rounded-[14px] border-l-[3px] border-[#64b230] p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-[14px] font-semibold text-black">Workorder Information</h2>
        </div>

        {/* Top Row of Information */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-6 mb-8">
          {/* Workorder */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              WORKORDER
            </div>
            <div className="text-[12px] font-semibold text-black">
              {formData.workorderNumber}
            </div>
          </div>

          {/* Status Code */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              STATUS CODE
            </div>
            <div className="text-[12px] font-semibold text-black">
              {formData.statusCode}
            </div>
          </div>

          {/* Workorder Date */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              WORKORDER DATE
            </div>
            <div className="text-[12px] font-semibold text-black">
              {new Date(formData.workorderDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              }).toUpperCase()}
            </div>
          </div>

          {/* Customer Sales Channel */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              CUSTOMER SALES CHANNEL
            </div>
            <div className="text-[12px] font-semibold text-black">
              {formData.customerSalesChannel}
            </div>
          </div>

          {/* Payment Terms */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              PAYMENT TERMS
            </div>
            <div className="text-[12px] font-semibold text-black">
              {formData.paymentTerms}
            </div>
          </div>

          {/* Order Template */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              ORDER TEMPLATE?
            </div>
            <div className="flex items-center gap-3">
              <Switch
                checked={formData.orderTemplate}
                onCheckedChange={onOrderTemplateToggle}
              />
              <div className="text-[12px] font-semibold text-black">
                {formData.orderTemplate ? 'YES' : 'NO'}
              </div>
            </div>
          </div>
        </div>

        {/* Separator Line */}
        <div className="w-full h-px bg-gray-400 opacity-50 mb-6"></div>

        {/* Bottom Row of Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Source */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              SOURCE
            </div>
            <div className="text-[12px] font-semibold text-black capitalize">
              {formData.source.method}
            </div>
          </div>

          {/* Created By */}
          <div>
            <div className="text-[12px] font-normal text-black uppercase tracking-wide mb-2">
              CREATED BY
            </div>
            <div className="text-[12px] font-semibold text-black">
              {formData.source.createdBy}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}