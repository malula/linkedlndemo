import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

interface ActionCardProps {
  title: string;
  description: string;
  actionLabel: string;
}

const ActionCard = ({ title, description, actionLabel }: ActionCardProps) => {
  return (
    <Card className="p-4 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-semibold mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">
            {description}{" "}
            <Button variant="link" className="text-primary h-auto p-0 text-sm">
              {actionLabel}
            </Button>
          </p>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground">
          <X className="h-4 w-4" />
        </Button>
      </div>
    </Card>
  );
};

export default ActionCard;
