'use client';

import { useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload } from 'lucide-react';
import type { DataSettings, TourismTransaction } from '@/types/transaction';
import { parseCSV, parseNDJSON } from '@/utils/dataParser';

interface FileUploaderProps {
  onDataLoaded: (data: TourismTransaction[]) => void;
  settings: DataSettings;
}

export function FileUploader({ onDataLoaded, settings }: FileUploaderProps): JSX.Element {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>): Promise<void> => {
    const file: File | undefined = event.target.files?.[0];
    if (!file) return;

    const text: string = await file.text();
    let parsed: TourismTransaction[] = [];

    if (file.name.endsWith('.csv')) {
      parsed = parseCSV(text, settings);
    } else if (file.name.endsWith('.ndjson') || file.name.endsWith('.jsonl')) {
      parsed = parseNDJSON(text);
    } else {
      alert('Unsupported file format. Please upload CSV or NDJSON files.');
      return;
    }

    if (parsed.length > 0) {
      onDataLoaded(parsed);
    } else {
      alert('No valid data found in the file.');
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleButtonClick = (): void => {
    fileInputRef.current?.click();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Import Data</CardTitle>
        <CardDescription>Upload CSV or NDJSON files to analyze</CardDescription>
      </CardHeader>
      <CardContent>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,.ndjson,.jsonl"
          onChange={handleFileChange}
          className="hidden"
        />
        <Button onClick={handleButtonClick} className="w-full">
          <Upload className="mr-2 h-4 w-4" />
          Upload File
        </Button>
      </CardContent>
    </Card>
  );
}
