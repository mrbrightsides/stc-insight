import type { TourismTransaction, DataSettings } from '@/types/transaction';

export function parseCSV(csvText: string, settings: DataSettings): TourismTransaction[] {
  const lines: string[] = csvText.split('\n').filter((line: string) => line.trim() !== '');
  if (lines.length < 2) return [];

  const delimiter: string = settings.delimiter;
  const headers: string[] = lines[0].split(delimiter).map((h: string) => h.trim());
  const transactions: TourismTransaction[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values: string[] = lines[i].split(delimiter).map((v: string) => v.trim());
    if (values.length !== headers.length) continue;

    const transaction: Record<string, string> = {};
    headers.forEach((header: string, index: number) => {
      transaction[header] = values[index];
    });

    try {
      const parsed: TourismTransaction = {
        id: transaction.id || `TRX${Date.now()}-${i}`,
        date: transaction.date || new Date().toISOString().split('T')[0],
        destination: transaction.destination || 'Unknown',
        durationDays: parseInt(transaction.durationDays || '0', 10),
        totalCost: parseFloat(
          (transaction.totalCost || '0').replace(settings.decimalSeparator, '.')
        ),
        paymentMethod: (transaction.paymentMethod || 'Credit Card') as TourismTransaction['paymentMethod'],
        status: (transaction.status || 'Completed') as TourismTransaction['status'],
        customerType: (transaction.customerType || 'Individual') as TourismTransaction['customerType'],
        category: (transaction.category || 'Mixed') as TourismTransaction['category'],
      };
      transactions.push(parsed);
    } catch (error) {
      console.error(`Error parsing line ${i}:`, error);
    }
  }

  return transactions;
}

export function parseNDJSON(ndjsonText: string): TourismTransaction[] {
  const lines: string[] = ndjsonText.split('\n').filter((line: string) => line.trim() !== '');
  const transactions: TourismTransaction[] = [];

  for (const line of lines) {
    try {
      const parsed: TourismTransaction = JSON.parse(line);
      transactions.push(parsed);
    } catch (error) {
      console.error('Error parsing NDJSON line:', error);
    }
  }

  return transactions;
}

export function exportToCSV(transactions: TourismTransaction[], settings: DataSettings): string {
  const delimiter: string = settings.delimiter;
  const decimalSep: string = settings.decimalSeparator;
  
  const headers: string[] = [
    'id',
    'date',
    'destination',
    'durationDays',
    'totalCost',
    'paymentMethod',
    'status',
    'customerType',
    'category'
  ];

  let csv: string = headers.join(delimiter) + '\n';

  transactions.forEach((t: TourismTransaction) => {
    const row: string[] = [
      t.id,
      t.date,
      t.destination,
      t.durationDays.toString(),
      t.totalCost.toString().replace('.', decimalSep),
      t.paymentMethod,
      t.status,
      t.customerType,
      t.category
    ];
    csv += row.join(delimiter) + '\n';
  });

  return csv;
}

export function exportToNDJSON(transactions: TourismTransaction[]): string {
  return transactions.map((t: TourismTransaction) => JSON.stringify(t)).join('\n');
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
  const blob: Blob = new Blob([content], { type: mimeType });
  const url: string = URL.createObjectURL(blob);
  const link: HTMLAnchorElement = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
