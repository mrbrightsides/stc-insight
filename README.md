# 🚀 STC Insight - Tourism Transaction Data Dashboard

[![Next.js](https://img.shields.io/badge/Next.js-15.3.4-black)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.1.0-blue)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4.1-38B2AC)](https://tailwindcss.com/)

**STC Insight** adalah comprehensive analytics platform untuk industri pariwisata yang menyediakan visualisasi data interaktif, advanced analytics, dan professional reporting dalam satu dashboard yang powerful.

![STC Insight Dashboard](https://via.placeholder.com/1200x600/4c1d95/ffffff?text=STC+Insight+Dashboard)

## ✨ Fitur Utama

### 📊 Interactive Visualizations
- **Pie Charts** - Distribusi payment methods
- **Bar Charts** - Transaction status, category breakdown, duration distribution
- **Line Charts** - Revenue trends over time, booking patterns
- **Scatter Plots** - Correlation analysis (duration vs cost, rooms vs price)
- **Heatmaps** - Activity patterns per day/hour
- **Histograms** - Duration & price range distributions
- **Box Plots** - Statistical analysis dengan quartiles & outliers

### 🤖 Advanced Analytics
- **AI-Powered Insights** - Auto-generated business recommendations
- **Predictive Analytics** - Revenue forecasting 3 bulan ke depan
- **Anomaly Detection** - Automatic detection high-value & unusual transactions
- **Period Comparison** - Compare performance antar periode dengan detailed metrics
- **Statistical Analysis** - Quartiles, median, outliers detection

### 🔬 Exploratory Data Analysis (EDA)
- **Statistical Profiling** - Mean, median, mode, std dev, variance, quartiles, skewness, kurtosis
- **Correlation Matrix** - Pearson correlation analysis antar variabel numeric
- **Customer Segmentation** - K-means clustering untuk automatic customer grouping
- **Outlier Detection** - IQR method untuk identify anomalous transactions
- **Distribution Analysis** - Frequency distributions & histograms
- **Data Quality Assessment** - Completeness checks, missing data analysis, quality scoring
- **Missing Data Analysis** - Field-by-field completeness tracking

### 🌐 IoT Device Ecosystem
- **Real-time Device Monitoring** - Live tracking of 15+ IoT devices across STC ecosystem
- **Smart Hotel Sensors** - Temperature, humidity, occupancy, energy usage monitoring
- **Tourist Location Trackers** - GPS tracking dengan movement speed & coordinates
- **Payment Terminals** - Transaction velocity & success rate monitoring
- **Environmental Sensors** - Air quality, temperature, humidity di tourist areas
- **Alert System** - Real-time notifications untuk device errors & anomalies
- **Device Management** - Status tracking, battery monitoring, connection health
- **Historical Data Streams** - Real-time charts untuk device metrics over time

### 📄 Professional Reporting
- **PDF Export** - Generate professional reports dengan executive summary
- **CSV Export** - Export filtered data dengan configurable delimiter
- **NDJSON Support** - Import/export dalam NDJSON format
- **Custom Settings** - Configurable decimal separator & date format

### 💾 Smart Data Management
- **Local Storage Persistence** - Auto-save data, filters, dan preferences
- **Template Datasets** - 6 pre-configured sample datasets untuk quick start
- **File Upload** - Import CSV/NDJSON files
- **Multi-dimensional Filtering** - Filter by payment, status, category, date, cost, duration

### 🎨 Web3-Inspired Design
- **Gradient Backgrounds** - Indigo → Purple → Fuchsia dengan animated orbs
- **Blockchain Aesthetic** - Cyan, purple, pink color palette
- **Responsive Layout** - Mobile-friendly dengan adaptive design
- **Modern UI/UX** - Clean, professional, dan easy to navigate

## 🏗️ Tech Stack

### Core
- **Next.js 15.3.4** - React framework untuk production
- **React 19.1.0** - UI library
- **TypeScript 5.8.3** - Type-safe development
- **Tailwind CSS 3.4.1** - Utility-first CSS framework

### Visualization & Analytics
- **Recharts 2.15.3** - Charting library untuk interactive visualizations
- **jsPDF 3.0.3** - PDF generation untuk professional reports
- **html2canvas 1.4.1** - Screenshot/capture untuk PDF exports

### UI Components
- **Radix UI** - Accessible component primitives
- **shadcn/ui** - Beautiful, customizable components
- **Lucide React** - Icon library
- **Framer Motion** - Animation library

### Data Management
- **date-fns 3.6.0** - Date manipulation
- **Winston 3.17.0** - Logging

## 📦 Installation

```bash
# Clone repository
git clone https://github.com/yourusername/stc-insight.git
cd stc-insight

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) untuk melihat aplikasi.

## 🚀 Usage

### Quick Start
1. **Load Template** - Pilih salah satu dari 6 template datasets
2. **Explore Data** - Lihat visualizations di tab Charts dan Advanced
3. **Statistical Analysis** - Deep dive ke EDA tab untuk comprehensive statistical analysis
4. **IoT Monitoring** - Start IoT simulator di tab IoT untuk real-time device monitoring
5. **Apply Filters** - Filter data berdasarkan berbagai dimensi
6. **Generate Insights** - Lihat AI-powered recommendations di tab Analytics
7. **Export Reports** - Export ke PDF atau CSV

### Import Custom Data
1. Klik "Upload Data" di sidebar
2. Select CSV atau NDJSON file dengan struktur:
```typescript
{
  id_pemesanan: string,
  nama_pengguna: string,
  email: string,
  nama_hotel: string,
  kota: string,
  check_in: string,
  check_out: string,
  durasi_inap: number,
  jumlah_kamar: number,
  harga_per_malam: number,
  total_biaya: number,
  metode_pembayaran: string,
  wallet_address: string,
  status_transaksi: string,
  timestamp_pemesanan: string
}
```

### Filter Data
Gunakan sidebar FilterPanel untuk:
- Payment methods (Credit Card, Crypto, Bank Transfer, E-Wallet)
- Transaction status (Completed, Pending, Failed, Refunded)
- Customer types (Individual, Corporate, Group)
- Categories (Accommodation, Transportation, Activities, etc.)
- Date ranges
- Cost ranges (dalam Rupiah)
- Duration ranges (dalam hari)

## 📊 Data Structure

### TourismTransaction Type
```typescript
interface TourismTransaction {
  // Identifiers
  id: string;
  id_pemesanan: string;
  
  // Guest Information
  nama_pengguna: string;
  email: string;
  wallet_address: string;
  customerType: 'Individual' | 'Corporate' | 'Group';
  
  // Hotel Details
  nama_hotel: string;
  kota: string;
  destination: string;
  category: 'Accommodation' | 'Transportation' | 'Activities' | 'Food & Dining' | 'Shopping' | 'Mixed';
  
  // Booking Dates
  check_in: string;
  check_out: string;
  date: string;
  timestamp_pemesanan: string;
  
  // Stay Information
  durasi_inap: number;
  durationDays: number;
  jumlah_kamar: number;
  
  // Pricing (dalam Rupiah)
  harga_per_malam: number;
  total_biaya: number;
  totalCost: number;
  
  // Payment
  metode_pembayaran: string;
  paymentMethod: 'Credit Card' | 'Crypto' | 'Bank Transfer' | 'E-Wallet';
  
  // Status
  status_transaksi: string;
  status: 'Completed' | 'Pending' | 'Failed' | 'Refunded';
}
```

## 🎯 Key Features Explained

### Exploratory Data Analysis (EDA)
**Statistical Summary:**
- Comprehensive statistics untuk Total Cost, Duration, Rooms, Price per Night
- Distribution metrics: Mean, Median, Mode, Std Dev, Variance
- Shape metrics: Skewness, Kurtosis untuk assess normality
- Quartile analysis: Q1, Q3, IQR untuk outlier detection

**Correlation Matrix:**
- Visual heatmap showing relationships between variables
- Pearson correlation coefficients (-1 to 1)
- Identify strong positive/negative correlations
- Color-coded untuk easy interpretation

**Customer Segmentation:**
- K-means clustering (3 clusters by default)
- Automatic labeling: Premium Travelers, Long Stay Guests, Budget Travelers
- Scatter plot visualization dengan color-coded clusters
- Centroid analysis untuk each segment

**Outlier Detection:**
- IQR (Interquartile Range) method
- Automatic flagging of anomalous transactions
- Upper & lower bound calculations
- List of detected outlier transactions

**Data Quality Score:**
- 0-100 score based on multiple factors
- Missing data detection & percentage
- Outlier ratio assessment
- Distribution normality checks
- Duplicate detection
- Actionable recommendations untuk data improvement

### IoT Device Ecosystem
**Device Types:**
- **Smart Hotel Room Sensors** (5 devices) - Temperature, humidity, occupancy, energy usage
- **Tourist Location Trackers** (5 devices) - GPS coordinates, movement speed, battery level
- **Payment Terminals** (3 devices) - Transaction velocity, success rate monitoring
- **Environmental Sensors** (2 devices) - Air quality index, temperature, humidity

**Real-time Features:**
- Live data updates setiap 3 detik
- Device status tracking (Online, Offline, Error)
- Battery level monitoring dengan low-battery alerts
- Alert system untuk anomalies (high temperature, low success rate, poor air quality)
- Historical data visualization untuk selected device

**Management Dashboard:**
- Device grouping by type
- Status overview (Total, Online, Offline, Error devices)
- Average battery percentage across all devices
- Alert log dengan resolve functionality
- Click any device untuk detailed real-time metrics

### Advanced Charts
**Scatter Plots:**
- Duration vs Total Cost - Identify pricing sweet spots
- Rooms vs Price per Night - Analyze pricing strategy

**Line Chart:**
- Booking Trend Over Time - Forecast demand patterns

**Histograms:**
- Duration Distribution - Customer preference analysis
- Price Range Distribution - Spending pattern insights

**Box Plot:**
- Price Distribution by City - Statistical analysis dengan outliers detection

### Analytics Tab
**AI Insights:**
- Average revenue per transaction
- Top destinations & popular payment methods
- Completion rate & health metrics
- Trend analysis (growth/decline indicators)
- Unusual pattern alerts

**Predictions:**
- Linear regression untuk revenue forecasting
- 3-month forward projection

**Anomaly Detection:**
- High-value transaction flagging
- Unusual pattern identification

**Period Comparison:**
- Revenue changes (%)
- Transaction volume trends
- Average cost shifts
- Completion rate improvements

## 🔧 Configuration

### Settings Panel
- **Delimiter**: Comma, Semicolon, Tab, Pipe
- **Decimal Separator**: Dot (.) or Comma (,)
- **Date Format**: YYYY-MM-DD, DD/MM/YYYY, MM/DD/YYYY

### Data Persistence
Semua data, filters, dan settings otomatis tersimpan di browser localStorage:
- `stc-insight-transactions` - Transaction data
- `stc-insight-settings` - App settings
- `stc-insight-filters` - Active filters

## 📱 Responsive Design

Dashboard fully responsive dengan breakpoints:
- **Mobile** (< 768px) - Stacked layout, touch-friendly controls
- **Tablet** (768px - 1024px) - Adaptive grid, optimized spacing
- **Desktop** (> 1024px) - Full sidebar + multi-column layout

## 🎨 Customization

### Theme Colors
```css
/* Web3 Gradient Background */
bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950

/* Accent Colors */
Cyan: #00f0ff (Blockchain vibes)
Purple: #a855f7 (DeFi aesthetic)
Pink: #ec4899 (NFT energy)
Amber: #fbbf24 (Crypto gold)
```

### Chart Colors
Definisikan di `src/components/*Chart.tsx`:
```typescript
const CHART_COLORS = {
  cyan: '#00f0ff',
  purple: '#a855f7',
  pink: '#ec4899',
  amber: '#fbbf24',
  violet: '#8b5cf6',
  sky: '#0ea5e9',
};
```

## 🧪 Development

```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## 📁 Project Structure

```
stc-insight/
├── src/
│   ├── app/
│   │   ├── api/          # API routes (health, logger, proxy)
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main dashboard page
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   ├── FileUploader.tsx
│   │   ├── SettingsPanel.tsx
│   │   ├── FilterPanel.tsx
│   │   ├── StatisticsCards.tsx
│   │   ├── ChartsDisplay.tsx
│   │   ├── AdvancedCharts.tsx
│   │   ├── AdvancedAnalytics.tsx
│   │   ├── EDAAnalysis.tsx       # Exploratory Data Analysis
│   │   ├── IoTDashboard.tsx      # IoT Device Monitoring
│   │   ├── HeatmapChart.tsx
│   │   ├── DataTable.tsx
│   │   ├── DataExporter.tsx
│   │   ├── PDFExporter.tsx
│   │   └── AboutPage.tsx
│   ├── hooks/
│   │   └── useLocalStorage.ts
│   ├── types/
│   │   └── transaction.ts
│   └── utils/
│       ├── sampleData.ts      # Template datasets
│       ├── dataParser.ts      # CSV/NDJSON parsing
│       ├── dataAnalysis.ts    # Aggregation & calculations
│       ├── predictions.ts     # Forecasting & anomaly detection
│       ├── edaAnalysis.ts     # Statistical analysis & clustering
│       └── iotSimulator.ts    # IoT device simulation engine
├── public/
├── README.md
└── package.json
```

## 🤝 Contributing

Contributions welcome! Silakan:
1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Recharts** - Amazing charting library
- **shadcn/ui** - Beautiful component library
- **Radix UI** - Accessible primitives
- **Next.js Team** - Awesome React framework

## 📞 Support

Jika ada pertanyaan atau issue:
- Create an issue di GitHub
- Email: support@stcinsight.com
- Twitter: [@STCInsight](https://twitter.com/STCInsight)

---

**Built with ❤️ for the Tourism Industry**

*Empowering data-driven decisions in tourism analytics*
