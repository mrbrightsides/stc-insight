'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  BarChart3,
  LineChart,
  PieChart,
  Activity,
  TrendingUp,
  FileText,
  Database,
  Zap,
  Shield,
  Globe,
  Sparkles,
  Brain,
  AlertCircle,
  Download,
  Upload,
  Filter,
  Settings,
  Microscope,
  Wifi,
} from 'lucide-react';

export function AboutPage(): JSX.Element {
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="border-purple-500/20 bg-gradient-to-br from-purple-950/50 to-indigo-950/50">
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <div>
              <CardTitle className="text-3xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                STC Insight
              </CardTitle>
              <CardDescription className="text-lg text-slate-100">
                Tourism Transaction Data Dashboard - Comprehensive Analytics Platform
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-slate-100 leading-relaxed">
            STC Insight adalah platform analytics yang dirancang khusus untuk industri pariwisata,
            menyediakan visualisasi data interaktif, advanced analytics, dan professional reporting
            dalam satu dashboard yang powerful dan user-friendly.
          </p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="bg-cyan-500/20 text-cyan-400 border-cyan-500/30">
              Next.js 15
            </Badge>
            <Badge variant="secondary" className="bg-purple-500/20 text-purple-400 border-purple-500/30">
              React 19
            </Badge>
            <Badge variant="secondary" className="bg-pink-500/20 text-pink-400 border-pink-500/30">
              TypeScript
            </Badge>
            <Badge variant="secondary" className="bg-amber-500/20 text-amber-400 border-amber-500/30">
              Recharts
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Key Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-amber-500" />
            Fitur Utama
          </CardTitle>
          <CardDescription>
            Lengkapi analisis data tourism dengan tools yang powerful
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Interactive Visualizations */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-cyan-400 font-semibold">
                <BarChart3 className="h-4 w-4" />
                Interactive Visualizations
              </div>
              <ul className="text-sm text-gray-900 space-y-1 ml-6">
                <li>• Pie Charts - Payment method distribution</li>
                <li>• Bar Charts - Status, category, duration analysis</li>
                <li>• Line Charts - Revenue trends over time</li>
                <li>• Scatter Plots - Correlation analysis</li>
                <li>• Heatmaps - Activity patterns visualization</li>
                <li>• Histograms - Frequency distributions</li>
                <li>• Box Plots - Statistical analysis dengan outliers</li>
              </ul>
            </div>

            {/* Advanced Analytics */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-purple-400 font-semibold">
                <Brain className="h-4 w-4" />
                Advanced Analytics
              </div>
              <ul className="text-sm text-gray-900 space-y-1 ml-6">
                <li>• AI-Powered Insights - Auto-generated recommendations</li>
                <li>• Predictive Analytics - Revenue forecasting</li>
                <li>• Anomaly Detection - Unusual pattern identification</li>
                <li>• Period Comparison - Performance benchmarking</li>
                <li>• Statistical Analysis - Quartiles & median calculation</li>
              </ul>
            </div>

            {/* Professional Reporting */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-pink-400 font-semibold">
                <FileText className="h-4 w-4" />
                Professional Reporting
              </div>
              <ul className="text-sm text-gray-900 space-y-1 ml-6">
                <li>• PDF Export - Professional reports dengan charts</li>
                <li>• CSV Export - Configurable delimiter & format</li>
                <li>• NDJSON Support - Flexible data exchange</li>
                <li>• Executive Summary - Auto-generated insights</li>
              </ul>
            </div>

            {/* Smart Data Management */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-amber-400 font-semibold">
                <Database className="h-4 w-4" />
                Smart Data Management
              </div>
              <ul className="text-sm text-gray-900 space-y-1 ml-6">
                <li>• Local Storage - Auto-save data & preferences</li>
                <li>• Template Datasets - 6 pre-configured samples</li>
                <li>• File Upload - Import CSV/NDJSON</li>
                <li>• Multi-dimensional Filtering - Powerful filters</li>
              </ul>
            </div>

            {/* EDA Analysis */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-violet-400 font-semibold">
                <Microscope className="h-4 w-4" />
                Exploratory Data Analysis
              </div>
              <ul className="text-sm text-gray-900 space-y-1 ml-6">
                <li>• Statistical Profiling - Mean, median, std dev, quartiles</li>
                <li>• Correlation Matrix - Pearson correlation analysis</li>
                <li>• Customer Segmentation - K-means clustering</li>
                <li>• Outlier Detection - IQR method identification</li>
                <li>• Data Quality Assessment - Completeness scoring</li>
              </ul>
            </div>

            {/* IoT Ecosystem */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sky-400 font-semibold">
                <Wifi className="h-4 w-4" />
                IoT Device Ecosystem
              </div>
              <ul className="text-sm text-gray-900 space-y-1 ml-6">
                <li>• Real-time Device Monitoring - 15+ live devices</li>
                <li>• Smart Hotel Sensors - Temperature, occupancy, energy</li>
                <li>• Tourist Trackers - GPS location & movement tracking</li>
                <li>• Payment Terminals - Transaction velocity monitoring</li>
                <li>• Alert System - Real-time anomaly notifications</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How It Works */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-purple-500" />
            Cara Menggunakan
          </CardTitle>
          <CardDescription>
            Panduan quick start untuk memaksimalkan dashboard
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Step 1 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-white font-bold">
                1
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-cyan-400 mb-1 flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  Load Data
                </h4>
                <p className="text-sm text-gray-700">
                  Pilih template dataset dari sidebar atau upload file CSV/NDJSON custom Anda.
                  Template tersedia: Q1/Q2 Data, High-Value Trips, Family Travel, Business Travel.
                </p>
              </div>
            </div>

            <Separator className="bg-purple-500/20" />

            {/* Step 2 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold">
                2
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-purple-400 mb-1 flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Apply Filters
                </h4>
                <p className="text-sm text-gray-700">
                  Gunakan FilterPanel untuk filter berdasarkan payment method, status, customer type,
                  category, date range, cost range, atau duration range. Filter otomatis tersimpan.
                </p>
              </div>
            </div>

            <Separator className="bg-purple-500/20" />

            {/* Step 3 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-amber-500 flex items-center justify-center text-white font-bold">
                3
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-pink-400 mb-1 flex items-center gap-2">
                  <PieChart className="h-4 w-4" />
                  Explore Visualizations
                </h4>
                <p className="text-sm text-gray-700">
                  Navigate through tabs: <strong>Charts</strong> untuk basic visualizations,
                  <strong> Advanced</strong> untuk scatter/histogram/box plots,
                  <strong> Analytics</strong> untuk AI insights & predictions,
                  <strong> EDA</strong> untuk statistical analysis & clustering,
                  <strong> IoT</strong> untuk real-time device monitoring,
                  <strong> Heatmap</strong> untuk activity patterns.
                </p>
              </div>
            </div>

            <Separator className="bg-purple-500/20" />

            {/* Step 4 */}
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-cyan-500 flex items-center justify-center text-white font-bold">
                4
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-amber-400 mb-1 flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export Reports
                </h4>
                <p className="text-sm text-gray-700">
                  Generate professional PDF reports dengan executive summary atau export filtered data
                  ke CSV/NDJSON untuk further analysis. Semua exports configurable.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Structure */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-cyan-500" />
            Struktur Data
          </CardTitle>
          <CardDescription>
            Format data hotel booking yang didukung
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Identifiers</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• id_pemesanan</li>
                  <li>• id</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-400 mb-2">Guest Info</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• nama_pengguna</li>
                  <li>• email</li>
                  <li>• wallet_address</li>
                  <li>• customerType</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-pink-400 mb-2">Hotel Details</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• nama_hotel</li>
                  <li>• kota</li>
                  <li>• destination</li>
                  <li>• category</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-amber-400 mb-2">Booking Dates</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• check_in</li>
                  <li>• check_out</li>
                  <li>• timestamp_pemesanan</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-cyan-400 mb-2">Stay Info</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• durasi_inap (days)</li>
                  <li>• jumlah_kamar</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-400 mb-2">Pricing</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• harga_per_malam (IDR)</li>
                  <li>• total_biaya (IDR)</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-pink-400 mb-2">Payment</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• metode_pembayaran</li>
                  <li>• wallet_address</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-amber-400 mb-2">Status</h4>
                <ul className="text-gray-900 space-y-1">
                  <li>• status_transaksi</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tech Stack */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-pink-500" />
            Technology Stack
          </CardTitle>
          <CardDescription>
            Built with modern web technologies
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-3 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
              <div className="font-semibold text-cyan-400 mb-1">Frontend</div>
              <ul className="text-xs text-gray-900 space-y-1">
                <li>• Next.js 15.3.4</li>
                <li>• React 19.1.0</li>
                <li>• TypeScript 5.8.3</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
              <div className="font-semibold text-purple-400 mb-1">Styling</div>
              <ul className="text-xs text-gray-900 space-y-1">
                <li>• Tailwind CSS 3.4.1</li>
                <li>• Framer Motion</li>
                <li>• shadcn/ui</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg border border-pink-500/20 bg-pink-500/5">
              <div className="font-semibold text-pink-400 mb-1">Visualization</div>
              <ul className="text-xs text-gray-900 space-y-1">
                <li>• Recharts 2.15.3</li>
                <li>• jsPDF 3.0.3</li>
                <li>• html2canvas</li>
              </ul>
            </div>
            <div className="p-3 rounded-lg border border-amber-500/20 bg-amber-500/5">
              <div className="font-semibold text-amber-400 mb-1">Components</div>
              <ul className="text-xs text-gray-900 space-y-1">
                <li>• Radix UI</li>
                <li>• Lucide Icons</li>
                <li>• date-fns</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Use Cases */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-amber-500" />
            Use Cases
          </CardTitle>
          <CardDescription>
            Siapa yang bisa menggunakan STC Insight?
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-cyan-500/20 bg-cyan-500/5">
              <h4 className="font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                <TrendingUp className="h-4 w-4" />
                Tourism Business Owners
              </h4>
              <p className="text-sm text-gray-700">
                Monitor revenue trends, identify high-value customers, detect anomalies untuk prevent fraud,
                dan generate professional reports untuk investor presentations.
              </p>
            </div>

            <div className="p-4 rounded-lg border border-purple-500/20 bg-purple-500/5">
              <h4 className="font-semibold text-purple-400 mb-2 flex items-center gap-2">
                <LineChart className="h-4 w-4" />
                Data Analysts
              </h4>
              <p className="text-sm text-gray-700">
                Leverage AI insights untuk starting point analysis, compare periods untuk trend identification,
                dan export data untuk deeper statistical analysis.
              </p>
            </div>

            <div className="p-4 rounded-lg border border-pink-500/20 bg-pink-500/5">
              <h4 className="font-semibold text-pink-400 mb-2 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Researchers
              </h4>
              <p className="text-sm text-gray-700">
                Access complete hotel booking datasets, perform multi-dimensional analysis,
                dan export professional PDF reports untuk academic papers dan presentations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer Info */}
      <Card className="border-purple-500/20 bg-gradient-to-br from-indigo-950/50 to-purple-950/50">
        <CardContent className="pt-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-slate-100">
              Built with ❤️ for the Tourism Industry
            </p>
            <p className="text-xs text-slate-200">
              Empowering data-driven decisions in tourism analytics
            </p>
            <div className="flex justify-center gap-4 pt-2">
              <Badge variant="outline" className="border-cyan-500/30 text-cyan-400">
                v1.0.0
              </Badge>
              <Badge variant="outline" className="border-purple-500/30 text-purple-400">
                Open Source
              </Badge>
              <Badge variant="outline" className="border-pink-500/30 text-pink-400">
                MIT License
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
