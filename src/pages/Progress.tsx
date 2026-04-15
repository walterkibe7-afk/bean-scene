import React from "react";
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from "recharts";
import { 
  TrendingUp, 
  Target, 
  Award, 
  Calendar,
  ChevronRight,
  ChevronLeft,
  Filter
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const weightData = [
  { date: "Jan", weight: 80 },
  { date: "Feb", weight: 79.2 },
  { date: "Mar", weight: 78.5 },
  { date: "Apr", weight: 78.8 },
  { date: "May", weight: 77.5 },
  { date: "Jun", weight: 76.8 },
  { date: "Jul", weight: 76.2 },
  { date: "Aug", weight: 75.0 },
];

const consistencyData = [
  { day: "1", val: 80 }, { day: "2", val: 100 }, { day: "3", val: 60 }, { day: "4", val: 90 },
  { day: "5", val: 40 }, { day: "6", val: 0 }, { day: "7", val: 100 }, { day: "8", val: 80 },
  { day: "9", val: 100 }, { day: "10", val: 90 }, { day: "11", val: 100 }, { day: "12", val: 70 },
  { day: "13", val: 80 }, { day: "14", val: 100 }, { day: "15", val: 100 }, { day: "16", val: 60 },
  { day: "17", val: 40 }, { day: "18", val: 80 }, { day: "19", val: 100 }, { day: "20", val: 90 },
  { day: "21", val: 100 }, { day: "22", val: 100 }, { day: "23", val: 70 }, { day: "24", val: 80 },
];

const Progress: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Detailed Progress</h1>
            <p className="text-slate-500 dark:text-slate-400">Deep dive into your fitness transformation and consistency.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl gap-2 border-slate-200">
              <Calendar size={18} />
              Last 6 Months
            </Button>
            <Button variant="outline" className="rounded-xl gap-2 border-slate-200">
              <Filter size={18} />
              Filter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Weight Trend Chart */}
          <Card className="lg:col-span-2 border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <TrendingUp size={20} />
                </div>
                Weight Journey (kg)
              </CardTitle>
              <div className="text-right">
                <div className="text-2xl font-black text-slate-900 dark:text-white">75.0</div>
                <div className="text-xs font-bold text-green-500">-5.0 kg total</div>
              </div>
            </CardHeader>
            <CardContent className="p-8">
              <div className="h-[350px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weightData}>
                    <defs>
                      <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                    <XAxis 
                      dataKey="date" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12 }} 
                    />
                    <YAxis 
                      domain={['dataMin - 2', 'dataMax + 2']}
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: "#94a3b8", fontSize: 12 }} 
                    />
                    <Tooltip 
                      contentStyle={{ 
                        borderRadius: "16px", 
                        border: "none", 
                        boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)",
                        backgroundColor: "rgba(255, 255, 255, 0.95)"
                      }} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="weight" 
                      stroke="#2563eb" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorWeight)" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-8">
            {/* Goals Status */}
            <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
              <CardHeader>
                <CardTitle className="text-xl font-bold flex items-center gap-3">
                  <div className="w-10 h-10 bg-orange-100 text-orange-600 rounded-xl flex items-center justify-center">
                    <Target size={20} />
                  </div>
                  Target Goals
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {[
                  { label: "Lose Weight", target: "72 kg", current: "75 kg", progress: 65, color: "bg-blue-600" },
                  { label: "Steps Daily", target: "10k", current: "8.4k", progress: 84, color: "bg-green-500" },
                  { label: "Strength", target: "5/week", current: "3/week", progress: 60, color: "bg-red-500" },
                ].map((goal, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-bold">{goal.label}</span>
                      <span className="text-slate-400">{goal.current} / {goal.target}</span>
                    </div>
                    <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${goal.color} rounded-full transition-all duration-1000`} 
                        style={{ width: `${goal.progress}%` }} 
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Achievements */}
            <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-blue-600 text-white">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-6">
                  <Award size={32} />
                </div>
                <h3 className="text-2xl font-black mb-2">Fitness King</h3>
                <p className="text-blue-100 text-sm mb-6">You've reached a 14-day streak of meeting your step goals! Keep it up.</p>
                <Button className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold rounded-xl">
                  View Badges
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Consistency Grid */}
        <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-bold">Activity Consistency</CardTitle>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                <div className="w-3 h-3 bg-slate-100 rounded-sm" /> Less
                <div className="w-3 h-3 bg-blue-300 rounded-sm" />
                <div className="w-3 h-3 bg-blue-500 rounded-sm" />
                <div className="w-3 h-3 bg-blue-700 rounded-sm" /> More
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-wrap gap-2">
              {consistencyData.map((d, i) => (
                <div 
                  key={i} 
                  className={`w-8 h-8 md:w-10 md:h-10 rounded-lg transition-all hover:scale-110 cursor-help ${
                    d.val === 0 ? 'bg-slate-100 dark:bg-slate-800' :
                    d.val < 50 ? 'bg-blue-200' :
                    d.val < 80 ? 'bg-blue-400' :
                    d.val < 100 ? 'bg-blue-600' : 'bg-blue-800'
                  }`}
                  title={`Day ${d.day}: ${d.val}% consistency`}
                />
              ))}
            </div>
            <div className="mt-8 flex justify-center gap-8">
              <div className="text-center">
                <div className="text-3xl font-black text-slate-900 dark:text-white">82%</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Avg Consistency</div>
              </div>
              <div className="text-center border-l border-slate-100 dark:border-slate-800 pl-8">
                <div className="text-3xl font-black text-slate-900 dark:text-white">14</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Current Streak</div>
              </div>
              <div className="text-center border-l border-slate-100 dark:border-slate-800 pl-8">
                <div className="text-3xl font-black text-slate-900 dark:text-white">28</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Best Streak</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Progress;