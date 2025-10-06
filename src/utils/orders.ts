import { toast } from "sonner@2.0.3";
import { serviceAddresses, nonDisposalItems } from "../constants/data";

export const getServiceAddressLabel = (serviceAddressId: string) => {
  const address = serviceAddresses.find(sa => sa.value === serviceAddressId);
  return address ? address.label : serviceAddressId;
};

export const getAvailableServiceAddresses = (generatorId: string) => {
  if (!generatorId) return [];
  return serviceAddresses.filter(sa => sa.generatorId === generatorId);
};

export const getAvailableItems = (profile: string) => {
  // Map disposal profiles to their available items
  // For now, we'll create a simple mapping - this could be enhanced based on business logic
  const profileToItemsMapping: { [key: string]: any[] } = {
    'PROF-001': [ // Hazardous Liquid Waste
      { value: "ITEM-DISP-001", label: "ITEM-DISP-001 - Hazardous Liquid Disposal ($350.00)", price: 350.00 },
      { value: "ITEM-TRANS-002", label: "ITEM-TRANS-002 - Hazmat Transportation ($450.00)", price: 450.00 },
      { value: "ITEM-SERV-001", label: "ITEM-SERV-001 - Site Assessment ($800.00)", price: 800.00 }
    ],
    'PROF-002': [ // Solid Chemical Waste
      { value: "ITEM-DISP-002", label: "ITEM-DISP-002 - Solid Chemical Disposal ($275.00)", price: 275.00 },
      { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($250.00)", price: 250.00 },
      { value: "ITEM-EQUIP-001", label: "ITEM-EQUIP-001 - Container Rental ($75.00)", price: 75.00 }
    ],
    'PROF-003': [ // Contaminated Solids
      { value: "ITEM-DISP-003", label: "ITEM-DISP-003 - Contaminated Solids Disposal ($320.00)", price: 320.00 },
      { value: "ITEM-TRANS-003", label: "ITEM-TRANS-003 - Bulk Transportation ($350.00)", price: 350.00 },
      { value: "ITEM-SERV-004", label: "ITEM-SERV-004 - Lab Testing ($400.00)", price: 400.00 }
    ],
    'PROF-004': [ // Lab Pack Chemicals
      { value: "ITEM-DISP-004", label: "ITEM-DISP-004 - Lab Pack Disposal ($425.00)", price: 425.00 },
      { value: "ITEM-TRANS-002", label: "ITEM-TRANS-002 - Hazmat Transportation ($450.00)", price: 450.00 },
      { value: "ITEM-SERV-002", label: "ITEM-SERV-002 - Emergency Response ($1200.00)", price: 1200.00 }
    ],
    'PROF-005': [ // Paint & Coatings
      { value: "ITEM-DISP-005", label: "ITEM-DISP-005 - Paint & Coatings Disposal ($285.00)", price: 285.00 },
      { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($250.00)", price: 250.00 },
      { value: "ITEM-EQUIP-002", label: "ITEM-EQUIP-002 - Pump Rental ($150.00)", price: 150.00 }
    ],
    'PROF-006': [ // Electronic Waste
      { value: "ITEM-DISP-006", label: "ITEM-DISP-006 - Electronic Waste Recycling ($195.00)", price: 195.00 },
      { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($250.00)", price: 250.00 },
      { value: "ITEM-SERV-003", label: "ITEM-SERV-003 - Compliance Consulting ($600.00)", price: 600.00 }
    ],
    'PROF-007': [ // Medical Waste
      { value: "ITEM-DISP-007", label: "ITEM-DISP-007 - Medical Waste Incineration ($375.00)", price: 375.00 },
      { value: "ITEM-TRANS-004", label: "ITEM-TRANS-004 - Medical Waste Transportation ($350.00)", price: 350.00 },
      { value: "ITEM-SERV-006", label: "ITEM-SERV-006 - Biohazard Cleanup ($1500.00)", price: 1500.00 }
    ]
  };

  return profileToItemsMapping[profile] || [];
};

export const exportToCSV = (data: any[], filename: string, headers: string, mapper: (item: any) => string) => {
  const csvContent = "data:text/csv;charset=utf-8," 
    + headers + "\\n"
    + data.map(mapper).join("\\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  toast.success("Export successful!", {
    description: `Data has been exported to ${filename}.`
  });
};

export const generateOrderId = (counter: number) => {
  return `WO-2024-${String(counter).padStart(3, '0')}`;
};

export const generateProjectNumber = (counter: number) => {
  return `PROJ-2024-${String(counter + 4).padStart(3, '0')}`;
};

export const generateServiceRequestId = (counter: number) => {
  return `SR-2024-${String(counter).padStart(3, '0')}`;
};

export const getDashboardMetrics = (orders: any[]) => {
  const totalOrders = orders.length;
  const activeOrders = orders.filter(order => order.status === 'In Progress' || order.status === 'New').length;
  const completedOrders = orders.filter(order => order.status === 'Completed').length;
  const pendingRevenue = orders.filter(order => order.status !== 'Completed')
    .reduce((sum, order) => sum + order.amount, 0);

  return {
    totalOrders,
    activeOrders,
    completedOrders,
    pendingRevenue,
    totalRevenue: orders.reduce((sum, order) => sum + order.amount, 0)
  };
};