'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DollarSign, TrendingUp, Calendar, CheckCircle } from 'lucide-react';

interface StatisticsCardsProps {
  stats: {
    totalTransactions: number;
    totalRevenue: number;
    averageCost: number;
    averageDuration: number;
    completionRate: number;
  };
}

export function StatisticsCards({ stats }: StatisticsCardsProps): JSX.Element {
  const cards: Array<{
    title: string;
    value: string | number;
    icon: React.ReactNode;
    description: string;
  }> = [
    {
      title: 'Total Transactions',
      value: stats.totalTransactions,
      icon: <TrendingUp className="h-4 w-4 text-muted-foreground" />,
      description: 'Number of recorded transactions',
    },
    {
      title: 'Total Revenue',
      value: `Rp ${stats.totalRevenue.toLocaleString('id-ID')}`,
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
      description: 'Cumulative transaction value',
    },
    {
      title: 'Average Cost',
      value: `Rp ${Math.round(stats.averageCost).toLocaleString('id-ID')}`,
      icon: <DollarSign className="h-4 w-4 text-muted-foreground" />,
      description: 'Per transaction average',
    },
    {
      title: 'Average Duration',
      value: `${stats.averageDuration} days`,
      icon: <Calendar className="h-4 w-4 text-muted-foreground" />,
      description: 'Average stay length',
    },
    {
      title: 'Completion Rate',
      value: `${stats.completionRate}%`,
      icon: <CheckCircle className="h-4 w-4 text-muted-foreground" />,
      description: 'Successfully completed trips',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
      {cards.map((card: { title: string; value: string | number; icon: React.ReactNode; description: string }) => (
        <Card key={card.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            {card.icon}
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
