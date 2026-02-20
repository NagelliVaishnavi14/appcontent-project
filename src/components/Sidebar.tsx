import { Home, Target, Wallet, User, LogOut, TrendingUp } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { Button } from "/components/ui/button";

interface SidebarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps) {
  const { logout } = useAuth();

  const navItems = [
    { id: "dashboard", label: "Overview", icon: Home },
    { id: "goals", label: "Goals", icon: Target },
    { id: "portfolio", label: "Portfolio", icon: Wallet },
    { id: "profile", label: "Settings", icon: User },
  ];

  return (
    <div className="w-72 bg-white border-r border-stone-200 flex flex-col shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
      <div className="p-8 border-b border-stone-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-600/20">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-base font-bold text-stone-900 tracking-tight leading-tight">Wealth Managing</h1>
            <p className="text-[10px] font-medium text-stone-400 tracking-wider uppercase mt-0.5">Personal Finance</p>
          </div>
        </div>
      </div>
      
      <nav className="flex-1 p-4 space-y-1">
        <div className="px-4 py-2 text-xs font-semibold text-stone-400 uppercase tracking-wider mb-2">
          Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${
                isActive 
                  ? "bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-100" 
                  : "text-stone-600 hover:bg-stone-50 hover:text-stone-900"
              }`}
            >
              <Icon className={`h-5 w-5 transition-colors ${isActive ? "text-emerald-600" : "text-stone-400 group-hover:text-stone-600"}`} />
              {item.label}
              {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)]" />}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-stone-100 bg-stone-50/50">
        <Button 
          variant="ghost" 
          className="w-full justify-start text-stone-500 hover:text-red-600 hover:bg-red-50/50 rounded-xl"
          onClick={logout}
        >
          <LogOut className="h-4 w-4 mr-3" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}