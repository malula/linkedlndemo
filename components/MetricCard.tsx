import { Card } from "@/components/ui/card";
import { TrendingUp, TrendingDown } from "lucide-react";

interface MetricCardProps {
  value: number;
  label: string;
  change: number;
  period: string;
}

const MetricCard = ({ value, label, change, period }: MetricCardProps) => {
  const isPositive = change > 0;
  
  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="space-y-2">
        <h3 className="text-3xl font-semibold">{value}</h3>
        <p className="text-sm font-medium text-primary">{label}</p>
        <div className="flex items-center gap-1 text-sm">
          {isPositive ? (
            <TrendingUp className="h-4 w-4 text-success" />
          ) : (
            <TrendingDown className="h-4 w-4 text-destructive" />
          )}
          <span className={isPositive ? "text-success" : "text-destructive"}>
            {Math.abs(change)}%
          </span>
          <span className="text-muted-foreground">{period}</span>
        </div>
      </div>
    </Card>
  );
};

export default MetricCard;
