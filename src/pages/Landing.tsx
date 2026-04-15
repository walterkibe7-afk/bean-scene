import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  ArrowRight, 
  Activity, 
  Heart, 
  Flame, 
  Footprints,
  Zap,
  CheckCircle2,
  User,
  Target,
  Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const Landing: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero animations
      gsap.from(".hero-title", {
        y: 60,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        delay: 0.2
      });

      gsap.from(".hero-subtitle", {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        delay: 0.4
      });

      gsap.from(".hero-cta", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)",
        delay: 0.6
      });

      // Stats counters animation
      const stats = gsap.utils.toArray(".stat-item");
      stats.forEach((stat: any) => {
        const target = stat.querySelector(".stat-number");
        const val = parseInt(target.innerText.replace(/,/g, ''));
        gsap.from(target, {
          innerText: 0,
          duration: 2,
          scrollTrigger: {
            trigger: stat,
            start: "top 80%",
          },
          snap: { innerText: 1 },
          onUpdate: function() {
            // Re-format with commas if needed
          },
          ease: "power1.inOut"
        });
      });

      // Feature reveals
      gsap.from(".feature-card", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 75%",
        }
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950" ref={heroRef}>
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/hero-banner-b22bf1a5-1776263622432.webp"
            className="w-full h-full object-cover brightness-50"
            alt="Fitness Hero"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-600/20 border border-blue-500/30 backdrop-blur-md mb-8"
          >
            <Zap size={16} className="text-blue-400" />
            <span className="text-sm font-medium text-blue-100 uppercase tracking-widest">Elevate Your Performance</span>
          </motion.div>
          
          <h1 className="hero-title text-5xl md:text-8xl font-black mb-6 tracking-tight leading-tight">
            TRACK YOUR <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-green-400">EVOLUTION</span>
          </h1>
          
          <p className="hero-subtitle text-xl md:text-2xl text-slate-200 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            The ultimate fitness companion that transforms your daily movement into actionable insights. Start your journey today.
          </p>
          
          <div className="hero-cta flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/signup">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-10 py-7 text-lg shadow-xl shadow-blue-600/20 group h-auto">
                Start Tracking
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            
            <motion.div
              initial={{ scale: 1 }}
              animate={{ 
                scale: [1, 1.05, 1],
                boxShadow: [
                  "0 0 0 0px rgba(59, 130, 246, 0)",
                  "0 0 0 10px rgba(59, 130, 246, 0.2)",
                  "0 0 0 0px rgba(59, 130, 246, 0)"
                ]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="rounded-full"
            >
              <Button 
                size="lg" 
                variant="outline" 
                className="text-white border-blue-400/50 hover:border-blue-400 hover:bg-blue-400/10 backdrop-blur-md rounded-full px-10 py-7 text-lg h-auto flex items-center gap-3 transition-all duration-300"
              >
                <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                  <Play size={16} fill="white" className="ml-0.5" />
                </div>
                Watch Demo
              </Button>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800" ref={statsRef}>
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Active Users", value: "50000", suffix: "+", icon: User, color: "text-blue-600" },
              { label: "Calories Burned", value: "1200000", suffix: "k", icon: Flame, color: "text-red-500" },
              { label: "Steps Logged", value: "45000000", suffix: "+", icon: Footprints, color: "text-green-500" },
              { label: "Avg Heart Rate", value: "72", suffix: " bpm", icon: Heart, color: "text-orange-500" },
            ].map((stat, i) => (
              <div key={i} className="stat-item text-center">
                <div className={`w-12 h-12 ${stat.color} bg-current/10 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-1">
                  <span className="stat-number">{stat.value}</span>{stat.suffix}
                </div>
                <div className="text-slate-500 dark:text-slate-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24" ref={featuresRef}>
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">Precision Tracking</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto">Everything you need to monitor your health and fitness performance in one place.</p>
        </div>

        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Real-time Metrics",
              desc: "Instant updates on your steps, distance, and calories burned with ultra-precise sensors.",
              icon: Activity,
              color: "bg-blue-500"
            },
            {
              title: "Adaptive Workouts",
              desc: "Personalized exercise plans that evolve with your progress and fitness level.",
              icon: Zap,
              color: "bg-green-500"
            },
            {
              title: "Health Insights",
              desc: "Comprehensive analytics that help you understand your sleep, heart rate, and overall health.",
              icon: Heart,
              color: "bg-red-500"
            }
          ].map((feature, i) => (
            <div key={i} className="feature-card group p-8 bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              <div className={`w-16 h-16 ${feature.color} rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg group-hover:rotate-6 transition-transform`}>
                <feature.icon size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{feature.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed mb-6">{feature.desc}</p>
              <ul className="space-y-3">
                {["Accurate Monitoring", "Cloud Sync", "Weekly Reports"].map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-slate-600 dark:text-slate-300 text-sm">
                    <CheckCircle2 size={16} className="text-green-500" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Social Proof Section */}
      <section className="py-24 bg-blue-600 relative overflow-hidden">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-96 h-96 bg-blue-800/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-black mb-8">Ready to transform?</h2>
          <p className="text-blue-100 text-xl mb-12 max-w-2xl mx-auto">Join over 50,000 users who have already started their journey with FitPulse.</p>
          <Link to="/signup">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50 rounded-full px-12 py-8 text-xl font-bold shadow-2xl h-auto">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-950 text-slate-400">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
              <Target size={18} />
            </div>
            <span className="text-white font-bold text-xl">FitPulse</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">About</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm">
            © 2025 FitPulse. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;