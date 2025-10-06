import { useState } from 'react';
import { initialDiscrepancies } from '../constants/data';

export function useDiscrepancyManagement() {
  const [discrepancies, setDiscrepancies] = useState(initialDiscrepancies);
  const [selectedDiscrepancy, setSelectedDiscrepancy] = useState<any>(null);
  const [discrepancyDetailsOpen, setDiscrepancyDetailsOpen] = useState(false);

  const handleDiscrepancyUpdate = (discrepancyId: string, updates: Partial<any>) => {
    setDiscrepancies(prev => 
      prev.map(discrepancy => 
        discrepancy.id === discrepancyId ? { ...discrepancy, ...updates } : discrepancy
      )
    );
  };

  const handleDiscrepancyResolve = (discrepancyId: string, resolution: string, addNotification: (notification: any) => void) => {
    setDiscrepancies(prev => 
      prev.map(discrepancy => 
        discrepancy.id === discrepancyId ? { ...discrepancy, status: 'Resolved' } : discrepancy
      )
    );
    
    addNotification({
      type: 'success',
      title: 'Discrepancy Resolved',
      message: `Discrepancy ${discrepancyId} has been resolved`,
      read: false,
      actionUrl: 'discrepancies',
      relatedId: discrepancyId
    });
  };

  const handleDiscrepancyDelete = (discrepancyId: string) => {
    setDiscrepancies(prev => prev.filter(discrepancy => discrepancy.id !== discrepancyId));
  };

  const handleDiscrepancyView = (discrepancy: any) => {
    setSelectedDiscrepancy(discrepancy);
    setDiscrepancyDetailsOpen(true);
  };

  const handleDiscrepancyEdit = (discrepancy: any) => {
    setSelectedDiscrepancy(discrepancy);
    setDiscrepancyDetailsOpen(true);
  };

  return {
    discrepancies,
    setDiscrepancies,
    selectedDiscrepancy,
    setSelectedDiscrepancy,
    discrepancyDetailsOpen,
    setDiscrepancyDetailsOpen,
    handleDiscrepancyUpdate,
    handleDiscrepancyResolve,
    handleDiscrepancyDelete,
    handleDiscrepancyView,
    handleDiscrepancyEdit
  };
}