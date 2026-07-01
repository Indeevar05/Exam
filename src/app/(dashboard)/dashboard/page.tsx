"use client";

import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Target, Clock, BarChart2, Bookmark, ShieldCheck, ArrowRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const features = [
  {
    id: "learning",
    title: "Learning Mode",
    description: "The primary study engine. Master topics sequentially with immediate, detailed feedback.",
    icon: BookOpen,
    href: "/learning",
    gridClass: "col-span-1 md:col-span-4 md:row-span-2",
    cardClass: "flex flex-col justify-between p-8 md:p-10 min-h-[300px]",
    titleClass: "text-4xl",
    descClass: "text-lg mt-4 max-w-xl",
  },
  {
    id: "practice",
    title: "Adaptive Practice",
    description: "Spaced repetition targets your weakest areas automatically.",
    icon: Target,
    href: "/practice",
    gridClass: "col-span-1 md:col-span-2",
    cardClass: "p-8 flex flex-col",
    titleClass: "text-xl",
    descClass: "text-sm mt-2",
  },
  {
    id: "exam",
    title: "Exam Simulation",
    description: "Full-length timed ASP & CSP exams.",
    icon: Clock,
    href: "/exams",
    gridClass: "col-span-1 md:col-span-2",
    cardClass: "p-8 flex flex-col",
    titleClass: "text-xl",
    descClass: "text-sm mt-2",
  },
  {
    id: "analytics",
    title: "Analytics",
    description: "Track accuracy, heatmaps, and readiness.",
    icon: BarChart2,
    href: "/analytics",
    gridClass: "col-span-1 md:col-span-2",
    cardClass: "p-8 flex flex-col",
    titleClass: "text-xl",
    descClass: "text-sm mt-2",
  },
  {
    id: "bookmarks",
    title: "Bookmarks",
    description: "Revisit your saved tricky questions.",
    icon: Bookmark,
    href: "/bookmarks",
    gridClass: "col-span-1 md:col-span-2",
    cardClass: "p-8 flex flex-col",
    titleClass: "text-xl",
    descClass: "text-sm mt-2",
  },
  {
    id: "bank",
    title: "Question Bank",
    description: "Curated from established materials.",
    icon: ShieldCheck,
    href: "/bank",
    gridClass: "col-span-1 md:col-span-2",
    cardClass: "p-8 flex flex-col",
    titleClass: "text-xl",
    descClass: "text-sm mt-2",
  }
];

const easeLuxury = [0.16, 1, 0.3, 1];

const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1, 
    y: 0,
    transition: {
      duration: 1.2,
      ease: easeLuxury,
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1, ease: easeLuxury }
  }
};

const contentVariants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: easeLuxury } }
};

export default function DashboardPage() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  return (
    <div className="space-y-12 relative min-h-screen pt-4">
      {/* Interactive Ambient Glows */}
      <div className="absolute top-10 left-[10%] w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10 pointer-events-none" />
      <div className="absolute bottom-10 right-[10%] w-[500px] h-[500px] bg-white/[0.02] blur-[100px] rounded-full -z-10 pointer-events-none" />

      <AnimatePresence mode="wait">
        <motion.div
          key="dashboard-content"
          variants={pageVariants}
          initial="hidden"
          animate="show"
        >
          {/* Header */}
          <motion.div 
            variants={contentVariants}
            className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12"
          >
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-3 text-white">
                Built for Excellence.
              </h1>
              <p className="text-muted-foreground text-lg tracking-wide">
                Select a mode to begin your premium preparation journey.
              </p>
            </div>
            <button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 rounded-[30px] font-medium transition-all shadow-lg flex items-center gap-3 group">
              Resume Practice 
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Asymmetrical Grid */}
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
            {features.map((feature) => {
              const Icon = feature.icon;
              const isHovered = hoveredCard === feature.id;

              return (
                <Link href={feature.href || "#"} key={feature.id} className={feature.gridClass}>
                  <motion.div 
                    variants={cardVariants}
                    whileHover={{ scale: 1.015 }}
                    onHoverStart={() => setHoveredCard(feature.id)}
                    onHoverEnd={() => setHoveredCard(null)}
                    transition={{ duration: 0.4, ease: easeLuxury }}
                    className={`glass rounded-[30px] overflow-hidden relative h-full cursor-pointer ${feature.cardClass}`}
                  >
                    {/* Sheen effect on hover */}
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.6, ease: easeLuxury }}
                      className="absolute inset-0 bg-gradient-to-br from-white/[0.08] to-transparent pointer-events-none"
                    />

                    <motion.div 
                      className="relative z-10 flex flex-col h-full"
                      initial="hidden"
                      animate="show"
                      variants={{
                        show: { transition: { staggerChildren: 0.05 } }
                      }}
                    >
                      <motion.div variants={contentVariants}>
                        <Icon className="w-10 h-10 mb-6 text-foreground/80" strokeWidth={1} />
                      </motion.div>
                      
                      <div className="mt-auto">
                        <motion.h3 variants={contentVariants} className={`font-semibold tracking-tight text-white ${feature.titleClass}`}>
                          {feature.title}
                        </motion.h3>
                        <motion.p variants={contentVariants} className={`text-muted-foreground leading-relaxed ${feature.descClass}`}>
                          {feature.description}
                        </motion.p>
                      </div>
                    </motion.div>
                  </motion.div>
                </Link>
              );
            })}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
