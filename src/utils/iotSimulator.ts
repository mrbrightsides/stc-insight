export interface IoTDevice {
  id: string;
  name: string;
  type: 'sensor' | 'tracker' | 'terminal' | 'environmental';
  status: 'online' | 'offline' | 'error';
  location: string;
  lastUpdate: Date;
  battery: number;
  data: IoTData;
}

export interface IoTData {
  temperature?: number;
  humidity?: number;
  occupancy?: boolean;
  energyUsage?: number;
  airQuality?: number;
  transactionVelocity?: number;
  successRate?: number;
  latitude?: number;
  longitude?: number;
  movementSpeed?: number;
}

export interface IoTAlert {
  id: string;
  deviceId: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: Date;
  resolved: boolean;
}

export class IoTSimulator {
  private devices: Map<string, IoTDevice> = new Map();
  private alerts: IoTAlert[] = [];
  private listeners: Set<(devices: IoTDevice[]) => void> = new Set();
  private alertListeners: Set<(alert: IoTAlert) => void> = new Set();
  private intervalId: NodeJS.Timeout | null = null;

  constructor() {
    this.initializeDevices();
  }

  private initializeDevices(): void {
    const hotelLocations = [
      'Bali Grand Hotel - Room 101',
      'Jakarta Luxury Inn - Room 205',
      'Yogyakarta Palace Hotel - Lobby',
      'Surabaya Beach Resort - Pool Area',
      'Bandung Mountain Lodge - Restaurant',
    ];

    const touristAreas = [
      'Ubud Art Market',
      'Borobudur Temple',
      'Bromo Mountain Trail',
      'Komodo Island Beach',
      'Raja Ampat Diving Site',
    ];

    // Smart Hotel Room Sensors
    hotelLocations.forEach((location, index) => {
      this.devices.set(`sensor-${index + 1}`, {
        id: `sensor-${index + 1}`,
        name: `Smart Room Sensor ${index + 1}`,
        type: 'sensor',
        status: 'online',
        location,
        lastUpdate: new Date(),
        battery: 85 + Math.random() * 15,
        data: {
          temperature: 22 + Math.random() * 4,
          humidity: 45 + Math.random() * 20,
          occupancy: Math.random() > 0.3,
          energyUsage: 50 + Math.random() * 150,
        },
      });
    });

    // Tourist Tracking Devices
    touristAreas.forEach((area, index) => {
      this.devices.set(`tracker-${index + 1}`, {
        id: `tracker-${index + 1}`,
        name: `Tourist Tracker ${index + 1}`,
        type: 'tracker',
        status: 'online',
        location: area,
        lastUpdate: new Date(),
        battery: 70 + Math.random() * 30,
        data: {
          latitude: -8.5 + Math.random() * 3,
          longitude: 115 + Math.random() * 5,
          movementSpeed: Math.random() * 5,
        },
      });
    });

    // Payment Terminals
    for (let i = 0; i < 3; i++) {
      this.devices.set(`terminal-${i + 1}`, {
        id: `terminal-${i + 1}`,
        name: `Payment Terminal ${i + 1}`,
        type: 'terminal',
        status: 'online',
        location: `Hotel Reception ${i + 1}`,
        lastUpdate: new Date(),
        battery: 100, // Wired device
        data: {
          transactionVelocity: 5 + Math.random() * 15,
          successRate: 92 + Math.random() * 8,
        },
      });
    }

    // Environmental Sensors
    for (let i = 0; i < 2; i++) {
      this.devices.set(`env-${i + 1}`, {
        id: `env-${i + 1}`,
        name: `Environmental Sensor ${i + 1}`,
        type: 'environmental',
        status: 'online',
        location: `Tourist Area ${i + 1}`,
        lastUpdate: new Date(),
        battery: 80 + Math.random() * 20,
        data: {
          temperature: 28 + Math.random() * 6,
          airQuality: 50 + Math.random() * 50,
          humidity: 60 + Math.random() * 30,
        },
      });
    }
  }

  public start(): void {
    if (this.intervalId) return;

    this.intervalId = setInterval(() => {
      this.updateDevices();
    }, 3000); // Update every 3 seconds
  }

  public stop(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }

  private updateDevices(): void {
    this.devices.forEach((device) => {
      // Simulate device status changes
      if (Math.random() > 0.95) {
        device.status = device.status === 'online' ? 'error' : 'online';
        
        if (device.status === 'error') {
          this.createAlert(device.id, 'error', `Device ${device.name} encountered an error`);
        }
      }

      // Update battery (slowly drain)
      if (device.battery > 0) {
        device.battery -= Math.random() * 0.5;
        
        if (device.battery < 20 && device.battery > 19.5) {
          this.createAlert(device.id, 'warning', `Low battery on ${device.name}: ${device.battery.toFixed(1)}%`);
        }
      }

      // Update sensor data based on device type
      switch (device.type) {
        case 'sensor':
          device.data.temperature = (device.data.temperature || 24) + (Math.random() - 0.5) * 2;
          device.data.humidity = Math.max(30, Math.min(80, (device.data.humidity || 55) + (Math.random() - 0.5) * 5));
          device.data.occupancy = Math.random() > 0.4;
          device.data.energyUsage = (device.data.energyUsage || 100) + (Math.random() - 0.5) * 20;
          
          // Alert for high temperature
          if (device.data.temperature > 28) {
            this.createAlert(device.id, 'warning', `High temperature detected: ${device.data.temperature.toFixed(1)}°C`);
          }
          break;

        case 'tracker':
          device.data.latitude = (device.data.latitude || -8) + (Math.random() - 0.5) * 0.01;
          device.data.longitude = (device.data.longitude || 115) + (Math.random() - 0.5) * 0.01;
          device.data.movementSpeed = Math.random() * 5;
          break;

        case 'terminal':
          device.data.transactionVelocity = 5 + Math.random() * 15;
          device.data.successRate = 92 + Math.random() * 8;
          
          // Alert for low success rate
          if (device.data.successRate < 94) {
            this.createAlert(device.id, 'warning', `Low transaction success rate: ${device.data.successRate.toFixed(1)}%`);
          }
          break;

        case 'environmental':
          device.data.temperature = (device.data.temperature || 30) + (Math.random() - 0.5) * 3;
          device.data.airQuality = Math.max(0, Math.min(100, (device.data.airQuality || 75) + (Math.random() - 0.5) * 10));
          device.data.humidity = Math.max(40, Math.min(90, (device.data.humidity || 70) + (Math.random() - 0.5) * 5));
          
          // Alert for poor air quality
          if (device.data.airQuality < 50) {
            this.createAlert(device.id, 'warning', `Poor air quality detected: ${device.data.airQuality.toFixed(0)}/100`);
          }
          break;
      }

      device.lastUpdate = new Date();
    });

    // Notify listeners
    this.notifyListeners();
  }

  private createAlert(deviceId: string, type: IoTAlert['type'], message: string): void {
    const alert: IoTAlert = {
      id: `alert-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      deviceId,
      type,
      message,
      timestamp: new Date(),
      resolved: false,
    };

    this.alerts.unshift(alert);
    
    // Keep only last 50 alerts
    if (this.alerts.length > 50) {
      this.alerts = this.alerts.slice(0, 50);
    }

    // Notify alert listeners
    this.alertListeners.forEach(listener => listener(alert));
  }

  private notifyListeners(): void {
    const deviceArray = Array.from(this.devices.values());
    this.listeners.forEach(listener => listener(deviceArray));
  }

  public subscribe(callback: (devices: IoTDevice[]) => void): () => void {
    this.listeners.add(callback);
    
    // Immediately send current state
    callback(Array.from(this.devices.values()));
    
    return () => {
      this.listeners.delete(callback);
    };
  }

  public subscribeToAlerts(callback: (alert: IoTAlert) => void): () => void {
    this.alertListeners.add(callback);
    return () => {
      this.alertListeners.delete(callback);
    };
  }

  public getDevices(): IoTDevice[] {
    return Array.from(this.devices.values());
  }

  public getDevice(id: string): IoTDevice | undefined {
    return this.devices.get(id);
  }

  public getAlerts(): IoTAlert[] {
    return this.alerts;
  }

  public resolveAlert(alertId: string): void {
    const alert = this.alerts.find(a => a.id === alertId);
    if (alert) {
      alert.resolved = true;
    }
  }

  public clearAlerts(): void {
    this.alerts = [];
  }

  public getDevicesByType(type: IoTDevice['type']): IoTDevice[] {
    return Array.from(this.devices.values()).filter(d => d.type === type);
  }

  public getOnlineDevices(): IoTDevice[] {
    return Array.from(this.devices.values()).filter(d => d.status === 'online');
  }

  public getDeviceStats(): {
    total: number;
    online: number;
    offline: number;
    error: number;
    averageBattery: number;
  } {
    const devices = Array.from(this.devices.values());
    const online = devices.filter(d => d.status === 'online').length;
    const offline = devices.filter(d => d.status === 'offline').length;
    const error = devices.filter(d => d.status === 'error').length;
    const averageBattery = devices.reduce((sum, d) => sum + d.battery, 0) / devices.length;

    return {
      total: devices.length,
      online,
      offline,
      error,
      averageBattery,
    };
  }
}

// Singleton instance
let simulatorInstance: IoTSimulator | null = null;

export function getIoTSimulator(): IoTSimulator {
  if (!simulatorInstance) {
    simulatorInstance = new IoTSimulator();
  }
  return simulatorInstance;
}
