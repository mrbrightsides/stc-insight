'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import type { Transaction } from '@/types/transaction';
import {
  calculateStatistics,
  generateCorrelationMatrix,
  detectOutliers,
  kMeansClustering,
  analyzeMissingData,
  calculateDataQuality,
} from '@/utils/edaAnalysis';
import { Activity, AlertTriangle, CheckCircle, TrendingUp, Users } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter, Cell } from 'recharts';

interface EDAAnalysisProps {
  data: Transaction[];
}

export default function EDAAnalysis({ data }: EDAAnalysisProps) {
  if (data.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No data available for analysis</p>
      </div>
    );
  }

  // Calculate statistics
  const costs = data.map(d => d.total_biaya);
  const durations = data.map(d => d.durasi_inap);
  const rooms = data.map(d => d.jumlah_kamar);
  const pricePerNight = data.map(d => d.harga_per_malam);

  const costStats = calculateStatistics(costs);
  const durationStats = calculateStatistics(durations);
  const roomStats = calculateStatistics(rooms);
  const priceStats = calculateStatistics(pricePerNight);

  // Correlation analysis
  const correlationMatrix = generateCorrelationMatrix(data);

  // Outlier detection
  const outlierAnalysis = detectOutliers(data, 'total_biaya');

  // Clustering analysis
  const clustering = kMeansClustering(data, 3);

  // Missing data analysis
  const missingData = analyzeMissingData(data);

  // Data quality
  const dataQuality = calculateDataQuality(data);

  // Prepare clustering visualization data
  const clusterData = data.map((transaction, index) => ({
    total_biaya: transaction.total_biaya / 1000000, // Convert to millions
    durasi_inap: transaction.durasi_inap,
    cluster: clustering.clusters[index],
    clusterLabel: clustering.labels[clustering.clusters[index]],
  }));

  const clusterColors = ['#00f0ff', '#a855f7', '#ec4899'];

  // Format currency
  const formatRupiah = (value: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Format number with 2 decimals
  const formatNumber = (value: number): string => {
    return value.toFixed(2);
  };

  // Prepare distribution data for histograms
  const costDistribution = Array.from({ length: 10 }, (_, i) => {
    const min = costStats.min + (costStats.max - costStats.min) * i / 10;
    const max = costStats.min + (costStats.max - costStats.min) * (i + 1) / 10;
    const count = costs.filter(c => c >= min && c < max).length;
    return {
      range: `${(min / 1000000).toFixed(0)}-${(max / 1000000).toFixed(0)}M`,
      count,
    };
  });

  return (
    <div className="space-y-6">
      {/* Data Quality Score */}
      <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-purple-500/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">Data Quality Score</CardTitle>
              <CardDescription>Overall data health assessment</CardDescription>
            </div>
            <div className="flex items-center gap-2">
              {dataQuality.score >= 80 ? (
                <CheckCircle className="h-8 w-8 text-green-500" />
              ) : dataQuality.score >= 60 ? (
                <AlertTriangle className="h-8 w-8 text-yellow-500" />
              ) : (
                <AlertTriangle className="h-8 w-8 text-red-500" />
              )}
              <span className="text-4xl font-bold">{dataQuality.score.toFixed(0)}</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Progress value={dataQuality.score} className="mb-4" />
          
          {dataQuality.issues.length > 0 && (
            <div className="mb-4">
              <h4 className="text-sm font-semibold mb-2 text-red-500">Issues Detected:</h4>
              <ul className="space-y-1">
                {dataQuality.issues.map((issue, index) => (
                  <li key={index} className="text-sm text-gray-900 flex items-start gap-2">
                    <span className="text-red-500">•</span>
                    {issue}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dataQuality.recommendations.length > 0 && (
            <div>
              <h4 className="text-sm font-semibold mb-2 text-cyan-500">Recommendations:</h4>
              <ul className="space-y-1">
                {dataQuality.recommendations.map((rec, index) => (
                  <li key={index} className="text-sm text-gray-900 flex items-start gap-2">
                    <span className="text-cyan-500">→</span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Statistical Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-purple-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Total Cost Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Mean:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(costStats.mean)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Median:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(costStats.median)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Std Dev:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(costStats.stdDev)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Skewness:</span>
              <span className="font-semibold text-gray-900">{formatNumber(costStats.skewness)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Duration Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Mean:</span>
              <span className="font-semibold text-gray-900">{formatNumber(durationStats.mean)} days</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Median:</span>
              <span className="font-semibold text-gray-900">{durationStats.median} days</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Std Dev:</span>
              <span className="font-semibold text-gray-900">{formatNumber(durationStats.stdDev)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">IQR:</span>
              <span className="font-semibold text-gray-900">{durationStats.iqr} days</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Room Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Mean:</span>
              <span className="font-semibold text-gray-900">{formatNumber(roomStats.mean)} rooms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Mode:</span>
              <span className="font-semibold text-gray-900">{roomStats.mode} rooms</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Range:</span>
              <span className="font-semibold text-gray-900">{roomStats.min}-{roomStats.max}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Variance:</span>
              <span className="font-semibold text-gray-900">{formatNumber(roomStats.variance)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-cyan-500/20">
          <CardHeader>
            <CardTitle className="text-sm font-medium">Price/Night Statistics</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Mean:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(priceStats.mean)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Q1:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(priceStats.q1)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Q3:</span>
              <span className="font-semibold text-gray-900">{formatRupiah(priceStats.q3)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-700">Kurtosis:</span>
              <span className="font-semibold text-gray-900">{formatNumber(priceStats.kurtosis)}</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Correlation Matrix */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-purple-500" />
            Correlation Matrix
          </CardTitle>
          <CardDescription>Relationship between numeric variables</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr>
                  <th className="border p-2 text-sm font-semibold text-gray-900"></th>
                  {correlationMatrix.variables.map(v => (
                    <th key={v} className="border p-2 text-sm font-semibold text-gray-900">
                      {v.replace('_', ' ')}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {correlationMatrix.variables.map((rowVar, i) => (
                  <tr key={rowVar}>
                    <td className="border p-2 text-sm font-semibold text-gray-900">
                      {rowVar.replace('_', ' ')}
                    </td>
                    {correlationMatrix.matrix[i].map((value, j) => {
                      const intensity = Math.abs(value);
                      const color = value > 0 ? 'rgba(168, 85, 247,' : 'rgba(236, 72, 153,';
                      return (
                        <td
                          key={j}
                          className="border p-2 text-center text-sm font-mono text-gray-900"
                          style={{
                            backgroundColor: `${color} ${intensity * 0.3})`,
                          }}
                        >
                          {value.toFixed(2)}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-700 mt-4">
            <strong>Purple:</strong> Positive correlation | <strong>Pink:</strong> Negative correlation
          </p>
        </CardContent>
      </Card>

      {/* Customer Segmentation Clustering */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5 text-cyan-500" />
            Customer Segmentation (K-Means Clustering)
          </CardTitle>
          <CardDescription>Automatic customer grouping based on cost and duration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex flex-wrap gap-2">
            {clustering.labels.map((label, index) => (
              <Badge
                key={index}
                style={{ backgroundColor: clusterColors[index] }}
                className="text-white"
              >
                {label}: {clustering.clusters.filter(c => c === index).length} customers
              </Badge>
            ))}
          </div>

          <ResponsiveContainer width="100%" height={400}>
            <ScatterChart>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                type="number"
                dataKey="total_biaya"
                name="Total Cost"
                label={{ value: 'Total Cost (Million IDR)', position: 'bottom' }}
              />
              <YAxis
                type="number"
                dataKey="durasi_inap"
                name="Duration"
                label={{ value: 'Duration (Days)', angle: -90, position: 'left' }}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border rounded shadow-lg">
                        <p className="font-semibold text-gray-900">{data.clusterLabel}</p>
                        <p className="text-sm text-gray-700">Cost: Rp {data.total_biaya.toFixed(1)}M</p>
                        <p className="text-sm text-gray-700">Duration: {data.durasi_inap} days</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Legend />
              <Scatter name="Transactions" data={clusterData}>
                {clusterData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={clusterColors[entry.cluster]} />
                ))}
              </Scatter>
            </ScatterChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Outlier Detection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-amber-500" />
            Outlier Detection
          </CardTitle>
          <CardDescription>High-value transactions identified using IQR method</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Outliers Detected:</span>
              <Badge variant="destructive">{outlierAnalysis.outliers.length}</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Lower Bound:</span>
              <span className="text-sm font-semibold text-gray-900">{formatRupiah(outlierAnalysis.lowerBound)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-700">Upper Bound:</span>
              <span className="text-sm font-semibold text-gray-900">{formatRupiah(outlierAnalysis.upperBound)}</span>
            </div>

            {outlierAnalysis.outliers.length > 0 && (
              <div className="mt-4">
                <h4 className="text-sm font-semibold mb-2 text-gray-900">Top Outlier Transactions:</h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {outlierAnalysis.outliers.slice(0, 5).map(transaction => (
                    <div key={transaction.id} className="flex justify-between items-center p-2 bg-amber-50 rounded">
                      <span className="text-sm text-gray-900">{transaction.id_pemesanan}</span>
                      <Badge variant="outline">{formatRupiah(transaction.total_biaya)}</Badge>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Cost Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Cost Distribution</CardTitle>
          <CardDescription>Frequency distribution of transaction costs</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={costDistribution}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="range" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#a855f7" name="Number of Transactions" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Missing Data Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Missing Data Analysis</CardTitle>
          <CardDescription>Data completeness check across all fields</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {missingData
              .filter(m => m.missing > 0)
              .map(item => (
                <div key={item.field} className="flex items-center justify-between">
                  <span className="text-sm text-gray-900">{item.field}</span>
                  <div className="flex items-center gap-2">
                    <Progress value={100 - item.percentage} className="w-24" />
                    <span className="text-sm text-gray-700 w-16 text-right">
                      {item.missing} ({item.percentage.toFixed(1)}%)
                    </span>
                  </div>
                </div>
              ))}
            {missingData.every(m => m.missing === 0) && (
              <p className="text-sm text-green-600">✓ No missing data detected - 100% complete!</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
