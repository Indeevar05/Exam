"use client";

import { useState, useEffect } from "react";
import { Calculator, Clock, ChevronLeft, ChevronRight, Flag, ShieldCheck, AlertCircle, Maximize, Minimize } from "lucide-react";
import { mockQuestions, Question } from "@/data/mockQuestions";
import { CalculatorModal } from "@/components/exam/Calculator";

type ViewState = "intro" | "rules" | "exam" | "review" | "results";

export default function ExamSimulationPage() {
  const [viewState, setViewState] = useState<ViewState>("intro");
  
  // Exam State
  const [examQuestions] = useState<Question[]>(mockQuestions.slice(0, 50));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  
  // Timer State (5 hours = 18000 seconds) - NO PAUSING
  const [timeLeft, setTimeLeft] = useState(18000); 

  // UI State
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (viewState === "exam" && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [viewState, timeLeft]);

  // Fullscreen listener to keep state in sync if user presses ESC
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => console.log(err));
    } else {
      document.exitFullscreen().catch(err => console.log(err));
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSelect = (optionIndex: number) => {
    setAnswers(prev => ({ ...prev, [currentIndex]: optionIndex }));
  };

  const toggleFlag = () => {
    setFlagged(prev => ({ ...prev, [currentIndex]: !prev[currentIndex] }));
  };

  const nextQuestion = () => {
    if (currentIndex < examQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setViewState("review");
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const submitExam = () => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setViewState("results");
  };

  const calculateScore = () => {
    let correct = 0;
    examQuestions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) correct++;
    });
    return Math.round((correct / examQuestions.length) * 100);
  };

  const jumpToQuestion = (index: number) => {
    setCurrentIndex(index);
  };

  // --- LUXURY INTRO SCREEN ---
  if (viewState === "intro") {
    return (
      <div className="space-y-6 animate-in fade-in duration-700 pt-2">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-4">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-[12px] bg-rose-500/10 flex items-center justify-center">
              <Clock className="w-5 h-5 text-rose-500" strokeWidth={1} />
            </div>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight">Exam Simulation</h1>
              <p className="text-muted-foreground text-sm">Experience the rigid, high-stakes testing environment.</p>
            </div>
          </div>
        </div>

        <div className="glass rounded-[24px] p-8 md:p-12 border border-white/5 relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/5 blur-[80px] rounded-full pointer-events-none" />
          
          <ShieldCheck className="w-16 h-16 text-rose-500 mb-6" />
          <h2 className="text-3xl font-bold mb-4">Pearson VUE Interface Simulation</h2>
          <p className="text-muted-foreground max-w-2xl mb-8">
            To properly prepare you for test day, this simulation breaks out of our luxury aesthetic and mimics the exact stark, clinical layout of the real computer-based testing software used by BCSP.
          </p>

          <button 
            onClick={() => setViewState("rules")}
            className="bg-rose-500 text-white hover:bg-rose-600 px-8 py-4 rounded-[16px] text-lg font-bold transition-all shadow-lg shadow-rose-500/20"
          >
            Enter Testing Environment
          </button>
        </div>
      </div>
    );
  }

  // --- LUXURY RESULTS SCREEN ---
  if (viewState === "results") {
    const score = calculateScore();
    const isPassing = score >= 75;
    
    return (
      <div className="space-y-6 animate-in fade-in duration-700 pt-2 pb-24">
        <div className="glass rounded-[24px] p-8 md:p-16 border border-white/5 relative overflow-hidden text-center flex flex-col items-center">
          <div className={`absolute inset-0 opacity-10 bg-gradient-to-br ${isPassing ? 'from-emerald-500' : 'from-rose-500'} to-transparent`} />
          
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mb-6 border-4 ${isPassing ? 'border-emerald-500 text-emerald-500' : 'border-rose-500 text-rose-500'}`}>
            <span className="text-4xl font-extrabold">{score}%</span>
          </div>
          
          <h2 className="text-3xl font-bold mb-4">
            {isPassing ? "Preliminary Pass" : "Did Not Pass"}
          </h2>
          <p className="text-muted-foreground max-w-xl mb-8">
            {isPassing 
              ? "Congratulations! Based on this simulation, you have demonstrated sufficient knowledge to pass the examination. Keep reviewing your weaker areas."
              : "You did not meet the passing threshold. Review your results and focus your studies on the domains where you missed the most questions."}
          </p>

          <button 
            onClick={() => window.location.reload()}
            className="bg-white/10 hover:bg-white/20 text-white px-8 py-3 rounded-[16px] font-semibold transition-all border border-white/10"
          >
            Return to Dashboard
          </button>
        </div>

        {/* Immediate Analysis */}
        <div className="mt-16 space-y-6">
          <h3 className="text-2xl font-bold tracking-tight px-2">Detailed Exam Analysis</h3>
          <div className="grid gap-6">
            {examQuestions.map((q, idx) => {
              const userAnswer = answers[idx];
              const isCorrect = userAnswer === q.correctAnswer;
              const isOmitted = userAnswer === undefined;
              
              return (
                <div key={idx} className={`glass p-6 md:p-8 rounded-[24px] border relative overflow-hidden ${isCorrect ? 'border-emerald-500/20' : 'border-rose-500/20'}`}>
                  <div className={`absolute top-0 left-0 w-1 h-full ${isCorrect ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-bold text-lg text-white">Question {idx + 1} <span className="text-muted-foreground text-sm font-normal ml-2">{q.domain}</span></h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${isCorrect ? 'bg-emerald-500/10 text-emerald-500' : isOmitted ? 'bg-gray-500/10 text-gray-400' : 'bg-rose-500/10 text-rose-500'}`}>
                      {isCorrect ? "Correct" : isOmitted ? "Omitted" : "Incorrect"}
                    </span>
                  </div>
                  <p className="text-gray-300 mb-6 text-lg">{q.text}</p>
                  
                  <div className="space-y-3 mb-6">
                    {q.options.map((opt, oIdx) => {
                      const isUserChoice = userAnswer === oIdx;
                      const isActualCorrect = q.correctAnswer === oIdx;
                      
                      let optionClass = "border-white/5 text-gray-400";
                      if (isActualCorrect) optionClass = "border-emerald-500/30 bg-emerald-500/10 text-emerald-400 font-medium";
                      else if (isUserChoice && !isCorrect) optionClass = "border-rose-500/30 bg-rose-500/10 text-rose-400 font-medium line-through";
                      
                      return (
                        <div key={oIdx} className={`p-4 rounded-xl border flex items-start gap-3 ${optionClass}`}>
                          <div className={`w-5 h-5 rounded-full border flex-shrink-0 mt-0.5 ${isActualCorrect ? 'border-emerald-500 bg-emerald-500/20' : isUserChoice ? 'border-rose-500 bg-rose-500/20' : 'border-white/20'}`} />
                          <span>{opt}</span>
                        </div>
                      );
                    })}
                  </div>
                  
                  <div className="bg-black/20 p-5 rounded-xl border border-white/5">
                    <p className="text-sm text-gray-400 leading-relaxed"><strong className="text-white">Explanation:</strong> {q.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // --- REAL-TIME PEARSON VUE SIMULATION ---
  // ==========================================

  return (
    <div className="fixed inset-0 z-[100] bg-[#F4F5F7] text-[#333333] font-sans flex flex-col h-screen overflow-hidden">
      {/* PEARSON VUE HEADER */}
      <header className="bg-[#2D3E50] text-white flex justify-between items-center px-6 py-3 shadow-md shrink-0">
        <div className="flex flex-col">
          <span className="font-bold text-lg tracking-wide">John Doe</span>
          <span className="text-sm text-gray-300">BCSP Associate Safety Professional (ASP)</span>
        </div>
        
        <div className="flex items-center gap-6">
          <button 
            onClick={toggleFullscreen}
            className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded transition-colors text-gray-300 hover:text-white"
          >
            {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
            <span className="text-sm font-medium hidden md:inline">{isFullscreen ? 'Exit Full Screen' : 'Full Screen'}</span>
          </button>

          {viewState === "exam" && (
            <>
              <button 
                onClick={() => setIsCalculatorOpen(true)}
                className="flex items-center gap-2 hover:bg-white/10 px-3 py-1.5 rounded transition-colors text-gray-300 hover:text-white"
              >
                <Calculator className="w-5 h-5" />
                <span className="text-sm font-medium">Calculator</span>
              </button>
              <div className="flex items-center gap-4 bg-black/20 px-4 py-2 rounded">
                <div className="flex items-center gap-2 font-mono text-xl tracking-wider font-bold">
                  <Clock className="w-5 h-5 text-gray-300" />
                  {formatTime(timeLeft)}
                </div>
              </div>
            </>
          )}
        </div>
      </header>

      {/* DRAGGABLE CALCULATOR MODAL */}
      {isCalculatorOpen && (
        <CalculatorModal onClose={() => setIsCalculatorOpen(false)} />
      )}

      {/* MAIN LAYOUT (Sidebar on right for Exam View) */}
      <div className="flex-1 overflow-hidden flex relative">
        {/* PEARSON VUE CONTENT AREA */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 flex flex-col relative">
          {viewState === "rules" && (
            <div className="max-w-4xl mx-auto bg-white p-10 border border-gray-300 shadow-sm w-full">
              <h2 className="text-2xl font-bold mb-6 text-[#1A2B3C] border-b pb-4">Non-Disclosure Agreement and General Terms of Use</h2>
              
              <div className="prose prose-sm text-gray-700 space-y-4 mb-8">
                <p className="font-semibold">By taking this examination, you agree to the following terms:</p>
                <p>
                  1. This exam is highly confidential. The examination questions and answers are the exclusive and confidential property of BCSP.
                </p>
                <p>
                  2. You may not disclose, publish, reproduce, or transmit this exam, in whole or in part, in any form or by any means, verbal or written, electronic or mechanical, for any purpose, without the prior express written permission of BCSP.
                </p>
                <p>
                  3. The time allotted for this exam is 5 hours (300 minutes). The timer will begin in the top right corner as soon as you click "Begin Exam" and **cannot be paused**.
                </p>
                <p>
                  4. The questions panel is permanently pinned to the right side of the screen for easy navigation.
                </p>
              </div>

              <div className="bg-[#FFF8E1] border-l-4 border-[#FFC107] p-4 mb-8 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-[#FF9800] shrink-0 mt-0.5" />
                <p className="text-sm text-[#5D4037]">
                  Clicking "Begin Exam" confirms your acceptance of these terms and will immediately start your timer.
                </p>
              </div>

              <div className="flex justify-end">
                <button 
                  onClick={() => {
                    setViewState("exam");
                    if (!isFullscreen) toggleFullscreen(); 
                  }}
                  className="bg-[#2D3E50] hover:bg-[#1A2B3C] text-white px-8 py-3 font-semibold transition-colors"
                >
                  Begin Exam
                </button>
              </div>
            </div>
          )}

          {viewState === "exam" && (
            <div className="flex-1 flex flex-col items-center">
              <div className="w-full max-w-4xl flex justify-between items-center mb-8 border-b pb-4 border-gray-200">
                <span className="text-xl font-bold text-[#1A2B3C]">Question {currentIndex + 1} of {examQuestions.length}</span>
                
                <label className="flex items-center gap-2 cursor-pointer hover:bg-gray-100 px-3 py-1.5 rounded transition-colors">
                  <input 
                    type="checkbox" 
                    checked={!!flagged[currentIndex]}
                    onChange={toggleFlag}
                    className="w-4 h-4 text-[#2D3E50] border-gray-300 rounded focus:ring-[#2D3E50]"
                  />
                  <span className="font-medium text-gray-700 flex items-center gap-2">
                    <Flag className={`w-4 h-4 ${flagged[currentIndex] ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                    Flag for Review
                  </span>
                </label>
              </div>

              {/* Perfectly centered question block */}
              <div className="w-full max-w-4xl space-y-10 mt-4 mx-auto">
                <p className="text-xl leading-relaxed text-[#1A2B3C]">
                  {examQuestions[currentIndex].text}
                </p>

                <div className="space-y-4">
                  {examQuestions[currentIndex].options.map((option, idx) => (
                    <label 
                      key={idx} 
                      className={`flex items-start gap-4 p-5 border rounded cursor-pointer transition-colors ${
                        answers[currentIndex] === idx ? "bg-[#E3F2FD] border-[#90CAF9] shadow-sm" : "border-gray-300 hover:bg-gray-50 bg-white"
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={`question-${currentIndex}`}
                        checked={answers[currentIndex] === idx}
                        onChange={() => handleSelect(idx)}
                        className="mt-1 w-4 h-4 text-[#2D3E50] focus:ring-[#2D3E50]"
                      />
                      <span className="text-gray-800 leading-snug">{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {viewState === "review" && (
            <div className="flex-1 flex flex-col max-w-5xl mx-auto w-full">
              <h2 className="text-2xl font-bold mb-6 text-[#1A2B3C] border-b pb-4">Item Review Screen</h2>
              <p className="mb-6 text-gray-700">
                Review your progress. Click on any question row to return to that question. Ensure all questions are answered before selecting "End Exam".
              </p>

              <div className="bg-white border border-gray-300 shadow-sm flex-1 overflow-auto max-h-[60vh]">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-[#F4F5F7] sticky top-0 border-b border-gray-300 z-10">
                    <tr>
                      <th className="py-3 px-6 font-semibold text-gray-700">Question #</th>
                      <th className="py-3 px-6 font-semibold text-gray-700">Status</th>
                      <th className="py-3 px-6 font-semibold text-gray-700 text-center">Flagged</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examQuestions.map((_, idx) => (
                      <tr 
                        key={idx} 
                        onClick={() => {
                          setCurrentIndex(idx);
                          setViewState("exam");
                        }}
                        className="border-b border-gray-100 hover:bg-[#E3F2FD] cursor-pointer transition-colors"
                      >
                        <td className="py-3 px-6 font-medium text-[#2D3E50]">Question {idx + 1}</td>
                        <td className="py-3 px-6">
                          {answers[idx] !== undefined ? (
                            <span className="text-green-700 font-medium">Answered</span>
                          ) : (
                            <span className="text-red-600 font-medium">Incomplete</span>
                          )}
                        </td>
                        <td className="py-3 px-6 text-center">
                          {flagged[idx] && <Flag className="w-4 h-4 fill-red-500 text-red-500 mx-auto" />}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>

        {/* SIDEBAR NAVIGATOR (Permanently visible during exam) */}
        {viewState === "exam" && (
          <aside className="w-72 bg-white border-l border-gray-300 shadow-[-4px_0_15px_rgba(0,0,0,0.03)] flex flex-col shrink-0">
            <div className="p-4 border-b border-gray-200 bg-[#F4F5F7]">
              <h3 className="text-sm font-bold text-[#1A2B3C] uppercase tracking-wider">Exam Navigator</h3>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="grid grid-cols-4 gap-2">
                {examQuestions.map((_, idx) => {
                  const isAnswered = answers[idx] !== undefined;
                  const isFlagged = flagged[idx];
                  const isCurrent = currentIndex === idx;

                  let boxClass = "bg-gray-100 border-gray-300 text-gray-600 hover:bg-gray-200"; 
                  if (isCurrent) boxClass = "bg-[#2D3E50] border-[#1A2B3C] text-white"; 
                  else if (isAnswered) boxClass = "bg-[#E8F5E9] border-[#A5D6A7] text-[#2E7D32] hover:bg-[#C8E6C9]"; 

                  return (
                    <button
                      key={idx}
                      onClick={() => jumpToQuestion(idx)}
                      className={`relative aspect-square flex items-center justify-center font-bold border rounded transition-colors text-sm ${boxClass}`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <Flag className="w-3.5 h-3.5 fill-red-500 text-red-500 absolute -top-1.5 -right-1.5 drop-shadow-sm" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>
        )}
      </div>

      {/* PEARSON VUE FOOTER */}
      <footer className="bg-gray-200 border-t border-gray-300 p-4 flex justify-between items-center shrink-0 relative z-20">
        <div className="flex items-center text-sm font-semibold text-gray-600">
          {/* We removed the Navigator button since the grid is always visible */}
          {viewState === "exam" && (
            <span>Use the right panel to jump between questions.</span>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          {viewState === "review" && (
            <button 
              onClick={submitExam}
              className="bg-red-600 hover:bg-red-700 text-white px-8 py-2.5 font-bold transition-colors shadow"
            >
              Submit Exam
            </button>
          )}

          {viewState === "exam" && (
            <>
              <button 
                onClick={prevQuestion}
                disabled={currentIndex === 0}
                className="bg-white border border-gray-400 text-gray-700 disabled:opacity-50 hover:bg-gray-50 px-6 py-2.5 font-semibold flex items-center gap-2 transition-colors shadow-sm"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              {currentIndex === examQuestions.length - 1 ? (
                <button 
                  onClick={nextQuestion}
                  className="bg-[#2D3E50] hover:bg-[#1A2B3C] text-white px-6 py-2.5 font-semibold flex items-center gap-2 transition-colors shadow-sm"
                >
                  Review & Submit <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  onClick={nextQuestion}
                  className="bg-[#2D3E50] hover:bg-[#1A2B3C] text-white px-6 py-2.5 font-semibold flex items-center gap-2 transition-colors shadow-sm"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
