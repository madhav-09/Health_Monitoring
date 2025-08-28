import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  Shield, 
  Settings,
  ChevronLeft,
  ChevronRight,
  Activity,
  Lock
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const navigation = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Document Processing", href: "/documents", icon: FileText },
  { name: "Privacy Compliance", href: "/compliance", icon: Shield },
  { name: "System Health", href: "/health", icon: Activity },
  { name: "Settings", href: "/settings", icon: Settings },
];

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({ className }: SidebarProps) => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div className={cn(
      "flex flex-col bg-card border-r border-border transition-all duration-300 shadow-soft",
      collapsed ? "w-16" : "w-64",
      className
    )}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-primary rounded-lg shadow-glow">
              <Lock className="h-5 w-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-sm">Privacy Intel</h2>
              <p className="text-xs text-muted-foreground">Healthcare</p>
            </div>
          </div>
        )}
        <Button
          variant="ghost" 
          size="sm"
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 hover:bg-accent/50"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-1">
        {navigation.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.href;
          return (
            <Button
              key={item.name}
              variant={isActive ? "default" : "ghost"}
              className={cn(
                "w-full justify-start transition-smooth",
                collapsed ? "px-3" : "px-3",
                isActive && "bg-primary text-primary-foreground shadow-glow"
              )}
              onClick={() => navigate(item.href)}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span className="ml-3">{item.name}</span>}
            </Button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-border">
        <div className={cn(
          "flex items-center space-x-3 p-3 rounded-lg bg-accent/50",
          collapsed && "justify-center"
        )}>
          <div className="h-8 w-8 rounded-full bg-gradient-safe flex items-center justify-center">
            <Shield className="h-4 w-4 text-white" />
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium">HIPAA Compliant</p>
              <p className="text-xs text-muted-foreground">All systems secured</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};