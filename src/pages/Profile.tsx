import React from "react";
import { 
  User, 
  Mail, 
  Weight, 
  Ruler, 
  Target, 
  Camera,
  Check,
  ShieldCheck,
  CreditCard,
  LogOut
} from "lucide-react";
import { useFitness } from "@/context/FitnessContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

const Profile: React.FC = () => {
  const { stats, updateStats } = useFitness();

  const handleSave = () => {
    toast.success("Profile updated successfully!");
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-10">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">My Profile</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your personal information and fitness goals.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Avatar & Summary */}
          <Card className="border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900 h-fit">
            <CardContent className="p-8 text-center">
              <div className="relative inline-block mb-6 group">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-blue-600 shadow-xl relative">
                  <img 
                    src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/35574ffd-b1ef-4b7c-8fdd-e5e8e5402d7e/user-avatar-01fe6dbb-1776263622265.webp" 
                    className="w-full h-full object-cover"
                    alt="User"
                  />
                </div>
                <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                  <Camera size={18} />
                </button>
              </div>
              <h2 className="text-2xl font-black mb-1">Alex Johnson</h2>
              <p className="text-slate-400 text-sm mb-6">Premium Member since 2024</p>
              
              <div className="grid grid-cols-2 gap-4 py-6 border-y border-slate-50 dark:border-slate-800">
                <div className="text-center">
                  <div className="text-lg font-black">{stats.weight} kg</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Weight</div>
                </div>
                <div className="text-center border-l border-slate-50 dark:border-slate-800">
                  <div className="text-lg font-black">182 cm</div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Height</div>
                </div>
              </div>

              <Button variant="ghost" className="w-full mt-6 text-red-500 hover:text-red-600 hover:bg-red-50 font-bold gap-2">
                <LogOut size={18} />
                Sign Out
              </Button>
            </CardContent>
          </Card>

          {/* Form */}
          <Card className="md:col-span-2 border-none shadow-md rounded-[32px] overflow-hidden bg-white dark:bg-slate-900">
            <CardHeader>
              <CardTitle className="text-xl font-bold">Personal Information</CardTitle>
            </CardHeader>
            <CardContent className="p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                <div className="space-y-2">
                  <Label className="font-bold text-slate-500">Full Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input defaultValue="Alex Johnson" className="pl-10 h-12 rounded-xl border-slate-200 focus:border-blue-600" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-slate-500">Email Address</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input defaultValue="alex.j@example.com" className="pl-10 h-12 rounded-xl border-slate-200 focus:border-blue-600" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-slate-500">Weight (kg)</Label>
                  <div className="relative">
                    <Weight className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input 
                      type="number" 
                      value={stats.weight} 
                      onChange={(e) => updateStats({ weight: parseFloat(e.target.value) })}
                      className="pl-10 h-12 rounded-xl border-slate-200 focus:border-blue-600" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="font-bold text-slate-500">Target Weight (kg)</Label>
                  <div className="relative">
                    <Target className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <Input defaultValue="72" className="pl-10 h-12 rounded-xl border-slate-200 focus:border-blue-600" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-lg font-bold">Security & Subscription</h3>
                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-green-100 text-green-600 rounded-xl flex items-center justify-center">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Account Security</div>
                      <div className="text-xs text-slate-500">Two-factor authentication is active</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-lg">Manage</Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800 rounded-2xl">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                      <CreditCard size={20} />
                    </div>
                    <div>
                      <div className="font-bold">Premium Subscription</div>
                      <div className="text-xs text-slate-500">Renews on March 20, 2025</div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-lg">Update</Button>
                </div>
              </div>

              <div className="mt-10 flex justify-end">
                <Button 
                  onClick={handleSave}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-6 rounded-2xl text-lg font-bold shadow-lg shadow-blue-500/20 gap-2"
                >
                  <Check size={20} />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Profile;