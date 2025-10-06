export const containerTypes = [
  { value: "drum", label: "Drum" },
  { value: "tote", label: "Tote" },
  { value: "bin", label: "Bin" },
  { value: "box", label: "Box" },
  { value: "bag", label: "Bag" }
];

// Container Size mapping based on Container Type
// This will be updated by Mary with the actual mapping
export const containerSizeMapping = {
  "drum": [
    { value: "30-gal", label: "30 Gallon" },
    { value: "55-gal", label: "55 Gallon" },
    { value: "85-gal", label: "85 Gallon" }
  ],
  "tote": [
    { value: "275-gal", label: "275 Gallon" },
    { value: "330-gal", label: "330 Gallon" }
  ],
  "bin": [
    { value: "96-gal", label: "96 Gallon" },
    { value: "64-gal", label: "64 Gallon" },
    { value: "32-gal", label: "32 Gallon" }
  ],
  "box": [
    { value: "small", label: "Small (12\" x 12\" x 12\")" },
    { value: "medium", label: "Medium (18\" x 18\" x 18\")" },
    { value: "large", label: "Large (24\" x 24\" x 24\")" }
  ],
  "bag": [
    { value: "small", label: "Small (13 Gallon)" },
    { value: "large", label: "Large (39 Gallon)" },
    { value: "bulk", label: "Bulk (55+ Gallon)" }
  ]
};

export const uomOptions = [
  { value: "pounds", label: "Pounds" },
  { value: "gallons", label: "Gallons" },
  { value: "liters", label: "Liters" },
  { value: "kilograms", label: "Kilograms" },
  { value: "tons", label: "Tons" }
];

export const existingProjectIds = [
  { value: "PROJ-2024-001", label: "PROJ-2024-001 - ABC Manufacturing Cleanup" },
  { value: "PROJ-2024-002", label: "PROJ-2024-002 - XYZ Corp Waste Management" },
  { value: "PROJ-2024-003", label: "PROJ-2024-003 - Tech Solutions Lab Upgrade" },
  { value: "PROJ-2024-004", label: "PROJ-2024-004 - Green Energy Facility" },
  { value: "PROJ-2024-005", label: "PROJ-2024-005 - Healthcare Group Renovation" },
  { value: "PROJ-2024-006", label: "PROJ-2024-006 - Industrial Corp Expansion" },
  { value: "PROJ-2024-007", label: "PROJ-2024-007 - Pharmaceutical Inc Upgrade" }
];

export const generators = [
  { value: "GEN-001", label: "GEN-001 - Main Facility Generator", serviceAddresses: ["SA-001", "SA-002", "SA-003"] },
  { value: "GEN-002", label: "GEN-002 - Secondary Site Generator", serviceAddresses: ["SA-004", "SA-005"] },
  { value: "GEN-003", label: "GEN-003 - Lab Facility Generator", serviceAddresses: ["SA-006", "SA-007", "SA-008", "SA-009"] },
  { value: "GEN-004", label: "GEN-004 - Primary Wind Farm Generator", serviceAddresses: ["SA-010", "SA-011"] },
  { value: "GEN-005", label: "GEN-005 - Healthcare Facility Generator", serviceAddresses: ["SA-012", "SA-013"] },
  { value: "GEN-006", label: "GEN-006 - Industrial Complex Generator", serviceAddresses: ["SA-014", "SA-015", "SA-016"] },
  { value: "GEN-007", label: "GEN-007 - Pharmaceutical Plant Generator", serviceAddresses: ["SA-017", "SA-018"] }
];

export const serviceAddresses = [
  { value: "SA-001", label: "SA-001 - 123 Industrial Ave, Detroit, MI", generatorId: "GEN-001" },
  { value: "SA-002", label: "SA-002 - 456 Factory St, Detroit, MI", generatorId: "GEN-001" },
  { value: "SA-003", label: "SA-003 - 789 Manufacturing Blvd, Detroit, MI", generatorId: "GEN-001" },
  { value: "SA-004", label: "SA-004 - 456 Business Park Dr, Chicago, IL", generatorId: "GEN-002" },
  { value: "SA-005", label: "SA-005 - 321 Commerce Way, Chicago, IL", generatorId: "GEN-002" },
  { value: "SA-006", label: "SA-006 - 789 Tech Center Blvd, Austin, TX", generatorId: "GEN-003" },
  { value: "SA-007", label: "SA-007 - 654 Research Dr, Austin, TX", generatorId: "GEN-003" },
  { value: "SA-008", label: "SA-008 - 987 Innovation St, Austin, TX", generatorId: "GEN-003" },
  { value: "SA-009", label: "SA-009 - 111 Lab Complex Ave, Austin, TX", generatorId: "GEN-003" },
  { value: "SA-010", label: "SA-010 - 321 Renewable Way, Kansas City, KS", generatorId: "GEN-004" },
  { value: "SA-011", label: "SA-011 - 555 Wind Farm Rd, Kansas City, KS", generatorId: "GEN-004" },
  { value: "SA-012", label: "SA-012 - 789 Medical Center Dr, Houston, TX", generatorId: "GEN-005" },
  { value: "SA-013", label: "SA-013 - 456 Hospital Way, Houston, TX", generatorId: "GEN-005" },
  { value: "SA-014", label: "SA-014 - 123 Industrial Complex Blvd, Pittsburgh, PA", generatorId: "GEN-006" },
  { value: "SA-015", label: "SA-015 - 789 Manufacturing Row, Pittsburgh, PA", generatorId: "GEN-006" },
  { value: "SA-016", label: "SA-016 - 456 Production Ave, Pittsburgh, PA", generatorId: "GEN-006" },
  { value: "SA-017", label: "SA-017 - 321 Pharma Drive, Boston, MA", generatorId: "GEN-007" },
  { value: "SA-018", label: "SA-018 - 654 Research Campus, Boston, MA", generatorId: "GEN-007" }
];

export const disposalProfiles = [
  { value: "PROF-001", label: "PROF-001 - Hazardous Liquid Waste", processCode: "PC-001", itemId: "ITEM-DISP-001" },
  { value: "PROF-002", label: "PROF-002 - Solid Chemical Waste", processCode: "PC-002", itemId: "ITEM-DISP-002" },
  { value: "PROF-003", label: "PROF-003 - Contaminated Solids", processCode: "PC-003", itemId: "ITEM-DISP-003" },
  { value: "PROF-004", label: "PROF-004 - Lab Pack Chemicals", processCode: "PC-004", itemId: "ITEM-DISP-004" },
  { value: "PROF-005", label: "PROF-005 - Paint & Coatings", processCode: "PC-005", itemId: "ITEM-DISP-005" },
  { value: "PROF-006", label: "PROF-006 - Electronic Waste", processCode: "PC-006", itemId: "ITEM-DISP-006" },
  { value: "PROF-007", label: "PROF-007 - Medical Waste", processCode: "PC-007", itemId: "ITEM-DISP-007" }
];

export const processCodes = [
  { value: "PC-001", label: "PC-001 - Hazardous Waste Incineration" },
  { value: "PC-002", label: "PC-002 - Non-Hazardous Landfill" },
  { value: "PC-003", label: "PC-003 - Recycling Processing" },
  { value: "PC-004", label: "PC-004 - Chemical Treatment" },
  { value: "PC-005", label: "PC-005 - Stabilization" },
  { value: "PC-006", label: "PC-006 - Electronics Recycling" },
  { value: "PC-007", label: "PC-007 - Medical Waste Incineration" }
];

export const nonDisposalItems = {
  'abc-manufacturing': [
    { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($250.00)", price: 250.00 },
    { value: "ITEM-TRANS-002", label: "ITEM-TRANS-002 - Hazmat Transportation ($450.00)", price: 450.00 },
    { value: "ITEM-SERV-001", label: "ITEM-SERV-001 - Site Assessment ($800.00)", price: 800.00 },
    { value: "ITEM-SERV-002", label: "ITEM-SERV-002 - Emergency Response ($1200.00)", price: 1200.00 },
    { value: "ITEM-EQUIP-001", label: "ITEM-EQUIP-001 - Container Rental ($75.00)", price: 75.00 }
  ],
  'xyz-corp': [
    { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($225.00)", price: 225.00 },
    { value: "ITEM-TRANS-003", label: "ITEM-TRANS-003 - Bulk Transportation ($350.00)", price: 350.00 },
    { value: "ITEM-SERV-003", label: "ITEM-SERV-003 - Compliance Consulting ($600.00)", price: 600.00 },
    { value: "ITEM-EQUIP-002", label: "ITEM-EQUIP-002 - Pump Rental ($150.00)", price: 150.00 }
  ],
  'tech-solutions': [
    { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($275.00)", price: 275.00 },
    { value: "ITEM-SERV-001", label: "ITEM-SERV-001 - Site Assessment ($750.00)", price: 750.00 },
    { value: "ITEM-SERV-004", label: "ITEM-SERV-004 - Lab Testing ($400.00)", price: 400.00 },
    { value: "ITEM-EQUIP-003", label: "ITEM-EQUIP-003 - Vacuum Truck ($500.00)", price: 500.00 }
  ],
  'green-energy': [
    { value: "ITEM-TRANS-001", label: "ITEM-TRANS-001 - Standard Transportation ($300.00)", price: 300.00 },
    { value: "ITEM-SERV-005", label: "ITEM-SERV-005 - Environmental Monitoring ($900.00)", price: 900.00 },
    { value: "ITEM-EQUIP-004", label: "ITEM-EQUIP-004 - Generator Rental ($200.00)", price: 200.00 }
  ],
  'healthcare-group': [
    { value: "ITEM-TRANS-004", label: "ITEM-TRANS-004 - Medical Waste Transportation ($350.00)", price: 350.00 },
    { value: "ITEM-SERV-006", label: "ITEM-SERV-006 - Biohazard Cleanup ($1500.00)", price: 1500.00 },
    { value: "ITEM-EQUIP-005", label: "ITEM-EQUIP-005 - Medical Container Rental ($125.00)", price: 125.00 }
  ],
  'industrial-corp': [
    { value: "ITEM-TRANS-005", label: "ITEM-TRANS-005 - Heavy Industrial Transportation ($500.00)", price: 500.00 },
    { value: "ITEM-SERV-007", label: "ITEM-SERV-007 - Industrial Cleaning ($2000.00)", price: 2000.00 },
    { value: "ITEM-EQUIP-006", label: "ITEM-EQUIP-006 - Heavy Equipment Rental ($750.00)", price: 750.00 }
  ]
};

export const tamOptions = [
  { value: "tam-001", label: "John Smith - Technical Lead" },
  { value: "tam-002", label: "Sarah Johnson - Senior TAM" },
  { value: "tam-003", label: "Mike Wilson - Regional TAM" },
  { value: "tam-004", label: "Lisa Davis - Principal TAM" },
  { value: "tam-005", label: "Tom Brown - Enterprise TAM" },
  { value: "tam-006", label: "Emily Chen - Specialist TAM" },
  { value: "tam-007", label: "Robert Lee - Healthcare TAM" }
];

export const programOptions = [
  { value: "rx", label: "Rx" },
  { value: "haz", label: "Haz" },
  { value: "csrx", label: "CSRX" },
  { value: "hdds", label: "HDDS" },
  { value: "fuel-center", label: "Fuel Center" },
  { value: "pharmacy", label: "Pharmacy" },
  { value: "dea", label: "DEA" }
];

export const initialNotifications = [
  {
    id: "notif-001",
    type: "info" as const,
    title: "New Order Created",
    message: "Order WO-2024-001 has been created and requires approval",
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: "tracking",
    relatedId: "WO-2024-001"
  },
  {
    id: "notif-002",
    type: "warning" as const,
    title: "Service Reminder",
    message: "Recurring service REC-001 is scheduled to generate a new order tomorrow",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: "recurring",
    relatedId: "REC-001"
  },
  {
    id: "notif-003",
    type: "error" as const,
    title: "Discrepancy Alert",
    message: "High priority discrepancy DISC-001 requires immediate attention",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: "discrepancies",
    relatedId: "DISC-001"
  },
  {
    id: "notif-004",
    type: "success" as const,
    title: "Order Received",
    message: "Order WO-2024-002 has been successfully received",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    read: true,
    actionUrl: "tracking",
    relatedId: "WO-2024-002"
  },
  {
    id: "notif-005",
    type: "info" as const,
    title: "System Update",
    message: "Order management system has been updated with new features",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    read: true
  },
  {
    id: "notif-006",
    type: "warning" as const,
    title: "Payment Overdue",
    message: "Invoice INV-2024-003 from ABC Manufacturing is 15 days overdue",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: "tracking",
    relatedId: "INV-2024-003"
  },
  {
    id: "notif-007",
    type: "success" as const,
    title: "Service Received",
    message: "Emergency response service for Tech Solutions has been received successfully",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: "tracking",
    relatedId: "WO-2024-015"
  },
  {
    id: "notif-008",
    type: "info" as const,
    title: "New Recurring Service",
    message: "Healthcare Group has requested a new recurring medical waste service",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000).toISOString(),
    read: false,
    actionUrl: "recurring",
    relatedId: "REC-007"
  }
];

export const initialOrders = [
  { 
    id: "WO-2024-001", 
    customer: "ABC Manufacturing", 
    status: "Serviced", 
    type: "Disposal", 
    amount: 5420.50, 
    date: "2024-07-01",
    job: "Industrial Cleanup Project Alpha",
    facility: "Detroit Manufacturing Plant",
    readyToBill: true,
    csr: "Sarah Wilson",
    salesRep: "John Smith",
    generator: "ABC Manufacturing - Main",
    profile: "PROF-001",
    requestedStartDate: "2024-07-01",
    requestedEndDate: "2024-07-15",
    invoice: "INV-2024-001",
    jobName: "Industrial Cleanup Project Alpha",
    details: {
      generator: "Main Facility Generator",
      location: "123 Industrial Ave, Detroit, MI",
      serviceDate: "2024-07-05",
      contact: "John Smith - (555) 123-4567",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Hazardous waste disposal requirements",
      jobReference: "REF-001",
      disposalRevenue: "4200.50",
      transportationRevenue: "1220.00",
      serviceAddress: "123 Industrial Ave, Detroit, MI"
    },
    tracking: {
      owner: "John Smith",
      nextAction: "Complete Service",
      dueDate: "2024-07-25",
      progress: 60,
      lastUpdate: "2024-07-20T14:30:00Z",
      notes: "Service scheduled for completion this week"
    }
  },
  { 
    id: "WO-2024-002", 
    customer: "XYZ Corp", 
    status: "Received", 
    type: "Transportation", 
    amount: 3210.75, 
    date: "2024-07-02",
    job: "Quarterly Material Transport",
    facility: "Chicago Business Park",
    readyToBill: true,
    csr: "David Brown",
    salesRep: "Jane Doe",
    generator: "XYZ Corp - Plant A",
    profile: "PROF-002",
    requestedStartDate: "2024-07-02",
    requestedEndDate: "2024-07-10",
    invoice: "INV-2024-002",
    jobName: "Quarterly Material Transport",
    details: {
      generator: "Secondary Site Generator",
      location: "456 Business Park Dr, Chicago, IL",
      serviceDate: "2024-07-04",
      contact: "Sarah Johnson - (555) 234-5678",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Transportation only",
      jobReference: "REF-002",
      disposalRevenue: "2500.75",
      transportationRevenue: "710.00",
      serviceAddress: "456 Business Park Dr, Chicago, IL"
    },
    tracking: {
      owner: "Sarah Johnson",
      nextAction: "Generate Invoice",
      dueDate: "2024-07-22",
      progress: 100,
      lastUpdate: "2024-07-18T10:15:00Z",
      notes: "Service completed successfully, invoice pending"
    }
  },
  { 
    id: "WO-2024-003", 
    customer: "Tech Solutions", 
    status: "New", 
    type: "Disposal", 
    amount: 7830.25, 
    date: "2024-07-03",
    job: "Lab Equipment Decommission",
    facility: "Austin Tech Center",
    readyToBill: false,
    csr: "Lisa Garcia",
    salesRep: "Mike Johnson",
    generator: "Tech Solutions - HQ",
    profile: "PROF-003",
    requestedStartDate: "2024-07-03",
    requestedEndDate: "2024-07-20",
    invoice: "",
    jobName: "Lab Equipment Decommission",
    details: {
      generator: "Lab Facility Generator",
      location: "789 Tech Center Blvd, Austin, TX",
      serviceDate: "2024-07-06",
      contact: "Mike Wilson - (555) 345-6789",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Lab waste disposal",
      jobReference: "REF-003",
      disposalRevenue: "6500.25",
      transportationRevenue: "1330.00",
      serviceAddress: "789 Tech Center Blvd, Austin, TX"
    },
    tracking: {
      owner: "Mike Wilson",
      nextAction: "Schedule Pickup",
      dueDate: "2024-07-28",
      progress: 20,
      lastUpdate: "2024-07-19T09:45:00Z",
      notes: "Awaiting customer confirmation for pickup schedule"
    }
  },
  { 
    id: "WO-2024-004", 
    customer: "Green Energy Co", 
    status: "Scheduled", 
    type: "Service", 
    amount: 4567.80, 
    date: "2024-07-03",
    job: "Wind Farm Maintenance",
    facility: "Kansas City Wind Farm",
    readyToBill: true,
    csr: "Mike Johnson",
    salesRep: "Sarah Connor",
    generator: "Green Energy - Station 1",
    profile: "PROF-004",
    requestedStartDate: "2024-07-03",
    requestedEndDate: "2024-07-17",
    invoice: "INV-2024-004",
    jobName: "Wind Farm Maintenance",
    details: {
      generator: "Primary Wind Farm Generator",
      location: "321 Renewable Way, Kansas City, KS",
      serviceDate: "2024-07-07",
      contact: "Lisa Davis - (555) 456-7890",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Energy facility service",
      jobReference: "REF-004",
      disposalRevenue: "3500.80",
      transportationRevenue: "1067.00",
      serviceAddress: "321 Renewable Way, Kansas City, KS"
    },
    tracking: {
      owner: "Lisa Davis",
      nextAction: "Complete Service",
      dueDate: "2024-07-26",
      progress: 75,
      lastUpdate: "2024-07-21T16:20:00Z",
      notes: "Service in progress, nearing completion"
    }
  },
  { 
    id: "WO-2024-005", 
    customer: "ABC Manufacturing", 
    status: "Submitted", 
    type: "Transportation", 
    amount: 2850.00, 
    date: "2024-07-15",
    job: "Monthly Waste Pickup",
    facility: "Detroit Manufacturing Plant",
    readyToBill: false,
    csr: "Jennifer Smith",
    salesRep: "Tom Wilson",
    generator: "ABC Manufacturing - Main",
    profile: "PROF-001",
    requestedStartDate: "2024-07-15",
    requestedEndDate: "2024-07-30",
    invoice: "",
    jobName: "Monthly Waste Pickup",
    details: {
      generator: "Main Facility Generator",
      location: "123 Industrial Ave, Detroit, MI",
      serviceDate: "2024-07-30",
      contact: "John Smith - (555) 123-4567",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Standard transportation service",
      jobReference: "REF-005",
      disposalRevenue: "2100.00",
      transportationRevenue: "750.00",
      serviceAddress: "123 Industrial Ave, Detroit, MI"
    },
    tracking: {
      owner: "Tom Anderson",
      nextAction: "Review and Approve",
      dueDate: "2024-07-23",
      progress: 10,
      lastUpdate: "2024-07-22T08:30:00Z",
      notes: "New order awaiting initial review"
    }
  },
  { 
    id: "WO-2024-006", 
    customer: "XYZ Corp", 
    status: "Scheduled", 
    type: "Disposal", 
    amount: 6420.30, 
    date: "2024-07-16",
    details: {
      generator: "Secondary Site Generator",
      location: "456 Business Park Dr, Chicago, IL",
      serviceDate: "2024-07-29",
      contact: "Sarah Johnson - (555) 234-5678",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Chemical waste disposal",
      jobReference: "REF-006",
      disposalRevenue: "5200.30",
      transportationRevenue: "1220.00",
      serviceAddress: "456 Business Park Dr, Chicago, IL"
    },
    tracking: {
      owner: "Emily Chen",
      nextAction: "Prepare for Service",
      dueDate: "2024-07-29",
      progress: 40,
      lastUpdate: "2024-07-21T13:45:00Z",
      notes: "Service scheduled, preparing equipment and team"
    }
  },
  { 
    id: "WO-2024-007", 
    customer: "Tech Solutions", 
    status: "Hold", 
    type: "Treatment", 
    amount: 8950.75, 
    date: "2024-07-17",
    details: {
      generator: "Lab Facility Generator",
      location: "789 Tech Center Blvd, Austin, TX",
      serviceDate: "2024-08-05",
      contact: "Mike Wilson - (555) 345-6789",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Special treatment requirements",
      jobReference: "REF-007",
      disposalRevenue: "7200.75",
      transportationRevenue: "1750.00",
      serviceAddress: "789 Tech Center Blvd, Austin, TX"
    },
    tracking: {
      owner: "Robert Lee",
      nextAction: "Resolve Hold",
      dueDate: "2024-07-30",
      progress: 25,
      lastUpdate: "2024-07-22T11:20:00Z",
      notes: "On hold due to permit requirements, working with regulatory team"
    }
  },
  { 
    id: "WO-2024-008", 
    customer: "Green Energy Co", 
    status: "Serviced", 
    type: "Service", 
    amount: 3680.40, 
    date: "2024-07-18",
    details: {
      generator: "Primary Wind Farm Generator",
      location: "321 Renewable Way, Kansas City, KS",
      serviceDate: "2024-07-24",
      contact: "Lisa Davis - (555) 456-7890",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Maintenance service",
      jobReference: "REF-008",
      disposalRevenue: "2800.40",
      transportationRevenue: "880.00",
      serviceAddress: "321 Renewable Way, Kansas City, KS"
    },
    tracking: {
      owner: "David Park",
      nextAction: "Complete Documentation",
      dueDate: "2024-07-27",
      progress: 85,
      lastUpdate: "2024-07-24T17:30:00Z",
      notes: "Service completed, finalizing documentation and certificates"
    }
  },
  { 
    id: "WO-2024-009", 
    customer: "ABC Manufacturing", 
    status: "Pending", 
    type: "Disposal", 
    amount: 4250.80, 
    date: "2024-07-19",
    details: {
      generator: "Main Facility Generator",
      location: "123 Industrial Ave, Detroit, MI",
      serviceDate: "2024-08-02",
      contact: "John Smith - (555) 123-4567",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Chemical waste disposal",
      jobReference: "REF-009",
      disposalRevenue: "3200.80",
      transportationRevenue: "1050.00",
      serviceAddress: "123 Industrial Ave, Detroit, MI"
    },
    tracking: {
      owner: "Mike Chen",
      nextAction: "Schedule Pickup",
      dueDate: "2024-08-01",
      progress: 15,
      lastUpdate: "2024-07-25T09:15:00Z",
      notes: "Customer confirmed pickup requirements"
    }
  },
  { 
    id: "WO-2024-010", 
    customer: "XYZ Corp", 
    status: "Serviced", 
    type: "Transportation", 
    amount: 3890.45, 
    date: "2024-07-20",
    details: {
      generator: "Secondary Site Generator",
      location: "456 Business Park Dr, Chicago, IL",
      serviceDate: "2024-07-28",
      contact: "Sarah Johnson - (555) 234-5678",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Bulk transportation",
      jobReference: "REF-010",
      disposalRevenue: "2890.45",
      transportationRevenue: "1000.00",
      serviceAddress: "456 Business Park Dr, Chicago, IL"
    },
    tracking: {
      owner: "Michelle Garcia",
      nextAction: "Complete Transport",
      dueDate: "2024-07-28",
      progress: 70,
      lastUpdate: "2024-07-27T14:20:00Z",
      notes: "Transport in progress, on schedule"
    }
  },
  { 
    id: "WO-2024-011", 
    customer: "Tech Solutions", 
    status: "Scheduled", 
    type: "Treatment", 
    amount: 5670.90, 
    date: "2024-07-21",
    details: {
      generator: "Lab Facility Generator",
      location: "789 Tech Center Blvd, Austin, TX",
      serviceDate: "2024-08-03",
      contact: "Mike Wilson - (555) 345-6789",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Specialized lab treatment",
      jobReference: "REF-011",
      disposalRevenue: "4670.90",
      transportationRevenue: "1000.00",
      serviceAddress: "789 Tech Center Blvd, Austin, TX"
    },
    tracking: {
      owner: "Emily Davis",
      nextAction: "Prepare Treatment",
      dueDate: "2024-08-03",
      progress: 35,
      lastUpdate: "2024-07-26T11:30:00Z",
      notes: "Equipment prepared, awaiting final approvals"
    }
  },
  { 
    id: "WO-2024-012", 
    customer: "Green Energy Co", 
    status: "New", 
    type: "Service", 
    amount: 3450.25, 
    date: "2024-07-22",
    details: {
      generator: "Primary Wind Farm Generator",
      location: "321 Renewable Way, Kansas City, KS",
      serviceDate: "2024-08-05",
      contact: "Lisa Davis - (555) 456-7890",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Routine maintenance service",
      jobReference: "REF-012",
      disposalRevenue: "2450.25",
      transportationRevenue: "1000.00",
      serviceAddress: "321 Renewable Way, Kansas City, KS"
    },
    tracking: {
      owner: "Jennifer Lee",
      nextAction: "Initial Assessment",
      dueDate: "2024-08-05",
      progress: 5,
      lastUpdate: "2024-07-22T08:45:00Z",
      notes: "New order received, initial planning underway"
    }
  },
  { 
    id: "WO-2024-013", 
    customer: "ABC Manufacturing", 
    status: "Hold", 
    type: "Disposal", 
    amount: 6789.50, 
    date: "2024-07-23",
    details: {
      generator: "Main Facility Generator",
      location: "123 Industrial Ave, Detroit, MI",
      serviceDate: "2024-08-06",
      contact: "John Smith - (555) 123-4567",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Complex waste disposal",
      jobReference: "REF-013",
      disposalRevenue: "5789.50",
      transportationRevenue: "1000.00",
      serviceAddress: "123 Industrial Ave, Detroit, MI"
    },
    tracking: {
      owner: "Amanda Foster",
      nextAction: "Resolve Permit Issue",
      dueDate: "2024-08-10",
      progress: 20,
      lastUpdate: "2024-07-25T16:10:00Z",
      notes: "Waiting for environmental permit approval"
    }
  },
  { 
    id: "WO-2024-014", 
    customer: "XYZ Corp", 
    status: "Pending", 
    type: "Transportation", 
    amount: 2850.75, 
    date: "2024-07-24",
    details: {
      generator: "Secondary Site Generator",
      location: "456 Business Park Dr, Chicago, IL",
      serviceDate: "2024-08-07",
      contact: "Sarah Johnson - (555) 234-5678",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Standard transportation",
      jobReference: "REF-014",
      disposalRevenue: "1850.75",
      transportationRevenue: "1000.00",
      serviceAddress: "456 Business Park Dr, Chicago, IL"
    },
    tracking: {
      owner: "Mike Chen",
      nextAction: "Schedule Transport",
      dueDate: "2024-08-07",
      progress: 25,
      lastUpdate: "2024-07-24T13:25:00Z",
      notes: "Coordinating with transportation team"
    }
  },
  { 
    id: "WO-2024-015", 
    customer: "Tech Solutions", 
    status: "Serviced", 
    type: "Service", 
    amount: 4123.60, 
    date: "2024-07-25",
    details: {
      generator: "Lab Facility Generator",
      location: "789 Tech Center Blvd, Austin, TX",
      serviceDate: "2024-08-01",
      contact: "Mike Wilson - (555) 345-6789",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Lab maintenance service",
      jobReference: "REF-015",
      disposalRevenue: "3123.60",
      transportationRevenue: "1000.00",
      serviceAddress: "789 Tech Center Blvd, Austin, TX"
    },
    tracking: {
      owner: "Jennifer Lee",
      nextAction: "Complete Service",
      dueDate: "2024-08-01",
      progress: 80,
      lastUpdate: "2024-07-26T10:45:00Z",
      notes: "Service nearly complete, final testing in progress"
    }
  },
  { 
    id: "WO-2024-016", 
    customer: "Healthcare Group", 
    status: "New", 
    type: "Medical Waste", 
    amount: 3275.90, 
    date: "2024-07-26",
    details: {
      generator: "Healthcare Facility Generator",
      location: "789 Medical Center Dr, Houston, TX",
      serviceDate: "2024-08-08",
      contact: "Dr. Amanda Wilson - (555) 567-8901",
      salesRep: "Emily Chen",
      insideSalesRep: "Robert Lee",
      generatorRequirements: "Medical waste disposal and transportation",
      jobReference: "REF-016",
      disposalRevenue: "2775.90",
      transportationRevenue: "500.00",
      serviceAddress: "789 Medical Center Dr, Houston, TX"
    },
    tracking: {
      owner: "Amanda Foster",
      nextAction: "Medical Compliance Review",
      dueDate: "2024-08-08",
      progress: 15,
      lastUpdate: "2024-07-26T14:20:00Z",
      notes: "Awaiting medical waste compliance verification"
    }
  },
  { 
    id: "WO-2024-017", 
    customer: "Industrial Corp", 
    status: "Scheduled", 
    type: "Heavy Industrial", 
    amount: 12450.75, 
    date: "2024-07-27",
    details: {
      generator: "Industrial Complex Generator",
      location: "123 Industrial Complex Blvd, Pittsburgh, PA",
      serviceDate: "2024-08-09",
      contact: "Mark Thompson - (555) 678-9012",
      salesRep: "Mike Chen",
      insideSalesRep: "Jennifer Lee",
      generatorRequirements: "Heavy industrial waste processing",
      jobReference: "REF-017",
      disposalRevenue: "10450.75",
      transportationRevenue: "2000.00",
      serviceAddress: "123 Industrial Complex Blvd, Pittsburgh, PA"
    },
    tracking: {
      owner: "David Park",
      nextAction: "Prepare Heavy Equipment",
      dueDate: "2024-08-09",
      progress: 45,
      lastUpdate: "2024-07-27T11:30:00Z",
      notes: "Specialized equipment being prepared for heavy industrial service"
    }
  },
  { 
    id: "WO-2024-018", 
    customer: "Pharmaceutical Inc", 
    status: "In Progress", 
    type: "Pharmaceutical", 
    amount: 8750.50, 
    date: "2024-07-28",
    details: {
      generator: "Pharmaceutical Plant Generator",
      location: "321 Pharma Drive, Boston, MA",
      serviceDate: "2024-08-02",
      contact: "Dr. Susan Chen - (555) 789-0123",
      salesRep: "Robert Lee",
      insideSalesRep: "Amanda Foster",
      generatorRequirements: "Pharmaceutical waste treatment",
      jobReference: "REF-018",
      disposalRevenue: "7250.50",
      transportationRevenue: "1500.00",
      serviceAddress: "321 Pharma Drive, Boston, MA"
    },
    tracking: {
      owner: "Emily Davis",
      nextAction: "Pharmaceutical Compliance Check",
      dueDate: "2024-08-02",
      progress: 65,
      lastUpdate: "2024-07-28T09:15:00Z",
      notes: "DEA compliance verification in progress"
    }
  },
  { 
    id: "WO-2024-019", 
    customer: "Green Energy Co", 
    status: "Received", 
    type: "Renewable Energy", 
    amount: 4890.25, 
    date: "2024-07-29",
    details: {
      generator: "Primary Wind Farm Generator",
      location: "321 Renewable Way, Kansas City, KS",
      serviceDate: "2024-07-30",
      contact: "Lisa Davis - (555) 456-7890",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Wind farm maintenance waste",
      jobReference: "REF-019",
      disposalRevenue: "3890.25",
      transportationRevenue: "1000.00",
      serviceAddress: "321 Renewable Way, Kansas City, KS"
    },
    tracking: {
      owner: "Michelle Garcia",
      nextAction: "Process Received Materials",
      dueDate: "2024-08-03",
      progress: 90,
      lastUpdate: "2024-07-29T16:45:00Z",
      notes: "Materials received at facility, processing initiated"
    }
  },
  { 
    id: "WO-2024-020", 
    customer: "ABC Manufacturing", 
    status: "Submitted", 
    type: "Disposal", 
    amount: 5680.40, 
    date: "2024-07-30",
    details: {
      generator: "Main Facility Generator",
      location: "123 Industrial Ave, Detroit, MI",
      serviceDate: "2024-08-10",
      contact: "John Smith - (555) 123-4567",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Routine industrial waste disposal",
      jobReference: "REF-020",
      disposalRevenue: "4680.40",
      transportationRevenue: "1000.00",
      serviceAddress: "123 Industrial Ave, Detroit, MI"
    },
    tracking: {
      owner: "Tom Anderson",
      nextAction: "Review Submission",
      dueDate: "2024-08-10",
      progress: 30,
      lastUpdate: "2024-07-30T13:20:00Z",
      notes: "Order submitted for approval, pending review"
    }
  },
  { 
    id: "WO-2024-021", 
    customer: "XYZ Corp", 
    status: "New", 
    type: "Transportation", 
    amount: 3420.80, 
    date: "2024-07-31",
    details: {
      generator: "Secondary Site Generator",
      location: "456 Business Park Dr, Chicago, IL",
      serviceDate: "2024-08-12",
      contact: "Sarah Johnson - (555) 234-5678",
      salesRep: "Sarah Johnson",
      insideSalesRep: "Lisa Wilson",
      generatorRequirements: "Multi-location pickup service",
      jobReference: "REF-021",
      disposalRevenue: "2420.80",
      transportationRevenue: "1000.00",
      serviceAddress: "456 Business Park Dr, Chicago, IL"
    },
    tracking: {
      owner: "Emily Chen",
      nextAction: "Route Planning",
      dueDate: "2024-08-12",
      progress: 10,
      lastUpdate: "2024-07-31T10:30:00Z",
      notes: "Planning multi-location pickup route"
    }
  },
  { 
    id: "WO-2024-022", 
    customer: "Tech Solutions", 
    status: "Hold", 
    type: "Electronics", 
    amount: 6250.60, 
    date: "2024-08-01",
    details: {
      generator: "Lab Facility Generator",
      location: "789 Tech Center Blvd, Austin, TX",
      serviceDate: "2024-08-15",
      contact: "Mike Wilson - (555) 345-6789",
      salesRep: "John Smith",
      insideSalesRep: "Mike Davis",
      generatorRequirements: "Electronic waste recycling",
      jobReference: "REF-022",
      disposalRevenue: "5250.60",
      transportationRevenue: "1000.00",
      serviceAddress: "789 Tech Center Blvd, Austin, TX"
    },
    tracking: {
      owner: "Robert Lee",
      nextAction: "Resolve Data Security Hold",
      dueDate: "2024-08-20",
      progress: 25,
      lastUpdate: "2024-08-01T15:40:00Z",
      notes: "On hold pending data destruction certification requirements"
    }
  },
  { 
    id: "WO-2024-023", 
    customer: "Healthcare Group", 
    status: "Scheduled", 
    type: "Biohazard", 
    amount: 4750.90, 
    date: "2024-08-02",
    details: {
      generator: "Healthcare Facility Generator",
      location: "789 Medical Center Dr, Houston, TX",
      serviceDate: "2024-08-14",
      contact: "Dr. Amanda Wilson - (555) 567-8901",
      salesRep: "Emily Chen",
      insideSalesRep: "Robert Lee",
      generatorRequirements: "Biohazardous material disposal",
      jobReference: "REF-023",
      disposalRevenue: "4000.90",
      transportationRevenue: "750.00",
      serviceAddress: "789 Medical Center Dr, Houston, TX"
    },
    tracking: {
      owner: "Amanda Foster",
      nextAction: "Biohazard Prep",
      dueDate: "2024-08-14",
      progress: 40,
      lastUpdate: "2024-08-02T12:15:00Z",
      notes: "Specialized biohazard handling equipment being prepared"
    }
  },
  { 
    id: "WO-2024-024", 
    customer: "Industrial Corp", 
    status: "In Progress", 
    type: "Chemical Treatment", 
    amount: 9875.30, 
    date: "2024-08-03",
    details: {
      generator: "Industrial Complex Generator",
      location: "123 Industrial Complex Blvd, Pittsburgh, PA",
      serviceDate: "2024-08-05",
      contact: "Mark Thompson - (555) 678-9012",
      salesRep: "Mike Chen",
      insideSalesRep: "Jennifer Lee",
      generatorRequirements: "Chemical waste treatment and neutralization",
      jobReference: "REF-024",
      disposalRevenue: "8375.30",
      transportationRevenue: "1500.00",
      serviceAddress: "123 Industrial Complex Blvd, Pittsburgh, PA"
    },
    tracking: {
      owner: "David Park",
      nextAction: "Complete Chemical Treatment",
      dueDate: "2024-08-05",
      progress: 75,
      lastUpdate: "2024-08-03T14:50:00Z",
      notes: "Chemical neutralization process 75% complete"
    }
  },
  { 
    id: "WO-2024-025", 
    customer: "Pharmaceutical Inc", 
    status: "Pending", 
    type: "Controlled Substances", 
    amount: 7320.45, 
    date: "2024-08-04",
    details: {
      generator: "Pharmaceutical Plant Generator",
      location: "321 Pharma Drive, Boston, MA",
      serviceDate: "2024-08-16",
      contact: "Dr. Susan Chen - (555) 789-0123",
      salesRep: "Robert Lee",
      insideSalesRep: "Amanda Foster",
      generatorRequirements: "DEA controlled substance destruction",
      jobReference: "REF-025",
      disposalRevenue: "6320.45",
      transportationRevenue: "1000.00",
      serviceAddress: "321 Pharma Drive, Boston, MA"
    },
    tracking: {
      owner: "Emily Davis",
      nextAction: "DEA Witness Coordination",
      dueDate: "2024-08-16",
      progress: 20,
      lastUpdate: "2024-08-04T11:25:00Z",
      notes: "Coordinating DEA witness schedule for controlled substance destruction"
    }
  }
];

export const initialRecurringServices = [
  { 
    id: "REC-001", 
    customer: "ABC Manufacturing", 
    serviceType: "Hazardous Waste Disposal", 
    frequency: "Weekly", 
    nextOrder: "2024-08-05", 
    status: "Active",
    details: {
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      autoGenerate: true,
      estimatedValue: "$5,200/month"
    }
  },
  { 
    id: "REC-002", 
    customer: "XYZ Corp", 
    serviceType: "Transportation", 
    frequency: "Monthly", 
    nextOrder: "2024-08-15", 
    status: "Active",
    details: {
      startDate: "2024-02-01",
      endDate: "2024-12-31",
      autoGenerate: true,
      estimatedValue: "$3,100/month"
    }
  },
  { 
    id: "REC-003", 
    customer: "Tech Solutions", 
    serviceType: "Electronics Recycling", 
    frequency: "Bi-weekly", 
    nextOrder: "2024-08-10", 
    status: "Paused",
    details: {
      startDate: "2024-03-01",
      endDate: "2024-12-31",
      autoGenerate: false,
      estimatedValue: "$4,800/month"
    }
  },
  { 
    id: "REC-004", 
    customer: "Healthcare Group", 
    serviceType: "Medical Waste Disposal", 
    frequency: "Weekly", 
    nextOrder: "2024-08-07", 
    status: "Active",
    details: {
      startDate: "2024-01-15",
      endDate: "2024-12-31",
      autoGenerate: true,
      estimatedValue: "$2,800/month"
    }
  },
  { 
    id: "REC-005", 
    customer: "Industrial Corp", 
    serviceType: "Industrial Cleaning", 
    frequency: "Monthly", 
    nextOrder: "2024-08-20", 
    status: "Active",
    details: {
      startDate: "2024-04-01",
      endDate: "2024-12-31",
      autoGenerate: true,
      estimatedValue: "$8,500/month"
    }
  },
  { 
    id: "REC-006", 
    customer: "Green Energy Co", 
    serviceType: "Renewable Energy Waste", 
    frequency: "Quarterly", 
    nextOrder: "2024-09-01", 
    status: "Active",
    details: {
      startDate: "2024-01-01",
      endDate: "2024-12-31",
      autoGenerate: true,
      estimatedValue: "$3,600/quarter"
    }
  },
  { 
    id: "REC-007", 
    customer: "Pharmaceutical Inc", 
    serviceType: "Pharmaceutical Waste", 
    frequency: "Bi-weekly", 
    nextOrder: "2024-08-12", 
    status: "Active",
    details: {
      startDate: "2024-05-01",
      endDate: "2024-12-31",
      autoGenerate: true,
      estimatedValue: "$6,200/month"
    }
  }
];

export const initialManifests = [
  { id: 'MAN-2024-001', type: 'Hazardous Waste', status: 'Draft', createdDate: '2024-07-15', trackingNumber: '173456782ABC' },
  { id: 'MAN-2024-002', type: 'Non-Hazardous', status: 'Completed', createdDate: '2024-07-10', trackingNumber: '173456783DEF' },
  { id: 'MAN-2024-003', type: 'Medical Waste', status: 'In Transit', createdDate: '2024-07-20', trackingNumber: '173456784GHI' },
  { id: 'MAN-2024-004', type: 'Electronic Waste', status: 'Pending', createdDate: '2024-07-25', trackingNumber: '173456785JKL' },
  { id: 'MAN-2024-005', type: 'Chemical Waste', status: 'Completed', createdDate: '2024-07-18', trackingNumber: '173456786MNO' },
  { id: 'MAN-2024-006', type: 'Pharmaceutical', status: 'Draft', createdDate: '2024-07-28', trackingNumber: '173456787PQR' }
];

export const initialInvoices = [
  { id: 'INV-2024-001', amount: 5420.50, status: 'Pending', createdDate: '2024-07-20', createdBy: 'John Smith' },
  { id: 'INV-2024-002', amount: 3210.75, status: 'Paid', createdDate: '2024-07-18', createdBy: 'Sarah Johnson' },
  { id: 'INV-2024-003', amount: 7830.25, status: 'Overdue', createdDate: '2024-07-05', createdBy: 'Mike Wilson' },
  { id: 'INV-2024-004', amount: 4567.80, status: 'Paid', createdDate: '2024-07-22', createdBy: 'Lisa Davis' },
  { id: 'INV-2024-005', amount: 6420.30, status: 'Pending', createdDate: '2024-07-25', createdBy: 'Emily Chen' },
  { id: 'INV-2024-006', amount: 3275.90, status: 'Draft', createdDate: '2024-07-30', createdBy: 'Robert Lee' }
];

export const initialDiscrepancies = [
  {
    id: 'DISC-2024-001',
    type: 'Quantity Mismatch',
    orderId: 'WO-2024-001',
    customer: 'ABC Manufacturing',
    description: 'Shipped quantity (50 drums) does not match ordered quantity (45 drums)',
    status: 'Open',
    priority: 'High',
    reportedDate: '2024-08-07',
    reportedBy: 'John Smith',
    assignedTo: 'Sarah Johnson',
    category: 'Shipping',
    impact: 'Customer satisfaction',
    estimatedCost: '$2,500'
  },
  {
    id: 'DISC-2024-002', 
    type: 'Service Delay',
    orderId: 'WO-2024-003',
    customer: 'Tech Solutions',
    description: 'Pickup scheduled for Monday but service performed on Wednesday',
    status: 'In Review',
    priority: 'Medium',
    reportedDate: '2024-08-06',
    reportedBy: 'Mike Davis',
    assignedTo: 'Tom Wilson',
    category: 'Operations',
    impact: 'Schedule disruption',
    estimatedCost: '$1,200'
  },
  {
    id: 'DISC-2024-003',
    type: 'Documentation Error',
    orderId: 'WO-2024-002',
    customer: 'Green Energy Co',
    description: 'Manifest contains incorrect waste classification codes',
    status: 'Resolved',
    priority: 'Low',
    reportedDate: '2024-08-05',
    reportedBy: 'Lisa Chen',
    assignedTo: 'Alex Brown',
    category: 'Documentation',
    impact: 'Compliance risk',
    estimatedCost: '$500'
  },
  {
    id: 'DISC-2024-004',
    type: 'Equipment Failure',
    orderId: 'WO-2024-007',
    customer: 'Tech Solutions',
    description: 'Treatment equipment malfunction caused service delay',
    status: 'Open',
    priority: 'High',
    reportedDate: '2024-08-04',
    reportedBy: 'Robert Lee',
    assignedTo: 'David Park',
    category: 'Equipment',
    impact: 'Service interruption',
    estimatedCost: '$8,200'
  },
  {
    id: 'DISC-2024-005',
    type: 'Invoice Discrepancy',
    orderId: 'WO-2024-015',
    customer: 'Healthcare Group',
    description: 'Billing amount does not match contracted rates',
    status: 'In Review',
    priority: 'Medium',
    reportedDate: '2024-08-03',
    reportedBy: 'Amanda Foster',
    assignedTo: 'Michelle Garcia',
    category: 'Billing',
    impact: 'Financial accuracy',
    estimatedCost: '$750'
  },
  {
    id: 'DISC-2024-006',
    type: 'Regulatory Violation',
    orderId: 'WO-2024-018',
    customer: 'Pharmaceutical Inc',
    description: 'Missing DEA witness signature for controlled substance destruction',
    status: 'Open',
    priority: 'Critical',
    reportedDate: '2024-08-02',
    reportedBy: 'Emily Davis',
    assignedTo: 'Robert Lee',
    category: 'Compliance',
    impact: 'Regulatory compliance',
    estimatedCost: '$15,000'
  }
];

export const customerAttributes = {
  'abc-manufacturing': { 
    minimumExempt: false, 
    feeExempt: true, 
    poRequired: true,
    taxExemptionStatus: 'Exempt',
    eeIPercentage: 2.5,
    eafPercentage: 1.2,
    priceList: 'Standard Manufacturing'
  },
  'xyz-corp': { 
    minimumExempt: true, 
    feeExempt: false, 
    poRequired: false,
    taxExemptionStatus: 'Not Exempt',
    eeIPercentage: 3.0,
    eafPercentage: 1.5,
    priceList: 'Corporate Premium'
  },
  'tech-solutions': { 
    minimumExempt: false, 
    feeExempt: false, 
    poRequired: true,
    taxExemptionStatus: 'Partial Exempt',
    eeIPercentage: 2.8,
    eafPercentage: 1.3,
    priceList: 'Technology Sector'
  },
  'green-energy': { 
    minimumExempt: true, 
    feeExempt: true, 
    poRequired: false,
    taxExemptionStatus: 'Exempt',
    eeIPercentage: 2.2,
    eafPercentage: 1.0,
    priceList: 'Green Energy Special'
  },
  'healthcare-group': { 
    minimumExempt: false, 
    feeExempt: true, 
    poRequired: true,
    taxExemptionStatus: 'Medical Exempt',
    eeIPercentage: 2.0,
    eafPercentage: 0.8,
    priceList: 'Healthcare Sector'
  },
  'industrial-corp': { 
    minimumExempt: true, 
    feeExempt: false, 
    poRequired: true,
    taxExemptionStatus: 'Not Exempt',
    eeIPercentage: 3.5,
    eafPercentage: 1.8,
    priceList: 'Heavy Industrial'
  },
  'pharmaceutical-inc': { 
    minimumExempt: false, 
    feeExempt: true, 
    poRequired: true,
    taxExemptionStatus: 'Pharmaceutical Exempt',
    eeIPercentage: 2.3,
    eafPercentage: 1.1,
    priceList: 'Pharmaceutical Special'
  },
  'bio-tech-labs': { 
    minimumExempt: false, 
    feeExempt: true, 
    poRequired: true,
    taxExemptionStatus: 'Research Exempt',
    eeIPercentage: 2.1,
    eafPercentage: 0.9,
    priceList: 'Biotech Research'
  },
  'energy-solutions': { 
    minimumExempt: true, 
    feeExempt: false, 
    poRequired: false,
    taxExemptionStatus: 'Not Exempt',
    eeIPercentage: 2.7,
    eafPercentage: 1.4,
    priceList: 'Energy Standard'
  },
  'medical-systems': { 
    minimumExempt: false, 
    feeExempt: true, 
    poRequired: true,
    taxExemptionStatus: 'Medical Exempt',
    eeIPercentage: 2.0,
    eafPercentage: 0.8,
    priceList: 'Medical Equipment'
  },
  'chemical-processing': { 
    minimumExempt: true, 
    feeExempt: false, 
    poRequired: true,
    taxExemptionStatus: 'Industrial Exempt',
    eeIPercentage: 3.2,
    eafPercentage: 1.6,
    priceList: 'Chemical Industry'
  },
  'waste-solutions-inc': { 
    minimumExempt: false, 
    feeExempt: false, 
    poRequired: false,
    taxExemptionStatus: 'Not Exempt',
    eeIPercentage: 2.5,
    eafPercentage: 1.2,
    priceList: 'Waste Management'
  }
};

export const initialAuditEntries = [
  {
    id: 'audit-001',
    field: 'minimumExempt',
    oldValue: 'true',
    newValue: 'false',
    changedBy: 'Patcha, Mohan',
    changedAt: '2025-01-07T10:30:00Z',
    reason: 'Customer credit status changed'
  },
  {
    id: 'audit-002',
    field: 'feeExempt',
    oldValue: 'false',
    newValue: 'true',
    changedBy: 'John Smith',
    changedAt: '2025-01-06T15:45:00Z',
    reason: 'Special contract terms applied'
  },
  {
    id: 'audit-003',
    field: 'poRequired',
    oldValue: 'false',
    newValue: 'true',
    changedBy: 'Sarah Johnson',
    changedAt: '2025-01-05T14:20:00Z',
    reason: 'Updated customer requirements'
  },
  {
    id: 'audit-004',
    field: 'eeIPercentage',
    oldValue: '3.0',
    newValue: '2.5',
    changedBy: 'Mike Davis',
    changedAt: '2025-01-04T11:15:00Z',
    reason: 'Contract renegotiation'
  }
];

// Hold and Cancel Reasons
export const holdReasons = [
  'Customer Request',
  'Payment Issue',
  'Permit Pending',
  'Equipment Unavailable',
  'Weather Conditions',
  'Regulatory Review',
  'Data Security Requirements',
  'DEA Witness Scheduling',
  'Other'
];

export const cancelReasons = [
  'Customer Cancellation',
  'Duplicate Order',
  'Incorrect Information',
  'Service No Longer Needed',
  'Budget Constraints',
  'Regulatory Issues',
  'Equipment Failure',
  'Safety Concerns',
  'Other'
];

export const sampleWorkorderSources = [
  {
    type: 'system',
    method: 'recurring',
    sourceReference: 'REC-001',
    createdBy: 'System',
    createdAt: '2025-01-07T09:00:00Z'
  },
  {
    type: 'user',
    method: 'manual',
    createdBy: 'Patcha, Mohan',
    createdAt: '2025-01-07T14:30:00Z'
  },
  {
    type: 'user',
    method: 'copied',
    sourceReference: 'WO-2024-001',
    createdBy: 'Sarah Johnson',
    createdAt: '2025-01-07T11:15:00Z'
  },
  {
    type: 'integration',
    method: 'api',
    sourceReference: 'ERP-INT-001',
    createdBy: 'System Integration',
    createdAt: '2025-01-07T16:45:00Z'
  }
];

// Additional customer data for expanded functionality
export const extendedCustomers = [
  'ABC Manufacturing',
  'XYZ Corp', 
  'Tech Solutions',
  'Green Energy Co',
  'Healthcare Group',
  'Industrial Corp',
  'Pharmaceutical Inc',
  'Bio-Tech Labs',
  'Energy Solutions',
  'Medical Systems',
  'Chemical Processing',
  'Waste Solutions Inc'
];

// Service representatives data
export const salesRepresentatives = [
  'John Smith',
  'Sarah Johnson', 
  'Mike Wilson',
  'Lisa Davis',
  'Emily Chen',
  'Robert Lee',
  'Amanda Foster',
  'David Park',
  'Michelle Garcia',
  'Tom Anderson',
  'Jennifer Lee',
  'Mike Chen',
  'Emily Davis'
];

// Inside sales representatives
export const insideSalesReps = [
  'Mike Davis',
  'Lisa Wilson',
  'Robert Lee',
  'Amanda Foster',
  'Jennifer Smith',
  'Tom Wilson',
  'Emily Foster',
  'David Chen'
];

// Initial Service Requests data for demonstration
export const initialServiceRequests = [
  {
    id: 'SR-2024-001',
    requestedServiceDate: '2024-08-15',
    technicianNotes: 'Standard hazardous waste pickup required. Access via loading dock.',
    status: 'New',
    createdAt: '2024-08-01T10:30:00Z',
    createdBy: 'John Smith'
  },
  {
    id: 'SR-2024-002',
    requestedServiceDate: '2024-08-20',
    technicianNotes: 'Medical waste disposal service. Requires special handling protocols.',
    status: 'Submitted',
    createdAt: '2024-08-03T14:15:00Z',
    createdBy: 'Sarah Johnson'
  },
  {
    id: 'SR-2024-003',
    requestedServiceDate: '2024-08-12',
    technicianNotes: 'Electronic waste recycling pickup. Multiple locations at facility.',
    status: 'New',
    createdAt: '2024-08-05T09:45:00Z',
    createdBy: 'Mike Wilson'
  },
  {
    id: 'SR-2024-004',
    requestedServiceDate: '2024-08-25',
    technicianNotes: 'Chemical waste treatment service. Lab clean-out project.',
    status: 'Approved',
    createdAt: '2024-07-28T16:20:00Z',
    createdBy: 'Lisa Davis'
  },
  {
    id: 'SR-2024-005',
    requestedServiceDate: '2024-08-18',
    technicianNotes: 'Pharmaceutical waste incineration required. Temperature sensitive.',
    status: 'Submitted',
    createdAt: '2024-08-02T11:30:00Z',
    createdBy: 'Emily Chen'
  }
];

// Service Offering configurations with codes, short descriptions, and long descriptions
export interface ServiceOffering {
  code: string;
  shortDescription: string;
  longDescription: string;
}

export const serviceOfferings: ServiceOffering[] = [
  {
    code: 'DEANONWITNESS',
    shortDescription: 'DEA Disposal / Destruction (T&D)',
    longDescription: 'Management of disposal services. T&D. Does NOT require certified Witness at time of disposal.'
  },
  {
    code: 'DEAWITNESS',
    shortDescription: 'DEA Disposal / Destruction (T&D w/ Witness required)',
    longDescription: 'Management of disposal services. T&D. Requires certified Witness to validate / document disposal.'
  },
  {
    code: 'ER',
    shortDescription: 'Emergency Response Services',
    longDescription: 'Response to an emergency situation at customers request'
  },
  {
    code: 'ITAD',
    shortDescription: 'Electronics - ITAD / Asset Destruction',
    longDescription: 'Information Technology Asset Disposal and secure destruction of electronic assets'
  },
  {
    code: 'MOBILESHRED',
    shortDescription: 'Electronics - Mobile Shredding',
    longDescription: 'Dispatch of mobile unit to customers location - Shredding of material onsite.'
  },
  {
    code: 'SOLAR',
    shortDescription: 'Solar Panels - Recycling /Disposal',
    longDescription: 'Disposal / recycling of Solar Panels'
  }
];