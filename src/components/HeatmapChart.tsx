'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { HeatmapDataPoint } from '@/types/transaction';

interface HeatmapChartProps {
  data: HeatmapDataPoint[];
}

export function HeatmapChart({ data }: HeatmapChartProps): JSX.Element {
  const days: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const hours: number[] = Array.from({ length: 24 }, (_, i: number) => i);

  const getColorIntensity = (value: number): string => {
    if (value === 0) return 'bg-gray-100';
    if (value === 1) return 'bg-blue-200';
    if (value === 2) return 'bg-blue-400';
    if (value === 3) return 'bg-blue-600';
    return 'bg-blue-800';
  };

  const getValueForDayHour = (day: string, hour: number): number => {
    const point: HeatmapDataPoint | undefined = data.find((d: HeatmapDataPoint) => d.day === day && d.hour === hour);
    return point?.value || 0;
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Activity Heatmap</CardTitle>
        <CardDescription>Transaction intensity by day and hour</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            <div className="flex">
              <div className="flex flex-col justify-between pr-2 pt-6">
                {days.map((day: string) => (
                  <div key={day} className="h-6 text-xs font-medium flex items-center">
                    {day}
                  </div>
                ))}
              </div>
              <div className="flex-1">
                <div className="flex space-x-0.5 mb-2">
                  {hours.map((hour: number) => (
                    <div key={hour} className="text-xs text-center" style={{ width: '24px' }}>
                      {hour % 4 === 0 ? hour : ''}
                    </div>
                  ))}
                </div>
                <div className="space-y-0.5">
                  {days.map((day: string) => (
                    <div key={day} className="flex space-x-0.5">
                      {hours.map((hour: number) => {
                        const value: number = getValueForDayHour(day, hour);
                        return (
                          <div
                            key={`${day}-${hour}`}
                            className={`w-6 h-6 ${getColorIntensity(value)} border border-gray-200 rounded cursor-pointer hover:opacity-80 transition-opacity`}
                            title={`${day} ${hour}:00 - ${value} transactions`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center mt-4 space-x-4 text-xs">
              <span>Less</span>
              <div className="flex space-x-1">
                <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded" />
                <div className="w-4 h-4 bg-blue-200 border border-gray-200 rounded" />
                <div className="w-4 h-4 bg-blue-400 border border-gray-200 rounded" />
                <div className="w-4 h-4 bg-blue-600 border border-gray-200 rounded" />
                <div className="w-4 h-4 bg-blue-800 border border-gray-200 rounded" />
              </div>
              <span>More</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
