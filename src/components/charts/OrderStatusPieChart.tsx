import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { RefreshCw } from "lucide-react";

interface OrderStatusPieChartProps {
  orderStatusData: any[];
  onPieClick: (data: any, index: number) => void;
  refreshKey?: number;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function OrderStatusPieChart({ 
  orderStatusData, 
  onPieClick, 
  refreshKey = 0, 
  onRefresh,
  isRefreshing = false 
}: OrderStatusPieChartProps) {
  return (
    <Card key={refreshKey}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Open Orders by Status</CardTitle>
            <p className="text-sm text-gray-600">Click on any section to view detailed table</p>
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
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={orderStatusData}
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={0}
              fill="#8884d8"
              dataKey="value"
              onClick={onPieClick}
              className="cursor-pointer"
              label={({ name, percentage }) => `${name} ${percentage}%`}
              labelLine={true}
              fontSize={12}
            >
              {orderStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: any, name: any, props: any) => [
                `${value} orders (${props.payload.percentage}%)`,
                props.payload.name
              ]}
            />
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}