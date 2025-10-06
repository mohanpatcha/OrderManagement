import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "../ui/dialog";
import { Badge } from "../ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Button } from "../ui/button";
import { ScrollArea } from "../ui/scroll-area";
import { X, ArrowUpDown } from "lucide-react";

interface HoldHistoryEntry {
  containerId: string;
  manifestTrackingNumber: string;
  line: number;
  holdOnDateTime: string;
  holdOnBy: string;
  holdReason: string;
  designatedFacility: string;
  genResponse: string;
  csrNotes: string;
  plantNotes: string;
  holdOffDateTime?: string;
  holdOffBy?: string;
}

interface SortConfig {
  key: keyof HoldHistoryEntry | '';
  direction: 'asc' | 'desc';
}

interface HoldHistoryDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  workorderId?: string;
}

// Sample hold history data
const sampleHoldHistory: HoldHistoryEntry[] = [
  {
    containerId: 'CNT-HAZ-001',
    manifestTrackingNumber: 'MAN-2024-001-HAZ',
    line: 1,
    holdOnDateTime: '2024-07-25T10:30:00Z',
    holdOnBy: 'Amanda Foster',
    holdReason: 'Permit Pending',
    designatedFacility: 'Clean Earth Indianapolis',
    genResponse: 'Pending regulatory approval',
    csrNotes: 'Customer notified of permit delay',
    plantNotes: 'Equipment ready, awaiting clearance',
    holdOffDateTime: undefined,
    holdOffBy: undefined
  },
  {
    containerId: 'CNT-RX-002',
    manifestTrackingNumber: 'MAN-2024-002-RX',
    line: 2,
    holdOnDateTime: '2024-07-20T14:15:00Z',
    holdOnBy: 'John Smith',
    holdReason: 'Customer Request',
    designatedFacility: 'Clean Earth Baltimore',
    genResponse: 'Facility maintenance scheduled',
    csrNotes: 'Customer requested 3-day delay',
    plantNotes: 'Rescheduled for July 24th',
    holdOffDateTime: '2024-07-24T09:45:00Z',
    holdOffBy: 'Amanda Foster'
  },
  {
    containerId: 'CNT-CSRX-003',
    manifestTrackingNumber: 'MAN-2024-003-CSRX',
    line: 1,
    holdOnDateTime: '2024-07-17T16:20:00Z',
    holdOnBy: 'Robert Lee',
    holdReason: 'Regulatory Review',
    designatedFacility: 'Clean Earth Phoenix',
    genResponse: 'Special treatment requirements under review',
    csrNotes: 'EPA review in progress',
    plantNotes: 'Segregated waste awaiting approval',
    holdOffDateTime: undefined,
    holdOffBy: undefined
  },
  {
    containerId: 'CNT-HDDS-004',
    manifestTrackingNumber: 'MAN-2024-004-HDDS',
    line: 3,
    holdOnDateTime: '2024-07-15T08:00:00Z',
    holdOnBy: 'David Wilson',
    holdReason: 'Equipment Failure',
    designatedFacility: 'Clean Earth Detroit',
    genResponse: 'Primary treatment unit malfunction',
    csrNotes: 'Replacement parts ordered',
    plantNotes: 'Alternative treatment option evaluated',
    holdOffDateTime: '2024-07-18T17:30:00Z',
    holdOffBy: 'John Smith'
  },
  {
    containerId: 'CNT-FUEL-005',
    manifestTrackingNumber: 'MAN-2024-005-FUEL',
    line: 1,
    holdOnDateTime: '2024-07-12T13:45:00Z',
    holdOnBy: 'Karen Martinez',
    holdReason: 'Safety Inspection',
    designatedFacility: 'Clean Earth Houston',
    genResponse: 'Safety inspection required',
    csrNotes: 'OSHA inspection scheduled',
    plantNotes: 'Safety protocols updated',
    holdOffDateTime: '2024-07-15T11:20:00Z',
    holdOffBy: 'Robert Lee'
  },
  {
    containerId: 'CNT-PHARM-006',
    manifestTrackingNumber: 'MAN-2024-006-PHARM',
    line: 2,
    holdOnDateTime: '2024-07-10T09:15:00Z',
    holdOnBy: 'Michael Brown',
    holdReason: 'DEA Clearance',
    designatedFacility: 'Clean Earth Tampa',
    genResponse: 'DEA authorization pending',
    csrNotes: 'Controlled substances verification',
    plantNotes: 'Secure storage maintained',
    holdOffDateTime: undefined,
    holdOffBy: undefined
  },
  {
    containerId: 'CNT-HAZ-007',
    manifestTrackingNumber: 'MAN-2024-007-HAZ',
    line: 1,
    holdOnDateTime: '2024-07-08T15:30:00Z',
    holdOnBy: 'Sarah Thompson',
    holdReason: 'Lab Analysis',
    designatedFacility: 'Clean Earth Atlanta',
    genResponse: 'Chemical analysis in progress',
    csrNotes: 'Awaiting lab results',
    plantNotes: 'Sample sent for testing',
    holdOffDateTime: '2024-07-11T14:00:00Z',
    holdOffBy: 'David Wilson'
  },
  {
    containerId: 'CNT-RX-008',
    manifestTrackingNumber: 'MAN-2024-008-RX',
    line: 4,
    holdOnDateTime: '2024-07-05T11:00:00Z',
    holdOnBy: 'Lisa Johnson',
    holdReason: 'Documentation Error',
    designatedFacility: 'Clean Earth Chicago',
    genResponse: 'Manifest correction needed',
    csrNotes: 'Generator contacted for correction',
    plantNotes: 'Holding pending paperwork',
    holdOffDateTime: '2024-07-07T16:45:00Z',
    holdOffBy: 'Karen Martinez'
  }
];

export function HoldHistoryDialog({ open, onOpenChange, workorderId = 'WO-2024-NEW' }: HoldHistoryDialogProps) {
  const [sortConfig, setSortConfig] = useState<SortConfig>({ key: '', direction: 'asc' });
  
  // For demo purposes, show all sample data regardless of workorderId
  const holdHistory = sampleHoldHistory;

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleSort = (key: keyof HoldHistoryEntry) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedHoldHistory = React.useMemo(() => {
    if (!sortConfig.key) return holdHistory;

    return [...holdHistory].sort((a, b) => {
      const aValue = a[sortConfig.key as keyof HoldHistoryEntry];
      const bValue = b[sortConfig.key as keyof HoldHistoryEntry];

      if (aValue === undefined || aValue === null) return 1;
      if (bValue === undefined || bValue === null) return -1;

      if (typeof aValue === 'string' && typeof bValue === 'string') {
        return sortConfig.direction === 'asc' 
          ? aValue.localeCompare(bValue)
          : bValue.localeCompare(aValue);
      }

      if (typeof aValue === 'number' && typeof bValue === 'number') {
        return sortConfig.direction === 'asc' ? aValue - bValue : bValue - aValue;
      }

      return 0;
    });
  }, [holdHistory, sortConfig]);

  const getSortIcon = (key: keyof HoldHistoryEntry) => {
    if (sortConfig.key !== key) {
      return <ArrowUpDown className="h-4 w-4 ml-1 text-gray-400" />;
    }
    return <ArrowUpDown className={`h-4 w-4 ml-1 ${sortConfig.direction === 'asc' ? 'text-blue-600' : 'text-blue-600 rotate-180'}`} />;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="dialog-wrapper hold-history-dialog p-0">
        <DialogHeader className="hidden">
          <DialogTitle className="sr-only">Hold History - {workorderId}</DialogTitle>
          <DialogDescription className="sr-only">
            View the complete history of hold actions for this workorder
          </DialogDescription>
        </DialogHeader>
        
        {/* Green Header */}
        <div className="popup-header">
          <h3 className="popup-title">Hold History - {workorderId}</h3>
          <Button 
            onClick={() => onOpenChange(false)}
            className="popup-close-button"
            variant="ghost"
            size="sm"
          >
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Content */}
        <div className="px-6 py-4 hold-history-content">
          {sortedHoldHistory.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>No hold history found for this workorder.</p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-600">
                  Showing {sortedHoldHistory.length} hold {sortedHoldHistory.length === 1 ? 'entry' : 'entries'}
                </p>
                <div className="text-xs text-gray-500">
                  Click column headers to sort • Use horizontal scroll bar below to view all fields →
                </div>
              </div>

              {/* Scrollable Table with horizontal scroll only */}
              <div className="overflow-x-auto border rounded-lg">
                <div className="min-w-[1800px]">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead className="min-w-[140px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('containerId')}
                          >
                            Container ID
                            {getSortIcon('containerId')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[180px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('manifestTrackingNumber')}
                          >
                            Manifest Tracking Number
                            {getSortIcon('manifestTrackingNumber')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[80px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('line')}
                          >
                            Line
                            {getSortIcon('line')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[150px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('holdOnDateTime')}
                          >
                            Hold On Date/Time
                            {getSortIcon('holdOnDateTime')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[130px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('holdOnBy')}
                          >
                            Hold On By
                            {getSortIcon('holdOnBy')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[140px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('holdReason')}
                          >
                            Hold Reason
                            {getSortIcon('holdReason')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[160px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('designatedFacility')}
                          >
                            Designated Facility
                            {getSortIcon('designatedFacility')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[150px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('genResponse')}
                          >
                            Gen Response
                            {getSortIcon('genResponse')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[150px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('csrNotes')}
                          >
                            CSR Notes
                            {getSortIcon('csrNotes')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[150px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('plantNotes')}
                          >
                            Plant Notes
                            {getSortIcon('plantNotes')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[150px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('holdOffDateTime')}
                          >
                            Hold Off Date/Time
                            {getSortIcon('holdOffDateTime')}
                          </Button>
                        </TableHead>
                        <TableHead className="min-w-[130px]">
                          <Button
                            variant="ghost"
                            className="h-auto p-0 font-medium hover:bg-transparent flex items-center"
                            onClick={() => handleSort('holdOffBy')}
                          >
                            Hold Off By
                            {getSortIcon('holdOffBy')}
                          </Button>
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {sortedHoldHistory.map((entry, index) => (
                        <TableRow key={`${entry.containerId}-${index}`}>
                          <TableCell className="font-mono text-sm">{entry.containerId}</TableCell>
                          <TableCell className="font-mono text-sm">{entry.manifestTrackingNumber}</TableCell>
                          <TableCell className="text-center">{entry.line}</TableCell>
                          <TableCell className="text-sm">{formatDateTime(entry.holdOnDateTime)}</TableCell>
                          <TableCell className="text-sm">{entry.holdOnBy}</TableCell>
                          <TableCell className="text-sm">
                            <Badge 
                              variant="outline"
                              className="bg-yellow-50 text-yellow-800 border-yellow-200"
                            >
                              {entry.holdReason}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-sm">{entry.designatedFacility}</TableCell>
                          <TableCell className="text-sm max-w-[150px]">
                            <div className="line-clamp-2" title={entry.genResponse}>
                              {entry.genResponse}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm max-w-[150px]">
                            <div className="line-clamp-2" title={entry.csrNotes}>
                              {entry.csrNotes}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm max-w-[150px]">
                            <div className="line-clamp-2" title={entry.plantNotes}>
                              {entry.plantNotes}
                            </div>
                          </TableCell>
                          <TableCell className="text-sm">
                            {entry.holdOffDateTime ? (
                              <div className="flex flex-col gap-1">
                                <Badge 
                                  variant="secondary" 
                                  className="bg-green-100 text-green-800 w-fit"
                                >
                                  Released
                                </Badge>
                                <div className="text-xs">{formatDateTime(entry.holdOffDateTime)}</div>
                              </div>
                            ) : (
                              <Badge 
                                variant="destructive" 
                                className="bg-red-100 text-red-800"
                              >
                                Active Hold
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-sm">{entry.holdOffBy || '-'}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Buttons */}
        <div className="popup-button-container">
          <button 
            onClick={() => onOpenChange(false)}
            className="popup-button-filled"
          >
            <span>Close</span>
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}