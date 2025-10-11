import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Eye, Plus } from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="w-full lg:w-64 space-y-4">
      {/* Profile Card */}
      <Card className="overflow-hidden">
        <div className="relative">
          <div className="h-16 bg-gradient-to-r from-primary/20 to-primary/40" />
          <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center border-4 border-card">
              <span className="text-primary-foreground font-bold text-2xl">FL</span>
            </div>
          </div>
        </div>
        
        <div className="pt-10 pb-4 px-4 text-center">
          <h2 className="font-semibold text-lg">FastLeta</h2>
          <Button variant="link" className="text-primary text-sm h-auto p-0 mt-1">
            📋 Enhance your Page
          </Button>
          <p className="text-sm text-muted-foreground mt-2">566 followers</p>
          
          <div className="space-y-2 mt-4">
            <Button className="w-full" size="sm">
              <Plus className="h-4 w-4 mr-2" />
              Create
            </Button>
            <Button variant="outline" size="sm" className="w-full">
              <Eye className="h-4 w-4 mr-2" />
              View as member
            </Button>
          </div>
        </div>
      </Card>

      {/* Navigation Menu */}
      <Card className="p-0 overflow-hidden">
        <nav>
          <SidebarLink label="Dashboard" active />
          <SidebarLink label="Page posts" />
          <SidebarLink label="Analytics" />
          <SidebarLink label="Feed" />
          <SidebarLink label="Activity" />
          <SidebarLink label="Inbox" />
        </nav>
      </Card>
    </aside>
  );
};

interface SidebarLinkProps {
  label: string;
  active?: boolean;
}

const SidebarLink = ({ label, active }: SidebarLinkProps) => {
  return (
    <button
      className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors ${
        active
          ? "bg-secondary text-primary border-l-2 border-primary"
          : "text-foreground hover:bg-secondary/50"
      }`}
    >
      {label}
    </button>
  );
};

export default Sidebar;
