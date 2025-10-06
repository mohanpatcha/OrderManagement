import { useState } from 'react';
import { toast } from "sonner@2.0.3";
import { NewServiceData } from '../types';
import { initialRecurringServices } from '../constants/data';

export function useServiceManagement() {
  const [recurringServices, setRecurringServices] = useState(initialRecurringServices);
  const [serviceCounter, setServiceCounter] = useState(4);
  const [selectedService, setSelectedService] = useState<any>(null);
  const [serviceDetailsOpen, setServiceDetailsOpen] = useState(false);
  const [newServiceDialogOpen, setNewServiceDialogOpen] = useState(false);
  const [newServiceData, setNewServiceData] = useState<NewServiceData>({
    customer: '',
    serviceType: '',
    frequency: '',
    startDate: '',
    endDate: '',
    autoGenerate: true
  });

  const handleServiceUpdate = (serviceId: string, updates: Partial<any>) => {
    setRecurringServices(prev => 
      prev.map(service => 
        service.id === serviceId ? { ...service, ...updates } : service
      )
    );
  };

  const handleServiceDelete = (serviceId: string) => {
    setRecurringServices(prev => prev.filter(service => service.id !== serviceId));
  };

  const handleServicePause = (serviceId: string) => {
    setRecurringServices(prev => 
      prev.map(service => 
        service.id === serviceId ? { ...service, status: 'Paused' } : service
      )
    );
  };

  const handleServiceResume = (serviceId: string) => {
    setRecurringServices(prev => 
      prev.map(service => 
        service.id === serviceId ? { ...service, status: 'Active' } : service
      )
    );
  };

  const handleServiceView = (service: any) => {
    setSelectedService(service);
    setServiceDetailsOpen(true);
  };

  const handleServiceEdit = (service: any) => {
    setSelectedService(service);
    setServiceDetailsOpen(true);
  };

  const handleServiceSchedule = (service: any) => {
    toast.info(`Scheduling immediate service for ${service.id}...`);
  };

  const handleServiceArchive = (service: any) => {
    setRecurringServices(prev => 
      prev.map(s => 
        s.id === service.id ? { ...s, status: 'Archived' } : s
      )
    );
    toast.success(`Service ${service.id} archived`);
  };

  const calculateNextServiceDate = (startDate: string, frequency: string) => {
    const start = new Date(startDate);
    let nextDate = new Date(start);

    switch (frequency) {
      case 'weekly':
        nextDate.setDate(start.getDate() + 7);
        break;
      case 'biweekly':
        nextDate.setDate(start.getDate() + 14);
        break;
      case 'monthly':
        nextDate.setMonth(start.getMonth() + 1);
        break;
      case 'quarterly':
        nextDate.setMonth(start.getMonth() + 3);
        break;
      case 'semi-annual':
        nextDate.setMonth(start.getMonth() + 6);
        break;
      case 'annual':
        nextDate.setFullYear(start.getFullYear() + 1);
        break;
      default:
        nextDate.setMonth(start.getMonth() + 1);
    }

    return nextDate.toISOString().split('T')[0];
  };

  const handleSaveNewRecurringService = (addNotification: (notification: any) => void) => {
    const customerLabel = newServiceData.customer === 'abc-manufacturing' ? 'ABC Manufacturing' :
                         newServiceData.customer === 'tech-solutions' ? 'Tech Solutions Inc.' :
                         newServiceData.customer === 'green-energy' ? 'Green Energy Co.' :
                         newServiceData.customer === 'industrial-corp' ? 'Industrial Corp' :
                         newServiceData.customer === 'healthcare-group' ? 'Healthcare Group' : newServiceData.customer;

    const serviceTypeLabel = newServiceData.serviceType === 'hazardous-waste' ? 'Hazardous Waste Disposal' :
                            newServiceData.serviceType === 'electronics-recycling' ? 'Electronics Recycling' :
                            newServiceData.serviceType === 'medical-waste' ? 'Medical Waste Disposal' :
                            newServiceData.serviceType === 'industrial-cleaning' ? 'Industrial Cleaning' :
                            newServiceData.serviceType === 'chemical-disposal' ? 'Chemical Disposal' : newServiceData.serviceType;

    const frequencyLabel = newServiceData.frequency === 'weekly' ? 'Weekly' :
                          newServiceData.frequency === 'biweekly' ? 'Bi-weekly' :
                          newServiceData.frequency === 'monthly' ? 'Monthly' :
                          newServiceData.frequency === 'quarterly' ? 'Quarterly' :
                          newServiceData.frequency === 'semi-annual' ? 'Semi-Annual' :
                          newServiceData.frequency === 'annual' ? 'Annual' : newServiceData.frequency;

    const newService = {
      id: `RS-2024-${String(serviceCounter).padStart(3, '0')}`,
      customer: customerLabel,
      serviceType: serviceTypeLabel,
      frequency: frequencyLabel,
      nextService: calculateNextServiceDate(newServiceData.startDate, newServiceData.frequency),
      status: 'Active',
      autoGenerate: newServiceData.autoGenerate
    };

    setRecurringServices(prev => [newService, ...prev]);
    setServiceCounter(prev => prev + 1);

    addNotification({
      type: 'success',
      title: 'Recurring Service Created',
      message: `Recurring service ${newService.id} for ${customerLabel} has been created`,
      read: false,
      actionUrl: 'recurring',
      relatedId: newService.id
    });

    toast.success(`Recurring service ${newService.id} created successfully!`, {
      description: `${frequencyLabel} service for ${customerLabel} has been set up.`
    });

    setNewServiceDialogOpen(false);
  };

  return {
    recurringServices,
    setRecurringServices,
    serviceCounter,
    setServiceCounter,
    selectedService,
    setSelectedService,
    serviceDetailsOpen,
    setServiceDetailsOpen,
    newServiceDialogOpen,
    setNewServiceDialogOpen,
    newServiceData,
    setNewServiceData,
    handleServiceUpdate,
    handleServiceDelete,
    handleServicePause,
    handleServiceResume,
    handleServiceView,
    handleServiceEdit,
    handleServiceSchedule,
    handleServiceArchive,
    handleSaveNewRecurringService,
    calculateNextServiceDate
  };
}