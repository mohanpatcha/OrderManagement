import React, { useState } from 'react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LabelList } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Plus, Minus, Settings2, RefreshCw } from "lucide-react";
import { ALL_FACILITY_REVENUE_DATA, LINE_OF_BUSINESS_COLORS } from "../../constants/dashboardCharts";

interface FacilityServiceChartProps {
  onBarClick?: (data: any) => void;
  refreshKey?: number;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function FacilityServiceChart({ 
  onBarClick, 
  refreshKey = 0, 
  onRefresh,
  isRefreshing = false 
}: FacilityServiceChartProps) {
  
  // Chart data using Lines of Business from constants
  const chartData = ALL_FACILITY_REVENUE_DATA;

  // State for facility selection - start with first 8 selected for better visualization
  const [selectedFacilities, setSelectedFacilities] = useState<string[]>([
    'Facility A', 'Facility B', 'Facility C', 'Facility D', 
    'Facility E', 'Facility F', 'Facility G', 'Facility H'
  ]);

  // State for chart zoom level
  const [zoomLevel, setZoomLevel] = useState(60); // Default max value of 60 to accommodate larger dataset

  // Filter data based on selected facilities
  const displayData = selectedFacilities.length > 0 
    ? chartData.filter(item => selectedFacilities.includes(item.facility))
    : chartData;

  // Available facilities for dropdown
  const allFacilities = chartData.map(item => item.facility);

  // Custom label component for displaying values inside bars
  const CustomLabel = (props: any) => {
    const { x, y, width, height, value } = props;
    
    // Only show label if segment is tall enough and value is significant
    if (height < 20 || value < 1.5) return null;
    
    // Clean the value to prevent precision issues
    const cleanValue = parseFloat(Number(value).toFixed(1));
    
    return (
      <text 
        x={x + width / 2} 
        y={y + height / 2} 
        textAnchor="middle" 
        dominantBaseline="middle" 
        fill="white" 
        fontSize={10}
        fontWeight="500"
      >
        {cleanValue}M
      </text>
    );
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      // Find the revenue data point
      const revenueData = payload.find((p: any) => p.dataKey === 'totalRevenue');
      const barData = payload.filter((p: any) => p.dataKey !== 'totalRevenue');
      
      // Calculate total with precision handling
      const total = barData.reduce((sum: number, pld: any) => {
        const cleanValue = parseFloat(Number(pld.value).toFixed(1));
        return sum + cleanValue;
      }, 0);
      const cleanTotal = parseFloat(total.toFixed(1));

      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg max-w-xs">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {barData.map((pld: any, index: number) => {
            const cleanValue = parseFloat(Number(pld.value).toFixed(1));
            return (
              cleanValue > 0 && (
                <div key={index} className="flex items-center gap-2 text-sm mb-1">
                  <div 
                    className="w-3 h-3 rounded-sm flex-shrink-0" 
                    style={{ backgroundColor: pld.color }}
                  />
                  <span className="text-gray-600 text-xs truncate">{pld.name}:</span>
                  <span className="font-medium">${cleanValue}M</span>
                </div>
              )
            );
          })}
          <div className="mt-2 pt-2 border-t border-gray-100">
            <span className="text-sm font-medium text-gray-900">
              Stack Total: ${cleanTotal}M
            </span>
          </div>
          {revenueData && (
            <div className="mt-1">
              <span className="text-sm font-medium text-red-600">
                Total Revenue: ${revenueData.value}M
              </span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const handleFacilityToggle = (facility: string, checked: boolean) => {
    if (checked) {
      setSelectedFacilities([...selectedFacilities, facility]);
    } else {
      setSelectedFacilities(selectedFacilities.filter(f => f !== facility));
    }
  };

  const handleSelectAll = () => {
    setSelectedFacilities(allFacilities);
  };

  const handleDeselectAll = () => {
    setSelectedFacilities([]);
  };

  // Zoom functionality
  const handleZoomIn = () => {
    setZoomLevel(prev => Math.max(15, prev - 5));
  };

  const handleZoomOut = () => {
    setZoomLevel(prev => Math.min(70, prev + 5));
  };

  // Generate ticks based on zoom level
  const generateTicks = (maxValue: number) => {
    const cleanRound = (num: number, decimals: number = 1) => {
      const factor = Math.pow(10, decimals);
      const rounded = Math.round(num * factor) / factor;
      return parseFloat(rounded.toFixed(decimals));
    };

    if (maxValue <= 15) {
      const ticks = [];
      for (let i = 0; i <= maxValue; i += 2) {
        ticks.push(cleanRound(i));
      }
      return ticks;
    } else if (maxValue <= 30) {
      const ticks = [];
      for (let i = 0; i <= maxValue; i += 5) {
        ticks.push(cleanRound(i));
      }
      return ticks;
    } else if (maxValue <= 50) {
      const ticks = [];
      for (let i = 0; i <= maxValue; i += 10) {
        ticks.push(cleanRound(i));
      }
      return ticks;
    } else {
      const ticks = [];
      for (let i = 0; i <= maxValue; i += 10) {
        ticks.push(cleanRound(i));
      }
      return ticks;
    }
  };

  const chartTicks = generateTicks(zoomLevel);

  return (
    <Card className="lg:col-span-2" key={refreshKey}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle>Open Orders by Designated Facility & Line of Business</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Revenue analysis across facilities with line of business breakdown</p>
          </div>
          
          {/* Chart Controls */}
          <div className="flex items-center gap-6">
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
            {/* Zoom Controls */}
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Zoom</span>
              <div className="flex items-center gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleZoomOut}
                  disabled={zoomLevel >= 70}
                  className="h-8 w-8 p-0"
                >
                  <Minus className="h-4 w-4" />
                </Button>
                <span className="text-sm text-gray-600 px-2 min-w-[3rem] text-center">
                  0-{zoomLevel}
                </span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleZoomIn}
                  disabled={zoomLevel <= 15}
                  className="h-8 w-8 p-0"
                >
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Facility Selection */}
            <div className="flex items-center gap-4">
              <p className="text-sm text-gray-600">Select Facilities</p>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-48 justify-between">
                    <span className="text-sm">
                      {selectedFacilities.length === 0 ? 'No facilities selected' :
                       selectedFacilities.length === allFacilities.length ? 'All facilities selected' :
                       `${selectedFacilities.length} facilities selected`}
                    </span>
                    <Settings2 className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 p-3" align="end">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-medium">Select Facilities</h4>
                      <div className="flex gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleSelectAll}
                          className="h-6 px-2 text-xs"
                        >
                          All
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={handleDeselectAll}
                          className="h-6 px-2 text-xs"
                        >
                          None
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                      {allFacilities.map((facility) => (
                        <div key={facility} className="flex items-center space-x-2">
                          <Checkbox
                            id={facility}
                            checked={selectedFacilities.includes(facility)}
                            onCheckedChange={(checked) => 
                              handleFacilityToggle(facility, checked as boolean)
                            }
                          />
                          <label
                            htmlFor={facility}
                            className="text-xs font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {facility}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </div>

        {/* Selected Facilities Display with individual facility tags */}
        {selectedFacilities.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedFacilities.map(facility => (
              <div key={facility} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {facility}
                <button 
                  onClick={() => handleFacilityToggle(facility, false)}
                  className="hover:bg-blue-200 rounded-full p-0.5"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </CardHeader>

      <CardContent>
        {/* Chart Container */}
        <div className="w-full">
          <ResponsiveContainer width="100%" height={650}>
            <ComposedChart 
              data={displayData} 
              margin={{ left: 60, right: 60, top: 20, bottom: 30 }}
            >
              {/* Grid */}
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="#e5e7eb" 
                horizontal={true}
                vertical={true}
              />
              
              {/* X-axis (facility names) */}
              <XAxis 
                type="category" 
                dataKey="facility" 
                tick={{ fontSize: 12, fill: '#6b7280', angle: -45, textAnchor: 'end' }}
                axisLine={{ stroke: '#d1d5db' }}
                tickLine={{ stroke: '#d1d5db' }}
                height={80}
              />
              
              {/* Left Y-axis for stacked bars */}
              <YAxis 
                yAxisId="left"
                type="number"
                domain={[0, zoomLevel]}
                tickCount={chartTicks.length}
                ticks={chartTicks}
                tickFormatter={(value) => {
                  const numValue = Number(value);
                  if (numValue === 0 || !isFinite(numValue) || isNaN(numValue)) {
                    return '0';
                  }
                  let cleanValue = Math.round(numValue * 10) / 10;
                  cleanValue = parseFloat(cleanValue.toFixed(1));
                  if (Math.abs(cleanValue - Math.round(cleanValue)) < 0.0001) {
                    cleanValue = Math.round(cleanValue);
                  }
                  return `${cleanValue.toFixed(1)}M`;
                }}
                allowDecimals={true}
                tick={{ fontSize: 11, fill: '#6b7280' }}
                axisLine={{ stroke: '#d1d5db' }}
                tickLine={{ stroke: '#d1d5db' }}
                width={60}
              />

              {/* Right Y-axis for revenue line */}
              <YAxis 
                yAxisId="right"
                orientation="right"
                type="number"
                domain={[0, 'dataMax']}
                tickFormatter={(value) => `$${value}M`}
                tick={{ fontSize: 11, fill: '#dc2626' }}
                axisLine={{ stroke: '#dc2626' }}
                tickLine={{ stroke: '#dc2626' }}
                width={60}
              />
              
              {/* Custom Tooltip */}
              <Tooltip content={<CustomTooltip />} />

              {/* Waste Disposal & Transportation Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Waste Disposal & Transportation" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Waste Disposal & Transportation']}
                name="Waste Disposal & Transportation"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Lab Pack Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Lab Pack" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Lab Pack']}
                name="Lab Pack"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Household Hazardous Waste Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Household Hazardous Waste" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Household Hazardous Waste']}
                name="Household Hazardous Waste"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Emergency Response Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Emergency Response Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Emergency Response Services']}
                name="Emergency Response Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Electronic Recycling & Data Management Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Electronic Recycling & Data Management Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Electronic Recycling & Data Management Services']}
                name="Electronic Recycling & Data Management Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Universal Waste Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Universal Waste Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Universal Waste Services']}
                name="Universal Waste Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* DEA Destruction Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="DEA Destruction Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['DEA Destruction Services']}
                name="DEA Destruction Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Resource Circularity, Sustainability and Recycling Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Resource Circularity, Sustainability and Recycling Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Resource Circularity, Sustainability and Recycling Services']}
                name="Resource Circularity, Sustainability and Recycling Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Onsite Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Onsite Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Onsite Services']}
                name="Onsite Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Professional Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Professional Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Professional Services']}
                name="Professional Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Soil Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Soil Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Soil Services']}
                name="Soil Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Dredge Services Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Dredge Services" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Dredge Services']}
                name="Dredge Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Remediation Bar */}
              <Bar 
                yAxisId="left"
                dataKey="Remediation" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['Remediation']}
                name="Remediation"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* PFAS Bar */}
              <Bar 
                yAxisId="left"
                dataKey="PFAS" 
                stackId="stack" 
                fill={LINE_OF_BUSINESS_COLORS['PFAS']}
                name="PFAS"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Total Revenue Line */}
              <Line 
                yAxisId="right"
                type="monotone" 
                dataKey="totalRevenue" 
                stroke="#dc2626" 
                strokeWidth={3}
                dot={{ fill: '#dc2626', strokeWidth: 2, r: 4 }}
                activeDot={{ r: 6, stroke: '#dc2626', strokeWidth: 2, fill: '#ffffff' }}
                name="Total Revenue"
              />
            </ComposedChart>
          </ResponsiveContainer>

          {/* Legend positioned at the bottom */}
          <div className="flex justify-center gap-2 mt-6 flex-wrap">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Waste Disposal & Transportation'] }} />
              <span className="text-xs text-gray-700">Waste Disposal & Transportation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Lab Pack'] }} />
              <span className="text-xs text-gray-700">Lab Pack</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Household Hazardous Waste'] }} />
              <span className="text-xs text-gray-700">Household Hazardous Waste</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Emergency Response Services'] }} />
              <span className="text-xs text-gray-700">Emergency Response Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Electronic Recycling & Data Management Services'] }} />
              <span className="text-xs text-gray-700">Electronic Recycling & Data Mgmt</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Universal Waste Services'] }} />
              <span className="text-xs text-gray-700">Universal Waste Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['DEA Destruction Services'] }} />
              <span className="text-xs text-gray-700">DEA Destruction Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Resource Circularity, Sustainability and Recycling Services'] }} />
              <span className="text-xs text-gray-700">Resource Circularity & Recycling</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Onsite Services'] }} />
              <span className="text-xs text-gray-700">Onsite Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Professional Services'] }} />
              <span className="text-xs text-gray-700">Professional Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Soil Services'] }} />
              <span className="text-xs text-gray-700">Soil Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Dredge Services'] }} />
              <span className="text-xs text-gray-700">Dredge Services</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['Remediation'] }} />
              <span className="text-xs text-gray-700">Remediation</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: LINE_OF_BUSINESS_COLORS['PFAS'] }} />
              <span className="text-xs text-gray-700">PFAS</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-[2px] bg-[#dc2626]" />
              <span className="text-xs text-gray-700">Total Revenue</span>
            </div>
          </div>

          {/* Y-axis labels */}
          <div className="flex justify-between items-center text-center text-sm text-gray-600 mt-2">
            <span>Revenue by Line of Business (Million $)</span>
            <span>Total Revenue (Million $)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}