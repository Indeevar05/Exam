"use client";

import { motion } from "framer-motion";
import { Bookmark, Search } from "lucide-react";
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

export default function BookmarksPage() {
  // Mock subset for bookmarks (just first 3 for demo)
  const bookmarkedQuestions = mockQuestions.slice(0, 3);

  return (
    <div className="space-y-8 pt-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[16px] bg-purple-400/10 flex items-center justify-center">
            <Bookmark className="w-6 h-6 text-purple-400" strokeWidth={1} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Bookmarks & Review</h1>
            <p className="text-muted-foreground">Revisit your saved tricky questions.</p>
          </div>
        </div>
      </div>

      <motion.div 
        variants={pageVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {bookmarkedQuestions.map((q) => (
          <motion.div key={q.id} variants={itemVariants} className="glass p-8 rounded-[30px] border border-white/5 hover:border-white/10 transition-colors flex flex-col h-full">
            <div className="flex justify-between items-start mb-6">
              <span className="text-primary text-sm font-medium">{q.domain}</span>
              <Bookmark className="w-5 h-5 text-purple-400 fill-purple-400/20" />
            </div>
            
            <h3 className="text-xl font-semibold text-white mb-8 leading-relaxed flex-1">{q.text}</h3>
            
            <div className="mt-auto space-y-4">
              <div className="p-4 rounded-[20px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm">
                <span className="font-semibold block mb-1">Correct Answer:</span>
                {q.options[q.correctAnswer]}
              </div>
              <div className="p-4 rounded-[20px] bg-white/5 border border-white/5 text-sm text-muted-foreground">
                <span className="font-semibold text-primary block mb-1">Explanation:</span>
                {q.explanation}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
