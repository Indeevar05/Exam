"use client";

import { Bell, Search, Menu } from "lucide-react";

export function Header() {
  return (
    <header className="h-20 bg-background/80 backdrop-blur-2xl border-b border-border sticky top-0 z-10 px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 hover:bg-muted rounded-full">
          <Menu className="w-6 h-6" />
        </button>
        <div className="relative hidden md:block">
          <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search topics, questions..." 
            className="pl-10 pr-4 py-2 w-[300px] bg-muted/50 border border-border rounded-[20px] focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm"
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-muted rounded-full transition-colors">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full"></span>
        </button>
        <div className="hidden md:flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-medium">John Doe</p>
            <p className="text-xs text-muted-foreground">Premium User</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary/10 border-2 border-primary text-primary flex items-center justify-center font-bold shadow-sm">
            JD
          </div>
        </div>
      </div>
    </header>
  );
}
