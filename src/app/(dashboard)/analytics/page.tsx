"use client";

import { motion } from "framer-motion";
import { BarChart2, TrendingUp, Target, Activity } from "lucide-react";

const easeLuxury = [0.16, 1, 0.3, 1];

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1, 
    y: 0,
    transition: { duration: 1.2, ease: easeLuxury, staggerChildren: 0.1 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 1, ease: easeLuxury } }
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-8 pt-4">
      <div className="flex items-center gap-4 mb-8">
        <div className="w-12 h-12 rounded-[16px] bg-emerald-400/10 flex items-center justify-center">
          <BarChart2 className="w-6 h-6 text-emerald-400" strokeWidth={1} />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Progress Analytics</h1>
          <p className="text-muted-foreground">Track your readiness for the BCSP exam.</p>
        </div>
      </div>

      <motion.div 
        variants={pageVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {/* Readiness Score */}
        <motion.div variants={cardVariants} className="glass rounded-[30px] p-8 border border-white/5 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <Target className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-semibold text-white">Exam Readiness Score</h3>
          </div>
          <div className="flex items-end gap-6">
            <div className="text-7xl font-bold tracking-tighter text-emerald-400">78<span className="text-4xl text-emerald-400/50">%</span></div>
            <div className="pb-2">
              <p className="text-muted-foreground">Based on your recent simulation exams and practice modules.</p>
              <p className="text-sm font-medium text-emerald-400 mt-2 flex items-center gap-1"><TrendingUp className="w-4 h-4"/> +5% this week</p>
            </div>
          </div>
          
          <div className="mt-8 h-3 w-full bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-emerald-400 rounded-full w-[78%]" />
          </div>
        </motion.div>

        {/* Streaks */}
        <motion.div variants={cardVariants} className="glass rounded-[30px] p-8 border border-white/5 flex flex-col justify-center items-center text-center">
          <div className="w-16 h-16 rounded-[20px] bg-orange-500/10 flex items-center justify-center mb-4">
            <Activity className="w-8 h-8 text-orange-400" strokeWidth={1} />
          </div>
          <div className="text-4xl font-bold text-white mb-2">14 Days</div>
          <p className="text-muted-foreground">Current Learning Streak</p>
        </motion.div>

        {/* Topic Heatmap Placeholder */}
        <motion.div variants={cardVariants} className="glass rounded-[30px] p-8 border border-white/5 md:col-span-3">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-semibold text-white">Domain Performance Heatmap</h3>
            <span className="text-sm text-muted-foreground">Last 30 days</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Risk Management', 'Safety Mathematics', 'Emergency Response', 'Ergonomics', 'Hazard Recognition', 'Health', 'Environment', 'Legal'].map((topic, i) => {
              // Mock random percentage between 40 and 100
              const score = Math.floor(Math.random() * 60) + 40;
              const isStrong = score >= 80;
              const isWeak = score < 60;
              
              return (
                <div key={topic} className="p-4 rounded-[20px] bg-white/5 border border-white/5">
                  <div className="text-sm text-muted-foreground mb-2 truncate">{topic}</div>
                  <div className={`text-2xl font-bold ${isStrong ? 'text-emerald-400' : isWeak ? 'text-rose-400' : 'text-amber-400'}`}>
                    {score}%
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
