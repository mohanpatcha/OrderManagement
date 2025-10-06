import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LabelList } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";

interface FacilityRevenueChartData {
  facility: string;
  hazardousWasteTreatment: number;
  nonHazardousDisposal: number;
  esolServices: number;
}

interface FacilityRevenueChartProps {
  facilityRevenueData?: FacilityRevenueChartData[];
  selectedFacilities: string[];
  setSelectedFacilities: (facilities: string[]) => void;
  availableFacilities: string[];
  onBarClick?: (data: any) => void;
}

export function FacilityRevenueChart({ 
  facilityRevenueData, 
  selectedFacilities, 
  setSelectedFacilities, 
  availableFacilities,
  onBarClick 
}: FacilityRevenueChartProps) {
  
  // Chart data exactly matching the image
  const chartData: FacilityRevenueChartData[] = [
    {
      facility: 'Facility A',
      hazardousWasteTreatment: 12.5,
      nonHazardousDisposal: 7.1,
      esolServices: 3.5
    },
    {
      facility: 'Facility B',
      hazardousWasteTreatment: 8.2,
      nonHazardousDisposal: 5.6,
      esolServices: 2.8
    },
    {
      facility: 'Facility C',
      hazardousWasteTreatment: 15.0,
      nonHazardousDisposal: 10.3,
      esolServices: 4.6
    },
    {
      facility: 'Facility D',
      hazardousWasteTreatment: 9.8,
      nonHazardousDisposal: 6.9,
      esolServices: 3.1
    },
    {
      facility: 'Facility E',
      hazardousWasteTreatment: 11.3,
      nonHazardousDisposal: 8.0,
      esolServices: 2.9
    }
  ];

  // Filter data based on selected facilities or show all if none selected
  const displayData = selectedFacilities.length > 0 
    ? chartData.filter(item => selectedFacilities.includes(item.facility))
    : chartData;

  // Available facilities for dropdown
  const allFacilities = chartData.map(item => item.facility);

  // Custom label component for displaying values inside bars
  const CustomLabel = (props: any) => {
    const { x, y, width, height, value } = props;
    
    // Only show label if segment is wide enough and value is significant
    if (width < 30 || value < 1) return null;
    
    return (
      <text 
        x={x + width / 2} 
        y={y + height / 2} 
        textAnchor="middle" 
        dominantBaseline="middle" 
        fill="white" 
        fontSize={12}
        fontWeight="500"
      >
        {value}M
      </text>
    );
  };

  // Custom legend component positioned to the right
  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <div className="flex flex-col gap-2 ml-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2">
            <div 
              className="w-4 h-4 rounded-sm" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-700">{entry.value}</span>
          </div>
        ))}
      </div>
    );
  };

  // Custom tooltip
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium text-gray-900 mb-2">{label}</p>
          {payload.map((pld: any, index: number) => (
            <div key={index} className="flex items-center gap-2 text-sm">
              <div 
                className="w-3 h-3 rounded-sm" 
                style={{ backgroundColor: pld.color }}
              />
              <span className="text-gray-600">{pld.name}:</span>
              <span className="font-medium">${pld.value}M</span>
            </div>
          ))}
          <div className="mt-2 pt-2 border-t border-gray-100">
            <span className="text-sm font-medium text-gray-900">
              Total: ${payload.reduce((sum: number, pld: any) => sum + pld.value, 0).toFixed(1)}M
            </span>
          </div>
        </div>
      );
    }
    return null;
  };

  const handleFacilityToggle = (facility: string) => {
    if (selectedFacilities.includes(facility)) {
      setSelectedFacilities(selectedFacilities.filter(f => f !== facility));
    } else {
      setSelectedFacilities([...selectedFacilities, facility]);
    }
  };

  return (
    <Card className="lg:col-span-2">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle>Open Orders by Designated Facility & Service Type</CardTitle>
            <p className="text-sm text-gray-600 mt-1">Revenue analysis across facilities with service type breakdown</p>
          </div>
          
          {/* Facility Selection */}
          <div className="flex items-center gap-4">
            <p className="text-sm text-gray-600">Select Facilities:</p>
            <div className="relative">
              <Select onValueChange={(value) => {
                if (value && !selectedFacilities.includes(value)) {
                  setSelectedFacilities([...selectedFacilities, value]);
                }
              }}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Add facilities" />
                </SelectTrigger>
                <SelectContent>
                  {allFacilities.filter(facility => !selectedFacilities.includes(facility)).map(facility => (
                    <SelectItem key={facility} value={facility}>
                      {facility}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Selected Facilities Display */}
        {selectedFacilities.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {selectedFacilities.map(facility => (
              <div key={facility} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm flex items-center gap-2">
                {facility}
                <button 
                  onClick={() => handleFacilityToggle(facility)}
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
        {/* Legend positioned at the top */}
        <div className="flex justify-center gap-8 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm bg-[#2F7D32]" />
            <span className="text-sm text-gray-700">Hazardous Waste Treatment</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm bg-[#757575]" />
            <span className="text-sm text-gray-700">Non-Hazardous Disposal</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-sm bg-[#81C784]" />
            <span className="text-sm text-gray-700">ESOL Services</span>
          </div>
        </div>

        {/* Chart Container - Full Width */}
        <div className="w-full">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart 
              data={displayData} 
              layout="horizontal"
              margin={{ left: 100, right: 50, top: 20, bottom: 40 }}
            >
              {/* Grid */}
              <CartesianGrid 
                strokeDasharray="3 3" 
                stroke="#e5e7eb" 
                horizontal={true}
                vertical={true}
              />
              
              {/* X-axis (values) */}
              <XAxis 
                type="number" 
                domain={[0, 30]}
                interval={0}
                tickFormatter={(value) => value.toString()}
                allowDecimals={false}
                ticks={[0, 5, 10, 15, 20, 25, 30]}
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={{ stroke: '#d1d5db' }}
                tickLine={{ stroke: '#d1d5db' }}
              />
              
              {/* Y-axis (facility names) */}
              <YAxis 
                type="category" 
                dataKey="facility" 
                width={90}
                tick={{ fontSize: 12, fill: '#6b7280' }}
                axisLine={{ stroke: '#d1d5db' }}
                tickLine={{ stroke: '#d1d5db' }}
              />
              
              {/* Custom Tooltip */}
              <Tooltip content={<CustomTooltip />} />

              {/* Hazardous Waste Treatment Bar - Dark Green */}
              <Bar 
                dataKey="hazardousWasteTreatment" 
                stackId="stack" 
                fill="#2F7D32"
                name="Hazardous Waste Treatment"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* Non-Hazardous Disposal Bar - Gray */}
              <Bar 
                dataKey="nonHazardousDisposal" 
                stackId="stack" 
                fill="#757575"
                name="Non-Hazardous Disposal"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>

              {/* ESOL Services Bar - Light Blue */}
              <Bar 
                dataKey="esolServices" 
                stackId="stack" 
                fill="#81C784"
                name="ESOL Services"
                onClick={onBarClick}
              >
                <LabelList content={CustomLabel} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          {/* X-axis label */}
          <div className="text-center text-sm text-gray-600 mt-2">
            Revenue ($M)
          </div>
        </div>
      </CardContent>
    </Card>
  );
}