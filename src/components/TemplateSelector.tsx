'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { templateDatasets } from '@/utils/sampleData';
import type { TourismTransaction } from '@/types/transaction';

interface TemplateSelectorProps {
  onTemplateSelect: (data: TourismTransaction[]) => void;
}

export function TemplateSelector({ onTemplateSelect }: TemplateSelectorProps): JSX.Element {
  const templates: Array<{ key: string; name: string; description: string }> = [
    { key: 'Full-Sample', name: 'Full Sample', description: 'Complete dataset with 25 transactions' },
    { key: 'Q1-2024', name: 'Q1 2024', description: 'First quarter data' },
    { key: 'Q2-2024', name: 'Q2 2024', description: 'Second quarter data' },
    { key: 'High-Value', name: 'High Value', description: 'Transactions over $3,000' },
    { key: 'Family-Travel', name: 'Family Travel', description: 'Family customer type only' },
    { key: 'Business-Travel', name: 'Business Travel', description: 'Business trips only' },
  ];

  const handleTemplateClick = (key: string): void => {
    const data: TourismTransaction[] = templateDatasets[key as keyof typeof templateDatasets];
    onTemplateSelect(data);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Template Datasets</CardTitle>
        <CardDescription>Load pre-configured sample data</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        {templates.map((template: { key: string; name: string; description: string }) => (
          <Button
            key={template.key}
            variant="outline"
            className="w-full justify-start text-left"
            onClick={(): void => handleTemplateClick(template.key)}
          >
            <div className="flex flex-col items-start">
              <span className="font-semibold">{template.name}</span>
              <span className="text-xs text-muted-foreground">{template.description}</span>
            </div>
          </Button>
        ))}
      </CardContent>
    </Card>
  );
}
