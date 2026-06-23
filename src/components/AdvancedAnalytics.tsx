'use client';

import { useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { TrendingUp, TrendingDown, AlertTriangle, Lightbulb, Calendar, ArrowUpDown } from 'lucide-react';
import type { TourismTransaction, ChartDataPoint } from '@/types/transaction';
import { predictRevenueTrend, detectAnomalies, generateInsights, comparePeriods } from '@/utils/predictions';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AdvancedAnalyticsProps {
  transactions: TourismTransaction[];
}

export function AdvancedAnalytics({ transactions }: AdvancedAnalyticsProps): JSX.Element {
  const [comparisonEnabled, setComparisonEnabled] = useState<boolean>(false);

  // Generate predictions
  const predictions = useMemo((): ChartDataPoint[] => {
    return predictRevenueTrend(transactions, 3);
  }, [transactions]);

  // Detect anomalies
  const anomalies = useMemo(() => {
    return detectAnomalies(transactions);
  }, [transactions]);

  // Generate insights
  const insights = useMemo((): string[] => {
    return generateInsights(transactions);
  }, [transactions]);

  // Period comparison
  const comparison = useMemo(() => {
    if (!comparisonEnabled || transactions.length < 2) return null;

    // Split transactions into two periods
    const sortedTxs: TourismTransaction[] = [...transactions].sort(
      (a: TourismTransaction, b: TourismTransaction) => 
        new Date(a.date).getTime() - new Date(b.date).getTime()
    );
    
    const midPoint: number = Math.floor(sortedTxs.length / 2);
    const previousPeriod: TourismTransaction[] = sortedTxs.slice(0, midPoint);
    const currentPeriod: TourismTransaction[] = sortedTxs.slice(midPoint);

    return {
      data: comparePeriods(currentPeriod, previousPeriod),
      previousPeriod,
      currentPeriod,
    };
  }, [transactions, comparisonEnabled]);

  // Combine historical and predicted data for chart
  const forecastData = useMemo((): ChartDataPoint[] => {
    const monthlyRevenue: Record<string, number> = {};
    
    transactions.forEach((t: TourismTransaction) => {
      const month: string = t.date.substring(0, 7);
      monthlyRevenue[month] = (monthlyRevenue[month] || 0) + t.totalCost;
    });

    const historicalData: ChartDataPoint[] = Object.entries(monthlyRevenue)
      .sort(([a]: [string, number], [b]: [string, number]) => a.localeCompare(b))
      .map(([name, value]: [string, number]) => ({
        name,
        actual: Math.round(value),
        predicted: undefined,
      }));

    const forecastPoints: ChartDataPoint[] = predictions.map((p: ChartDataPoint) => ({
      name: p.name,
      actual: undefined,
      predicted: p.value,
    }));

    return [...historicalData, ...forecastPoints];
  }, [transactions, predictions]);

  const formatRupiah = (value: number): string => {
    return `Rp ${value.toLocaleString('id-ID', { maximumFractionDigits: 0 })}`;
  };

  const formatPercentage = (value: number): string => {
    const sign: string = value > 0 ? '+' : '';
    return `${sign}${value.toFixed(1)}%`;
  };

  return (
    <Card className="bg-slate-900/50 border-purple-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-cyan-400">
          <Lightbulb className="h-5 w-5" />
          Advanced Analytics & Insights
        </CardTitle>
        <CardDescription className="text-gray-400">
          AI-powered predictions, anomaly detection, and business insights
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="insights" className="space-y-4">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="insights">Insights</TabsTrigger>
            <TabsTrigger value="predictions">Predictions</TabsTrigger>
            <TabsTrigger value="anomalies">Anomalies</TabsTrigger>
            <TabsTrigger value="comparison">Compare</TabsTrigger>
          </TabsList>

          <TabsContent value="insights" className="space-y-4">
            <div className="grid gap-4">
              {insights.map((insight: string, index: number) => (
                <div
                  key={index}
                  className="flex items-start gap-3 p-4 rounded-lg bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/20"
                >
                  <Lightbulb className="h-5 w-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <p className="text-gray-200 text-sm">{insight}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-cyan-400">Revenue Forecast</h3>
                  <p className="text-sm text-gray-400">Prediksi 3 bulan ke depan berdasarkan trend historis</p>
                </div>
                <Badge variant="outline" className="border-cyan-500/50 text-cyan-400">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  Linear Regression
                </Badge>
              </div>

              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={forecastData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis 
                      dataKey="name" 
                      stroke="#9CA3AF"
                      tick={{ fill: '#9CA3AF' }}
                    />
                    <YAxis 
                      stroke="#9CA3AF"
                      tick={{ fill: '#9CA3AF' }}
                      tickFormatter={(value: number) => `${(value / 1000000).toFixed(0)}M`}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1e293b',
                        border: '1px solid #6366f1',
                        borderRadius: '8px',
                        color: '#e5e7eb',
                      }}
                      formatter={(value: number) => formatRupiah(value)}
                    />
                    <Legend 
                      wrapperStyle={{ color: '#9CA3AF' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="actual" 
                      stroke="#06b6d4" 
                      strokeWidth={2}
                      name="Actual Revenue"
                      dot={{ fill: '#06b6d4', r: 4 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="predicted" 
                      stroke="#f59e0b" 
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Predicted Revenue"
                      dot={{ fill: '#f59e0b', r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div className="grid grid-cols-3 gap-4">
                {predictions.slice(0, 3).map((pred: ChartDataPoint, index: number) => (
                  <Card key={index} className="bg-slate-800/50 border-amber-500/30">
                    <CardContent className="pt-6">
                      <div className="text-center">
                        <p className="text-sm text-gray-400 mb-2">{pred.name}</p>
                        <p className="text-2xl font-bold text-amber-400">
                          {formatRupiah(pred.value)}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="anomalies" className="space-y-4">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-semibold text-orange-400 mb-2 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  High-Value Transactions
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  Transaksi dengan nilai di atas 2 standar deviasi (total: {anomalies.highValueTransactions.length})
                </p>
                
                {anomalies.highValueTransactions.length > 0 ? (
                  <div className="grid gap-3 max-h-[300px] overflow-y-auto">
                    {anomalies.highValueTransactions.slice(0, 5).map((tx: TourismTransaction) => (
                      <div
                        key={tx.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-orange-900/20 border border-orange-500/30"
                      >
                        <div>
                          <p className="font-semibold text-gray-200">{tx.destination}</p>
                          <p className="text-sm text-gray-400">{tx.date} • {tx.durationDays} hari</p>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-bold text-orange-400">
                            {formatRupiah(tx.totalCost)}
                          </p>
                          <Badge variant="outline" className="border-orange-500/50 text-orange-400 text-xs">
                            {tx.customerType}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">Tidak ada transaksi anomali terdeteksi</p>
                )}
              </div>

              <Separator className="bg-gray-700" />

              <div>
                <h3 className="text-lg font-semibold text-orange-400 mb-4 flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  Unusual Patterns
                </h3>
                
                {anomalies.unusualPatterns.length > 0 ? (
                  <div className="grid gap-3">
                    {anomalies.unusualPatterns.map((pattern: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-lg bg-yellow-900/20 border border-yellow-500/30"
                      >
                        <AlertTriangle className="h-5 w-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-200 text-sm">{pattern}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-400 text-sm">Tidak ada pola tidak biasa terdeteksi</p>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-purple-400">Period Comparison</h3>
                  <p className="text-sm text-gray-400">Bandingkan performa antar periode</p>
                </div>
                <Button
                  variant={comparisonEnabled ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setComparisonEnabled(!comparisonEnabled)}
                  className={comparisonEnabled ? 'bg-purple-600 hover:bg-purple-700' : ''}
                >
                  <ArrowUpDown className="h-4 w-4 mr-2" />
                  {comparisonEnabled ? 'Enabled' : 'Enable'}
                </Button>
              </div>

              {comparisonEnabled && comparison ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-slate-800/50 border-blue-500/30">
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Calendar className="h-6 w-6 text-blue-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-400">Previous Period</p>
                          <p className="text-xl font-bold text-blue-400 mt-2">
                            {comparison.previousPeriod.length} transaksi
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                    
                    <Card className="bg-slate-800/50 border-purple-500/30">
                      <CardContent className="pt-6">
                        <div className="text-center">
                          <Calendar className="h-6 w-6 text-purple-400 mx-auto mb-2" />
                          <p className="text-sm text-gray-400">Current Period</p>
                          <p className="text-xl font-bold text-purple-400 mt-2">
                            {comparison.currentPeriod.length} transaksi
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-500/30">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-400">Revenue Change</p>
                            <p className="text-2xl font-bold text-white mt-2">
                              {formatPercentage(comparison.data.revenueChange)}
                            </p>
                          </div>
                          {comparison.data.revenueChange > 0 ? (
                            <TrendingUp className="h-8 w-8 text-green-400" />
                          ) : (
                            <TrendingDown className="h-8 w-8 text-red-400" />
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border-cyan-500/30">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-400">Transaction Change</p>
                            <p className="text-2xl font-bold text-white mt-2">
                              {formatPercentage(comparison.data.transactionChange)}
                            </p>
                          </div>
                          {comparison.data.transactionChange > 0 ? (
                            <TrendingUp className="h-8 w-8 text-green-400" />
                          ) : (
                            <TrendingDown className="h-8 w-8 text-red-400" />
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 border-amber-500/30">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-400">Avg Cost Change</p>
                            <p className="text-2xl font-bold text-white mt-2">
                              {formatPercentage(comparison.data.avgCostChange)}
                            </p>
                          </div>
                          {comparison.data.avgCostChange > 0 ? (
                            <TrendingUp className="h-8 w-8 text-green-400" />
                          ) : (
                            <TrendingDown className="h-8 w-8 text-red-400" />
                          )}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 border-green-500/30">
                      <CardContent className="pt-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-sm text-gray-400">Completion Rate</p>
                            <p className="text-2xl font-bold text-white mt-2">
                              {formatPercentage(comparison.data.completionRateChange)}
                            </p>
                          </div>
                          {comparison.data.completionRateChange > 0 ? (
                            <TrendingUp className="h-8 w-8 text-green-400" />
                          ) : (
                            <TrendingDown className="h-8 w-8 text-red-400" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <Calendar className="h-16 w-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">Enable comparison untuk melihat perbandingan periode</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
