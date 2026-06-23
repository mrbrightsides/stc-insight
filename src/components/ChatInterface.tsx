'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Send, MessageCircle, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { TourismTransaction } from '@/types/transaction';
import { parseNLQ, getSuggestedQueries, type ChatMessage } from '@/utils/nlqParser';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ChatInterfaceProps {
  data: TourismTransaction[];
  onFilterApply?: (filteredData: TourismTransaction[]) => void;
}

const CHART_COLORS = ['#06b6d4', '#a855f7', '#ec4899', '#fbbf24', '#8b5cf6'];

export default function ChatInterface({ data, onFilterApply }: ChatInterfaceProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: '👋 Halo! Saya asisten analitik data pariwisata Anda. Tanyakan apa saja tentang data Anda dalam bahasa natural!',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const suggestedQueries = getSuggestedQueries();
  
  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);
  
  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;
    
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);
    
    // Simulate processing delay for better UX
    setTimeout(() => {
      try {
        const result = parseNLQ(input, data);
        
        // Apply filters if data was filtered
        if (result.data && onFilterApply) {
          onFilterApply(result.data);
        }
        
        const assistantMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: result.answer,
          timestamp: new Date(),
          result,
        };
        
        setMessages(prev => [...prev, assistantMessage]);
      } catch (error) {
        const errorMessage: ChatMessage = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Maaf, saya tidak bisa memahami query Anda. Coba pertanyaan yang lebih spesifik.',
          timestamp: new Date(),
        };
        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsProcessing(false);
      }
    }, 500);
  };
  
  const handleSuggestedQuery = (query: string) => {
    setInput(query);
  };
  
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  
  return (
    <div className="h-[calc(100vh-250px)] flex flex-col">
      {/* Chat Messages Area */}
      <ScrollArea className="flex-1 p-4 border rounded-t-xl bg-gradient-to-br from-slate-900/50 to-slate-800/50 backdrop-blur-sm" ref={scrollRef}>
        <div className="space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 ${
                  message.role === 'user'
                    ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white'
                    : 'bg-white/10 backdrop-blur-sm text-slate-100 border border-white/20'
                }`}
              >
                {/* Message Content */}
                <div className="flex items-start gap-2 mb-2">
                  {message.role === 'assistant' && (
                    <Sparkles className="w-5 h-5 text-cyan-400 mt-1 flex-shrink-0" />
                  )}
                  <div className="text-sm leading-relaxed whitespace-pre-line">
                    {message.content}
                  </div>
                </div>
                
                {/* Result Visualization */}
                {message.result && (
                  <div className="mt-4 space-y-3">
                    {/* Aggregation Result */}
                    {message.result.aggregation && (
                      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-cyan-500/30">
                        <div className="flex items-center gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-cyan-400" />
                          <span className="text-xs text-slate-300 uppercase tracking-wide">
                            {message.result.aggregation.type === 'sum' && 'Total'}
                            {message.result.aggregation.type === 'avg' && 'Rata-rata'}
                            {message.result.aggregation.type === 'count' && 'Jumlah'}
                            {message.result.aggregation.type === 'max' && 'Maksimal'}
                            {message.result.aggregation.type === 'min' && 'Minimal'}
                          </span>
                        </div>
                        <div className="text-3xl font-bold text-cyan-400">
                          {message.result.aggregation.type === 'count'
                            ? message.result.aggregation.value.toLocaleString('id-ID')
                            : `Rp ${message.result.aggregation.value.toLocaleString('id-ID')}`}
                        </div>
                      </div>
                    )}
                    
                    {/* Chart Visualization */}
                    {message.result.chartData && message.result.chartType === 'bar' && (
                      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4">
                        <ResponsiveContainer width="100%" height={200}>
                          <BarChart data={message.result.chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                            <XAxis 
                              dataKey="name" 
                              stroke="#94a3b8"
                              style={{ fontSize: '12px' }}
                            />
                            <YAxis 
                              stroke="#94a3b8"
                              style={{ fontSize: '12px' }}
                            />
                            <Tooltip
                              contentStyle={{
                                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                border: '1px solid rgba(100, 116, 139, 0.3)',
                                borderRadius: '8px',
                                color: '#f1f5f9',
                              }}
                            />
                            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                              {message.result.chartData.map((entry: any, index: number) => (
                                <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
                              ))}
                            </Bar>
                          </BarChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                    
                    {/* Data Count Badge */}
                    {message.result.data && message.result.data.length > 0 && (
                      <Badge variant="outline" className="bg-purple-500/20 text-purple-300 border-purple-500/30">
                        {message.result.data.length} transaksi ditemukan
                      </Badge>
                    )}
                  </div>
                )}
                
                {/* Timestamp */}
                <p className="text-xs text-slate-400 mt-2">
                  {message.timestamp.toLocaleTimeString('id-ID', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </p>
              </div>
            </div>
          ))}
          
          {/* Processing Indicator */}
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-xs text-slate-300">Memproses query...</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>
      
      {/* Suggested Queries */}
      <div className="p-3 bg-slate-900/30 border-x">
        <p className="text-xs text-slate-400 mb-2">Coba tanya:</p>
        <div className="flex flex-wrap gap-2">
          {suggestedQueries.slice(0, 4).map((query, index) => (
            <Button
              key={index}
              variant="outline"
              size="sm"
              onClick={() => handleSuggestedQuery(query)}
              className="text-xs bg-white/5 hover:bg-white/10 border-white/20 text-slate-300 hover:text-white"
              disabled={isProcessing}
            >
              <MessageCircle className="w-3 h-3 mr-1" />
              {query}
            </Button>
          ))}
        </div>
      </div>
      
      {/* Input Area */}
      <div className="p-4 bg-slate-900/50 border rounded-b-xl backdrop-blur-sm">
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Tanyakan tentang data pariwisata Anda..."
            className="flex-1 bg-white/10 border-white/20 text-slate-100 placeholder:text-slate-400"
            disabled={isProcessing}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isProcessing}
            className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
        <p className="text-xs text-slate-500 mt-2">
          💡 Tips: Coba tanya "Berapa total revenue?", "Top 5 customer", atau "Transaksi di atas 50 juta"
        </p>
      </div>
    </div>
  );
}
