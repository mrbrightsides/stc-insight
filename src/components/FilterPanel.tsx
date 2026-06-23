'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import type { FilterState, TourismTransaction } from '@/types/transaction';

interface FilterPanelProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  transactions: TourismTransaction[];
}

export function FilterPanel({ filters, onFiltersChange, transactions }: FilterPanelProps): JSX.Element {
  const paymentMethods: string[] = ['Credit Card', 'Debit Card', 'Cash', 'Digital Wallet', 'Bank Transfer'];
  const statuses: string[] = ['Completed', 'Pending', 'Cancelled', 'Refunded'];
  const customerTypes: string[] = ['Individual', 'Family', 'Group', 'Business'];
  const categories: string[] = ['Accommodation', 'Transportation', 'Activities', 'Food & Dining', 'Shopping', 'Mixed'];

  const handlePaymentMethodToggle = (method: string): void => {
    const updated: string[] = filters.paymentMethods.includes(method)
      ? filters.paymentMethods.filter((m: string) => m !== method)
      : [...filters.paymentMethods, method];
    onFiltersChange({ ...filters, paymentMethods: updated });
  };

  const handleStatusToggle = (status: string): void => {
    const updated: string[] = filters.statuses.includes(status)
      ? filters.statuses.filter((s: string) => s !== status)
      : [...filters.statuses, status];
    onFiltersChange({ ...filters, statuses: updated });
  };

  const handleCustomerTypeToggle = (type: string): void => {
    const updated: string[] = filters.customerTypes.includes(type)
      ? filters.customerTypes.filter((t: string) => t !== type)
      : [...filters.customerTypes, type];
    onFiltersChange({ ...filters, customerTypes: updated });
  };

  const handleCategoryToggle = (category: string): void => {
    const updated: string[] = filters.categories.includes(category)
      ? filters.categories.filter((c: string) => c !== category)
      : [...filters.categories, category];
    onFiltersChange({ ...filters, categories: updated });
  };

  const handleCostMinChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value: number = parseFloat(e.target.value) || 0;
    onFiltersChange({ ...filters, costRange: { ...filters.costRange, min: value } });
  };

  const handleCostMaxChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value: number = parseFloat(e.target.value) || 0;
    onFiltersChange({ ...filters, costRange: { ...filters.costRange, max: value } });
  };

  const handleDurationMinChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value: number = parseInt(e.target.value, 10) || 0;
    onFiltersChange({ ...filters, durationRange: { ...filters.durationRange, min: value } });
  };

  const handleDurationMaxChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    const value: number = parseInt(e.target.value, 10) || 0;
    onFiltersChange({ ...filters, durationRange: { ...filters.durationRange, max: value } });
  };

  const handleDateStartChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    onFiltersChange({ ...filters, dateRange: { ...filters.dateRange, start: e.target.value } });
  };

  const handleDateEndChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    onFiltersChange({ ...filters, dateRange: { ...filters.dateRange, end: e.target.value } });
  };

  const handleClearFilters = (): void => {
    onFiltersChange({
      paymentMethods: [],
      statuses: [],
      customerTypes: [],
      categories: [],
      dateRange: { start: null, end: null },
      costRange: { min: 0, max: 0 },
      durationRange: { min: 0, max: 0 },
    });
  };

  const activeFiltersCount: number = 
    filters.paymentMethods.length +
    filters.statuses.length +
    filters.customerTypes.length +
    filters.categories.length +
    (filters.dateRange.start ? 1 : 0) +
    (filters.dateRange.end ? 1 : 0) +
    (filters.costRange.min > 0 ? 1 : 0) +
    (filters.costRange.max > 0 ? 1 : 0) +
    (filters.durationRange.min > 0 ? 1 : 0) +
    (filters.durationRange.max > 0 ? 1 : 0);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Filters</CardTitle>
            <CardDescription>
              {activeFiltersCount > 0 ? `${activeFiltersCount} active filter${activeFiltersCount > 1 ? 's' : ''}` : 'No active filters'}
            </CardDescription>
          </div>
          {activeFiltersCount > 0 && (
            <Button variant="ghost" size="sm" onClick={handleClearFilters}>
              <X className="mr-1 h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-3">
          <Label className="text-sm font-semibold">Payment Method</Label>
          <div className="space-y-2">
            {paymentMethods.map((method: string) => (
              <div key={method} className="flex items-center space-x-2">
                <Checkbox
                  id={`payment-${method}`}
                  checked={filters.paymentMethods.includes(method)}
                  onCheckedChange={(): void => handlePaymentMethodToggle(method)}
                />
                <label
                  htmlFor={`payment-${method}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {method}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Status</Label>
          <div className="space-y-2">
            {statuses.map((status: string) => (
              <div key={status} className="flex items-center space-x-2">
                <Checkbox
                  id={`status-${status}`}
                  checked={filters.statuses.includes(status)}
                  onCheckedChange={(): void => handleStatusToggle(status)}
                />
                <label
                  htmlFor={`status-${status}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {status}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Customer Type</Label>
          <div className="space-y-2">
            {customerTypes.map((type: string) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={`customer-${type}`}
                  checked={filters.customerTypes.includes(type)}
                  onCheckedChange={(): void => handleCustomerTypeToggle(type)}
                />
                <label
                  htmlFor={`customer-${type}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Category</Label>
          <div className="space-y-2">
            {categories.map((category: string) => (
              <div key={category} className="flex items-center space-x-2">
                <Checkbox
                  id={`category-${category}`}
                  checked={filters.categories.includes(category)}
                  onCheckedChange={(): void => handleCategoryToggle(category)}
                />
                <label
                  htmlFor={`category-${category}`}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                >
                  {category}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Date Range</Label>
          <div className="space-y-2">
            <div>
              <Label htmlFor="dateStart" className="text-xs">Start Date</Label>
              <Input
                id="dateStart"
                type="date"
                value={filters.dateRange.start || ''}
                onChange={handleDateStartChange}
              />
            </div>
            <div>
              <Label htmlFor="dateEnd" className="text-xs">End Date</Label>
              <Input
                id="dateEnd"
                type="date"
                value={filters.dateRange.end || ''}
                onChange={handleDateEndChange}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Cost Range ($)</Label>
          <div className="space-y-2">
            <div>
              <Label htmlFor="costMin" className="text-xs">Minimum</Label>
              <Input
                id="costMin"
                type="number"
                value={filters.costRange.min || ''}
                onChange={handleCostMinChange}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="costMax" className="text-xs">Maximum</Label>
              <Input
                id="costMax"
                type="number"
                value={filters.costRange.max || ''}
                onChange={handleCostMaxChange}
                placeholder="No limit"
              />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <Label className="text-sm font-semibold">Duration (Days)</Label>
          <div className="space-y-2">
            <div>
              <Label htmlFor="durationMin" className="text-xs">Minimum</Label>
              <Input
                id="durationMin"
                type="number"
                value={filters.durationRange.min || ''}
                onChange={handleDurationMinChange}
                placeholder="0"
              />
            </div>
            <div>
              <Label htmlFor="durationMax" className="text-xs">Maximum</Label>
              <Input
                id="durationMax"
                type="number"
                value={filters.durationRange.max || ''}
                onChange={handleDurationMaxChange}
                placeholder="No limit"
              />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
