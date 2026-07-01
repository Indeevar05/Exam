"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 0 && email) {
      setStep(1);
    } else if (step === 1 && password) {
      router.push("/dashboard");
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 50 : -50,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 50 : -50,
      opacity: 0
    })
  };

  return (
    <div className="flex min-h-screen w-full bg-background overflow-hidden">
      {/* Left Side: Premium Image Pane */}
      <div className="hidden lg:flex flex-1 relative bg-muted/30 items-center justify-center">
        <div className="absolute inset-0 w-full h-full">
          <Image
            src="/images/safety-login-cover.png"
            alt="BCSP Platform"
            fill
            className="object-cover opacity-90"
            priority
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
        </div>
      </div>

      {/* Right Side: Login Form */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-12 relative z-10">
        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="text-center">
            <Link href="/" className="inline-flex items-center justify-center mb-8">
              <img src="/images/logo.png" alt="BCSP Logo" className="h-12 w-auto object-contain dark:invert" />
            </Link>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
            <p className="text-sm text-muted-foreground mt-2">Sign in to your BCSP account</p>
          </div>

          <div className="relative min-h-[175px]">
            <AnimatePresence mode="wait" custom={1}>
              {step === 0 && (
                <motion.form 
                  key="step-email"
                  custom={1}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="space-y-5 absolute w-full"
                  onSubmit={handleNext}
                >
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-3 rounded-[15px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                      placeholder="Enter your email"
                    />
                  </div>

                  <button type="submit" className="w-full py-3 mt-4 bg-primary text-primary-foreground font-medium rounded-[15px] shadow-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group">
                    Continue
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.form>
              )}

              {step === 1 && (
                <motion.form 
                  key="step-password"
                  custom={1}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  className="space-y-5 absolute w-full"
                  onSubmit={handleNext}
                >
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-sm font-medium">Password</label>
                      <Link href="/forgot-password" className="text-xs text-primary font-medium hover:underline">Forgot password?</Link>
                    </div>
                    <input 
                      type="password" 
                      required
                      autoFocus
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full px-4 py-3 rounded-[15px] border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow"
                      placeholder="Enter your password"
                    />
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button 
                      type="button" 
                      onClick={() => setStep(0)}
                      className="p-3 bg-muted text-muted-foreground rounded-[15px] hover:bg-muted/80 transition-colors"
                    >
                      <ArrowLeft className="w-5 h-5" />
                    </button>
                    <button type="submit" className="flex-1 py-3 bg-primary text-primary-foreground font-medium rounded-[15px] shadow-sm hover:bg-primary/90 transition-all flex items-center justify-center gap-2 group">
                      Sign In
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-4">
            Don't have an account? <Link href="/signup" className="text-primary font-medium hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
