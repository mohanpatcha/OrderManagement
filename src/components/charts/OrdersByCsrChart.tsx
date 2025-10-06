import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts";
import { RefreshCw } from "lucide-react";

interface OrdersByCsrChartProps {
  ordersByCsrData: any[];
  onBarClick: (data: any, chartType: 'csr') => void;
  refreshKey?: number;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function OrdersByCsrChart({ 
  ordersByCsrData, 
  onBarClick, 
  refreshKey = 0, 
  onRefresh,
  isRefreshing = false 
}: OrdersByCsrChartProps) {
  return (
    <Card key={refreshKey}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Open Orders by CSR</CardTitle>
            <p className="text-sm text-gray-600">Click on any bar to view detailed table</p>
          </div>
          {onRefresh && (
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={onRefresh}
              disabled={isRefreshing}
              className="h-8 w-8 p-0"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={ordersByCsrData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
            <YAxis />
            <Tooltip />
            <Bar 
              dataKey="orders" 
              fill="#64B230" 
              onClick={(data) => onBarClick(data, 'csr')}
              className="cursor-pointer"
            />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}