import React from "react";
import { 
  Footprints, 
  Flame, 
  Clock, 
  Heart,
  TrendingUp,
  ArrowUpRight,
  Plus
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { useFitness } from "@/context/FitnessContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const data = [
  { day: "Mon", steps: 6540, calories: 1850 },
  { day: "Tue", steps: 8210, calories: 2100 },
  { day: "Wed", steps: 7450, calories: 1950 },
  { day: "Thu", steps: 10200, calories: 2400 },
  { day: "Fri", steps: 9100, calories: 2200 },
  { day: "Sat", steps: 11500, calories: 2700 },
  { day: "Sun", steps: 5400, calories: 1600 },
];

const Dashboard: React.FC = () => {
  const { stats, activities } = useFitness();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Hello, Fitness Enthusiast!</h1>
            <p className="text-slate-500 dark:text-slate-400">Here's your summary for today, February 24, 2025.</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl py-6 px-6 shadow-lg shadow-blue-500/20 gap-2">
            <Plus size={20} />
            Add Workout
          </Button>
        </div>

        {/* Stats Grid */}
        <motion.div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 rounded-3xl">
              <CardContent className="p-6 relative">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Footprints size={24} />
                  </div>
                  <span className="flex items-center text-green-500 text-sm font-bold bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-full">
                    <ArrowUpRight size={14} className="mr-1" />
                    +12%
                  </span>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stats.steps.toLocaleString()}</div>
                <div className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Total Steps</div>
                <Progress value={(stats.steps / 10000) * 100} className="h-2 bg-slate-100 dark:bg-slate-800" />
                <div className="flex justify-between mt-2 text-xs text-slate-400">
                  <span>Goal: 10,000</span>
                  <span>{Math.round((stats.steps / 10000) * 100)}%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-red-100 dark:bg-red-900/30 text-red-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Flame size={24} />
                  </div>
                  <span className="flex items-center text-red-500 text-sm font-bold bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded-full">
                    <ArrowUpRight size={14} className="mr-1" />
                    +5%
                  </span>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stats.calories.toLocaleString()}</div>
                <div className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Calories Burned</div>
                <Progress value={(stats.calories / 2500) * 100} className="h-2 bg-slate-100 dark:bg-slate-800 [&>div]:bg-red-500" />
                <div className="flex justify-between mt-2 text-xs text-slate-400">
                  <span>Goal: 2,500</span>
                  <span>{Math.round((stats.calories / 2500) * 100)}%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Clock size={24} />
                  </div>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stats.activeMinutes}</div>
                <div className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Active Minutes</div>
                <Progress value={(stats.activeMinutes / 60) * 100} className="h-2 bg-slate-100 dark:bg-slate-800 [&>div]:bg-green-500" />
                <div className="flex justify-between mt-2 text-xs text-slate-400">
                  <span>Goal: 60 mins</span>
                  <span>{Math.round((stats.activeMinutes / 60) * 100)}%</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="border-none shadow-md overflow-hidden group hover:shadow-xl transition-all duration-300 rounded-3xl">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Heart size={24} />
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                    <span className="text-xs font-bold text-slate-400">LIVE</span>
                  </div>
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">{stats.heartRate}</div>
                <div className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider mb-4">Heart Rate (BPM)</div>
                <div className="h-10 w-full flex items-end gap-1 overflow-hidden">
                  {[40, 60, 45, 70, 55, 80, 65, 72, 60, 50, 65, 75, 85, 70].map((h, i) => (
                    <motion.div 
                      key={i} 
                      className="bg-red-400/30 w-full"
                      initial={{ height: 0 }}
                      animate={{ height: `${h}%` }}
                      transition={{ delay: i * 0.05, repeat: Infinity, duration: 1, repeatType: "reverse" }}
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Charts & Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Chart */}
          <Card className="lg:col-span-2 border-none shadow-md rounded-3xl overflow-hidden">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold">Activity Trends</CardTitle>
              <div className="flex gap-2">
                <button className="text-xs font-bold px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 rounded-full">Weekly</button>
                <button className="text-xs font-bold px-3 py-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">Monthly</button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="day" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12 }} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12 }} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: "16px", 
                        border: "none", 
                        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        backgroundColor: "rgba(255, 255, 255, 0.9)"
                      }} 
                    />
                    <Bar 
                      dataKey="steps" 
                      fill="#2563eb" 
                      radius={[6, 6, 0, 0]} 
                      barSize={32}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <Card className="border-none shadow-md rounded-3xl overflow-hidden">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Recent Activities</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {activities.map((activity) => (
                  <div key={activity.id} className="flex items-center gap-4 group">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      activity.type === 'running' ? 'bg-orange-100 text-orange-600' : 
                      activity.type === 'cycling' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                    }`}>
                      <TrendingUp size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-slate-900 dark:text-white capitalize">{activity.type}</div>
                      <div className="text-xs text-slate-500">{activity.date.toLocaleDateString()} • {Math.floor(activity.duration / 60)} mins</div>
                    </div>
                    <div className="text-right">
                      <div className="font-black text-slate-900 dark:text-white">+{activity.calories}</div>
                      <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Kcal</div>
                    </div>
                  </div>
                ))}
                {activities.length === 0 && (
                  <div className="text-center py-8">
                    <div className="text-slate-400 mb-2">No activities yet</div>
                    <Button variant="outline" size="sm" className="rounded-full">Start Now</Button>
                  </div>
                )}
                <Button variant="ghost" className="w-full text-blue-600 font-bold hover:bg-blue-50 py-6">
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;