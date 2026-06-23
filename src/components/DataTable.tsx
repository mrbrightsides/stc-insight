'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { TourismTransaction } from '@/types/transaction';

interface DataTableProps {
  transactions: TourismTransaction[];
}

export function DataTable({ transactions }: DataTableProps): JSX.Element {
  const [viewMode, setViewMode] = useState<'basic' | 'detailed'>('basic');

  const getStatusColor = (status: string): string => {
    const colors: Record<string, string> = {
      'Completed': 'bg-green-100 text-green-800 hover:bg-green-100',
      'Pending': 'bg-yellow-100 text-yellow-800 hover:bg-yellow-100',
      'Cancelled': 'bg-red-100 text-red-800 hover:bg-red-100',
      'Refunded': 'bg-blue-100 text-blue-800 hover:bg-blue-100',
    };
    return colors[status] || 'bg-gray-100 text-gray-800 hover:bg-gray-100';
  };

  const truncateWallet = (wallet: string): string => {
    if (wallet.length <= 10) return wallet;
    return `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Transaction Details</CardTitle>
            <CardDescription>
              Showing {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'basic' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('basic')}
            >
              Basic View
            </Button>
            <Button
              variant={viewMode === 'detailed' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('detailed')}
            >
              Detailed View
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {viewMode === 'basic' ? (
                  <>
                    <TableHead className="w-[100px]">Booking ID</TableHead>
                    <TableHead>Guest Name</TableHead>
                    <TableHead>Hotel</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Check-In</TableHead>
                    <TableHead className="text-right">Duration</TableHead>
                    <TableHead className="text-right">Rooms</TableHead>
                    <TableHead className="text-right">Total Cost</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Status</TableHead>
                  </>
                ) : (
                  <>
                    <TableHead className="w-[120px]">Booking ID</TableHead>
                    <TableHead>Guest</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Hotel</TableHead>
                    <TableHead>City</TableHead>
                    <TableHead>Check-In</TableHead>
                    <TableHead>Check-Out</TableHead>
                    <TableHead className="text-right">Rooms</TableHead>
                    <TableHead className="text-right">Price/Night</TableHead>
                    <TableHead className="text-right">Total</TableHead>
                    <TableHead>Payment</TableHead>
                    <TableHead>Wallet</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Type</TableHead>
                  </>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={viewMode === 'basic' ? 10 : 14} className="text-center py-8 text-muted-foreground">
                    No transactions found. Try adjusting your filters or loading a template dataset.
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((transaction: TourismTransaction) => (
                  <TableRow key={transaction.id}>
                    {viewMode === 'basic' ? (
                      <>
                        <TableCell className="font-medium">{transaction.id_pemesanan}</TableCell>
                        <TableCell>{transaction.nama_pengguna}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{transaction.nama_hotel}</TableCell>
                        <TableCell>{transaction.kota}</TableCell>
                        <TableCell>{transaction.check_in}</TableCell>
                        <TableCell className="text-right">{transaction.durasi_inap}d</TableCell>
                        <TableCell className="text-right">{transaction.jumlah_kamar}</TableCell>
                        <TableCell className="text-right">Rp {transaction.total_biaya.toLocaleString('id-ID')}</TableCell>
                        <TableCell>{transaction.metode_pembayaran}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(transaction.status_transaksi)}>
                            {transaction.status_transaksi}
                          </Badge>
                        </TableCell>
                      </>
                    ) : (
                      <>
                        <TableCell className="font-medium">{transaction.id_pemesanan}</TableCell>
                        <TableCell>{transaction.nama_pengguna}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{transaction.email}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{transaction.nama_hotel}</TableCell>
                        <TableCell>{transaction.kota}</TableCell>
                        <TableCell>{transaction.check_in}</TableCell>
                        <TableCell>{transaction.check_out}</TableCell>
                        <TableCell className="text-right">{transaction.jumlah_kamar}</TableCell>
                        <TableCell className="text-right">Rp {transaction.harga_per_malam.toLocaleString('id-ID')}</TableCell>
                        <TableCell className="text-right font-semibold">Rp {transaction.total_biaya.toLocaleString('id-ID')}</TableCell>
                        <TableCell>{transaction.metode_pembayaran}</TableCell>
                        <TableCell className="font-mono text-xs">{truncateWallet(transaction.wallet_address)}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(transaction.status_transaksi)}>
                            {transaction.status_transaksi}
                          </Badge>
                        </TableCell>
                        <TableCell>{transaction.customerType}</TableCell>
                      </>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
