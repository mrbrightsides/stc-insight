export interface TourismTransaction {
  // Booking identifiers
  id: string;
  id_pemesanan: string;
  
  // User information
  nama_pengguna: string;
  email: string;
  wallet_address: string;
  
  // Hotel information
  nama_hotel: string;
  kota: string;
  destination: string; // Full destination (for backward compatibility)
  
  // Booking dates
  check_in: string;
  check_out: string;
  durasi_inap: number;
  durationDays: number; // Alias for backward compatibility
  timestamp_pemesanan: string;
  date: string; // Alias for backward compatibility
  
  // Pricing
  jumlah_kamar: number;
  harga_per_malam: number;
  total_biaya: number;
  totalCost: number; // Alias for backward compatibility
  
  // Payment & Status
  metode_pembayaran: 'Credit Card' | 'Debit Card' | 'Cash' | 'Digital Wallet' | 'Bank Transfer' | 'Crypto';
  paymentMethod: 'Credit Card' | 'Debit Card' | 'Cash' | 'Digital Wallet' | 'Bank Transfer' | 'Crypto'; // Alias
  status_transaksi: 'Completed' | 'Pending' | 'Cancelled' | 'Refunded';
  status: 'Completed' | 'Pending' | 'Cancelled' | 'Refunded'; // Alias
  
  // Categories
  customerType: 'Individual' | 'Family' | 'Group' | 'Business';
  category: 'Accommodation' | 'Transportation' | 'Activities' | 'Food & Dining' | 'Shopping' | 'Mixed';
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface ScatterDataPoint {
  x: number;
  y: number;
  name?: string;
  [key: string]: string | number | undefined;
}

export interface BoxPlotDataPoint {
  category: string;
  min: number;
  q1: number;
  median: number;
  q3: number;
  max: number;
  outliers?: number[];
}

export interface HeatmapDataPoint {
  day: string;
  hour: number;
  value: number;
}

export interface DataSettings {
  delimiter: ',' | ';' | '\t' | '|';
  decimalSeparator: '.' | ',';
  dateFormat: 'YYYY-MM-DD' | 'MM/DD/YYYY' | 'DD/MM/YYYY';
}

export interface FilterState {
  paymentMethods: string[];
  statuses: string[];
  customerTypes: string[];
  categories: string[];
  dateRange: {
    start: string | null;
    end: string | null;
  };
  costRange: {
    min: number;
    max: number;
  };
  durationRange: {
    min: number;
    max: number;
  };
}
