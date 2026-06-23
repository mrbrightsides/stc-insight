'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { DataSettings } from '@/types/transaction';

interface SettingsPanelProps {
  settings: DataSettings;
  onSettingsChange: (settings: DataSettings) => void;
}

export function SettingsPanel({ settings, onSettingsChange }: SettingsPanelProps): JSX.Element {
  const handleDelimiterChange = (value: string): void => {
    onSettingsChange({ ...settings, delimiter: value as DataSettings['delimiter'] });
  };

  const handleDecimalChange = (value: string): void => {
    onSettingsChange({ ...settings, decimalSeparator: value as DataSettings['decimalSeparator'] });
  };

  const handleDateFormatChange = (value: string): void => {
    onSettingsChange({ ...settings, dateFormat: value as DataSettings['dateFormat'] });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Settings</CardTitle>
        <CardDescription>Configure import/export preferences</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="delimiter">CSV Delimiter</Label>
          <Select value={settings.delimiter} onValueChange={handleDelimiterChange}>
            <SelectTrigger id="delimiter">
              <SelectValue placeholder="Select delimiter" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value=",">Comma (,)</SelectItem>
              <SelectItem value=";">Semicolon (;)</SelectItem>
              <SelectItem value="\t">Tab</SelectItem>
              <SelectItem value="|">Pipe (|)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="decimal">Decimal Separator</Label>
          <Select value={settings.decimalSeparator} onValueChange={handleDecimalChange}>
            <SelectTrigger id="decimal">
              <SelectValue placeholder="Select separator" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value=".">Period (.)</SelectItem>
              <SelectItem value=",">Comma (,)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="dateFormat">Date Format</Label>
          <Select value={settings.dateFormat} onValueChange={handleDateFormatChange}>
            <SelectTrigger id="dateFormat">
              <SelectValue placeholder="Select format" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
              <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
              <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>
    </Card>
  );
}
