"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ShieldAlert, BookOpen, Target, BarChart2, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";


export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      {/* Animated Navbar */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled ? "py-4 bg-background shadow-sm border-b border-border/50" : "py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <img src="/images/logo.png" alt="BCSP Logo" className="h-10 w-auto object-contain dark:invert" />
          </Link>
          


          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-medium hover:text-primary transition-colors hidden sm:block">
              Sign In
            </Link>
            <Link href="/login">
              <button className="bg-foreground text-background hover:bg-foreground/90 px-6 py-2.5 rounded-full text-sm font-medium transition-transform hover:scale-105 active:scale-95 shadow-lg">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden flex flex-col items-center text-center">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[1.1] mb-6">
            Conquer the <span className="text-primary bg-clip-text">ASP & CSP</span> Exams.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
            The most advanced preparation platform featuring adaptive spaced repetition, full-length timed simulations, and AI-driven performance analytics.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login">
              <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-[20px] text-lg font-semibold transition-all hover:shadow-xl hover:-translate-y-1 flex items-center gap-2 group">
                Start Practicing Now
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </Link>
            <button className="bg-muted text-foreground hover:bg-muted/80 px-8 py-4 rounded-[20px] text-lg font-semibold transition-all">
              View Curriculum
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6 md:px-12 bg-white rounded-t-[50px] relative z-10 border-t border-border/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Top-Notch Features</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Everything you need to pass on your first attempt, engineered into one beautiful platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Adaptive Practice",
                desc: "Our algorithm targets your weakest areas using spaced repetition, ensuring you spend time where it matters most.",
                icon: Target,
                color: "text-red-500",
                bg: "bg-red-50"
              },
              {
                title: "Learning Mode",
                desc: "Study domain by domain with instant feedback, detailed explanations, and rich media references.",
                icon: BookOpen,
                color: "text-primary",
                bg: "bg-primary/10"
              },
              {
                title: "Deep Analytics",
                desc: "Visualize your readiness score, track accuracy by topic, and download comprehensive PDF performance reports.",
                icon: BarChart2,
                color: "text-orange-500",
                bg: "bg-orange-50"
              }
            ].map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-background p-8 rounded-[30px] border border-border shadow-sm hover:shadow-xl transition-all duration-300 group"
                >
                  <div className={`w-16 h-16 rounded-[20px] ${feature.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-8 h-8 ${feature.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
      
      {/* Footer minimal */}
      <footer className="bg-foreground text-background py-12 px-6 md:px-12 rounded-t-[50px] -mt-10 relative z-20">
        <div className="max-w-7xl mx-auto flex flex-col items-center justify-center gap-6 text-center">
          <p className="text-sm text-background/60">© 2026 BCSP Prep Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
