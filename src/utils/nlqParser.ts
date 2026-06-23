import type { TourismTransaction, FilterState } from '@/types/transaction';

export interface NLQResult {
  answer: string;
  data?: TourismTransaction[];
  chartType?: 'bar' | 'pie' | 'line' | 'table' | 'number';
  chartData?: any;
  filters?: Partial<FilterState>;
  aggregation?: {
    type: 'sum' | 'avg' | 'count' | 'max' | 'min';
    field: keyof TourismTransaction;
    value: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  result?: NLQResult;
}

// Keywords mapping untuk parsing
const KEYWORDS = {
  aggregations: {
    total: ['total', 'jumlah', 'sum', 'berapa'],
    average: ['rata-rata', 'rerata', 'average', 'avg', 'mean'],
    count: ['count', 'hitung', 'ada berapa'],
    max: ['tertinggi', 'terbesar', 'maksimal', 'max', 'highest', 'largest'],
    min: ['terendah', 'terkecil', 'minimal', 'min', 'lowest', 'smallest'],
  },
  fields: {
    revenue: ['revenue', 'pendapatan', 'total_biaya', 'biaya', 'cost'],
    duration: ['durasi', 'lama', 'duration', 'durasi_inap', 'hari', 'days'],
    rooms: ['kamar', 'jumlah_kamar', 'rooms'],
    hotel: ['hotel', 'nama_hotel'],
    city: ['kota', 'city', 'destinasi', 'destination'],
    customer: ['customer', 'pelanggan', 'pengguna', 'nama_pengguna', 'guest'],
    payment: ['pembayaran', 'payment', 'metode', 'method'],
    status: ['status', 'transaksi'],
  },
  filters: {
    completed: ['selesai', 'completed', 'berhasil', 'sukses'],
    pending: ['pending', 'menunggu', 'proses'],
    cancelled: ['cancelled', 'batal', 'dibatalkan'],
    refunded: ['refunded', 'dikembalikan', 'refund'],
  },
  comparisons: {
    greater: ['lebih', 'di atas', 'above', '>', 'lebih dari', 'melebihi'],
    less: ['kurang', 'di bawah', 'below', '<', 'kurang dari'],
    equal: ['sama dengan', 'equals', '=', 'adalah'],
  },
  timeframes: {
    today: ['hari ini', 'today'],
    week: ['minggu ini', 'this week', 'seminggu'],
    month: ['bulan ini', 'this month', 'sebulan'],
    year: ['tahun ini', 'this year', 'setahun'],
  },
  sorting: {
    top: ['top', 'teratas', 'terbaik'],
    bottom: ['bottom', 'terbawah', 'terburuk'],
  },
};

/**
 * Parse natural language query dan extract intent
 */
export function parseNLQ(query: string, data: TourismTransaction[]): NLQResult {
  const lowerQuery = query.toLowerCase();
  
  // Check for greetings/help queries first
  if (isGreetingOrHelp(lowerQuery)) {
    return handleGreetingOrHelp(lowerQuery);
  }
  
  // Detect aggregation type
  const aggType = detectAggregation(lowerQuery);
  
  // Detect field being queried
  const field = detectField(lowerQuery);
  
  // Detect filters
  const filters = detectFilters(lowerQuery, data);
  
  // Apply filters to data
  const filteredData = applyFilters(data, filters);
  
  // Detect sorting/ranking
  const sorting = detectSorting(lowerQuery);
  
  // Process query based on detected intent
  if (aggType && field) {
    return processAggregation(aggType, field, filteredData, lowerQuery, sorting);
  }
  
  if (sorting && field) {
    return processRanking(field, filteredData, sorting, lowerQuery);
  }
  
  // Default: return filtered data with contextual message
  return generateContextualResponse(filteredData, lowerQuery, filters);
}

/**
 * Detect aggregation type from query
 */
function detectAggregation(query: string): 'sum' | 'avg' | 'count' | 'max' | 'min' | null {
  for (const [type, keywords] of Object.entries(KEYWORDS.aggregations)) {
    if (keywords.some(keyword => query.includes(keyword))) {
      return type as 'sum' | 'avg' | 'count' | 'max' | 'min';
    }
  }
  return null;
}

/**
 * Detect which field is being queried
 */
function detectField(query: string): keyof TourismTransaction | 'revenue' | null {
  for (const [field, keywords] of Object.entries(KEYWORDS.fields)) {
    if (keywords.some(keyword => query.includes(keyword))) {
      // Map friendly names to actual fields
      if (field === 'revenue') return 'total_biaya';
      if (field === 'duration') return 'durasi_inap';
      if (field === 'rooms') return 'jumlah_kamar';
      if (field === 'hotel') return 'nama_hotel';
      if (field === 'city') return 'kota';
      if (field === 'customer') return 'nama_pengguna';
      if (field === 'payment') return 'metode_pembayaran';
      if (field === 'status') return 'status_transaksi';
    }
  }
  return null;
}

/**
 * Detect filters from natural language
 */
function detectFilters(query: string, data: TourismTransaction[]): Partial<FilterState> {
  const filters: Partial<FilterState> = {};
  
  // Detect status filters
  const statuses: string[] = [];
  if (KEYWORDS.filters.completed.some(kw => query.includes(kw))) statuses.push('Completed');
  if (KEYWORDS.filters.pending.some(kw => query.includes(kw))) statuses.push('Pending');
  if (KEYWORDS.filters.cancelled.some(kw => query.includes(kw))) statuses.push('Cancelled');
  if (KEYWORDS.filters.refunded.some(kw => query.includes(kw))) statuses.push('Refunded');
  if (statuses.length > 0) filters.statuses = statuses;
  
  // Detect city filters
  const cities = [...new Set(data.map(t => t.kota))];
  const mentionedCity = cities.find(city => query.includes(city.toLowerCase()));
  if (mentionedCity) {
    // We'll filter in applyFilters function
  }
  
  // Detect payment method filters
  const paymentMethods = ['credit card', 'debit card', 'cash', 'digital wallet', 'bank transfer', 'crypto'];
  const mentionedPayment = paymentMethods.find(pm => query.includes(pm));
  if (mentionedPayment) {
    const formatted = mentionedPayment.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
    filters.paymentMethods = [formatted];
  }
  
  // Detect numeric filters (e.g., "di atas 50 juta")
  const numMatch = query.match(/(\d+)\s*(juta|ribu|million|thousand)?/);
  if (numMatch) {
    const num = parseInt(numMatch[1]);
    const multiplier = numMatch[2]?.includes('juta') || numMatch[2]?.includes('million') ? 1000000 :
                       numMatch[2]?.includes('ribu') || numMatch[2]?.includes('thousand') ? 1000 : 1;
    const value = num * multiplier;
    
    if (KEYWORDS.comparisons.greater.some(kw => query.includes(kw))) {
      filters.costRange = { min: value, max: Infinity };
    } else if (KEYWORDS.comparisons.less.some(kw => query.includes(kw))) {
      filters.costRange = { min: 0, max: value };
    }
  }
  
  return filters;
}

/**
 * Apply filters to data
 */
function applyFilters(data: TourismTransaction[], filters: Partial<FilterState>): TourismTransaction[] {
  let filtered = [...data];
  
  if (filters.statuses && filters.statuses.length > 0) {
    filtered = filtered.filter(t => filters.statuses!.includes(t.status_transaksi));
  }
  
  if (filters.paymentMethods && filters.paymentMethods.length > 0) {
    filtered = filtered.filter(t => filters.paymentMethods!.includes(t.metode_pembayaran));
  }
  
  if (filters.costRange) {
    filtered = filtered.filter(t => 
      t.total_biaya >= filters.costRange!.min && 
      t.total_biaya <= filters.costRange!.max
    );
  }
  
  return filtered;
}

/**
 * Detect sorting/ranking intent
 */
function detectSorting(query: string): { type: 'top' | 'bottom', count: number } | null {
  const topMatch = KEYWORDS.sorting.top.some(kw => query.includes(kw));
  const bottomMatch = KEYWORDS.sorting.bottom.some(kw => query.includes(kw));
  
  if (!topMatch && !bottomMatch) return null;
  
  // Extract count (e.g., "top 5", "10 teratas")
  const countMatch = query.match(/(\d+)/);
  const count = countMatch ? parseInt(countMatch[1]) : 5;
  
  return {
    type: topMatch ? 'top' : 'bottom',
    count,
  };
}

/**
 * Process aggregation queries
 */
function processAggregation(
  aggType: 'sum' | 'avg' | 'count' | 'max' | 'min',
  field: keyof TourismTransaction,
  data: TourismTransaction[],
  query: string,
  sorting: { type: 'top' | 'bottom', count: number } | null
): NLQResult {
  if (aggType === 'count') {
    const count = data.length;
    const responses = [
      `Ada ${count.toLocaleString('id-ID')} transaksi total! 📊`,
      `Ketemu ${count.toLocaleString('id-ID')} transaksi nih! ✨`,
      `Total ${count.toLocaleString('id-ID')} transaksi tercatat 📈`,
    ];
    return {
      answer: responses[Math.floor(Math.random() * responses.length)],
      chartType: 'number',
      aggregation: {
        type: 'count',
        field,
        value: data.length,
      },
    };
  }
  
  const values = data.map(t => t[field] as number).filter(v => typeof v === 'number');
  
  let result = 0;
  let answer = '';
  
  switch (aggType) {
    case 'sum':
      result = values.reduce((sum, val) => sum + val, 0);
      answer = `Total revenue-nya Rp ${result.toLocaleString('id-ID')}! 💰`;
      break;
    case 'avg':
      result = values.reduce((sum, val) => sum + val, 0) / values.length;
      answer = `Rata-ratanya sekitar Rp ${Math.round(result).toLocaleString('id-ID')} per transaksi 📊`;
      break;
    case 'max':
      result = Math.max(...values);
      answer = `Yang tertinggi Rp ${result.toLocaleString('id-ID')}! 🚀`;
      break;
    case 'min':
      result = Math.min(...values);
      answer = `Yang terendah Rp ${result.toLocaleString('id-ID')} 📉`;
      break;
  }
  
  return {
    answer,
    data,
    chartType: 'number',
    aggregation: {
      type: aggType,
      field,
      value: result,
    },
  };
}

/**
 * Process ranking queries (top/bottom N)
 */
function processRanking(
  field: keyof TourismTransaction,
  data: TourismTransaction[],
  sorting: { type: 'top' | 'bottom', count: number },
  query: string
): NLQResult {
  // Sort data
  const sorted = [...data].sort((a, b) => {
    const aVal = a[field];
    const bVal = b[field];
    
    if (typeof aVal === 'number' && typeof bVal === 'number') {
      return sorting.type === 'top' ? bVal - aVal : aVal - bVal;
    }
    
    return 0;
  });
  
  // Take top/bottom N
  const result = sorted.slice(0, sorting.count);
  
  // Create chart data
  let chartData: any[] = [];
  
  if (field === 'nama_pengguna') {
    // Group by customer and sum their spending
    const customerSpending = new Map<string, number>();
    result.forEach(t => {
      const current = customerSpending.get(t.nama_pengguna) || 0;
      customerSpending.set(t.nama_pengguna, current + t.total_biaya);
    });
    
    chartData = Array.from(customerSpending.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => sorting.type === 'top' ? b.value - a.value : a.value - b.value)
      .slice(0, sorting.count);
  } else if (field === 'kota') {
    // Group by city
    const cityData = new Map<string, number>();
    result.forEach(t => {
      const current = cityData.get(t.kota) || 0;
      cityData.set(t.kota, current + 1);
    });
    
    chartData = Array.from(cityData.entries())
      .map(([name, value]) => ({ name, value }))
      .slice(0, sorting.count);
  }
  
  const typeText = sorting.type === 'top' ? 'top' : 'bottom';
  const answers = [
    `Nih ${typeText} ${sorting.count} hasil yang kamu cari! 🏆`,
    `Berikut ${typeText} ${sorting.count}-nya! ✨`,
    `Ini dia ${typeText} ${sorting.count} terbaik! 🎯`,
  ];
  const answer = answers[Math.floor(Math.random() * answers.length)];
  
  return {
    answer,
    data: result,
    chartType: chartData.length > 0 ? 'bar' : 'table',
    chartData,
  };
}

/**
 * Check if query is greeting or help request
 */
function isGreetingOrHelp(query: string): boolean {
  const greetings = ['hai', 'halo', 'hi', 'hello', 'hey', 'pagi', 'siang', 'sore', 'malam'];
  const helpKeywords = ['bisa apa', 'bisa bantu', 'fitur', 'help', 'bantuan', 'apa yang bisa', 'kemampuan', 'cara pakai', 'gimana'];
  
  return greetings.some(g => query.includes(g)) || 
         helpKeywords.some(h => query.includes(h)) ||
         query.includes('?') && query.split(' ').length < 4;
}

/**
 * Handle greeting or help queries
 */
function handleGreetingOrHelp(query: string): NLQResult {
  const helpKeywords = ['bisa apa', 'fitur', 'help', 'bantuan', 'kemampuan', 'cara'];
  
  if (helpKeywords.some(h => query.includes(h))) {
    return {
      answer: `Halo! Saya bisa bantu kamu analisis data pariwisata dengan mudah. Coba tanya saya tentang:\n\n📊 **Total & Rata-rata** - "Berapa total revenue?" atau "Rata-rata durasi inap?"\n\n🏆 **Ranking** - "Top 5 customer dengan spending tertinggi"\n\n🔍 **Filter Data** - "Transaksi credit card di atas 50 juta"\n\n🗺️ **Populer** - "Kota mana yang paling banyak dipesan?"\n\nTinggal tanya aja dalam bahasa natural, saya yang urus sisanya! 😊`,
      chartType: 'number',
    };
  }
  
  return {
    answer: `Hai! 👋 Senang bisa bantu kamu explore data pariwisata. Ada yang mau kamu tanyakan tentang data transaksi, revenue, atau customer? Tanya aja santai! 😊`,
    chartType: 'number',
  };
}

/**
 * Generate contextual response based on filters and data
 */
function generateContextualResponse(
  data: TourismTransaction[],
  query: string,
  filters: Partial<FilterState>
): NLQResult {
  const count = data.length;
  
  // If no data found
  if (count === 0) {
    return {
      answer: `Hmm, nggak ada transaksi yang match dengan kriteria itu nih. Coba ubah filter atau tanya yang lain? 🤔`,
      data,
      chartType: 'table',
    };
  }
  
  // If filtered by specific criteria
  if (filters.paymentMethods && filters.paymentMethods.length > 0) {
    const method = filters.paymentMethods[0];
    return {
      answer: `Oke, ketemu ${count} transaksi pakai ${method}! Total value-nya Rp ${data.reduce((sum, t) => sum + t.total_biaya, 0).toLocaleString('id-ID')} 💳`,
      data,
      chartType: 'table',
    };
  }
  
  if (filters.costRange) {
    if (filters.costRange.min > 0 && filters.costRange.max === Infinity) {
      return {
        answer: `Ada ${count} transaksi dengan nilai di atas Rp ${filters.costRange.min.toLocaleString('id-ID')}. High-value transactions nih! 💰`,
        data,
        chartType: 'table',
      };
    } else if (filters.costRange.max < Infinity) {
      return {
        answer: `Nemu ${count} transaksi dengan budget di bawah Rp ${filters.costRange.max.toLocaleString('id-ID')}. Budget-friendly! 😊`,
        data,
        chartType: 'table',
      };
    }
  }
  
  if (filters.statuses && filters.statuses.length > 0) {
    const status = filters.statuses[0];
    return {
      answer: `Ada ${count} transaksi dengan status ${status}. ${status === 'Completed' ? 'Semua lancar! ✅' : status === 'Pending' ? 'Masih dalam proses ya 🕒' : 'Need attention ⚠️'}`,
      data,
      chartType: 'table',
    };
  }
  
  // Generic response with context
  const totalRevenue = data.reduce((sum, t) => sum + t.total_biaya, 0);
  return {
    answer: `Ketemu ${count} transaksi! Total revenue-nya Rp ${totalRevenue.toLocaleString('id-ID')}. Mau tau detail lebih lanjut? Tanya aja! 😊`,
    data,
    chartType: 'table',
  };
}

/**
 * Generate suggested queries
 */
export function getSuggestedQueries(): string[] {
  return [
    'Berapa total revenue bulan ini?',
    'Tunjukkan top 5 customer dengan spending tertinggi',
    'Berapa rata-rata durasi inap?',
    'Transaksi credit card di atas 50 juta',
    'Hotel mana yang paling banyak dipesan?',
    'Berapa transaksi yang completed?',
    'Kota mana yang paling populer?',
    'Top 10 transaksi terbesar',
  ];
}
