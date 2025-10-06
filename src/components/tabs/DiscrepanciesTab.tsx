import React from 'react';
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { 
  Plus, Download, AlertTriangle, Clock, CheckCircle, TrendingUp, 
  User, Eye, Edit
} from "lucide-react";

interface Discrepancy {
  id: string;
  type: string;
  orderId: string;
  customer: string;
  description: string;
  status: string;
  priority: string;
  reportedDate: string;
  reportedBy: string;
  assignedTo: string;
  category: string;
  impact: string;
}

interface DiscrepanciesTabProps {
  discrepancies: Discrepancy[];
  setSelectedDiscrepancy: (discrepancy: Discrepancy) => void;
  setDiscrepancyDetailsOpen: (open: boolean) => void;
}

export function DiscrepanciesTab({
  discrepancies,
  setSelectedDiscrepancy,
  setDiscrepancyDetailsOpen
}: DiscrepanciesTabProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-[24px] font-bold text-primary">Discrepancy Management</h1>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Report Discrepancy
          </Button>
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Discrepancy Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Open</p>
                <p className="text-xl font-semibold">{discrepancies.filter(d => d.status === 'Open').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                <Clock className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">In Review</p>
                <p className="text-xl font-semibold">{discrepancies.filter(d => d.status === 'In Review').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle className="w-4 h-4 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Resolved</p>
                <p className="text-xl font-semibold">{discrepancies.filter(d => d.status === 'Resolved').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">High Priority</p>
                <p className="text-xl font-semibold">{discrepancies.filter(d => d.priority === 'High').length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Discrepancies Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Discrepancy List</CardTitle>
            <div className="flex items-center gap-2">
              <Select defaultValue="all">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="in-review">In Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                </SelectContent>
              </Select>
              <Select defaultValue="all-priority">
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all-priority">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Discrepancy ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Reported Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {discrepancies.map((discrepancy) => (
                <TableRow key={discrepancy.id}>
                  <TableCell>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-blue-600 hover:text-blue-800"
                      onClick={() => {
                        setSelectedDiscrepancy(discrepancy);
                        setDiscrepancyDetailsOpen(true);
                      }}
                    >
                      {discrepancy.id}
                    </Button>
                  </TableCell>
                  <TableCell>{discrepancy.type}</TableCell>
                  <TableCell>
                    <Button 
                      variant="link" 
                      className="p-0 h-auto text-blue-600 hover:text-blue-800"
                    >
                      {discrepancy.orderId}
                    </Button>
                  </TableCell>
                  <TableCell>{discrepancy.customer}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        discrepancy.priority === 'High' ? 'destructive' : 
                        discrepancy.priority === 'Medium' ? 'secondary' : 
                        'outline'
                      }
                    >
                      {discrepancy.priority}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span className="text-sm">
                      {discrepancy.status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-gray-400" />
                      <span className="text-sm">{discrepancy.assignedTo}</span>
                    </div>
                  </TableCell>
                  <TableCell>{discrepancy.reportedDate}</TableCell>
                  <TableCell>
                    <div className="flex gap-1">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => {
                          setSelectedDiscrepancy(discrepancy);
                          setDiscrepancyDetailsOpen(true);
                        }}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}