import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, CheckCircle, Info, XCircle, X, Clock } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AlertData {
  id: string;
  type: "info" | "warning" | "success" | "error";
  title: string;
  description: string;
  timestamp: Date;
}

export const AlertsPanel = () => {
  const { toast } = useToast();
  const [alerts, setAlerts] = useState<AlertData[]>([
    {
      id: "1",
      type: "warning",
      title: "High PII Volume Detected",
      description: "Unusual spike in PII detection rate - review required",
      timestamp: new Date(Date.now() - 2 * 60 * 1000),
    },
    {
      id: "2",
      type: "success",
      title: "Compliance Audit Passed",
      description: "HIPAA compliance verification completed successfully",
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
    },
    {
      id: "3",
      type: "info",
      title: "System Update Available",
      description: "Privacy detection models v2.1.3 ready for deployment",
      timestamp: new Date(Date.now() - 45 * 60 * 1000),
    },
  ]);

  const handleDismissAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(alert => alert.id !== alertId));
    toast({
      title: "Alert dismissed",
      description: "Alert has been removed from your dashboard",
    });
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case "error": return <XCircle className="h-4 w-4" />;
      case "warning": return <AlertTriangle className="h-4 w-4" />;
      case "success": return <CheckCircle className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getAlertBadge = (type: string) => {
    switch (type) {
      case "error": return "privacy-badge-critical";
      case "warning": return "privacy-badge-medium";
      case "success": return "privacy-badge-safe";
      default: return "privacy-badge-safe";
    }
  };

  const formatTimeAgo = (timestamp: Date) => {
    const now = new Date();
    const diffMs = now.getTime() - timestamp.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return "Just now";
    if (diffMins === 1) return "1 minute ago";
    if (diffMins < 60) return `${diffMins} minutes ago`;
    
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours === 1) return "1 hour ago";
    return `${diffHours} hours ago`;
  };

  // Simulate new alerts
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) { // 30% chance every 10 seconds
        const newAlert: AlertData = {
          id: Date.now().toString(),
          type: ["info", "warning", "success"][Math.floor(Math.random() * 3)] as "info" | "warning" | "success",
          title: [
            "Document Processing Complete",
            "Privacy Score Updated",
            "New Healthcare Facility Added",
            "Anomaly Detection Alert",
          ][Math.floor(Math.random() * 4)],
          description: "Real-time system notification",
          timestamp: new Date(),
        };
        
        setAlerts(prev => [newAlert, ...prev.slice(0, 4)]); // Keep only 5 most recent
        
        toast({
          title: newAlert.title,
          description: newAlert.description,
        });
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [toast]);

  return (
    <Card className="shadow-medium">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            <AlertTriangle className="h-5 w-5 text-primary" />
            <span>System Alerts</span>
          </CardTitle>
          <Badge className="privacy-badge-safe">
            {alerts.length} Active
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        {alerts.length === 0 ? (
          <div className="text-center py-6 text-muted-foreground">
            <CheckCircle className="h-8 w-8 mx-auto mb-2 text-privacy-safe" />
            <p className="font-medium">No active alerts</p>
            <p className="text-sm">All systems operating normally</p>
          </div>
        ) : (
          alerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start space-x-3 p-3 rounded-lg border bg-card/50 hover:bg-card transition-colors mb-3 last:mb-0"
            >
              <div className="flex-shrink-0 mt-0.5">
                {getAlertIcon(alert.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <p className="font-medium text-sm">{alert.title}</p>
                  <Badge className={getAlertBadge(alert.type)}>
                    {alert.type.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{alert.description}</p>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Clock className="h-3 w-3 mr-1" />
                    {formatTimeAgo(alert.timestamp)}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDismissAlert(alert.id)}
                    className="h-auto p-1 text-xs hover:bg-accent"
                  >
                    Dismiss
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  );
};