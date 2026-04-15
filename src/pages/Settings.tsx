import React from "react";
import { 
  Bell, 
  Smartphone, 
  Globe, 
  Moon, 
  Sun,
  Shield,
  HelpCircle,
  ChevronRight,
  Database,
  Eye
} from "lucide-react";
import { useFitness } from "@/context/FitnessContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const Settings: React.FC = () => {
  const { isDarkMode, toggleDarkMode, unit, setUnit } = useFitness();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">Settings</h1>
          <p className="text-slate-500 dark:text-slate-400">Customize your experience and manage app preferences.</p>
        </div>

        <div className="space-y-8">
          {/* Appearance */}
          <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                  <Moon size={20} />
                </div>
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label className="text-lg font-bold">Dark Mode</Label>
                  <p className="text-slate-500 text-sm">Switch between light and dark themes.</p>
                </div>
                <div className="flex items-center gap-3">
                  <Sun size={18} className={isDarkMode ? "text-slate-300" : "text-orange-500"} />
                  <Switch checked={isDarkMode} onCheckedChange={toggleDarkMode} />
                  <Moon size={18} className={isDarkMode ? "text-blue-400" : "text-slate-300"} />
                </div>
              </div>
              <Separator className="bg-slate-50 dark:bg-slate-800" />
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label className="text-lg font-bold">High Contrast</Label>
                  <p className="text-slate-500 text-sm">Improve visibility for text and elements.</p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                  <Bell size={20} />
                </div>
                Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label className="text-lg font-bold">Workout Reminders</Label>
                  <p className="text-slate-500 text-sm">Get notified when it's time to exercise.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-slate-50 dark:bg-slate-800" />
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label className="text-lg font-bold">Weekly Progress Reports</Label>
                  <p className="text-slate-500 text-sm">Summary of your activity every Sunday.</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator className="bg-slate-50 dark:bg-slate-800" />
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label className="text-lg font-bold">Goal Achievements</Label>
                  <p className="text-slate-500 text-sm">Celebrate when you reach your fitness targets.</p>
                </div>
                <Switch defaultChecked />
              </div>
            </CardContent>
          </Card>

          {/* Units & Preferences */}
          <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xl font-bold flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                  <Globe size={20} />
                </div>
                App Preferences
              </CardTitle>
            </CardHeader>
            <CardContent className="p-8 pt-0">
              <div className="flex items-center justify-between py-4">
                <div className="space-y-0.5">
                  <Label className="text-lg font-bold">Measurement Units</Label>
                  <p className="text-slate-500 text-sm">Choose between metric and imperial.</p>
                </div>
                <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                  <button 
                    onClick={() => setUnit("metric")}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      unit === "metric" ? "bg-white dark:bg-slate-700 text-blue-600 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Metric
                  </button>
                  <button 
                    onClick={() => setUnit("imperial")}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-all ${
                      unit === "imperial" ? "bg-white dark:bg-slate-700 text-blue-600 shadow-sm" : "text-slate-500"
                    }`}
                  >
                    Imperial
                  </button>
                </div>
              </div>
              <Separator className="bg-slate-50 dark:bg-slate-800" />
              <div className="flex items-center justify-between py-6 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-xl flex items-center justify-center">
                    <Database size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <Label className="text-lg font-bold group-hover:text-blue-600 transition-colors">Data Management</Label>
                    <p className="text-slate-500 text-sm">Export or delete your fitness data history.</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-300" />
              </div>
              <Separator className="bg-slate-50 dark:bg-slate-800" />
              <div className="flex items-center justify-between py-6 cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 text-slate-400 rounded-xl flex items-center justify-center">
                    <Shield size={18} />
                  </div>
                  <div className="space-y-0.5">
                    <Label className="text-lg font-bold group-hover:text-blue-600 transition-colors">Privacy Policy</Label>
                    <p className="text-slate-500 text-sm">How we handle your health and activity data.</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-300" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center text-slate-400 text-sm font-medium">
          FitPulse Version 2.4.0 (Build 8231)
        </div>
      </div>
    </div>
  );
};

export default Settings;