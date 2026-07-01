"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, XCircle, BookOpen, Settings2, Filter, SlidersHorizontal, Sparkles, PlayCircle, Save, Bookmark, BarChart2, CheckCircle, Clock } from "lucide-react";
import { mockQuestions, Question } from "@/data/mockQuestions";

const easeLuxury = [0.16, 1, 0.3, 1];

const DOMAINS = [
  "All Subjects",
  "Hazard Recognition",
  "Risk Management",
  "Safety Mathematics",
  "Emergency Response",
  "Ergonomics",
  "Environmental Management",
  "Occupational Health"
];

const DIFFICULTIES = ["Mixed", "Easy", "Medium", "Hard"];

// Mock Stats
const MOCK_STATS = {
  attempted: 142,
  reviewed: 89,
  bookmarked: 24,
  accuracy: 76
};

type SavedSession = {
  questions: Question[];
  currentIndex: number;
  domain: string;
  difficulty: string;
};

export default function LearningModePage() {
  // App State
  const [viewState, setViewState] = useState<"dashboard" | "session">("dashboard");
  
  // Configuration State for New Sessions
  const [newDomain, setNewDomain] = useState("All Subjects");
  const [newDifficulty, setNewDifficulty] = useState("Mixed");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [draftDomain, setDraftDomain] = useState("All Subjects");
  const [draftDifficulty, setDraftDifficulty] = useState("Mixed");
  
  // Saved Session State (Mocking a persistent backend)
  const [savedSession, setSavedSession] = useState<SavedSession | null>(null);

  // Active Session State
  const [activeQuestions, setActiveQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  
  // UI States for active session
  const [isBookmarked, setIsBookmarked] = useState(false); // Just visual for now

  // --- ACTIONS ---

  const startNewSession = (domain?: string, diff?: string) => {
    const d = domain || newDomain;
    const diffi = diff || newDifficulty;
    
    let filtered = mockQuestions;
    if (d !== "All Subjects") filtered = filtered.filter(q => q.domain === d);
    if (diffi !== "Mixed") filtered = filtered.filter(q => q.difficulty === diffi);
    if (filtered.length === 0) filtered = mockQuestions.slice(0, 5); // Fallback

    setNewDomain(d);
    setNewDifficulty(diffi);
    setActiveQuestions(filtered);
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsBookmarked(false);
    
    // Clear any previously saved session since we are starting fresh
    setSavedSession(null); 
    setViewState("session");
    setIsModalOpen(false);
  };

  const continueSession = () => {
    if (!savedSession) return;
    setActiveQuestions(savedSession.questions);
    setCurrentIndex(savedSession.currentIndex);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setIsBookmarked(false);
    setViewState("session");
  };

  const saveAndExit = () => {
    // Save progress to "backend"
    setSavedSession({
      questions: activeQuestions,
      currentIndex,
      domain: newDomain, // tracking the config used
      difficulty: newDifficulty
    });
    setViewState("dashboard");
  };

  const handleSelect = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
  };

  const handleNext = () => {
    if (currentIndex < activeQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
      setIsBookmarked(false);
    } else {
      // Finished session
      setSavedSession(null);
      setViewState("dashboard");
    }
  };

  const toggleBookmark = () => {
    setIsBookmarked(!isBookmarked);
  };

  const question = activeQuestions[currentIndex];

  return (
    <div className="space-y-6 animate-in fade-in duration-700 pt-2">
      {/* Universal Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-[12px] bg-blue-400/10 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-blue-400" strokeWidth={1} />
          </div>
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight">Learning Hub</h1>
            <p className="text-muted-foreground text-sm">Track progress and master topics sequentially.</p>
          </div>
        </div>

        {viewState === "session" && (
          <button 
            onClick={saveAndExit}
            className="glass px-4 py-2 rounded-[16px] border-white/5 flex items-center gap-2 hover:bg-white/[0.06] transition-colors text-xs font-medium"
          >
            <Save className="w-4 h-4 text-muted-foreground" />
            <span className="text-muted-foreground">Save & Continue Later</span>
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {viewState === "dashboard" ? (
          <motion.div
            key="dashboard"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: easeLuxury }}
            className="space-y-6"
          >
            {/* Progress Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="glass p-5 rounded-[20px] border border-white/5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <CheckCircle className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wider">Attempted</span>
                </div>
                <div className="text-3xl font-bold text-white">{MOCK_STATS.attempted}</div>
              </div>
              <div className="glass p-5 rounded-[20px] border border-white/5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Clock className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wider">Reviewed</span>
                </div>
                <div className="text-3xl font-bold text-white">{MOCK_STATS.reviewed}</div>
              </div>
              <div className="glass p-5 rounded-[20px] border border-white/5">
                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Bookmark className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wider">Bookmarked</span>
                </div>
                <div className="text-3xl font-bold text-white">{MOCK_STATS.bookmarked}</div>
              </div>
              <div className="glass p-5 rounded-[20px] border border-white/5 bg-primary/5">
                <div className="flex items-center gap-2 text-primary/80 mb-2">
                  <BarChart2 className="w-4 h-4" /> <span className="text-xs font-semibold uppercase tracking-wider">Accuracy</span>
                </div>
                <div className="text-3xl font-bold text-primary">{MOCK_STATS.accuracy}%</div>
              </div>
            </div>

            {/* Active/Paused Session Banner */}
            {savedSession && (
              <div className="glass p-6 md:p-8 rounded-[24px] border border-white/10 bg-gradient-to-r from-blue-500/10 to-transparent flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-lg font-bold text-white mb-1 flex items-center gap-2">
                    <PlayCircle className="w-5 h-5 text-blue-400" /> Session In Progress
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    You paused a session on <span className="text-white">{savedSession.domain}</span> ({savedSession.difficulty}). 
                    You are on question {savedSession.currentIndex + 1} of {savedSession.questions.length}.
                  </p>
                </div>
                <button 
                  onClick={continueSession}
                  className="bg-blue-500 text-white hover:bg-blue-600 px-6 py-3 rounded-[16px] text-sm font-semibold transition-all shadow-lg shadow-blue-500/20 whitespace-nowrap w-full md:w-auto"
                >
                  Continue Session
                </button>
              </div>
            )}

            {/* New Session Configuration */}
            <div className="glass rounded-[24px] p-6 md:p-8 border border-white/5 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[80px] rounded-full pointer-events-none" />
              
              <div className="mb-8">
                <h2 className="text-xl font-bold mb-2 flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-primary" />
                  Start New Session
                </h2>
                <p className="text-muted-foreground text-sm">
                  Configure a new targeted study session. Selecting a new session will overwrite any paused progress.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                    Subject Area
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {DOMAINS.map(domain => (
                      <button
                        key={domain}
                        onClick={() => setNewDomain(domain)}
                        className={`px-4 py-2 rounded-[12px] text-xs font-medium transition-all duration-300 border ${
                          newDomain === domain 
                            ? "bg-primary/20 border-primary/50 text-white" 
                            : "bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {domain}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                    Difficulty Level
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {DIFFICULTIES.map(diff => (
                      <button
                        key={diff}
                        onClick={() => setNewDifficulty(diff)}
                        className={`px-5 py-2 rounded-[12px] text-xs font-medium transition-all duration-300 border ${
                          newDifficulty === diff 
                            ? "bg-primary/20 border-primary/50 text-white" 
                            : "bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-white/5">
                  <button 
                    onClick={startNewSession}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-[16px] text-sm font-semibold transition-all flex items-center gap-2 group w-full md:w-auto justify-center shadow-lg shadow-primary/20"
                  >
                    <Sparkles className="w-4 h-4" />
                    Start New Learning Session
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="session"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: easeLuxury }}
            className="glass rounded-[24px] p-6 md:p-8 border border-white/5 relative overflow-hidden"
          >
            {/* Progress indicator */}
            <div className="flex justify-between items-center text-xs text-muted-foreground mb-6 font-medium">
              <div className="flex items-center gap-4">
                <span>Question {currentIndex + 1} of {activeQuestions.length}</span>
                <span className="text-primary hidden md:inline">{question?.domain}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <button 
                  onClick={() => {
                    setDraftDomain(newDomain);
                    setDraftDifficulty(newDifficulty);
                    setIsModalOpen(true);
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground transition-colors"
                >
                  <Settings2 className="w-3.5 h-3.5" />
                  Edit Settings
                </button>
                <button 
                  onClick={toggleBookmark}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors ${
                    isBookmarked 
                      ? "bg-purple-500/10 border-purple-500/30 text-purple-400" 
                      : "bg-white/5 border-white/10 hover:bg-white/10 text-muted-foreground"
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? "fill-purple-400" : ""}`} />
                  {isBookmarked ? "Bookmarked" : "Bookmark"}
                </button>
              </div>
            </div>

            <div className="mb-6">
              <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-bold mb-3 ${
                question?.difficulty === 'Easy' ? 'bg-emerald-500/10 text-emerald-500' :
                question?.difficulty === 'Medium' ? 'bg-amber-500/10 text-amber-500' :
                'bg-rose-500/10 text-rose-500'
              }`}>
                {question?.difficulty}
              </span>
              <h2 className="text-xl md:text-2xl font-semibold leading-snug">
                {question?.text}
              </h2>
            </div>

            <div className="space-y-3">
              {question?.options.map((option, index) => {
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
                    whileHover={!isAnswered ? { scale: 1.005 } : {}}
                    whileTap={!isAnswered ? { scale: 0.995 } : {}}
                    onClick={() => handleSelect(index)}
                    disabled={isAnswered}
                    className={`w-full text-left p-4 md:p-5 rounded-[16px] transition-all duration-300 border flex items-center justify-between ${buttonClass}`}
                  >
                    <span className="text-base">{option}</span>
                    {isAnswered && isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 ml-4" />}
                    {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 ml-4" />}
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, height: 0, marginTop: 0 }}
                  animate={{ opacity: 1, height: "auto", marginTop: 24 }}
                  exit={{ opacity: 0, height: 0, marginTop: 0 }}
                  transition={{ duration: 0.4, ease: easeLuxury }}
                >
                  <div className="p-5 rounded-[16px] bg-primary/5 border border-primary/10">
                    <h4 className="font-semibold text-primary mb-1 text-sm">Explanation</h4>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {question?.explanation}
                    </p>
                  </div>

                  <div className="mt-6 flex justify-end">
                    <button 
                      onClick={handleNext}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-3 rounded-[16px] text-sm font-semibold transition-all flex items-center gap-2 group"
                    >
                      {currentIndex < activeQuestions.length - 1 ? "Next Question" : "Complete Session"}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Configuration Modal for In-Session Edits */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-background/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: easeLuxury }}
              className="glass rounded-[24px] border border-white/10 w-full max-w-2xl relative z-10 overflow-hidden"
            >
              <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <h2 className="text-lg font-bold flex items-center gap-2">
                  <Filter className="w-5 h-5 text-primary" />
                  Change Preferences
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 hover:bg-white/5 rounded-full transition-colors"
                >
                  <XCircle className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>

              <div className="p-6 space-y-8">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                    Subject Area
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {DOMAINS.map(domain => (
                      <button
                        key={domain}
                        onClick={() => setDraftDomain(domain)}
                        className={`px-4 py-2 rounded-[12px] text-xs font-medium transition-all duration-300 border ${
                          draftDomain === domain 
                            ? "bg-primary/20 border-primary/50 text-white" 
                            : "bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {domain}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3">
                    Difficulty Level
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {DIFFICULTIES.map(diff => (
                      <button
                        key={diff}
                        onClick={() => setDraftDifficulty(diff)}
                        className={`px-5 py-2 rounded-[12px] text-xs font-medium transition-all duration-300 border ${
                          draftDifficulty === diff 
                            ? "bg-primary/20 border-primary/50 text-white" 
                            : "bg-white/5 border-white/5 text-muted-foreground hover:text-white hover:bg-white/10"
                        }`}
                      >
                        {diff}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-white/5 flex justify-end gap-3 bg-white/[0.01]">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2.5 rounded-[14px] text-sm font-medium hover:bg-white/5 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => startNewSession(draftDomain, draftDifficulty)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-6 py-2.5 rounded-[14px] text-sm font-semibold transition-all shadow-lg shadow-primary/20"
                >
                  Apply & Restart Session
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
