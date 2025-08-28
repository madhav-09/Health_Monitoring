import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Cpu, 
  HardDrive, 
  Network, 
  Database, 
  Activity, 
  Server,
  CheckCircle,
  TrendingUp
} from "lucide-react";

// Add Memory icon as a simple component since it's not in lucide-react
const Memory = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
  </svg>
);

interface HealthMetric {
  name: string;
  value: number;
  unit: string;
  icon: React.ComponentType<{ className?: string }>;
  status: "healthy" | "warning" | "critical";
  threshold: {
    warning: number;
    critical: number;
  };
}

export const SystemHealthPanel = () => {
  const [metrics, setMetrics] = useState<HealthMetric[]>([
    {
      name: "CPU Usage",
      value: 23,
      unit: "%",
      icon: Cpu,
      status: "healthy",
      threshold: { warning: 70, critical: 90 }
    },
    {
      name: "Memory Usage",
      value: 67,
      unit: "%",
      icon: Memory,
      status: "healthy",
      threshold: { warning: 80, critical: 95 }
    },
    {
      name: "Disk Usage",
      value: 45,
      unit: "%",
      icon: HardDrive,
      status: "healthy",
      threshold: { warning: 80, critical: 90 }
    },
    {
      name: "Network I/O",
      value: 156,
      unit: "MB/s",
      icon: Network,
      status: "healthy",
      threshold: { warning: 800, critical: 950 }
    },
    {
      name: "Database Load",
      value: 34,
      unit: "%",
      icon: Database,
      status: "healthy",
      threshold: { warning: 75, critical: 90 }
    },
    {
      name: "API Response Time",
      value: 89,
      unit: "ms",
      icon: Activity,
      status: "healthy",
      threshold: { warning: 200, critical: 500 }
    }
  ]);

  const updateMetrics = () => {
    setMetrics(prev => prev.map(metric => {
      let newValue;
      if (metric.name === "Network I/O") {
        newValue = Math.max(50, metric.value + (Math.random() - 0.5) * 40);
      } else if (metric.name === "API Response Time") {
        newValue = Math.max(20, metric.value + (Math.random() - 0.5) * 20);
      } else {
        newValue = Math.max(5, Math.min(100, metric.value + (Math.random() - 0.5) * 10));
      }
      
      let status: "healthy" | "warning" | "critical" = "healthy";
      if (newValue >= metric.threshold.critical) {
        status = "critical";
      } else if (newValue >= metric.threshold.warning) {
        status = "warning";
      }

      return {
        ...metric,
        value: Number(newValue.toFixed(1)),
        status
      };
    }));
  };

  useEffect(() => {
    const interval = setInterval(updateMetrics, 3000);
    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "critical": return "text-error";
      case "warning": return "text-warning";
      default: return "text-privacy-safe";
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case "critical": return "bg-error";
      case "warning": return "bg-warning";
      default: return "bg-privacy-safe";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "critical": return "privacy-badge-critical";
      case "warning": return "privacy-badge-medium";
      default: return "privacy-badge-safe";
    }
  };

  return (
    <Card className="shadow-medium">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Server className="h-5 w-5 text-primary" />
            <span>System Health</span>
          </div>
          <Badge className="privacy-badge-safe animate-pulse-soft">Live Monitoring</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            const maxValue = metric.name === "Network I/O" ? 1000 : 
                           metric.name === "API Response Time" ? 500 : 100;
            
            return (
              <div
                key={metric.name}
                className="p-4 rounded-lg border bg-card/50 hover:bg-card transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium text-sm">{metric.name}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className={`text-sm font-mono font-semibold ${getStatusColor(metric.status)}`}>
                      {metric.value}{metric.unit}
                    </span>
                    <Badge className={getStatusBadge(metric.status)}>
                      {metric.status.toUpperCase()}
                    </Badge>
                  </div>
                </div>
                <Progress 
                  value={(metric.value / maxValue) * 100} 
                  className="h-2"
                />
              </div>
            );
          })}
        </div>
        
        <div className="border-t pt-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-privacy-safe" />
              <span className="font-semibold">Overall System Status</span>
            </div>
            <Badge className="privacy-badge-safe">
              Operational
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            All critical systems are functioning within normal parameters. 
            Uptime: 99.97% • Last incident: 7 days ago
          </p>
        </div>
      </CardContent>
    </Card>
  );
};