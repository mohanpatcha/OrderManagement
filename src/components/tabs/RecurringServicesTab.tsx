import React from 'react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Switch } from "../ui/switch";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "../ui/tooltip";
import { toast } from "sonner@2.0.3";
import { 
  Plus, RefreshCw, Calendar, TrendingUp, Edit, Archive, Eye,
  Play, Pause
} from "lucide-react";

interface RecurringService {
  id: string;
  customer: string;
  serviceType: string;
  frequency: string;
  nextService: string;
  status: string;
  autoGenerate: boolean;
}

interface RecurringServicesTabProps {
  recurringServices: RecurringService[];
  setRecurringServices: React.Dispatch<React.SetStateAction<RecurringService[]>>;
  setNewServiceDialogOpen: (open: boolean) => void;
  onServiceView?: (service: RecurringService) => void;
  onServiceEdit?: (service: RecurringService) => void;
  onServiceSchedule?: (service: RecurringService) => void;
  onServicePause?: (service: RecurringService) => void;
  onServiceResume?: (service: RecurringService) => void;
  onServiceArchive?: (service: RecurringService) => void;
}

export function RecurringServicesTab({
  recurringServices,
  setRecurringServices,
  setNewServiceDialogOpen,
  onServiceView,
  onServiceEdit,
  onServiceSchedule,
  onServicePause,
  onServiceResume,
  onServiceArchive
}: RecurringServicesTabProps) {
  return (
    <TooltipProvider>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-[24px] font-bold text-primary">Recurring Services</h1>
          <Button onClick={() => setNewServiceDialogOpen(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Recurring Service
          </Button>
        </div>

        {/* Recurring Services Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <RefreshCw className="w-4 h-4 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Services</p>
                  <p className="text-xl font-semibold">{recurringServices.filter(s => s.status === 'Active').length}</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Due This Week</p>
                  <p className="text-xl font-semibold">5</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Monthly Revenue</p>
                  <p className="text-xl font-semibold">$45,200</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recurring Services Table */}
        <Card>
          <CardHeader>
            <CardTitle>Active Recurring Services</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Service ID</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Service Type</TableHead>
                  <TableHead>Frequency</TableHead>
                  <TableHead>Next Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Auto Generate</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recurringServices.map((service) => (
                  <TableRow key={service.id}>
                    <TableCell>
                      <Button 
                        variant="link" 
                        className="p-0 h-auto text-blue-600 hover:text-blue-800"
                        onClick={() => onServiceView?.(service)}
                      >
                        {service.id}
                      </Button>
                    </TableCell>
                    <TableCell>{service.customer}</TableCell>
                    <TableCell>{service.serviceType}</TableCell>
                    <TableCell>
                      <Badge variant="outline">
                        {service.frequency}
                      </Badge>
                    </TableCell>
                    <TableCell>{service.nextService}</TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {service.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Switch 
                          checked={service.autoGenerate}
                          onCheckedChange={(checked) => {
                            setRecurringServices(prev => 
                              prev.map(s => 
                                s.id === service.id 
                                  ? { ...s, autoGenerate: checked }
                                  : s
                              )
                            );
                            toast.success(
                              `Auto-generation ${checked ? 'enabled' : 'disabled'} for ${service.id}`
                            );
                          }}
                          className="scale-75"
                        />
                        <span className="text-xs text-gray-600">
                          {service.autoGenerate ? 'On' : 'Off'}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex gap-1">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => onServiceView?.(service)}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View Service Details</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => onServiceEdit?.(service)}
                            >
                              <Edit className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit Service</TooltipContent>
                        </Tooltip>
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => onServiceSchedule?.(service)}
                            >
                              <Calendar className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Schedule Service</TooltipContent>
                        </Tooltip>
                        
                        {service.status === 'Active' ? (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => onServicePause?.(service)}
                              >
                                <Pause className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Pause Service</TooltipContent>
                          </Tooltip>
                        ) : (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button 
                                variant="ghost" 
                                size="sm"
                                onClick={() => onServiceResume?.(service)}
                              >
                                <Play className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Resume Service</TooltipContent>
                          </Tooltip>
                        )}
                        
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => onServiceArchive?.(service)}
                            >
                              <Archive className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Archive Service</TooltipContent>
                        </Tooltip>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </TooltipProvider>
  );
}