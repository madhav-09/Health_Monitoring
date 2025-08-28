import { Sidebar } from "@/components/layout/Sidebar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { PrivacyDetectionDemo } from "@/components/dashboard/PrivacyDetectionDemo";
import { AlertsPanel } from "@/components/dashboard/AlertsPanel";
import { SystemHealthPanel } from "@/components/dashboard/SystemHealthPanel";
import { 
  Shield, 
  FileCheck, 
  AlertTriangle, 
  TrendingUp, 
  Users, 
  Database,
  CheckCircle2,
  Clock
} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex w-full bg-background">
      <Sidebar />
      
      <main className="flex-1 overflow-auto">
        {/* Header */}
        <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold">Healthcare Privacy Intelligence</h1>
                <p className="text-muted-foreground">Real-time HIPAA compliance monitoring and PII protection</p>
              </div>
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-privacy-safe rounded-full animate-pulse"></div>
                <span className="text-sm text-muted-foreground">System Online</span>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              title="Documents Processed"
              value="12,847"
              description="This month"
              icon={FileCheck}
              trend={{ value: 12, label: "from last month" }}
              variant="safe"
            />
            <StatsCard
              title="PII Entities Detected"
              value="3,429"
              description="Across all documents"
              icon={Shield}
              trend={{ value: -8, label: "reduction this week" }}
              variant="warning"
            />
            <StatsCard
              title="Compliance Score"
              value="98.7%"
              description="HIPAA adherence"
              icon={CheckCircle2}
              trend={{ value: 2.3, label: "improvement" }}
              variant="safe"
            />
            <StatsCard
              title="Active Users"
              value="1,247"
              description="Healthcare professionals"
              icon={Users}
              trend={{ value: 15, label: "new this week" }}
            />
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Main Content */}
            <div className="xl:col-span-2 space-y-6">
              {/* Privacy Detection Demo */}
              <PrivacyDetectionDemo />

              {/* Real-time Metrics */}
              <SystemHealthPanel />
            </div>

            {/* Sidebar Content */}
            <div className="space-y-6">
              {/* Alerts Panel */}
              <AlertsPanel />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Compliance Status */}
            <div className="bg-gradient-card rounded-lg border shadow-soft p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Shield className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Compliance Status</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-privacy-safe" />
                    <span className="font-medium">HIPAA</span>
                  </div>
                  <span className="privacy-badge-safe">Fully Compliant</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-privacy-safe" />
                    <span className="font-medium">GDPR</span>
                  </div>
                  <span className="privacy-badge-safe">Fully Compliant</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-privacy-medium" />
                    <span className="font-medium">HITECH</span>
                  </div>
                  <span className="privacy-badge-medium">Minor Issues</span>
                </div>
                <div className="flex items-center justify-between p-3 rounded-lg bg-card/50">
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="h-4 w-4 text-privacy-safe" />
                    <span className="font-medium">SOX</span>
                  </div>
                  <span className="privacy-badge-safe">Fully Compliant</span>
                </div>
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Overall Compliance Score</span>
                  <span className="text-lg font-bold text-primary">98.7%</span>
                </div>
                <div className="flex items-center text-sm text-privacy-safe mt-1">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  +2.3% from last month
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-gradient-card rounded-lg border shadow-soft p-6">
              <div className="flex items-center space-x-2 mb-4">
                <Clock className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Recent Privacy Events</h3>
              </div>
              <div className="space-y-3">
                {[
                  {
                    type: "High-risk PII detected",
                    description: "SSN pattern found in clinical notes",
                    time: "2 minutes ago",
                    severity: "critical"
                  },
                  {
                    type: "Bulk redaction completed",
                    description: "1,247 documents processed successfully",
                    time: "5 minutes ago",
                    severity: "safe"
                  },
                  {
                    type: "Compliance audit passed",
                    description: "HIPAA compliance verification completed",
                    time: "12 minutes ago",
                    severity: "safe"
                  },
                  {
                    type: "Privacy policy updated",
                    description: "New data retention policies applied",
                    time: "1 hour ago",
                    severity: "medium"
                  }
                ].map((event, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-card/50">
                    <div className={`h-2 w-2 rounded-full mt-2 flex-shrink-0 ${
                      event.severity === "critical" ? "bg-privacy-critical" :
                      event.severity === "safe" ? "bg-privacy-safe" : "bg-privacy-medium"
                    }`}></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm">{event.type}</p>
                      <p className="text-sm text-muted-foreground">{event.description}</p>
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0">{event.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
