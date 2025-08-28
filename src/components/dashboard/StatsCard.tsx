import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  variant?: "default" | "safe" | "warning" | "critical";
}

export const StatsCard = ({ 
  title, 
  value, 
  description, 
  icon: Icon, 
  trend, 
  variant = "default" 
}: StatsCardProps) => {
  const getVariantStyles = (variant: string) => {
    switch (variant) {
      case "safe":
        return "border-privacy-safe/20 bg-gradient-to-br from-privacy-safe-bg to-card";
      case "warning":
        return "border-privacy-medium/20 bg-gradient-to-br from-privacy-medium-bg to-card";
      case "critical":
        return "border-privacy-critical/20 bg-gradient-to-br from-privacy-critical-bg to-card";
      default:
        return "border-border bg-gradient-card";
    }
  };

  const getIconColor = (variant: string) => {
    switch (variant) {
      case "safe": return "text-privacy-safe";
      case "warning": return "text-privacy-medium";  
      case "critical": return "text-privacy-critical";
      default: return "text-primary";
    }
  };

  return (
    <Card className={cn(
      "shadow-soft hover:shadow-medium transition-all duration-300 animate-fade-in",
      getVariantStyles(variant)
    )}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className={cn("h-4 w-4", getIconColor(variant))} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold font-mono">{value}</div>
        <p className="text-xs text-muted-foreground mt-1">{description}</p>
        {trend && (
          <div className={cn(
            "flex items-center text-xs mt-2 font-medium",
            trend.value > 0 ? "text-privacy-safe" : trend.value < 0 ? "text-privacy-critical" : "text-muted-foreground"
          )}>
            <span className="mr-1">
              {trend.value > 0 ? "↗" : trend.value < 0 ? "↘" : "→"}
            </span>
            {Math.abs(trend.value)}% {trend.label}
          </div>
        )}
      </CardContent>
    </Card>
  );
};