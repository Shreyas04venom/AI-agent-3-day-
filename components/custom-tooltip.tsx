"use client"

import React from 'react';

interface CustomTooltipProps {
  active?: boolean;
  payload?: any[];
}

export const CustomTooltip: React.FC<CustomTooltipProps> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border p-2 rounded-md shadow-md">
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3" style={{ backgroundColor: entry.color }}></div>
            <span>{entry.name}: {entry.value}{typeof entry.value === 'number' && entry.unit ? entry.unit : '%'}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;