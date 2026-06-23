import type { TourismTransaction, ChartDataPoint, HeatmapDataPoint } from '@/types/transaction';

export function aggregateByPaymentMethod(transactions: TourismTransaction[]): ChartDataPoint[] {
  const grouped: Record<string, number> = {};
  
  transactions.forEach((t: TourismTransaction) => {
    grouped[t.paymentMethod] = (grouped[t.paymentMethod] || 0) + 1;
  });

  return Object.entries(grouped).map(([name, value]: [string, number]) => ({
    name,
    value,
  }));
}

export function aggregateByStatus(transactions: TourismTransaction[]): ChartDataPoint[] {
  const grouped: Record<string, number> = {};
  
  transactions.forEach((t: TourismTransaction) => {
    grouped[t.status] = (grouped[t.status] || 0) + 1;
  });

  return Object.entries(grouped).map(([name, value]: [string, number]) => ({
    name,
    value,
  }));
}

export function aggregateByCategory(transactions: TourismTransaction[]): ChartDataPoint[] {
  const grouped: Record<string, number> = {};
  
  transactions.forEach((t: TourismTransaction) => {
    grouped[t.category] = (grouped[t.category] || 0) + 1;
  });

  return Object.entries(grouped).map(([name, value]: [string, number]) => ({
    name,
    value,
  }));
}

export function aggregateCostOverTime(transactions: TourismTransaction[]): ChartDataPoint[] {
  const sorted: TourismTransaction[] = [...transactions].sort((a: TourismTransaction, b: TourismTransaction) => 
    new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const monthlyData: Record<string, number> = {};
  
  sorted.forEach((t: TourismTransaction) => {
    const month: string = t.date.substring(0, 7);
    monthlyData[month] = (monthlyData[month] || 0) + t.totalCost;
  });

  return Object.entries(monthlyData).map(([name, value]: [string, number]) => ({
    name,
    value: Math.round(value),
  }));
}

export function aggregateDurationDistribution(transactions: TourismTransaction[]): ChartDataPoint[] {
  const ranges: Record<string, number> = {
    '1-3 days': 0,
    '4-6 days': 0,
    '7-10 days': 0,
    '10+ days': 0,
  };

  transactions.forEach((t: TourismTransaction) => {
    if (t.durationDays <= 3) ranges['1-3 days']++;
    else if (t.durationDays <= 6) ranges['4-6 days']++;
    else if (t.durationDays <= 10) ranges['7-10 days']++;
    else ranges['10+ days']++;
  });

  return Object.entries(ranges).map(([name, value]: [string, number]) => ({
    name,
    value,
  }));
}

export function generateHeatmapData(transactions: TourismTransaction[]): HeatmapDataPoint[] {
  const heatmap: Record<string, Record<number, number>> = {};
  const days: string[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  transactions.forEach((t: TourismTransaction) => {
    const date: Date = new Date(t.date);
    const dayIndex: number = date.getDay();
    const day: string = days[dayIndex === 0 ? 6 : dayIndex - 1];
    const hour: number = Math.floor(Math.random() * 24);

    if (!heatmap[day]) {
      heatmap[day] = {};
    }
    heatmap[day][hour] = (heatmap[day][hour] || 0) + 1;
  });

  const result: HeatmapDataPoint[] = [];
  days.forEach((day: string) => {
    for (let hour = 0; hour < 24; hour++) {
      result.push({
        day,
        hour,
        value: heatmap[day]?.[hour] || 0,
      });
    }
  });

  return result;
}

export function calculateStatistics(transactions: TourismTransaction[]): {
  totalTransactions: number;
  totalRevenue: number;
  averageCost: number;
  averageDuration: number;
  completionRate: number;
} {
  const total: number = transactions.length;
  const totalRevenue: number = transactions.reduce((sum: number, t: TourismTransaction) => sum + t.totalCost, 0);
  const totalDuration: number = transactions.reduce((sum: number, t: TourismTransaction) => sum + t.durationDays, 0);
  const completed: number = transactions.filter((t: TourismTransaction) => t.status === 'Completed').length;

  return {
    totalTransactions: total,
    totalRevenue: Math.round(totalRevenue),
    averageCost: Math.round(total > 0 ? totalRevenue / total : 0),
    averageDuration: Math.round((total > 0 ? totalDuration / total : 0) * 10) / 10,
    completionRate: Math.round((total > 0 ? (completed / total) * 100 : 0) * 10) / 10,
  };
}
