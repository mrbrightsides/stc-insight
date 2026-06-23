import type { Transaction } from '@/types/transaction';

export interface StatisticalSummary {
  mean: number;
  median: number;
  mode: number;
  stdDev: number;
  variance: number;
  min: number;
  max: number;
  q1: number;
  q3: number;
  iqr: number;
  skewness: number;
  kurtosis: number;
  count: number;
}

export interface CorrelationMatrix {
  variables: string[];
  matrix: number[][];
}

export interface OutlierAnalysis {
  outliers: Transaction[];
  outlierIndices: number[];
  lowerBound: number;
  upperBound: number;
}

// Calculate statistical summary for a numeric array
export function calculateStatistics(data: number[]): StatisticalSummary {
  if (data.length === 0) {
    return {
      mean: 0,
      median: 0,
      mode: 0,
      stdDev: 0,
      variance: 0,
      min: 0,
      max: 0,
      q1: 0,
      q3: 0,
      iqr: 0,
      skewness: 0,
      kurtosis: 0,
      count: 0,
    };
  }

  const sorted = [...data].sort((a, b) => a - b);
  const n = sorted.length;

  // Mean
  const mean = data.reduce((sum, val) => sum + val, 0) / n;

  // Median
  const median = n % 2 === 0
    ? (sorted[n / 2 - 1] + sorted[n / 2]) / 2
    : sorted[Math.floor(n / 2)];

  // Mode
  const frequency: Record<number, number> = {};
  data.forEach(val => {
    frequency[val] = (frequency[val] || 0) + 1;
  });
  const mode = Number(Object.keys(frequency).reduce((a, b) =>
    frequency[Number(a)] > frequency[Number(b)] ? a : b
  ));

  // Variance and Standard Deviation
  const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / n;
  const stdDev = Math.sqrt(variance);

  // Quartiles
  const q1Index = Math.floor(n * 0.25);
  const q3Index = Math.floor(n * 0.75);
  const q1 = sorted[q1Index];
  const q3 = sorted[q3Index];
  const iqr = q3 - q1;

  // Skewness
  const skewness = data.reduce((sum, val) => sum + Math.pow((val - mean) / stdDev, 3), 0) / n;

  // Kurtosis
  const kurtosis = data.reduce((sum, val) => sum + Math.pow((val - mean) / stdDev, 4), 0) / n - 3;

  return {
    mean,
    median,
    mode,
    stdDev,
    variance,
    min: sorted[0],
    max: sorted[n - 1],
    q1,
    q3,
    iqr,
    skewness,
    kurtosis,
    count: n,
  };
}

// Calculate Pearson correlation coefficient
export function calculateCorrelation(x: number[], y: number[]): number {
  if (x.length !== y.length || x.length === 0) return 0;

  const n = x.length;
  const meanX = x.reduce((sum, val) => sum + val, 0) / n;
  const meanY = y.reduce((sum, val) => sum + val, 0) / n;

  let numerator = 0;
  let denomX = 0;
  let denomY = 0;

  for (let i = 0; i < n; i++) {
    const diffX = x[i] - meanX;
    const diffY = y[i] - meanY;
    numerator += diffX * diffY;
    denomX += diffX * diffX;
    denomY += diffY * diffY;
  }

  const denom = Math.sqrt(denomX * denomY);
  return denom === 0 ? 0 : numerator / denom;
}

// Generate correlation matrix for multiple variables
export function generateCorrelationMatrix(
  data: Transaction[]
): CorrelationMatrix {
  const variables = [
    'total_biaya',
    'durasi_inap',
    'jumlah_kamar',
    'harga_per_malam',
  ];

  const values: Record<string, number[]> = {
    total_biaya: data.map(d => d.total_biaya),
    durasi_inap: data.map(d => d.durasi_inap),
    jumlah_kamar: data.map(d => d.jumlah_kamar),
    harga_per_malam: data.map(d => d.harga_per_malam),
  };

  const matrix: number[][] = [];

  for (let i = 0; i < variables.length; i++) {
    const row: number[] = [];
    for (let j = 0; j < variables.length; j++) {
      if (i === j) {
        row.push(1);
      } else {
        const correlation = calculateCorrelation(
          values[variables[i]],
          values[variables[j]]
        );
        row.push(correlation);
      }
    }
    matrix.push(row);
  }

  return { variables, matrix };
}

// Detect outliers using IQR method
export function detectOutliers(
  data: Transaction[],
  field: keyof Pick<Transaction, 'total_biaya' | 'durasi_inap' | 'jumlah_kamar' | 'harga_per_malam'>
): OutlierAnalysis {
  const values = data.map(d => d[field] as number);
  const stats = calculateStatistics(values);

  const lowerBound = stats.q1 - 1.5 * stats.iqr;
  const upperBound = stats.q3 + 1.5 * stats.iqr;

  const outlierIndices: number[] = [];
  const outliers: Transaction[] = [];

  data.forEach((transaction, index) => {
    const value = transaction[field] as number;
    if (value < lowerBound || value > upperBound) {
      outlierIndices.push(index);
      outliers.push(transaction);
    }
  });

  return {
    outliers,
    outlierIndices,
    lowerBound,
    upperBound,
  };
}

// K-means clustering for customer segmentation
export function kMeansClustering(
  data: Transaction[],
  k: number = 3,
  maxIterations: number = 100
): {
  clusters: number[];
  centroids: { total_biaya: number; durasi_inap: number }[];
  labels: string[];
} {
  const points = data.map(d => ({
    total_biaya: d.total_biaya,
    durasi_inap: d.durasi_inap,
  }));

  // Normalize data
  const maxCost = Math.max(...points.map(p => p.total_biaya));
  const maxDuration = Math.max(...points.map(p => p.durasi_inap));

  const normalized = points.map(p => ({
    total_biaya: p.total_biaya / maxCost,
    durasi_inap: p.durasi_inap / maxDuration,
  }));

  // Initialize centroids randomly
  let centroids = Array.from({ length: k }, () => ({
    total_biaya: Math.random(),
    durasi_inap: Math.random(),
  }));

  let clusters = new Array(normalized.length).fill(0);
  let changed = true;
  let iteration = 0;

  while (changed && iteration < maxIterations) {
    changed = false;
    iteration++;

    // Assign points to nearest centroid
    normalized.forEach((point, i) => {
      let minDist = Infinity;
      let cluster = 0;

      centroids.forEach((centroid, j) => {
        const dist = Math.sqrt(
          Math.pow(point.total_biaya - centroid.total_biaya, 2) +
          Math.pow(point.durasi_inap - centroid.durasi_inap, 2)
        );

        if (dist < minDist) {
          minDist = dist;
          cluster = j;
        }
      });

      if (clusters[i] !== cluster) {
        clusters[i] = cluster;
        changed = true;
      }
    });

    // Recalculate centroids
    const newCentroids = Array.from({ length: k }, () => ({
      total_biaya: 0,
      durasi_inap: 0,
      count: 0,
    }));

    normalized.forEach((point, i) => {
      const cluster = clusters[i];
      newCentroids[cluster].total_biaya += point.total_biaya;
      newCentroids[cluster].durasi_inap += point.durasi_inap;
      newCentroids[cluster].count++;
    });

    centroids = newCentroids.map(c => ({
      total_biaya: c.count > 0 ? c.total_biaya / c.count : 0,
      durasi_inap: c.count > 0 ? c.durasi_inap / c.count : 0,
    }));
  }

  // Denormalize centroids
  const denormalizedCentroids = centroids.map(c => ({
    total_biaya: c.total_biaya * maxCost,
    durasi_inap: c.durasi_inap * maxDuration,
  }));

  // Generate labels based on centroid characteristics
  const labels = denormalizedCentroids.map((c, i) => {
    if (c.total_biaya > maxCost * 0.6) return 'Premium Travelers';
    if (c.durasi_inap > maxDuration * 0.6) return 'Long Stay Guests';
    return 'Budget Travelers';
  });

  return {
    clusters,
    centroids: denormalizedCentroids,
    labels,
  };
}

// Missing data analysis
export function analyzeMissingData(data: Transaction[]): {
  field: string;
  missing: number;
  percentage: number;
}[] {
  const fields: (keyof Transaction)[] = [
    'id_pemesanan',
    'nama_pengguna',
    'email',
    'nama_hotel',
    'kota',
    'check_in',
    'check_out',
    'durasi_inap',
    'jumlah_kamar',
    'harga_per_malam',
    'total_biaya',
    'metode_pembayaran',
    'wallet_address',
    'status_transaksi',
  ];

  const total = data.length;

  return fields.map(field => {
    const missing = data.filter(
      d => d[field] === null || d[field] === undefined || d[field] === ''
    ).length;

    return {
      field: String(field),
      missing,
      percentage: (missing / total) * 100,
    };
  });
}

// Data quality score
export function calculateDataQuality(data: Transaction[]): {
  score: number;
  issues: string[];
  recommendations: string[];
} {
  const issues: string[] = [];
  const recommendations: string[] = [];
  let qualityScore = 100;

  // Check missing data
  const missingAnalysis = analyzeMissingData(data);
  const criticalMissing = missingAnalysis.filter(m => m.percentage > 10);
  
  if (criticalMissing.length > 0) {
    qualityScore -= criticalMissing.length * 10;
    issues.push(`${criticalMissing.length} field(s) dengan missing data >10%`);
    recommendations.push('Lengkapi data yang hilang atau consider imputation');
  }

  // Check outliers
  const outliers = detectOutliers(data, 'total_biaya');
  if (outliers.outliers.length > data.length * 0.1) {
    qualityScore -= 15;
    issues.push(`${outliers.outliers.length} outliers terdeteksi (>10% data)`);
    recommendations.push('Review outliers untuk mendeteksi anomaly atau data errors');
  }

  // Check data distribution
  const costs = data.map(d => d.total_biaya);
  const stats = calculateStatistics(costs);
  
  if (Math.abs(stats.skewness) > 2) {
    qualityScore -= 10;
    issues.push('Data sangat skewed (tidak normal distribution)');
    recommendations.push('Consider log transformation untuk normalisasi');
  }

  // Check duplicates
  const uniqueIds = new Set(data.map(d => d.id_pemesanan));
  if (uniqueIds.size < data.length) {
    qualityScore -= 20;
    issues.push(`${data.length - uniqueIds.size} duplicate booking IDs terdeteksi`);
    recommendations.push('Remove atau investigate duplicate entries');
  }

  return {
    score: Math.max(0, qualityScore),
    issues,
    recommendations,
  };
}
