import { Search, Home, Users, Briefcase, MessageSquare, Bell, Grid3x3, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const Navbar = () => {
  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Left section */}
          <div className="flex items-center gap-2 flex-1 max-w-[280px]">
            <div className="flex-shrink-0">
              <div className="w-9 h-9 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">in</span>
              </div>
            </div>
            <div className="relative flex-1 hidden md:block">
              <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search" 
                className="pl-8 h-9 bg-secondary border-none"
              />
            </div>
          </div>

          {/* Right section - Navigation items */}
          <div className="flex items-center gap-1 md:gap-6">
            <NavItem icon={Home} label="Home" active />
            <NavItem icon={Users} label="My Network" badge={1} />
            <NavItem icon={Briefcase} label="Jobs" />
            <NavItem icon={MessageSquare} label="Messaging" />
            <NavItem icon={Bell} label="Notifications" badge={3} />
            <NavItem icon={Grid3x3} label="Me" dropdown />
            <div className="hidden lg:flex items-center gap-1 border-l border-border pl-4">
              <NavItem icon={Grid3x3} label="For Business" dropdown />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

interface NavItemProps {
  icon: React.ElementType;
  label: string;
  active?: boolean;
  badge?: number;
  dropdown?: boolean;
}

const NavItem = ({ icon: Icon, label, active, badge, dropdown }: NavItemProps) => {
  return (
    <Button
      variant="ghost"
      className={`flex-col h-14 px-3 gap-0 hover:bg-transparent group relative ${
        active ? "text-foreground" : "text-muted-foreground"
      }`}
    >
      <div className="relative">
        <Icon className="h-6 w-6" />
        {badge && (
          <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-semibold">
            {badge}
          </span>
        )}
      </div>
      <span className="text-xs mt-0.5 flex items-center gap-0.5">
        {label}
        {dropdown && <ChevronDown className="h-3 w-3" />}
      </span>
      {active && (
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground" />
      )}
    </Button>
  );
};

export default Navbar;
