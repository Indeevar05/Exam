"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, XCircle, Target, Flame } from "lucide-react";
import { mockQuestions } from "@/data/mockQuestions";

const easeLuxury = [0.16, 1, 0.3, 1];

export default function AdaptivePracticePage() {
  const [currentIndex, setCurrentIndex] = useState(2); // Start at index 2 for variety
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [streak, setStreak] = useState(4);

  const question = mockQuestions[currentIndex];

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    
    if (index === question.correctAnswer) {
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNext = () => {
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700 pt-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-[16px] bg-rose-400/10 flex items-center justify-center">
            <Target className="w-6 h-6 text-rose-400" strokeWidth={1} />
          </div>
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">Adaptive Practice</h1>
            <p className="text-muted-foreground">Targeting your weakest areas automatically.</p>
          </div>
        </div>

        <div className="glass px-6 py-3 rounded-full border-white/5 flex items-center gap-3">
          <Flame className={`w-5 h-5 ${streak > 0 ? 'text-orange-500' : 'text-muted-foreground'}`} />
          <span className="font-semibold text-lg">{streak}</span>
          <span className="text-muted-foreground text-sm uppercase tracking-wider">Streak</span>
        </div>
      </div>

      <div className="glass rounded-[30px] p-8 md:p-12 border border-white/5 relative overflow-hidden">
        {/* Progress indicator */}
        <div className="flex justify-between text-sm text-muted-foreground mb-8 font-medium">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            Targeting Weakness
          </div>
          <span className="text-primary">{question.domain}</span>
        </div>

        <div className="mb-10">
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 ${
            question.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
            question.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
            'bg-rose-500/10 text-rose-500'
          }`}>
            {question.difficulty}
          </span>
          <h2 className="text-2xl md:text-3xl font-semibold leading-relaxed">
            {question.text}
          </h2>
        </div>

        <div className="space-y-4">
          {question.options.map((option, index) => {
            const isCorrect = index === question.correctAnswer;
            const isSelected = selectedAnswer === index;
            
            let buttonClass = "glass border-white/5 hover:bg-white/[0.04]";
            if (isAnswered) {
              if (isCorrect) {
                buttonClass = "bg-emerald-500/10 border-emerald-500/30 text-emerald-400";
              } else if (isSelected) {
                buttonClass = "bg-rose-500/10 border-rose-500/30 text-rose-400";
              } else {
                buttonClass = "opacity-50 glass border-white/5";
              }
            } else if (isSelected) {
              buttonClass = "bg-primary/20 border-primary/50 text-white";
            }

            return (
              <motion.button
                key={index}
                whileHover={!isAnswered ? { scale: 1.01 } : {}}
                whileTap={!isAnswered ? { scale: 0.99 } : {}}
                onClick={() => handleSelect(index)}
                disabled={isAnswered}
                className={`w-full text-left p-6 rounded-[20px] transition-all duration-300 border flex items-center justify-between ${buttonClass}`}
              >
                <span className="text-lg">{option}</span>
                {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-400" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6 text-rose-400" />}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginTop: 0 }}
              animate={{ opacity: 1, height: "auto", marginTop: 32 }}
              exit={{ opacity: 0, height: 0, marginTop: 0 }}
              transition={{ duration: 0.5, ease: easeLuxury }}
            >
              <div className="p-6 rounded-[20px] bg-primary/5 border border-primary/10">
                <h4 className="font-semibold text-primary mb-2">Explanation</h4>
                <p className="text-muted-foreground leading-relaxed">
                  {question.explanation}
                </p>
              </div>

              <div className="mt-8 flex justify-end">
                <button 
                  onClick={handleNext}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-[20px] font-medium transition-all flex items-center gap-2 group"
                >
                  {currentIndex < mockQuestions.length - 1 ? "Next Question" : "Complete Session"}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
