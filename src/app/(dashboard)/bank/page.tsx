"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Search, Filter } from "lucide-react";
import { mockQuestions } from "@/data/mockQuestions";

const easeLuxury = [0.16, 1, 0.3, 1];

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1, 
    y: 0,
    transition: { duration: 1.2, ease: easeLuxury, staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeLuxury } }
};

export default function QuestionBankPage() {
  const [search, setSearch] = useState("");

  const filteredQuestions = mockQuestions.filter(q => 
    q.text.toLowerCase().includes(search.toLowerCase()) || 
    q.domain.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-8 pt-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[16px] bg-indigo-400/10 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-indigo-400" strokeWidth={1} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Question Bank</h1>
            <p className="text-muted-foreground">Browse all {mockQuestions.length} curated questions.</p>
          </div>
        </div>

        <div className="relative w-full md:w-[300px]">
          <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search questions or domains..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-[20px] focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all text-sm"
          />
        </div>
      </div>

      <motion.div 
        variants={pageVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        {filteredQuestions.map((q) => (
          <motion.div key={q.id} variants={itemVariants} className="glass p-6 rounded-[20px] border border-white/5 hover:border-white/10 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <span className="text-primary text-sm font-medium">{q.domain}</span>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                q.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
                q.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                'bg-rose-500/10 text-rose-500'
              }`}>
                {q.difficulty}
              </span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-4 leading-relaxed">{q.text}</h3>
            
            <div className="space-y-2 mt-4 hidden group-hover:block transition-all">
              <p className="text-sm font-medium text-muted-foreground mb-2">Options:</p>
              {q.options.map((opt, i) => (
                <div key={i} className={`text-sm p-3 rounded-xl border ${i === q.correctAnswer ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'border-white/5 text-muted-foreground'}`}>
                  {opt}
                </div>
              ))}
              <div className="mt-4 p-4 bg-primary/5 rounded-xl border border-primary/10">
                <span className="text-primary font-medium text-sm">Explanation: </span>
                <span className="text-sm text-muted-foreground">{q.explanation}</span>
              </div>
            </div>
          </motion.div>
        ))}
        {filteredQuestions.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            No questions found matching your search.
          </div>
        )}
      </motion.div>
    </div>
  );
}
