'use client';

import { useState, useMemo, useEffect } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileUploader } from '@/components/FileUploader';
import { SettingsPanel } from '@/components/SettingsPanel';
import { TemplateSelector } from '@/components/TemplateSelector';
import { FilterPanel } from '@/components/FilterPanel';
import { StatisticsCards } from '@/components/StatisticsCards';
import { DataExporter } from '@/components/DataExporter';
import { ChartsDisplay } from '@/components/ChartsDisplay';
import { HeatmapChart } from '@/components/HeatmapChart';
import { DataTable } from '@/components/DataTable';
import { AdvancedAnalytics } from '@/components/AdvancedAnalytics';
import { AdvancedCharts } from '@/components/AdvancedCharts';
import { PDFExporter } from '@/components/PDFExporter';
import { AboutPage } from '@/components/AboutPage';
import EDAAnalysis from '@/components/EDAAnalysis';
import IoTDashboard from '@/components/IoTDashboard';
import ChatInterface from '@/components/ChatInterface';
import type { TourismTransaction, DataSettings, FilterState } from '@/types/transaction';
import { sampleTransactions } from '@/utils/sampleData';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import {
  aggregateByPaymentMethod,
  aggregateByStatus,
  aggregateByCategory,
  aggregateCostOverTime,
  aggregateDurationDistribution,
  generateHeatmapData,
  calculateStatistics,
} from '@/utils/dataAnalysis';
import { sdk } from "@farcaster/miniapp-sdk";
import { useAddMiniApp } from "@/hooks/useAddMiniApp";

export default function DashboardPage(): JSX.Element {
    const { addMiniApp } = useAddMiniApp();
    useEffect(() => {
      const tryAddMiniApp = async () => {
        try {
          await addMiniApp()
        } catch (error) {
          console.error('Failed to add mini app:', error)
        }

      }

    

      tryAddMiniApp()
    }, [addMiniApp])
    useEffect(() => {
      const initializeFarcaster = async () => {
        try {
          await new Promise(resolve => setTimeout(resolve, 100));
          if (document.readyState !== 'complete') {
            await new Promise(resolve => {
              if (document.readyState === 'complete') {
                resolve(void 0);
              } else {
                window.addEventListener('load', () => resolve(void 0), { once: true });
              }

            });
          }

          await sdk.actions.ready();
          console.log("Farcaster SDK initialized successfully - app fully loaded");
        } catch (error) {
          console.error('Failed to initialize Farcaster SDK:', error);
          setTimeout(async () => {
            try {
              await sdk.actions.ready();
              console.log('Farcaster SDK initialized on retry');
            } catch (retryError) {
              console.error('Farcaster SDK retry failed:', retryError);
            }

          }, 1000);
        }

      };
      initializeFarcaster();
    }, []);
  // Use localStorage for data persistence
  const [transactions, setTransactions] = useLocalStorage<TourismTransaction[]>(
    'stc-insight-transactions',
    sampleTransactions
  );
  const [settings, setSettings] = useLocalStorage<DataSettings>(
    'stc-insight-settings',
    {
      delimiter: ',',
      decimalSeparator: '.',
      dateFormat: 'YYYY-MM-DD',
    }
  );
  const [filters, setFilters] = useLocalStorage<FilterState>(
    'stc-insight-filters',
    {
      paymentMethods: [],
      statuses: [],
      customerTypes: [],
      categories: [],
      dateRange: { start: null, end: null },
      costRange: { min: 0, max: 0 },
      durationRange: { min: 0, max: 0 },
    }
  );

  const filteredTransactions = useMemo((): TourismTransaction[] => {
    return transactions.filter((t: TourismTransaction) => {
      if (filters.paymentMethods.length > 0 && !filters.paymentMethods.includes(t.paymentMethod)) {
        return false;
      }
      if (filters.statuses.length > 0 && !filters.statuses.includes(t.status)) {
        return false;
      }
      if (filters.customerTypes.length > 0 && !filters.customerTypes.includes(t.customerType)) {
        return false;
      }
      if (filters.categories.length > 0 && !filters.categories.includes(t.category)) {
        return false;
      }
      if (filters.dateRange.start && t.date < filters.dateRange.start) {
        return false;
      }
      if (filters.dateRange.end && t.date > filters.dateRange.end) {
        return false;
      }
      if (filters.costRange.min > 0 && t.totalCost < filters.costRange.min) {
        return false;
      }
      if (filters.costRange.max > 0 && t.totalCost > filters.costRange.max) {
        return false;
      }
      if (filters.durationRange.min > 0 && t.durationDays < filters.durationRange.min) {
        return false;
      }
      if (filters.durationRange.max > 0 && t.durationDays > filters.durationRange.max) {
        return false;
      }
      return true;
    });
  }, [transactions, filters]);

  const chartData = useMemo(() => {
    return {
      paymentMethod: aggregateByPaymentMethod(filteredTransactions),
      status: aggregateByStatus(filteredTransactions),
      category: aggregateByCategory(filteredTransactions),
      costOverTime: aggregateCostOverTime(filteredTransactions),
      duration: aggregateDurationDistribution(filteredTransactions),
      heatmap: generateHeatmapData(filteredTransactions),
      statistics: calculateStatistics(filteredTransactions),
    };
  }, [filteredTransactions]);

  const handleDataLoaded = (data: TourismTransaction[]): void => {
    setTransactions(data);
  };

  const handleTemplateSelect = (data: TourismTransaction[]): void => {
    setTransactions(data);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-purple-900 to-fuchsia-950 relative overflow-hidden">
      {/* Web3 Animated Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="absolute top-0 left-0 w-full h-full">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>
      <div className="container mx-auto px-4 py-8 pt-16 md:pt-8 relative z-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 animate-gradient">
            STC Insight
          </h1>
          <p className="text-lg text-slate-100">
            Tourism Transaction Data Dashboard - Explore, analyze, and visualize tourism industry metrics
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <ScrollArea className="h-[calc(100vh-200px)]">
              <div className="space-y-6 pr-4">
                <TemplateSelector onTemplateSelect={handleTemplateSelect} />
                <FileUploader onDataLoaded={handleDataLoaded} settings={settings} />
                <DataExporter transactions={filteredTransactions} settings={settings} />
                <PDFExporter transactions={filteredTransactions} />
                <SettingsPanel settings={settings} onSettingsChange={setSettings} />
                <FilterPanel
                  filters={filters}
                  onFiltersChange={setFilters}
                  transactions={transactions}
                />
              </div>
            </ScrollArea>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <StatisticsCards stats={chartData.statistics} />

            <Tabs defaultValue="charts" className="space-y-6">
              <TabsList className="grid w-full grid-cols-9">
                <TabsTrigger value="charts">Charts</TabsTrigger>
                <TabsTrigger value="advanced">Advanced</TabsTrigger>
                <TabsTrigger value="analytics">Analytics</TabsTrigger>
                <TabsTrigger value="eda">EDA</TabsTrigger>
                <TabsTrigger value="iot">IoT</TabsTrigger>
                <TabsTrigger value="chat">Chat</TabsTrigger>
                <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
                <TabsTrigger value="data">Data Table</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
              </TabsList>

              <TabsContent value="charts" className="space-y-6">
                <ChartsDisplay
                  paymentMethodData={chartData.paymentMethod}
                  statusData={chartData.status}
                  categoryData={chartData.category}
                  costOverTimeData={chartData.costOverTime}
                  durationData={chartData.duration}
                />
              </TabsContent>

              <TabsContent value="advanced" className="space-y-6">
                <AdvancedCharts transactions={filteredTransactions} />
              </TabsContent>

              <TabsContent value="analytics">
                <AdvancedAnalytics transactions={filteredTransactions} />
              </TabsContent>

              <TabsContent value="eda">
                <EDAAnalysis data={filteredTransactions} />
              </TabsContent>

              <TabsContent value="iot">
                <IoTDashboard />
              </TabsContent>

              <TabsContent value="chat">
                <ChatInterface data={filteredTransactions} />
              </TabsContent>

              <TabsContent value="heatmap">
                <HeatmapChart data={chartData.heatmap} />
              </TabsContent>

              <TabsContent value="data">
                <DataTable transactions={filteredTransactions} />
              </TabsContent>

              <TabsContent value="about">
                <AboutPage />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
