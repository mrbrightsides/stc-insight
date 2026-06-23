'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Download } from 'lucide-react';
import type { DataSettings, TourismTransaction } from '@/types/transaction';
import { exportToCSV, exportToNDJSON, downloadFile } from '@/utils/dataParser';

interface DataExporterProps {
  transactions: TourismTransaction[];
  settings: DataSettings;
}

export function DataExporter({ transactions, settings }: DataExporterProps): JSX.Element {
  const handleExportCSV = (): void => {
    const csv: string = exportToCSV(transactions, settings);
    const filename: string = `tourism-data-${new Date().toISOString().split('T')[0]}.csv`;
    downloadFile(csv, filename, 'text/csv');
  };

  const handleExportNDJSON = (): void => {
    const ndjson: string = exportToNDJSON(transactions);
    const filename: string = `tourism-data-${new Date().toISOString().split('T')[0]}.ndjson`;
    downloadFile(ndjson, filename, 'application/x-ndjson');
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Export Data</CardTitle>
        <CardDescription>Download current data as CSV or NDJSON</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Button onClick={handleExportCSV} className="w-full" variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export as CSV
        </Button>
        <Button onClick={handleExportNDJSON} className="w-full" variant="outline">
          <Download className="mr-2 h-4 w-4" />
          Export as NDJSON
        </Button>
      </CardContent>
    </Card>
  );
}
