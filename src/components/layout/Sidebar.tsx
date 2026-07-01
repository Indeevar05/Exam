"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  BookOpen, 
  Target, 
  Clock, 
  BarChart2,
  Bookmark,
  ShieldCheck,
  LogOut
} from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Learning Mode", href: "/learning", icon: BookOpen },
  { name: "Adaptive Practice", href: "/practice", icon: Target },
  { name: "Exam Simulation", href: "/exams", icon: Clock },
  { name: "Analytics", href: "/analytics", icon: BarChart2 },
  { name: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { name: "Question Bank", href: "/bank", icon: ShieldCheck },
];



export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 h-screen glass border-r border-border fixed left-0 top-0 hidden md:flex flex-col z-20">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <img src="/images/logo.png" alt="BCSP Logo" className="h-10 w-auto object-contain dark:invert" />
        </Link>
      </div>
      
      <nav className="flex-1 px-4 space-y-2 overflow-y-auto mt-4">
        <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-2">
          Student Menu
        </div>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          
          return (
            <Link key={item.name} href={item.href} className="relative block">
              {isActive && (
                <motion.div 
                  layoutId="sidebar-active" 
                  className="absolute inset-0 bg-primary/10 rounded-[20px]" 
                  initial={false} 
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <div className={`relative flex items-center gap-3 px-4 py-3 rounded-[20px] transition-colors ${
                isActive ? "text-primary font-medium" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}>
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </div>
            </Link>
          );
        })}


      </nav>

      <div className="p-4 border-t border-border">
        <Link 
          href="/" 
          className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-white/5 hover:bg-rose-500/10 rounded-[20px] transition-colors group text-muted-foreground hover:text-rose-400"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Log Out</span>
        </Link>
      </div>
    </aside>
  );
}
