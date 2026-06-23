import type { TourismTransaction, ChartDataPoint } from '@/types/transaction';

/**
 * Simple linear regression for trend forecasting
 */
export function predictRevenueTrend(transactions: TourismTransaction[], monthsAhead: number = 3): ChartDataPoint[] {
  // Group by month
  const monthlyRevenue: Record<string, number> = {};
  
  transactions.forEach((t: TourismTransaction) => {
    const month: string = t.date.substring(0, 7);
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + t.totalCost;
  });

  const sortedMonths: string[] = Object.keys(monthlyRevenue).sort();
  if (sortedMonths.length < 2) return [];

  // Calculate linear trend
  const values: number[] = sortedMonths.map((month: string) => monthlyRevenue[month] || 0);
  const n: number = values.length;
  const xValues: number[] = Array.from({ length: n }, (_: unknown, i: number) => i);
  
  const sumX: number = xValues.reduce((a: number, b: number) => a + b, 0);
  const sumY: number = values.reduce((a: number, b: number) => a + b, 0);
  const sumXY: number = xValues.reduce((sum: number, x: number, i: number) => sum + x * values[i], 0);
  const sumXX: number = xValues.reduce((sum: number, x: number) => sum + x * x, 0);

  const slope: number = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
  const intercept: number = (sumY - slope * sumX) / n;

  // Generate predictions
  const predictions: ChartDataPoint[] = [];
  const lastMonth: Date = new Date(sortedMonths[sortedMonths.length - 1]);

  for (let i = 1; i <= monthsAhead; i++) {
    const nextMonth: Date = new Date(lastMonth);
    nextMonth.setMonth(lastMonth.getMonth() + i);
    const monthStr: string = nextMonth.toISOString().substring(0, 7);
    const predictedValue: number = Math.max(0, Math.round(slope * (n + i - 1) + intercept));
    
    predictions.push({
      name: monthStr,
      value: predictedValue,
      isPrediction: true,
    });
  }

  return predictions;
}

/**
 * Detect anomalies in transaction data
 */
export function detectAnomalies(transactions: TourismTransaction[]): {
  highValueTransactions: TourismTransaction[];
  unusualPatterns: string[];
} {
  const costs: number[] = transactions.map((t: TourismTransaction) => t.totalCost);
  const mean: number = costs.reduce((a: number, b: number) => a + b, 0) / costs.length;
  const variance: number = costs.reduce((sum: number, x: number) => sum + Math.pow(x - mean, 2), 0) / costs.length;
  const stdDev: number = Math.sqrt(variance);
  
  const threshold: number = mean + (2 * stdDev);
  const highValueTransactions: TourismTransaction[] = transactions.filter(
    (t: TourismTransaction) => t.totalCost > threshold
  );

  const patterns: string[] = [];
  
  // Check for unusual payment method distribution
  const paymentCounts: Record<string, number> = {};
  transactions.forEach((t: TourismTransaction) => {
    paymentCounts[t.paymentMethod] = (paymentCounts[t.paymentMethod] || 0) + 1;
  });
  
  const totalCount: number = transactions.length;
  Object.entries(paymentCounts).forEach(([method, count]: [string, number]) => {
    const percentage: number = (count / totalCount) * 100;
    if (percentage < 5) {
      patterns.push(`${method} jarang digunakan (${percentage.toFixed(1)}%)`);
    }
    if (percentage > 60) {
      patterns.push(`${method} dominan (${percentage.toFixed(1)}%)`);
    }
  });

  // Check cancellation rate
  const cancelled: number = transactions.filter((t: TourismTransaction) => t.status === 'Cancelled').length;
  const cancellationRate: number = (cancelled / totalCount) * 100;
  if (cancellationRate > 15) {
    patterns.push(`Tingkat pembatalan tinggi (${cancellationRate.toFixed(1)}%)`);
  }

  return {
    highValueTransactions,
    unusualPatterns: patterns,
  };
}

/**
 * Generate AI-powered insights
 */
export function generateInsights(transactions: TourismTransaction[]): string[] {
  const insights: string[] = [];
  
  if (transactions.length === 0) {
    return ['Tidak ada data untuk dianalisis'];
  }

  // Revenue insights
  const totalRevenue: number = transactions.reduce((sum: number, t: TourismTransaction) => sum + t.totalCost, 0);
  const avgTransaction: number = totalRevenue / transactions.length;
  insights.push(`💰 Revenue rata-rata per transaksi: Rp ${avgTransaction.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`);

  // Popular destinations
  const destCounts: Record<string, number> = {};
  transactions.forEach((t: TourismTransaction) => {
    destCounts[t.destination] = (destCounts[t.destination] || 0) + 1;
  });
  const topDest: string = Object.entries(destCounts)
    .sort(([, a]: [string, number], [, b]: [string, number]) => b - a)[0]?.[0];
  if (topDest) {
    insights.push(`🏆 Destinasi terpopuler: ${topDest} (${destCounts[topDest]} transaksi)`);
  }

  // Payment method insights
  const paymentCounts: Record<string, number> = {};
  transactions.forEach((t: TourismTransaction) => {
    paymentCounts[t.paymentMethod] = (paymentCounts[t.paymentMethod] || 0) + 1;
  });
  const topPayment: string = Object.entries(paymentCounts)
    .sort(([, a]: [string, number], [, b]: [string, number]) => b - a)[0]?.[0];
  if (topPayment) {
    const percentage: number = (paymentCounts[topPayment] / transactions.length) * 100;
    insights.push(`💳 Metode pembayaran favorit: ${topPayment} (${percentage.toFixed(0)}%)`);
  }

  // Completion rate
  const completed: number = transactions.filter((t: TourismTransaction) => t.status === 'Completed').length;
  const completionRate: number = (completed / transactions.length) * 100;
  if (completionRate >= 90) {
    insights.push(`✅ Tingkat penyelesaian sangat baik: ${completionRate.toFixed(1)}%`);
  } else if (completionRate < 70) {
    insights.push(`⚠️ Perhatian: Tingkat penyelesaian rendah (${completionRate.toFixed(1)}%). Pertimbangkan untuk review proses.`);
  }

  // Duration insights
  const avgDuration: number = transactions.reduce((sum: number, t: TourismTransaction) => sum + t.durationDays, 0) / transactions.length;
  insights.push(`📅 Durasi rata-rata perjalanan: ${avgDuration.toFixed(1)} hari`);

  // Customer type insights
  const customerTypes: Record<string, number> = {};
  transactions.forEach((t: TourismTransaction) => {
    customerTypes[t.customerType] = (customerTypes[t.customerType] || 0) + 1;
  });
  const topCustomerType: string = Object.entries(customerTypes)
    .sort(([, a]: [string, number], [, b]: [string, number]) => b - a)[0]?.[0];
  if (topCustomerType) {
    insights.push(`👥 Segmen pelanggan terbesar: ${topCustomerType}`);
  }

  // Trend analysis
  const monthlyRevenue: Record<string, number> = {};
  transactions.forEach((t: TourismTransaction) => {
    const month: string = t.date.substring(0, 7);
    monthlyRevenue[month] = (monthlyRevenue[month] || 0) + t.totalCost;
  });
  const sortedMonths: string[] = Object.keys(monthlyRevenue).sort();
  if (sortedMonths.length >= 2) {
    const firstMonth: number = monthlyRevenue[sortedMonths[0]] || 0;
    const lastMonth: number = monthlyRevenue[sortedMonths[sortedMonths.length - 1]] || 0;
    const growth: number = ((lastMonth - firstMonth) / firstMonth) * 100;
    
    if (growth > 10) {
      insights.push(`📈 Trend positif: Revenue tumbuh ${growth.toFixed(1)}% dari periode awal`);
    } else if (growth < -10) {
      insights.push(`📉 Perhatian: Revenue turun ${Math.abs(growth).toFixed(1)}% dari periode awal`);
    } else {
      insights.push(`➡️ Revenue relatif stabil (${growth > 0 ? '+' : ''}${growth.toFixed(1)}%)`);
    }
  }

  return insights;
}

/**
 * Compare two periods
 */
export function comparePeriods(
  currentTransactions: TourismTransaction[],
  previousTransactions: TourismTransaction[]
): {
  revenueChange: number;
  transactionChange: number;
  avgCostChange: number;
  completionRateChange: number;
} {
  const currentRevenue: number = currentTransactions.reduce((sum: number, t: TourismTransaction) => sum + t.totalCost, 0);
  const previousRevenue: number = previousTransactions.reduce((sum: number, t: TourismTransaction) => sum + t.totalCost, 0);
  
  const currentCompleted: number = currentTransactions.filter((t: TourismTransaction) => t.status === 'Completed').length;
  const previousCompleted: number = previousTransactions.filter((t: TourismTransaction) => t.status === 'Completed').length;
  
  const currentAvgCost: number = currentTransactions.length > 0 ? currentRevenue / currentTransactions.length : 0;
  const previousAvgCost: number = previousTransactions.length > 0 ? previousRevenue / previousTransactions.length : 0;
  
  const currentCompletionRate: number = currentTransactions.length > 0 ? (currentCompleted / currentTransactions.length) * 100 : 0;
  const previousCompletionRate: number = previousTransactions.length > 0 ? (previousCompleted / previousTransactions.length) * 100 : 0;

  return {
    revenueChange: previousRevenue > 0 ? ((currentRevenue - previousRevenue) / previousRevenue) * 100 : 0,
    transactionChange: previousTransactions.length > 0 ? ((currentTransactions.length - previousTransactions.length) / previousTransactions.length) * 100 : 0,
    avgCostChange: previousAvgCost > 0 ? ((currentAvgCost - previousAvgCost) / previousAvgCost) * 100 : 0,
    completionRateChange: currentCompletionRate - previousCompletionRate,
  };
}
