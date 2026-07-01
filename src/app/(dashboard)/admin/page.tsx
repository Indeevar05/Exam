"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/Card";
import { Users, FileText, Activity, ArrowUpRight, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight mb-2">Admin Portal</h1>
        <p className="text-muted-foreground">Complete platform analysis and student history.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { title: "Total Students", value: "2,543", trend: "+12%", icon: Users },
          { title: "Exams Taken", value: "14,205", trend: "+24%", icon: FileText },
          { title: "Active Today", value: "842", trend: "+5%", icon: Activity },
          { title: "Avg. Pass Rate", value: "68%", trend: "+2%", icon: ArrowUpRight },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} delay={i * 0.1}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 rounded-full bg-primary/10 text-primary">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium text-green-500 bg-green-500/10 px-2 py-1 rounded-[10px]">
                    {stat.trend}
                  </span>
                </div>
                <div>
                  <h3 className="text-sm font-medium text-muted-foreground">{stat.title}</h3>
                  <div className="text-3xl font-bold mt-1">{stat.value}</div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Complete Analysis - Takes up 2 columns */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <h2 className="text-xl font-bold">Complete Analysis (Pass Rates)</h2>
            <p className="text-sm text-muted-foreground">Monthly pass rates across ASP and CSP exams</p>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] flex items-end justify-between gap-2 mt-4 pt-4 border-t border-border">
              {/* Mock Bar Chart */}
              {[45, 52, 48, 61, 59, 65, 62, 68, 71, 68, 75, 78].map((height, i) => (
                <div key={i} className="w-full flex flex-col justify-end items-center gap-2 group relative">
                  {/* Tooltip */}
                  <div className="absolute -top-10 opacity-0 group-hover:opacity-100 transition-opacity bg-foreground text-background text-xs px-2 py-1 rounded-[10px] pointer-events-none whitespace-nowrap z-10">
                    {height}% Pass Rate
                  </div>
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{ duration: 1, delay: i * 0.05 }}
                    className="w-full bg-primary/20 hover:bg-primary transition-colors rounded-t-[10px]"
                  />
                  <span className="text-xs text-muted-foreground uppercase">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* History / Recent Activity - Takes up 1 column */}
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold">Recent History</h2>
            <p className="text-sm text-muted-foreground">Latest actions on the platform</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-6 mt-4 pt-4 border-t border-border">
              {[
                { user: "Sarah Jenkins", action: "Completed ASP Mock Exam", time: "2 mins ago" },
                { user: "Michael Chen", action: "Failed Domain 3 Practice", time: "15 mins ago" },
                { user: "David Smith", action: "Upgraded to Premium", time: "1 hour ago" },
                { user: "Emma Watson", action: "Downloaded PDF Report", time: "3 hours ago" },
                { user: "James Wilson", action: "Started CSP Mock Exam", time: "5 hours ago" },
              ].map((activity, i) => (
                <div key={i} className="flex gap-4">
                  <div className="mt-1 bg-muted p-2 rounded-full">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{activity.user}</p>
                    <p className="text-sm text-muted-foreground">{activity.action}</p>
                    <p className="text-xs text-muted-foreground/70 mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-2 text-sm text-primary font-medium hover:bg-primary/10 rounded-[15px] transition-colors">
              View All History
            </button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
