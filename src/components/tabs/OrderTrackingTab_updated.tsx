
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Progress } from "../ui/progress";
import { Label } from "../ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Checkbox } from "../ui/checkbox";
import { Badge } from "../ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, DropdownMenuCheckboxItem } from "../ui/dropdown-menu";
import { Calendar } from "../ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { 
  User, Eye, Edit, Download, Search, ArrowUpDown, Filter, X, CalendarIcon, Columns, Settings
} from "lucide-react";
import { format } from "date-fns@3.6.0";
import svgPaths from "../../imports/svg-q1it1mqwy6";
import Group48097790 from "../../imports/Group48097790";

interface Order {
  id: string;
  customer: string;
  type: string;
  status: string;
  amount: number;
  date: string;
  job?: string;
  facility?: string;
  readyToBill?: boolean;
  csr?: string;
  salesRep?: string;
  generator?: string;
  profile?: string;
  requestedStartDate?: string;
  requestedEndDate?: string;
  jobName?: string;
  invoice?: string;
  tracking?: {
    progress?: number;
    owner?: string;
    nextAction?: string;
    dueDate?: string;
  };
}

interface OrderTrackingFilters {
  workorderNumber: string;
  creationDateFrom: string;
  creationDateTo: string;
  job: string;
  customer: string; // 'all' or customer name
  includeInactive: boolean;
  facilities: string[];
  // More Filters
  readyToBill: string; // 'all', 'yes', 'no'
  csr: string; // 'all' or csr name
  salesRep: string; // 'all' or sales rep name
  generator: string; // 'all' or generator name
  profileNumber: string;
}

interface OrderTrackingTabProps {
  orders: Order[];
  trackingSearchTerm: string;
  setTrackingSearchTerm: (term: string) => void;
  filteredTrackingOrders: Order[];
  handleTrackingSort: (key: string) => void;
  setFilterDialogOpen: (open: boolean) => void;
  exportTrackingOrders: () => void;
  setSelectedOrder: (order: Order) => void;
  setOrderDetailsOpen: (open: boolean) => void;
}

// Sample data for dropdowns
const sampleCustomers = [
  'ABC Manufacturing',
  'XYZ Corp',
  'Tech Solutions',
  'Green Energy Co',
  'Healthcare Plus',
  'Industrial Services'
];

const sampleFacilities = [
  'Calvert City',
  'Louisville Plant',
  'Memphis Facility',
  'Nashville Center',
  'Birmingham Location',
  'Atlanta Warehouse'
];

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

export function OrderTrackingTab({
  orders,
  trackingSearchTerm,
  setTrackingSearchTerm,
  filteredTrackingOrders,
  handleTrackingSort,
  setFilterDialogOpen,
  exportTrackingOrders,
  setSelectedOrder,
  setOrderDetailsOpen
}: OrderTrackingTabProps) {
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [activeFiltersCount, setActiveFiltersCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [entriesPerPage, setEntriesPerPage] = useState(20);
  const [currentPage, setCurrentPage] = useState(1);
  const [visibleColumns, setVisibleColumns] = useState({
    workorder: true,
    generator: true,
    status: true,
    type: true,
    readyToBill: true,
    invoice: true,
    csr: true,
    customerName: true,
    orderDate: true,
    requestedStartDate: true,
    requestedEndDate: true,
    salesRep: true,
    jobName: true,
    facility: true
  });
  const [filters, setFilters] = useState<OrderTrackingFilters>({
    workorderNumber: '',
    creationDateFrom: '',
    creationDateTo: '',
    job: '',
    customer: 'all',
    includeInactive: false,
    facilities: [],
    readyToBill: 'all',
    csr: 'all',
    salesRep: 'all',
    generator: 'all',
    profileNumber: ''
  });

  // Date range picker state
  const [dateRange, setDateRange] = useState<{from: Date | undefined, to: Date | undefined}>({
    from: undefined,
    to: undefined
  });
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  // Job search validation - minimum 3 characters
  const [jobSearchError, setJobSearchError] = useState('');

  // Update active filter count when dateRange changes
  React.useEffect(() => {
    let count = 0;
    if (filters.workorderNumber) count++;
    if (dateRange.from || dateRange.to) count++;
    if (filters.job && filters.job.length >= 3) count++;
    if (filters.customer && filters.customer !== 'all') count++;
    if (filters.facilities.length > 0) count++;
    if (filters.readyToBill !== 'all') count++;
    if (filters.csr && filters.csr !== 'all') count++;
    if (filters.salesRep && filters.salesRep !== 'all') count++;
    if (filters.generator && filters.generator !== 'all') count++;
    if (filters.profileNumber) count++;
    
    setActiveFiltersCount(count);
  }, [filters, dateRange]);

  const handleFilterChange = (key: keyof OrderTrackingFilters, value: any) => {
    if (key === 'job') {
      if (value.length > 0 && value.length < 3) {
        setJobSearchError('Minimum 3 characters required');
      } else {
        setJobSearchError('');
      }
    }

    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
  };

  const handleFacilityToggle = (facility: string) => {
    const newFacilities = filters.facilities.includes(facility)
      ? filters.facilities.filter(f => f !== facility)
      : [...filters.facilities, facility];
    handleFilterChange('facilities', newFacilities);
  };

  const clearAllFilters = () => {
    setFilters({
      workorderNumber: '',
      creationDateFrom: '',
      creationDateTo: '',
      job: '',
      customer: 'all',
      includeInactive: false,
      facilities: [],
      readyToBill: 'all',
      csr: 'all',
      salesRep: 'all',
      generator: 'all',
      profileNumber: ''
    });
    setDateRange({ from: undefined, to: undefined });
    setJobSearchError('');
    setSearchTerm('');
  };

  const handleSearch = () => {
    // Update filters with date range values
    if (dateRange.from) {
      handleFilterChange('creationDateFrom', format(dateRange.from, 'yyyy-MM-dd'));
    }
    if (dateRange.to) {
      handleFilterChange('creationDateTo', format(dateRange.to, 'yyyy-MM-dd'));
    }
    // Trigger any additional search logic here
  };

  const handleColumnVisibilityChange = (column: string, checked: boolean) => {
    setVisibleColumns(prev => ({
      ...prev,
      [column]: checked
    }));
  };

  // Filter orders based on search term and filters
  const getFilteredOrders = () => {
    let filtered = filteredTrackingOrders;
    
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.status.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (order.generator && order.generator.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (order.csr && order.csr.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (order.salesRep && order.salesRep.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    return filtered;
  };

  const getActiveFilterTags = () => {
    const tags = [];
    if (filters.workorderNumber) tags.push({ label: `Workorder: ${filters.workorderNumber}`, key: 'workorderNumber' });
    if (dateRange.from || dateRange.to) {
      const dateRangeLabel = `${dateRange.from ? format(dateRange.from, 'MM/dd/yyyy') : 'Any'} - ${dateRange.to ? format(dateRange.to, 'MM/dd/yyyy') : 'Any'}`;
      tags.push({ label: `Period: ${dateRangeLabel}`, key: 'dateRange' });
    }
    if (filters.job && filters.job.length >= 3) tags.push({ label: `Job: ${filters.job}`, key: 'job' });
    if (filters.customer && filters.customer !== 'all') tags.push({ label: `Customer: ${filters.customer}`, key: 'customer' });
    filters.facilities.forEach(facility => {
      tags.push({ label: `Facility: ${facility}`, key: `facility-${facility}` });
    });
    if (filters.readyToBill !== 'all') tags.push({ label: `Ready to Bill: ${filters.readyToBill}`, key: 'readyToBill' });
    if (filters.csr && filters.csr !== 'all') tags.push({ label: `CSR: ${filters.csr}`, key: 'csr' });
    if (filters.salesRep && filters.salesRep !== 'all') tags.push({ label: `Sales Rep: ${filters.salesRep}`, key: 'salesRep' });
    if (filters.generator && filters.generator !== 'all') tags.push({ label: `Generator: ${filters.generator}`, key: 'generator' });
    if (filters.profileNumber) tags.push({ label: `Profile: ${filters.profileNumber}`, key: 'profileNumber' });
    return tags;
  };

  const removeFilterTag = (tagKey: string) => {
    if (tagKey.startsWith('facility-')) {
      const facility = tagKey.replace('facility-', '');
      handleFacilityToggle(facility);
    } else if (tagKey === 'dateRange') {
      setDateRange({ from: undefined, to: undefined });
      handleFilterChange('creationDateFrom', '');
      handleFilterChange('creationDateTo', '');
    } else {
      const resetValue = ['readyToBill', 'customer', 'csr', 'salesRep', 'generator'].includes(tagKey) ? 'all' : 
                        tagKey === 'facilities' ? [] : '';
      handleFilterChange(tagKey as keyof OrderTrackingFilters, resetValue);
    }
  };

  const allFilteredOrders = getFilteredOrders();
  
  // Pagination logic
  const totalEntries = allFilteredOrders.length;
  const totalPages = Math.ceil(totalEntries / entriesPerPage);
  const startIndex = (currentPage - 1) * entriesPerPage;
  const endIndex = startIndex + entriesPerPage;
  const displayedOrders = allFilteredOrders.slice(startIndex, endIndex);
  
  // Handle entries per page change
  const handleEntriesPerPageChange = (value: string) => {
    const newEntriesPerPage = parseInt(value);
    setEntriesPerPage(newEntriesPerPage);
    setCurrentPage(1); // Reset to first page when changing entries per page
  };
  
  // Handle page change
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  
  // Handle workorder number click
  const handleWorkorderClick = (order: typeof allFilteredOrders[0]) => {
    setSelectedOrder(order);
    setOrderDetailsOpen(true);
  };
  
  // Reset to first page when search results change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters, dateRange]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1>Order Tracking</h1>
      </div>

      {/* New Search Filters Section */}
      <Card className="border border-[#bdc3c7] rounded-[6px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
        <CardContent className="p-[16.909px]">
          <div className="space-y-4">
            {/* Filter Options Header with buttons on the right */}
            <div className="flex items-center justify-between">
              <h4 className="font-normal text-[16px] leading-[24px] text-slate-900">Search Workorders</h4>
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => setShowMoreFilters(!showMoreFilters)}
                  className="h-10 px-4 py-2.5 rounded-[30px] border-[#65b230] text-[#65b230] hover:bg-[#65b230] hover:text-white transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <div className="relative shrink-0 size-5">
                      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                        <g>
                          <path 
                            clipRule="evenodd" 
                            d="M7.5 13.125C7.5 12.9592 7.56585 12.8003 7.68306 12.6831C7.80027 12.5658 7.95924 12.5 8.125 12.5H11.875C12.0408 12.5 12.1997 12.5658 12.3169 12.6831C12.4342 12.8003 12.5 12.9592 12.5 13.125C12.5 13.2908 12.4342 13.4497 12.3169 13.5669C12.1997 13.6842 12.0408 13.75 11.875 13.75H8.125C7.95924 13.75 7.80027 13.6842 7.68306 13.5669C7.56585 13.4497 7.5 13.2908 7.5 13.125ZM5 9.375C5 9.20924 5.06585 9.05027 5.18306 8.93306C5.30027 8.81585 5.45924 8.75 5.625 8.75H14.375C14.5408 8.75 14.6997 8.81585 14.8169 8.93306C14.9342 9.05027 15 9.20924 15 9.375C15 9.54076 14.9342 9.69973 14.8169 9.81694C14.6997 9.93415 14.5408 10 14.375 10H5.625C5.45924 10 5.30027 9.93415 5.18306 9.81694C5.06585 9.69973 5 9.54076 5 9.375ZM2.5 5.625C2.5 5.45924 2.56585 5.30027 2.68306 5.18306C2.80027 5.06585 2.95924 5 3.125 5H16.875C17.0408 5 17.1997 5.06585 17.3169 5.18306C17.4342 5.30027 17.5 5.45924 17.5 5.625C17.5 5.79076 17.4342 5.94973 17.3169 6.06694C17.1997 6.18415 17.0408 6.25 16.875 6.25H3.125C2.95924 6.25 2.80027 6.18415 2.68306 6.06694C2.56585 5.94973 2.5 5.79076 2.5 5.625Z" 
                            fill="currentColor" 
                            fillRule="evenodd" 
                          />
                        </g>
                      </svg>
                    </div>
                    <span className="font-medium text-[14px] uppercase">More Filters</span>
                    {activeFiltersCount > 0 && (
                      <div className="bg-[#ced4da] px-2 py-1 rounded text-[10px] font-semibold text-black">
                        {activeFiltersCount}
                      </div>
                    )}
                  </div>
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearAllFilters}
                  className="h-10 px-[16.909px] py-[8.909px] rounded-[100px] border-[#b9b9b9] text-[#49454f] text-[14px] tracking-[0.4px] leading-[24.5px] uppercase font-medium"
                >
                  CLEAR ALL
                </Button>
                <Button
                  size="sm"
                  onClick={handleSearch}
                  className="h-10 px-[16.909px] py-[8.909px] rounded-[100px] bg-[#64B230] text-white text-[14px] tracking-[0.4px] leading-[24.5px] hover:bg-[#5ba228] uppercase font-medium"
                >
                  <Search className="w-4 h-4 mr-2" />
                  SEARCH
                </Button>
              </div>
            </div>

            {/* Primary Filter Options */}
            <div className="flex flex-wrap gap-4 items-end">
              {/* Workorder # */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Workorder #</Label>
                <Input
                  placeholder="Enter workorder number"
                  value={filters.workorderNumber}
                  onChange={(e) => handleFilterChange('workorderNumber', e.target.value)}
                  className="h-10 rounded-[6px] border-[#bdc3c7]"
                />
              </div>

              {/* Period - Date Range Picker */}
              <div className="flex-1 min-w-[300px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Order Creation Date</Label>
                <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
                  <PopoverTrigger asChild>
                    <Button
                      variant="outline"
                      className="h-10 w-full justify-start text-left rounded-[6px] border-[#bdc3c7] bg-white hover:bg-gray-50"
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {dateRange.from && dateRange.to ? (
                        <span className="text-[14px] text-[#333333]">
                          {format(dateRange.from, "MM/dd/yyyy")} - {format(dateRange.to, "MM/dd/yyyy")}
                        </span>
                      ) : (
                        <span className="text-[14px] text-gray-500">Select date range</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-white shadow-lg border border-gray-200" align="start">
                    <div className="p-4">
                      <div className="text-sm text-blue-600 mb-4">
                        Period
                      </div>
                      <div className="bg-gray-100 p-2 rounded mb-4 text-sm">
                        {dateRange.from && dateRange.to ? (
                          `${format(dateRange.from, "MM/dd/yyyy")} - ${format(dateRange.to, "MM/dd/yyyy")}`
                        ) : (
                          "Select date range"
                        )}
                      </div>
                      <Calendar
                        mode="range"
                        defaultMonth={dateRange.from}
                        selected={dateRange}
                        onSelect={(range) => {
                          setDateRange(range || { from: undefined, to: undefined });
                          if (range?.from && range?.to) {
                            setIsDatePickerOpen(false);
                          }
                        }}
                        numberOfMonths={2}
                        className="rounded-md border-0"
                      />
                    </div>
                  </PopoverContent>
                </Popover>
              </div>

              {/* Job Search */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Job # or Name</Label>
                <div className="space-y-1">
                  <Input
                    placeholder="Min 3 characters required"
                    value={filters.job}
                    onChange={(e) => handleFilterChange('job', e.target.value)}
                    className={`h-10 rounded-[6px] border-[#bdc3c7] ${jobSearchError ? 'border-red-500' : ''}`}
                  />
                  {jobSearchError && (
                    <p className="text-red-500 text-xs">{jobSearchError}</p>
                  )}
                </div>
              </div>

              {/* Customer */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <div className="flex items-center gap-2">
                  <Label className="text-[14px] leading-[20px] text-slate-700">Customer</Label>
                  <div className="flex items-center space-x-2">
                    <Checkbox
                      id="includeInactive"
                      checked={filters.includeInactive}
                      onCheckedChange={(checked) => handleFilterChange('includeInactive', checked)}
                    />
                    <Label htmlFor="includeInactive" className="text-sm text-gray-600">Include Inactive</Label>
                  </div>
                </div>
                <div className="relative">
                  <Select value={filters.customer} onValueChange={(value) => handleFilterChange('customer', value)}>
                    <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                      <SelectValue placeholder="All Customers">
                        <div className="flex items-center justify-between w-full">
                          <span className="text-[14px] text-[#333333]">
                            {filters.customer === 'all' ? "All Customers" : filters.customer}
                          </span>
                          <div className="relative shrink-0 size-[15.99px]">
                            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                              <g opacity="0.5">
                                <path d={svgPaths.p3b222900} stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
                              </g>
                            </svg>
                          </div>
                        </div>
                      </SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Customers</SelectItem>
                      {sampleCustomers.map(customer => (
                        <SelectItem key={customer} value={customer}>{customer}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Facility */}
              <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                <Label className="text-[14px] leading-[20px] text-slate-700">Facility</Label>
                <Select>
                  <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                    <SelectValue>
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[14px] text-[#333333]">
                          {filters.facilities.length === 0 ? "Select facilities" : 
                           filters.facilities.length === 1 ? filters.facilities[0] :
                           `${filters.facilities.length} facilities selected`}
                        </span>
                        <div className="relative shrink-0 size-[15.99px]">
                          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                            <g opacity="0.5">
                              <path d={svgPaths.p3b222900} stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {sampleFacilities.map(facility => (
                      <div key={facility} className="flex items-center space-x-2 px-2 py-1 hover:bg-gray-100 cursor-pointer" onClick={() => handleFacilityToggle(facility)}>
                        <Checkbox
                          checked={filters.facilities.includes(facility)}
                          onCheckedChange={() => handleFacilityToggle(facility)}
                        />
                        <span className="text-sm">{facility}</span>
                      </div>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* More Filters Section */}
            {showMoreFilters && (
              <div className="border-t pt-4 space-y-4">
                <h5 className="font-medium text-[14px] text-slate-700">Additional Filters</h5>
                
                <div className="flex flex-wrap gap-4 items-end">
                  {/* Ready to Bill */}
                  <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                    <Label className="text-[14px] leading-[20px] text-slate-700">Ready to Bill</Label>
                    <Select value={filters.readyToBill} onValueChange={(value) => handleFilterChange('readyToBill', value)}>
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

                  {/* CSR */}
                  <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                    <Label className="text-[14px] leading-[20px] text-slate-700">Customer Service Rep</Label>
                    <Select value={filters.csr} onValueChange={(value) => handleFilterChange('csr', value)}>
                      <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                        <SelectValue>
                          <div className="flex items-center justify-between w-full">
                            <span className="text-[14px] text-[#333333]">
                              {filters.csr === 'all' ? "All CSRs" : filters.csr}
                            </span>
                            <div className="relative shrink-0 size-[15.99px]">
                              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                                <g opacity="0.5">
                                  <path d={svgPaths.p3b222900} stroke="var(--stroke-0, #333333)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.3325" />
                                </g>
                              </svg>
                            </div>
                          </div>
                        </SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All CSRs</SelectItem>
                        {sampleCSRs.map(csr => (
                          <SelectItem key={csr} value={csr}>{csr}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Sales Rep */}
                  <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                    <Label className="text-[14px] leading-[20px] text-slate-700">Sales Rep</Label>
                    <Select value={filters.salesRep} onValueChange={(value) => handleFilterChange('salesRep', value)}>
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
                    <Select value={filters.generator} onValueChange={(value) => handleFilterChange('generator', value)}>
                      <SelectTrigger className="h-10 rounded-[6px] border-[#bdc3c7]">
                        <SelectValue placeholder="Select generator" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Generators</SelectItem>
                        {sampleGenerators.map(generator => (
                          <SelectItem key={generator} value={generator}>{generator}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Profile # */}
                  <div className="flex-1 min-w-[200px] space-y-[9.715px]">
                    <Label className="text-[14px] leading-[20px] text-slate-700">Profile #</Label>
                    <Input
                      placeholder="Enter profile number"
                      value={filters.profileNumber}
                      onChange={(e) => handleFilterChange('profileNumber', e.target.value)}
                      className="h-10 rounded-[6px] border-[#bdc3c7]"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Active Filters */}
            {activeFiltersCount > 0 && (
              <div className="border-t border-slate-200 pt-3 space-y-2">
                <p className="text-[12px] leading-[16px] text-slate-600">Active filters:</p>
                <div className="flex flex-wrap gap-2">
                  {getActiveFilterTags().map((tag, index) => (
                    <div key={index} className="flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">
                      <span>{tag.label}</span>
                      <button
                        onClick={() => removeFilterTag(tag.key)}
                        className="hover:bg-blue-200 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results Section */}
      <Card className="border border-[#bdc3c7] rounded-[6px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <div className="space-y-1">
            <CardTitle className="text-[16px] leading-[24px] text-slate-900">Orders ({totalEntries})</CardTitle>
          </div>
          <div className="flex items-center space-x-2">
            {/* Quick Search */}
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-gray-500" />
              <Input
                placeholder="Search orders..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-8 h-9 w-[250px] text-sm"
              />
            </div>
            {/* Column Visibility */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9">
                  <Columns className="h-4 w-4 mr-2" />
                  Columns
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[200px]">
                {Object.entries(visibleColumns).map(([key, value]) => (
                  <DropdownMenuCheckboxItem
                    key={key}
                    className="capitalize"
                    checked={value}
                    onCheckedChange={(checked) => handleColumnVisibilityChange(key, checked)}
                  >
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </DropdownMenuCheckboxItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
            {/* Export */}
            <Button 
              variant="outline" 
              size="sm" 
              onClick={exportTrackingOrders}
              className="h-9"
            >
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  {visibleColumns.workorder && (
                    <TableHead 
                      className="cursor-pointer select-none"
                      onClick={() => handleTrackingSort('id')}
                    >
                      <div className="flex items-center gap-1">
                        Workorder #
                        <ArrowUpDown className="h-4 w-4" />
                      </div>
                    </TableHead>
                  )}
                  {visibleColumns.generator && (
                    <TableHead>Generator</TableHead>
                  )}
                  {visibleColumns.status && (
                    <TableHead 
                      className="cursor-pointer select-none"
                      onClick={() => handleTrackingSort('status')}
                    >
                      <div className="flex items-center gap-1">
                        Status
                        <ArrowUpDown className="h-4 w-4" />
                      </div>
                    </TableHead>
                  )}
                  {visibleColumns.type && (
                    <TableHead>Type</TableHead>
                  )}
                  {visibleColumns.readyToBill && (
                    <TableHead>Ready to Bill</TableHead>
                  )}
                  {visibleColumns.invoice && (
                    <TableHead>Invoice</TableHead>
                  )}
                  {visibleColumns.csr && (
                    <TableHead>CSR</TableHead>
                  )}
                  {visibleColumns.customerName && (
                    <TableHead 
                      className="cursor-pointer select-none"
                      onClick={() => handleTrackingSort('customer')}
                    >
                      <div className="flex items-center gap-1">
                        Customer Name
                        <ArrowUpDown className="h-4 w-4" />
                      </div>
                    </TableHead>
                  )}
                  {visibleColumns.orderDate && (
                    <TableHead 
                      className="cursor-pointer select-none"
                      onClick={() => handleTrackingSort('date')}
                    >
                      <div className="flex items-center gap-1">
                        Order Date
                        <ArrowUpDown className="h-4 w-4" />
                      </div>
                    </TableHead>
                  )}
                  {visibleColumns.requestedStartDate && (
                    <TableHead>Requested Start</TableHead>
                  )}
                  {visibleColumns.requestedEndDate && (
                    <TableHead>Requested End</TableHead>
                  )}
                  {visibleColumns.salesRep && (
                    <TableHead>Sales Rep</TableHead>
                  )}
                  {visibleColumns.jobName && (
                    <TableHead>Job Name</TableHead>
                  )}
                  {visibleColumns.facility && (
                    <TableHead>Facility</TableHead>
                  )}
                </TableRow>
              </TableHeader>
              <TableBody>
                {displayedOrders.length === 0 ? (
                  <TableRow>
                    <TableCell 
                      colSpan={Object.values(visibleColumns).filter(Boolean).length} 
                      className="h-24 text-center"
                    >
                      No results found.
                    </TableCell>
                  </TableRow>
                ) : (
                  displayedOrders.map((order) => {
                    const progressPercent = order.status === 'Completed' ? 100 :
                                          order.status === 'In Progress' ? 60 :
                                          order.status === 'Pending' ? 20 : 0;
                    
                    return (
                      <TableRow key={order.id}>
                        {visibleColumns.workorder && (
                          <TableCell>
                            <button
                              onClick={() => handleWorkorderClick(order)}
                              className="text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                            >
                              {order.id}
                            </button>
                          </TableCell>
                        )}
                        {visibleColumns.generator && (
                          <TableCell>{order.generator || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.status && (
                          <TableCell>
                            <Badge 
                              variant={order.status === 'Completed' ? 'default' : 
                                      order.status === 'In Progress' ? 'secondary' :
                                      order.status === 'Pending' ? 'outline' : 'destructive'}
                            >
                              {order.status}
                            </Badge>
                          </TableCell>
                        )}
                        {visibleColumns.type && (
                          <TableCell>{order.type}</TableCell>
                        )}
                        {visibleColumns.readyToBill && (
                          <TableCell>
                            <Badge variant={order.readyToBill ? 'default' : 'secondary'}>
                              {order.readyToBill ? 'Yes' : 'No'}
                            </Badge>
                          </TableCell>
                        )}
                        {visibleColumns.invoice && (
                          <TableCell>{order.invoice || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.csr && (
                          <TableCell>{order.csr || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.customerName && (
                          <TableCell>{order.customer}</TableCell>
                        )}
                        {visibleColumns.orderDate && (
                          <TableCell>{order.date}</TableCell>
                        )}
                        {visibleColumns.requestedStartDate && (
                          <TableCell>{order.requestedStartDate || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.requestedEndDate && (
                          <TableCell>{order.requestedEndDate || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.salesRep && (
                          <TableCell>{order.salesRep || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.jobName && (
                          <TableCell>{order.jobName || 'N/A'}</TableCell>
                        )}
                        {visibleColumns.facility && (
                          <TableCell>{order.facility || 'N/A'}</TableCell>
                        )}
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Pagination Component - Custom implementation with show entries */}
      <div className="w-full flex items-center justify-between bg-white p-4 border-t">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600">Show</span>
          <Select value={entriesPerPage.toString()} onValueChange={handleEntriesPerPageChange}>
            <SelectTrigger className="w-[70px] h-8 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="10">10</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-gray-600">entries</span>
        </div>
        
        <div className="text-sm text-gray-600">
          Showing {startIndex + 1} to {Math.min(endIndex, totalEntries)} of {totalEntries} entries
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(1)}
            disabled={currentPage === 1}
            className="text-sm px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            First
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="text-sm px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Previous
          </Button>
          
          {/* Page numbers */}
          <div className="flex items-center gap-1">
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              
              return (
                <Button
                  key={pageNum}
                  variant={currentPage === pageNum ? "default" : "outline"}
                  size="sm"
                  onClick={() => handlePageChange(pageNum)}
                  className={`w-8 h-8 text-sm p-0 ${
                    currentPage === pageNum 
                      ? 'bg-[#64B230] text-white hover:bg-[#5ba228]' 
                      : 'hover:bg-gray-100'
                  }`}
                >
                  {pageNum}
                </Button>
              );
            })}
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="text-sm px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Next
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handlePageChange(totalPages)}
            disabled={currentPage === totalPages}
            className="text-sm px-3 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Last
          </Button>
        </div>
      </div>
    </div>
  );
}