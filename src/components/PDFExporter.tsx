'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, Download, Loader2 } from 'lucide-react';
import type { TourismTransaction } from '@/types/transaction';
import { calculateStatistics } from '@/utils/dataAnalysis';
import { generateInsights } from '@/utils/predictions';

interface PDFExporterProps {
  transactions: TourismTransaction[];
}

export function PDFExporter({ transactions }: PDFExporterProps): JSX.Element {
  const [isGenerating, setIsGenerating] = useState<boolean>(false);

  const generatePDF = async (): Promise<void> => {
    setIsGenerating(true);
    
    try {
      // Dynamic import to avoid SSR issues
      const jsPDF = (await import('jspdf')).default;
      const html2canvas = (await import('html2canvas')).default;

      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth: number = doc.internal.pageSize.getWidth();
      const pageHeight: number = doc.internal.pageSize.getHeight();
      let yPos: number = 20;

      // Header with gradient effect
      doc.setFillColor(79, 70, 229); // Indigo
      doc.rect(0, 0, pageWidth, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('STC Insight', 15, 20);
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('Tourism Transaction Data Report', 15, 30);
      
      // Date
      const today: Date = new Date();
      const dateStr: string = today.toLocaleDateString('id-ID', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
      doc.text(dateStr, pageWidth - 15, 30, { align: 'right' });

      yPos = 50;

      // Statistics
      const stats = calculateStatistics(transactions);
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Executive Summary', 15, yPos);
      yPos += 10;

      // Stats box
      doc.setFillColor(249, 250, 251); // Light gray
      doc.roundedRect(15, yPos, pageWidth - 30, 45, 3, 3, 'F');
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      
      // Column 1
      doc.setFont('helvetica', 'bold');
      doc.text('Total Transaksi:', 20, yPos + 10);
      doc.setFont('helvetica', 'normal');
      doc.text(stats.totalTransactions.toLocaleString('id-ID'), 20, yPos + 16);

      doc.setFont('helvetica', 'bold');
      doc.text('Rata-rata Durasi:', 20, yPos + 26);
      doc.setFont('helvetica', 'normal');
      doc.text(`${stats.averageDuration} hari`, 20, yPos + 32);

      // Column 2
      doc.setFont('helvetica', 'bold');
      doc.text('Total Revenue:', 75, yPos + 10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Rp ${stats.totalRevenue.toLocaleString('id-ID')}`, 75, yPos + 16);

      doc.setFont('helvetica', 'bold');
      doc.text('Tingkat Penyelesaian:', 75, yPos + 26);
      doc.setFont('helvetica', 'normal');
      doc.text(`${stats.completionRate}%`, 75, yPos + 32);

      // Column 3
      doc.setFont('helvetica', 'bold');
      doc.text('Rata-rata Cost:', 135, yPos + 10);
      doc.setFont('helvetica', 'normal');
      doc.text(`Rp ${stats.averageCost.toLocaleString('id-ID')}`, 135, yPos + 16);

      yPos += 55;

      // Insights
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text('Key Insights', 15, yPos);
      yPos += 8;

      const insights: string[] = generateInsights(transactions);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      
      insights.slice(0, 8).forEach((insight: string, index: number) => {
        if (yPos > pageHeight - 30) {
          doc.addPage();
          yPos = 20;
        }
        
        // Clean emoji for PDF
        const cleanInsight: string = insight.replace(/[^\w\s\-:,.()%\/]/g, '');
        const lines: string[] = doc.splitTextToSize(cleanInsight, pageWidth - 40);
        
        doc.setFillColor(243, 244, 246);
        const boxHeight: number = lines.length * 5 + 4;
        doc.roundedRect(15, yPos - 3, pageWidth - 30, boxHeight, 2, 2, 'F');
        
        doc.setTextColor(31, 41, 55);
        lines.forEach((line: string, lineIndex: number) => {
          doc.text(line, 20, yPos + (lineIndex * 5));
        });
        
        yPos += boxHeight + 3;
      });

      // Top Destinations
      if (yPos > pageHeight - 80) {
        doc.addPage();
        yPos = 20;
      }

      yPos += 10;
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.setTextColor(0, 0, 0);
      doc.text('Top Destinations', 15, yPos);
      yPos += 8;

      const destCounts: Record<string, number> = {};
      transactions.forEach((t: TourismTransaction) => {
        destCounts[t.destination] = (destCounts[t.destination] || 0) + 1;
      });

      const topDestinations: Array<[string, number]> = Object.entries(destCounts)
        .sort(([, a]: [string, number], [, b]: [string, number]) => b - a)
        .slice(0, 10);

      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      
      topDestinations.forEach(([dest, count]: [string, number], index: number) => {
        if (yPos > pageHeight - 20) {
          doc.addPage();
          yPos = 20;
        }
        
        doc.setFillColor(index % 2 === 0 ? 249 : 255, 250, 251);
        doc.rect(15, yPos - 3, pageWidth - 30, 8, 'F');
        
        doc.text(`${index + 1}. ${dest}`, 20, yPos + 2);
        doc.text(`${count} transaksi`, pageWidth - 20, yPos + 2, { align: 'right' });
        
        yPos += 8;
      });

      // Footer
      const totalPages: number = doc.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(
          `Halaman ${i} dari ${totalPages}`,
          pageWidth / 2,
          pageHeight - 10,
          { align: 'center' }
        );
        doc.text(
          'Generated by STC Insight - Tourism Analytics Platform',
          pageWidth / 2,
          pageHeight - 5,
          { align: 'center' }
        );
      }

      // Save the PDF
      doc.save(`stc-insight-report-${dateStr}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Gagal membuat PDF. Silakan coba lagi.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <Card className="bg-slate-900/50 border-cyan-500/30 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-cyan-400">
          <FileText className="h-5 w-5" />
          Export Report
        </CardTitle>
        <CardDescription className="text-gray-400">
          Generate professional PDF report dengan analytics dan insights
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button
          onClick={generatePDF}
          disabled={isGenerating || transactions.length === 0}
          className="w-full bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-700 hover:to-purple-700"
        >
          {isGenerating ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <Download className="h-4 w-4 mr-2" />
              Export to PDF
            </>
          )}
        </Button>
        
        {transactions.length === 0 && (
          <p className="text-sm text-gray-400 mt-2 text-center">
            Load data untuk export report
          </p>
        )}
      </CardContent>
    </Card>
  );
}
