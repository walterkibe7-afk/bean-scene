import React, { useState, useEffect, useRef } from "react";
import { 
  Play, 
  Pause, 
  Square, 
  MapPin, 
  Zap, 
  Clock, 
  Timer,
  ChevronRight,
  TrendingUp,
  History
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useFitness } from "@/context/FitnessContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { toast } from "sonner";

const ActivityTracking: React.FC = () => {
  const { addActivity } = useFitness();
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [time, setTime] = useState(0);
  const [distance, setDistance] = useState(0);
  const [calories, setCalories] = useState(0);
  const [type, setType] = useState<"walking" | "running" | "cycling">("running");
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && !isPaused) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 1);
        
        // Mock distance and calories
        setDistance((prev) => {
          const increment = type === "running" ? 0.002 : type === "cycling" ? 0.005 : 0.001;
          return parseFloat((prev + increment).toFixed(3));
        });
        
        setCalories((prev) => {
          const increment = type === "running" ? 0.15 : type === "cycling" ? 0.2 : 0.08;
          return Math.floor(prev + increment);
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isPaused, type]);

  const formatTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hrs.toString().padStart(2, "0")}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStart = () => {
    setIsActive(true);
    setIsPaused(false);
    toast.info(`Started ${type} tracking`);
  };

  const handlePause = () => {
    setIsPaused(!isPaused);
    toast.info(isPaused ? "Resumed tracking" : "Paused tracking");
  };

  const handleStop = () => {
    addActivity({
      type,
      duration: time,
      distance,
      calories
    });
    
    setIsActive(false);
    setIsPaused(false);
    setTime(0);
    setDistance(0);
    setCalories(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Track Activity</h1>
          <p className="text-slate-500 dark:text-slate-400">Record your movements and stay on track with your goals.</p>
        </div>

        {!isActive ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {[
              { id: "walking", label: "Walking", icon: MapPin, color: "bg-green-500" },
              { id: "running", label: "Running", icon: Zap, color: "bg-orange-500" },
              { id: "cycling", label: "Cycling", icon: TrendingUp, color: "bg-blue-500" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setType(item.id as any)}
                className={`p-8 rounded-3xl border-2 transition-all duration-300 text-left relative overflow-hidden group ${
                  type === item.id 
                    ? "border-blue-600 bg-white dark:bg-slate-900 shadow-xl shadow-blue-500/10 scale-105" 
                    : "border-slate-100 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-900"
                }`}
              >
                <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform`}>
                  <item.icon size={28} />
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">{item.label}</div>
                <div className="text-slate-500 text-sm mt-1">Ready to go?</div>
                {type === item.id && (
                  <motion.div 
                    layoutId="active-indicator"
                    className="absolute top-4 right-4"
                  >
                    <div className="w-3 h-3 bg-blue-600 rounded-full animate-pulse" />
                  </motion.div>
                )}
              </button>
            ))}
          </div>
        ) : null}

        <AnimatePresence mode="wait">
          {isActive ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative"
            >
              <Card className="border-none shadow-2xl rounded-[40px] overflow-hidden bg-white dark:bg-slate-900 mb-8">
                <CardContent className="p-0">
                  <div className="bg-blue-600 p-12 text-center text-white relative overflow-hidden">
                    {/* Animated background patterns */}
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                      <div className="absolute top-10 left-10 w-40 h-40 border-8 border-white rounded-full" />
                      <div className="absolute bottom-10 right-10 w-64 h-64 border-8 border-white rounded-full" />
                    </div>

                    <div className="relative z-10">
                      <div className="text-sm font-bold uppercase tracking-[0.2em] mb-4 text-blue-100">Currently {type}</div>
                      <div className="text-7xl md:text-8xl font-black mb-4 tabular-nums tracking-tighter">
                        {formatTime(time)}
                      </div>
                      <div className="flex justify-center gap-12 mt-8">
                        <div className="text-center">
                          <div className="text-4xl font-bold tabular-nums">{distance.toFixed(2)}</div>
                          <div className="text-xs font-bold uppercase tracking-widest text-blue-100 mt-1">Kilometers</div>
                        </div>
                        <div className="text-center border-l border-white/20 pl-12">
                          <div className="text-4xl font-bold tabular-nums">{calories}</div>
                          <div className="text-xs font-bold uppercase tracking-widest text-blue-100 mt-1">Calories</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-12 flex items-center justify-center gap-8">
                    <Button 
                      onClick={handlePause}
                      size="lg" 
                      className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200"
                    >
                      {isPaused ? <Play size={32} fill="currentColor" /> : <Pause size={32} fill="currentColor" />}
                    </Button>
                    
                    <Button 
                      onClick={handleStop}
                      size="lg" 
                      className="w-28 h-28 rounded-full bg-red-500 hover:bg-red-600 text-white shadow-xl shadow-red-500/30 group"
                    >
                      <Square size={40} fill="currentColor" className="group-hover:scale-110 transition-transform" />
                    </Button>

                    <Button 
                      size="lg" 
                      className="w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-slate-200"
                    >
                      <MapPin size={32} />
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Intensity indicator */}
              <div className="grid grid-cols-2 gap-6">
                <Card className="border-none shadow-md rounded-3xl p-6 bg-white dark:bg-slate-900">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-orange-100 text-orange-600 rounded-lg flex items-center justify-center">
                      <Zap size={18} />
                    </div>
                    <span className="font-bold">Avg. Pace</span>
                  </div>
                  <div className="text-2xl font-black">5'24" <span className="text-sm font-medium text-slate-400">/km</span></div>
                </Card>
                <Card className="border-none shadow-md rounded-3xl p-6 bg-white dark:bg-slate-900">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                      <Clock size={18} />
                    </div>
                    <span className="font-bold">Elevation</span>
                  </div>
                  <div className="text-2xl font-black">124 <span className="text-sm font-medium text-slate-400">m</span></div>
                </Card>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <div className="mb-10 p-20 bg-white/50 dark:bg-slate-900/50 rounded-[40px] border-2 border-dashed border-slate-200 dark:border-slate-800">
                <div className="w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white mx-auto mb-6 shadow-2xl shadow-blue-500/40">
                  <Play size={40} className="ml-2" fill="currentColor" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Ready to start?</h2>
                <p className="text-slate-500 mb-8">Select an activity and press the button to begin tracking.</p>
                <Button 
                  onClick={handleStart}
                  size="lg" 
                  className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-12 py-8 text-xl font-bold shadow-xl shadow-blue-500/20"
                >
                  Start Activity
                </Button>
              </div>

              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <History size={20} className="text-slate-400" />
                  Recent History
                </h3>
                <Button variant="ghost" className="text-blue-600 font-bold">View All</Button>
              </div>
              
              <div className="space-y-4">
                {[
                  { type: "Morning Run", date: "Today, 8:30 AM", dist: "5.2 km", cal: "450 kcal" },
                  { type: "Evening Walk", date: "Yesterday, 6:45 PM", dist: "3.1 km", cal: "210 kcal" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-6 bg-white dark:bg-slate-900 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-slate-100 dark:bg-slate-800 rounded-xl flex items-center justify-center">
                        <Timer size={20} className="text-slate-600" />
                      </div>
                      <div className="text-left">
                        <div className="font-bold">{item.type}</div>
                        <div className="text-xs text-slate-500">{item.date}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="font-bold">{item.dist}</div>
                        <div className="text-xs text-slate-400 font-medium">Distance</div>
                      </div>
                      <ChevronRight size={20} className="text-slate-300" />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ActivityTracking;