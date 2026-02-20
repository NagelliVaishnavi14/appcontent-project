import { Avatar, AvatarFallback } from "/components/ui/avatar";
import { Bell, Search } from "lucide-react";
import { Input } from "/components/ui/input";
import { Button } from "/components/ui/button";

export function Header() {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-stone-200 h-20 flex items-center justify-between px-8 sticky top-0 z-10">
      <div className="flex items-center gap-4 flex-1 max-w-md">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400" />
          <Input 
            placeholder="Search assets, goals..." 
            className="pl-10 bg-stone-50 border-stone-200 rounded-full focus-visible:ring-emerald-500"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <Button variant="ghost" size="icon" className="relative text-stone-500 hover:text-stone-900 rounded-full">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </Button>
        
        <div className="flex items-center gap-3 pl-6 border-l border-stone-200">
          <div className="text-right hidden md:block">
            <p className="text-sm font-semibold text-stone-900">Vaishnavi</p>
            <p className="text-xs text-stone-500">Premium Member</p>
          </div>
          <Avatar className="h-10 w-10 bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-2 border-white shadow-md">
            <AvatarFallback className="font-medium">V</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}