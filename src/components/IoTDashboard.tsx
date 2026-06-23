'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ScrollArea } from '@/components/ui/scroll-area';
import type { IoTDevice, IoTAlert } from '@/utils/iotSimulator';
import { getIoTSimulator } from '@/utils/iotSimulator';
import {
  Activity,
  AlertCircle,
  Battery,
  CheckCircle,
  MapPin,
  Power,
  Thermometer,
  TrendingUp,
  Wifi,
  WifiOff,
  XCircle,
  Droplets,
  Wind,
  CreditCard,
  Navigation,
} from 'lucide-react';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function IoTDashboard() {
  const [devices, setDevices] = useState<IoTDevice[]>([]);
  const [alerts, setAlerts] = useState<IoTAlert[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<IoTDevice | null>(null);
  const [historicalData, setHistoricalData] = useState<{ timestamp: string; value: number }[]>([]);

  useEffect(() => {
    const simulator = getIoTSimulator();

    // Subscribe to device updates
    const unsubscribe = simulator.subscribe((updatedDevices) => {
      setDevices(updatedDevices);
      
      // Update historical data for selected device
      if (selectedDevice) {
        const device = updatedDevices.find(d => d.id === selectedDevice.id);
        if (device) {
          setSelectedDevice(device);
          updateHistoricalData(device);
        }
      }
    });

    // Subscribe to alerts
    const unsubscribeAlerts = simulator.subscribeToAlerts((alert) => {
      setAlerts(prev => [alert, ...prev].slice(0, 20));
    });

    // Load initial alerts
    setAlerts(simulator.getAlerts());

    return () => {
      unsubscribe();
      unsubscribeAlerts();
    };
  }, [selectedDevice]);

  const updateHistoricalData = (device: IoTDevice) => {
    const timestamp = new Date().toLocaleTimeString();
    let value = 0;

    switch (device.type) {
      case 'sensor':
        value = device.data.temperature || 0;
        break;
      case 'tracker':
        value = device.data.movementSpeed || 0;
        break;
      case 'terminal':
        value = device.data.transactionVelocity || 0;
        break;
      case 'environmental':
        value = device.data.airQuality || 0;
        break;
    }

    setHistoricalData(prev => {
      const newData = [...prev, { timestamp, value }];
      return newData.slice(-15); // Keep last 15 data points
    });
  };

  const handleStartStop = () => {
    const simulator = getIoTSimulator();
    if (isRunning) {
      simulator.stop();
    } else {
      simulator.start();
    }
    setIsRunning(!isRunning);
  };

  const handleDeviceClick = (device: IoTDevice) => {
    setSelectedDevice(device);
    setHistoricalData([]);
  };

  const handleResolveAlert = (alertId: string) => {
    const simulator = getIoTSimulator();
    simulator.resolveAlert(alertId);
    setAlerts(prev => prev.map(a => a.id === alertId ? { ...a, resolved: true } : a));
  };

  const handleClearAlerts = () => {
    const simulator = getIoTSimulator();
    simulator.clearAlerts();
    setAlerts([]);
  };

  const stats = devices.length > 0 ? {
    total: devices.length,
    online: devices.filter(d => d.status === 'online').length,
    offline: devices.filter(d => d.status === 'offline').length,
    error: devices.filter(d => d.status === 'error').length,
    averageBattery: devices.reduce((sum, d) => sum + d.battery, 0) / devices.length,
  } : { total: 0, online: 0, offline: 0, error: 0, averageBattery: 0 };

  const getDeviceIcon = (type: IoTDevice['type']) => {
    switch (type) {
      case 'sensor':
        return <Thermometer className="h-5 w-5" />;
      case 'tracker':
        return <Navigation className="h-5 w-5" />;
      case 'terminal':
        return <CreditCard className="h-5 w-5" />;
      case 'environmental':
        return <Wind className="h-5 w-5" />;
    }
  };

  const getStatusIcon = (status: IoTDevice['status']) => {
    switch (status) {
      case 'online':
        return <Wifi className="h-4 w-4 text-green-500" />;
      case 'offline':
        return <WifiOff className="h-4 w-4 text-gray-500" />;
      case 'error':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: IoTDevice['status']) => {
    switch (status) {
      case 'online':
        return 'bg-green-500/10 border-green-500/20 text-green-700';
      case 'offline':
        return 'bg-gray-500/10 border-gray-500/20 text-gray-700';
      case 'error':
        return 'bg-red-500/10 border-red-500/20 text-red-700';
    }
  };

  const devicesByType = {
    sensor: devices.filter(d => d.type === 'sensor'),
    tracker: devices.filter(d => d.type === 'tracker'),
    terminal: devices.filter(d => d.type === 'terminal'),
    environmental: devices.filter(d => d.type === 'environmental'),
  };

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card className="border-cyan-500/20 bg-gradient-to-br from-cyan-500/5 to-purple-500/5">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-2xl">IoT Device Management</CardTitle>
              <CardDescription>Real-time monitoring of STC ecosystem devices</CardDescription>
            </div>
            <Button
              onClick={handleStartStop}
              variant={isRunning ? 'destructive' : 'default'}
              className="gap-2"
            >
              <Power className="h-4 w-4" />
              {isRunning ? 'Stop Simulation' : 'Start Simulation'}
            </Button>
          </div>
        </CardHeader>
      </Card>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card className="border-purple-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-900">Total Devices</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Activity className="h-5 w-5 text-purple-500" />
              <span className="text-2xl font-bold text-gray-900">{stats.total}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-900">Online</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-500" />
              <span className="text-2xl font-bold text-gray-900">{stats.online}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-gray-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-900">Offline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <XCircle className="h-5 w-5 text-gray-500" />
              <span className="text-2xl font-bold text-gray-900">{stats.offline}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-red-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-900">Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <span className="text-2xl font-bold text-gray-900">{stats.error}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-amber-500/20">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-900">Avg Battery</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Battery className="h-5 w-5 text-amber-500" />
              <span className="text-2xl font-bold text-gray-900">{stats.averageBattery.toFixed(0)}%</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Devices List */}
        <div className="lg:col-span-2 space-y-4">
          {/* Smart Hotel Sensors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Thermometer className="h-5 w-5 text-purple-500" />
                Smart Hotel Room Sensors ({devicesByType.sensor.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {devicesByType.sensor.map(device => (
                  <div
                    key={device.id}
                    onClick={() => handleDeviceClick(device)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedDevice?.id === device.id
                        ? 'border-purple-500 bg-purple-500/5'
                        : 'border-transparent hover:border-purple-500/50'
                    } ${getStatusColor(device.status)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(device.type)}
                        <span className="text-sm font-semibold text-gray-900">{device.name}</span>
                      </div>
                      {getStatusIcon(device.status)}
                    </div>
                    <div className="text-xs text-gray-700 mb-2">
                      <MapPin className="h-3 w-3 inline mr-1" />
                      {device.location}
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="text-gray-700">Temp: {device.data.temperature?.toFixed(1)}°C</div>
                      <div className="text-gray-700">Humidity: {device.data.humidity?.toFixed(0)}%</div>
                      <div className="text-gray-700">Occupied: {device.data.occupancy ? 'Yes' : 'No'}</div>
                      <div className="text-gray-700">Energy: {device.data.energyUsage?.toFixed(0)}W</div>
                    </div>
                    <Progress value={device.battery} className="mt-2 h-1" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Tourist Trackers */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="h-5 w-5 text-cyan-500" />
                Tourist Location Trackers ({devicesByType.tracker.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {devicesByType.tracker.map(device => (
                  <div
                    key={device.id}
                    onClick={() => handleDeviceClick(device)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedDevice?.id === device.id
                        ? 'border-cyan-500 bg-cyan-500/5'
                        : 'border-transparent hover:border-cyan-500/50'
                    } ${getStatusColor(device.status)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(device.type)}
                        <span className="text-sm font-semibold text-gray-900">{device.name}</span>
                      </div>
                      {getStatusIcon(device.status)}
                    </div>
                    <div className="text-xs text-gray-700 mb-2">
                      <MapPin className="h-3 w-3 inline mr-1" />
                      {device.location}
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="text-gray-700">Lat: {device.data.latitude?.toFixed(4)}</div>
                      <div className="text-gray-700">Lng: {device.data.longitude?.toFixed(4)}</div>
                      <div className="text-gray-700" style={{ gridColumn: '1 / -1' }}>
                        Speed: {device.data.movementSpeed?.toFixed(2)} km/h
                      </div>
                    </div>
                    <Progress value={device.battery} className="mt-2 h-1" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Terminals */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-pink-500" />
                Payment Terminals ({devicesByType.terminal.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {devicesByType.terminal.map(device => (
                  <div
                    key={device.id}
                    onClick={() => handleDeviceClick(device)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedDevice?.id === device.id
                        ? 'border-pink-500 bg-pink-500/5'
                        : 'border-transparent hover:border-pink-500/50'
                    } ${getStatusColor(device.status)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(device.type)}
                        <span className="text-sm font-semibold text-gray-900">{device.name}</span>
                      </div>
                      {getStatusIcon(device.status)}
                    </div>
                    <div className="text-xs text-gray-700 mb-2">
                      <MapPin className="h-3 w-3 inline mr-1" />
                      {device.location}
                    </div>
                    <div className="space-y-1 text-xs">
                      <div className="text-gray-700">Velocity: {device.data.transactionVelocity?.toFixed(1)} tx/min</div>
                      <div className="text-gray-700">Success: {device.data.successRate?.toFixed(1)}%</div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Environmental Sensors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wind className="h-5 w-5 text-amber-500" />
                Environmental Sensors ({devicesByType.environmental.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {devicesByType.environmental.map(device => (
                  <div
                    key={device.id}
                    onClick={() => handleDeviceClick(device)}
                    className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                      selectedDevice?.id === device.id
                        ? 'border-amber-500 bg-amber-500/5'
                        : 'border-transparent hover:border-amber-500/50'
                    } ${getStatusColor(device.status)}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {getDeviceIcon(device.type)}
                        <span className="text-sm font-semibold text-gray-900">{device.name}</span>
                      </div>
                      {getStatusIcon(device.status)}
                    </div>
                    <div className="text-xs text-gray-700 mb-2">
                      <MapPin className="h-3 w-3 inline mr-1" />
                      {device.location}
                    </div>
                    <div className="grid grid-cols-2 gap-1 text-xs">
                      <div className="text-gray-700">Temp: {device.data.temperature?.toFixed(1)}°C</div>
                      <div className="text-gray-700">AQI: {device.data.airQuality?.toFixed(0)}/100</div>
                      <div className="text-gray-700" style={{ gridColumn: '1 / -1' }}>
                        Humidity: {device.data.humidity?.toFixed(0)}%
                      </div>
                    </div>
                    <Progress value={device.battery} className="mt-2 h-1" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-4">
          {/* Selected Device Details */}
          {selectedDevice && (
            <Card className="border-cyan-500/20">
              <CardHeader>
                <CardTitle className="text-sm">Device Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-xs text-gray-700">Name</p>
                  <p className="text-sm font-semibold text-gray-900">{selectedDevice.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-700">ID</p>
                  <p className="text-sm font-mono text-gray-900">{selectedDevice.id}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-700">Status</p>
                  <Badge className={getStatusColor(selectedDevice.status)}>
                    {selectedDevice.status}
                  </Badge>
                </div>
                <div>
                  <p className="text-xs text-gray-700">Battery</p>
                  <div className="flex items-center gap-2">
                    <Progress value={selectedDevice.battery} className="flex-1" />
                    <span className="text-sm text-gray-900">{selectedDevice.battery.toFixed(0)}%</span>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-gray-700">Last Update</p>
                  <p className="text-sm text-gray-900">{selectedDevice.lastUpdate.toLocaleTimeString()}</p>
                </div>

                {historicalData.length > 0 && (
                  <div className="pt-4">
                    <p className="text-xs text-gray-700 mb-2">Real-time Data Stream</p>
                    <ResponsiveContainer width="100%" height={150}>
                      <AreaChart data={historicalData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="timestamp" tick={{ fontSize: 10 }} />
                        <YAxis tick={{ fontSize: 10 }} />
                        <Tooltip />
                        <Area type="monotone" dataKey="value" stroke="#00f0ff" fill="#00f0ff" fillOpacity={0.3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </CardContent>
            </Card>
          )}

          {/* Alerts */}
          <Card className="border-red-500/20">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  Alerts ({alerts.filter(a => !a.resolved).length})
                </CardTitle>
                {alerts.length > 0 && (
                  <Button variant="ghost" size="sm" onClick={handleClearAlerts}>
                    Clear
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-96">
                {alerts.length === 0 ? (
                  <p className="text-xs text-gray-500 text-center py-4">No alerts</p>
                ) : (
                  <div className="space-y-2">
                    {alerts.map(alert => (
                      <div
                        key={alert.id}
                        className={`p-2 rounded border text-xs ${
                          alert.resolved
                            ? 'bg-gray-50 border-gray-200 opacity-50'
                            : alert.type === 'error'
                            ? 'bg-red-50 border-red-200'
                            : 'bg-yellow-50 border-yellow-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="flex-1">
                            <p className="font-semibold text-gray-900">{alert.message}</p>
                            <p className="text-gray-700 mt-1">{alert.timestamp.toLocaleTimeString()}</p>
                          </div>
                          {!alert.resolved && (
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleResolveAlert(alert.id)}
                              className="h-6 px-2"
                            >
                              Resolve
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
