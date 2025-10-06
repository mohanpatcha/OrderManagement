import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "../ui/dialog";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { X } from "lucide-react";

interface OrderTrackingFilters {
  workorderNumber: string;
  creationDateFrom: string;
  creationDateTo: string;
  job: string;
  customer: string;
  includeInactive: boolean;
  facilities: string[];
  readyToBill: string;
  csr: string;
  salesRep: string;
  generator: string;
  profileNumber: string;
}

interface MoreFiltersDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  filters: OrderTrackingFilters;
  onFiltersChange: (filters: OrderTrackingFilters) => void;
  onApplyFilters: () => void;
  onClearAllFilters?: () => void;
}

// Sample data for dropdowns
const sampleCSRs = [
  'Sarah Wilson',
  'David Brown', 
  'Lisa Garcia',
  'Mike Johnson',
  'Jennifer Smith',
  'Robert Davis'
];

const sampleSalesReps = [
  'John Smith',
  'Jane Doe',
  'Mike Johnson',
  'Sarah Connor',
  'Tom Wilson',
  'Lisa Anderson'
];

const sampleGenerators = [
  'ABC Manufacturing - Main',
  'XYZ Corp - Plant A',
  'Tech Solutions - HQ',
  'Green Energy - Station 1'
];

export function MoreFiltersDialog({
  open,
  onOpenChange,
  filters,
  onFiltersChange,
  onApplyFilters,
  onClearAllFilters
}: MoreFiltersDialogProps) {
  const [localFilters, setLocalFilters] = useState<OrderTrackingFilters>(filters);

  // Update local filters when dialog opens
  React.useEffect(() => {
    if (open) {
      setLocalFilters(filters);
    }
  }, [open, filters]);

  const handleFilterChange = (key: keyof OrderTrackingFilters, value: any) => {
    setLocalFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleCancel = () => {
    setLocalFilters(filters); // Reset to original filters
    onOpenChange(false);
  };

  const handleApply = () => {
    onFiltersChange(localFilters);
    onApplyFilters();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-wrapper max-w-[600px] p-0">
        {/* Header */}
        <div className="popup-header">
          <DialogTitle className="popup-title">Additional Filters</DialogTitle>
          <DialogDescription className="sr-only">
            Configure additional filters for order tracking
          </DialogDescription>
          <button 
            className="popup-close-button"
            onClick={handleCancel}
            type="button"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-auto w-full p-6">
          <div className="space-y-4">
            {/* First Row */}
            <div className="flex flex-wrap gap-4 items-end">
              {/* Ready to Bill */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Ready to Bill</Label>
                <Select value={localFilters.readyToBill} onValueChange={(value) => handleFilterChange('readyToBill', value)}>
                  <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                    <SelectValue placeholder="All" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All</SelectItem>
                    <SelectItem value="yes">Yes</SelectItem>
                    <SelectItem value="no">No</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Customer Service Rep */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Customer Service Rep</Label>
                <Select value={localFilters.csr} onValueChange={(value) => handleFilterChange('csr', value)}>
                  <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                    <SelectValue placeholder="All CSRs" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All CSRs</SelectItem>
                    {sampleCSRs.map(csr => (
                      <SelectItem key={csr} value={csr}>{csr}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Second Row */}
            <div className="flex flex-wrap gap-4 items-end">
              {/* Sales Rep */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Sales Rep</Label>
                <Select value={localFilters.salesRep} onValueChange={(value) => handleFilterChange('salesRep', value)}>
                  <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                    <SelectValue placeholder="All Sales Reps" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sales Reps</SelectItem>
                    {sampleSalesReps.map(rep => (
                      <SelectItem key={rep} value={rep}>{rep}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Generator */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Generator</Label>
                <Select value={localFilters.generator} onValueChange={(value) => handleFilterChange('generator', value)}>
                  <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                    <SelectValue placeholder="All Generators" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Generators</SelectItem>
                    {sampleGenerators.map(generator => (
                      <SelectItem key={generator} value={generator}>{generator}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Third Row */}
            <div className="flex flex-wrap gap-4 items-end">
              {/* Profile # */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Profile #</Label>
                <Input
                  placeholder="Enter profile number"
                  value={localFilters.profileNumber}
                  onChange={(e) => handleFilterChange('profileNumber', e.target.value)}
                  className="h-10 rounded-[6px] border-[#bdc3c7]"
                />
              </div>
            </div>


          </div>
        </div>

        {/* Footer with buttons */}
        <div className="popup-button-container">
          <Button
            variant="outline"
            onClick={handleCancel}
            className="popup-button-outline"
          >
            <span>Cancel</span>
          </Button>
          <Button
            onClick={handleApply}
            className="popup-button-filled"
          >
            <span>Apply Filters</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}