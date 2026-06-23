'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScatterChart, Scatter, LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell, ReferenceLine } from 'recharts';
import type { TourismTransaction } from '@/types/transaction';
import type { ScatterDataPoint, ChartDataPoint, BoxPlotDataPoint } from '@/types/transaction';

interface AdvancedChartsProps {
  transactions: TourismTransaction[];
}

const COLORS: string[] = ['#00f0ff', '#a855f7', '#ec4899', '#fbbf24', '#8b5cf6', '#06b6d4'];

export function AdvancedCharts({ transactions }: AdvancedChartsProps): JSX.Element {
  // Scatter Plot: Duration vs Total Cost
  const scatterData: ScatterDataPoint[] = transactions.map((t: TourismTransaction) => ({
    x: t.durasi_inap,
    y: t.total_biaya / 1000000, // Convert to millions for readability
    name: t.kota,
    rooms: t.jumlah_kamar,
  }));

  // Scatter Plot 2: Rooms vs Price per Night
  const scatterData2: ScatterDataPoint[] = transactions.map((t: TourismTransaction) => ({
    x: t.jumlah_kamar,
    y: t.harga_per_malam / 1000000,
    name: t.kota,
    duration: t.durasi_inap,
  }));

  // Line Chart: Booking Trend Over Time
  const bookingTrendData: ChartDataPoint[] = (() => {
    const dateMap: Record<string, number> = {};
    transactions.forEach((t: TourismTransaction) => {
      const date = t.timestamp_pemesanan.split('T')[0];
      dateMap[date] = (dateMap[date] || 0) + 1;
    });
    return Object.entries(dateMap)
      .map(([date, count]: [string, number]) => ({
        name: date,
        value: count,
      }))
      .sort((a: ChartDataPoint, b: ChartDataPoint) => a.name.localeCompare(b.name));
  })();

  // Histogram: Duration Distribution
  const durationHistogram: ChartDataPoint[] = (() => {
    const bins: Record<string, number> = {
      '1-2 days': 0,
      '3-4 days': 0,
      '5-6 days': 0,
      '7-8 days': 0,
      '9-10 days': 0,
      '10+ days': 0,
    };
    
    transactions.forEach((t: TourismTransaction) => {
      const duration = t.durasi_inap;
      if (duration <= 2) bins['1-2 days']++;
      else if (duration <= 4) bins['3-4 days']++;
      else if (duration <= 6) bins['5-6 days']++;
      else if (duration <= 8) bins['7-8 days']++;
      else if (duration <= 10) bins['9-10 days']++;
      else bins['10+ days']++;
    });

    return Object.entries(bins).map(([name, value]: [string, number]) => ({
      name,
      value,
    }));
  })();

  // Histogram: Price Range Distribution
  const priceHistogram: ChartDataPoint[] = (() => {
    const bins: Record<string, number> = {
      '< 30M': 0,
      '30-40M': 0,
      '40-50M': 0,
      '50-60M': 0,
      '60-70M': 0,
      '70M+': 0,
    };
    
    transactions.forEach((t: TourismTransaction) => {
      const cost = t.total_biaya / 1000000;
      if (cost < 30) bins['< 30M']++;
      else if (cost < 40) bins['30-40M']++;
      else if (cost < 50) bins['40-50M']++;
      else if (cost < 60) bins['50-60M']++;
      else if (cost < 70) bins['60-70M']++;
      else bins['70M+']++;
    });

    return Object.entries(bins).map(([name, value]: [string, number]) => ({
      name,
      value,
    }));
  })();

  // Box Plot: Price Distribution by City (Top 5 cities)
  const cityPriceBoxPlot: BoxPlotDataPoint[] = (() => {
    const cityMap: Record<string, number[]> = {};
    
    transactions.forEach((t: TourismTransaction) => {
      if (!cityMap[t.kota]) cityMap[t.kota] = [];
      cityMap[t.kota].push(t.total_biaya / 1000000);
    });

    // Get top 5 cities by transaction count
    const topCities = Object.entries(cityMap)
      .sort((a: [string, number[]], b: [string, number[]]) => b[1].length - a[1].length)
      .slice(0, 5);

    return topCities.map(([city, prices]: [string, number[]]) => {
      const sorted = [...prices].sort((a: number, b: number) => a - b);
      const min = sorted[0];
      const max = sorted[sorted.length - 1];
      const median = sorted[Math.floor(sorted.length / 2)];
      const q1 = sorted[Math.floor(sorted.length / 4)];
      const q3 = sorted[Math.floor((sorted.length * 3) / 4)];

      return {
        category: city,
        min,
        q1,
        median,
        q3,
        max,
      };
    });
  })();

  // Convert box plot to bar chart data (simplified visualization)
  const boxPlotBarData: ChartDataPoint[] = cityPriceBoxPlot.map((d: BoxPlotDataPoint) => ({
    name: d.category,
    min: d.min,
    q1: d.q1,
    median: d.median,
    q3: d.q3,
    max: d.max,
  }));

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Scatter Plot 1: Duration vs Cost */}
        <Card>
          <CardHeader>
            <CardTitle>Duration vs Total Cost</CardTitle>
            <CardDescription>Correlation between stay duration and total cost</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Duration (days)" 
                  label={{ value: 'Duration (days)', position: 'insideBottom', offset: -5 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Cost (M Rp)" 
                  label={{ value: 'Cost (M Rp)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  formatter={(value: number) => [`${value.toFixed(1)}M`, 'Cost']}
                />
                <Legend />
                <Scatter name="Transactions" data={scatterData} fill="#00f0ff">
                  {scatterData.map((entry: ScatterDataPoint, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Scatter Plot 2: Rooms vs Price per Night */}
        <Card>
          <CardHeader>
            <CardTitle>Rooms vs Price per Night</CardTitle>
            <CardDescription>Relationship between room count and nightly rate</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <ScatterChart>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  type="number" 
                  dataKey="x" 
                  name="Rooms" 
                  label={{ value: 'Number of Rooms', position: 'insideBottom', offset: -5 }}
                />
                <YAxis 
                  type="number" 
                  dataKey="y" 
                  name="Price/Night (M Rp)" 
                  label={{ value: 'Price/Night (M Rp)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip 
                  cursor={{ strokeDasharray: '3 3' }}
                  formatter={(value: number) => [`${value.toFixed(1)}M`, 'Price/Night']}
                />
                <Legend />
                <Scatter name="Hotels" data={scatterData2} fill="#a855f7">
                  {scatterData2.map((entry: ScatterDataPoint, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 2) % COLORS.length]} />
                  ))}
                </Scatter>
              </ScatterChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Line Chart: Booking Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Booking Trend Over Time</CardTitle>
            <CardDescription>Number of bookings per day</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={bookingTrendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#ec4899" 
                  strokeWidth={2} 
                  name="Bookings"
                  dot={{ fill: '#ec4899', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Histogram: Duration Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Duration Distribution</CardTitle>
            <CardDescription>Frequency of stay durations</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={durationHistogram}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#fbbf24" radius={[8, 8, 0, 0]} name="Count">
                  {durationHistogram.map((entry: ChartDataPoint, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Full Width Charts */}
      <div className="grid gap-6">
        {/* Histogram: Price Range */}
        <Card>
          <CardHeader>
            <CardTitle>Price Range Distribution</CardTitle>
            <CardDescription>Frequency of transactions by price range (Rupiah)</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={priceHistogram}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} name="Count">
                  {priceHistogram.map((entry: ChartDataPoint, index: number) => (
                    <Cell key={`cell-${index}`} fill={COLORS[(index + 1) % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Box Plot: Price by City */}
        <Card>
          <CardHeader>
            <CardTitle>Price Distribution by City (Top 5)</CardTitle>
            <CardDescription>Min, Q1, Median, Q3, Max values in millions Rupiah</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={boxPlotBarData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis label={{ value: 'Price (M Rp)', angle: -90, position: 'insideLeft' }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="min" fill="#06b6d4" name="Min" radius={[8, 8, 0, 0]} />
                <Bar dataKey="q1" fill="#8b5cf6" name="Q1" radius={[8, 8, 0, 0]} />
                <Bar dataKey="median" fill="#ec4899" name="Median" radius={[8, 8, 0, 0]} />
                <Bar dataKey="q3" fill="#fbbf24" name="Q3" radius={[8, 8, 0, 0]} />
                <Bar dataKey="max" fill="#a855f7" name="Max" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
