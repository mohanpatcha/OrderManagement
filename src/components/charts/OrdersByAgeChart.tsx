import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { RefreshCw } from "lucide-react";
import { STATUS_COLOR_MAP } from "../../constants/dashboardCharts";

interface OrdersByAgeChartProps {
  ordersByAgeData: any[];
  refreshKey?: number;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function OrdersByAgeChart({ 
  ordersByAgeData, 
  refreshKey = 0, 
  onRefresh,
  isRefreshing = false 
}: OrdersByAgeChartProps) {
  // Get all possible statuses for consistent ordering (excluding Pending and In Progress)
  const statusOrder = ['New', 'Submitted', 'Scheduled', 'Serviced', 'Received', 'Hold'];
  
  // Custom tooltip to show breakdown of statuses
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const totalOrders = payload.reduce((sum: number, item: any) => sum + (item.value || 0), 0);
      
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-semibold text-gray-900 mb-2">{`${label}: ${totalOrders} total orders`}</p>
          {payload
            .filter((item: any) => item.value > 0)
            .sort((a: any, b: any) => statusOrder.indexOf(a.dataKey) - statusOrder.indexOf(b.dataKey))
            .map((item: any, index: number) => (
              <p key={index} className="text-sm" style={{ color: item.color }}>
                {`${item.dataKey}: ${item.value} orders`}
              </p>
            ))
          }
        </div>
      );
    }
    return null;
  };

  return (
    <Card className="lg:col-span-2" key={refreshKey}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Open Orders by Age</CardTitle>
            <p className="text-sm text-gray-600">Distribution of open orders by age ranges with status breakdown</p>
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
          <BarChart data={ordersByAgeData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            {statusOrder.map((status) => (
              <Bar 
                key={status}
                dataKey={status}
                stackId="age"
                fill={STATUS_COLOR_MAP[status] || '#6b7280'}
                name={status}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}