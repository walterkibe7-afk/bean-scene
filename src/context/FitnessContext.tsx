import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { toast } from "sonner";

interface User {
  id: string;
  name: string;
  email: string;
}

interface UserStats {
  steps: number;
  calories: number;
  activeMinutes: number;
  heartRate: number;
  weight: number;
}

interface Activity {
  id: string;
  type: "walking" | "running" | "cycling";
  duration: number; // in seconds
  distance: number; // in km
  calories: number;
  date: Date;
}

interface FitnessContextType {
  // Auth state
  isAuthenticated: boolean;
  user: User | null;
  login: (email: string) => void;
  register: (name: string, email: string) => void;
  logout: () => void;
  
  // Fitness state
  stats: UserStats;
  activities: Activity[];
  addActivity: (activity: Omit<Activity, "id" | "date">) => void;
  updateStats: (newStats: Partial<UserStats>) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  unit: "metric" | "imperial";
  setUnit: (unit: "metric" | "imperial") => void;
}

const FitnessContext = createContext<FitnessContextType | undefined>(undefined);

export const FitnessProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return localStorage.getItem("fitPulse_isAuth") === "true";
  });
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("fitPulse_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Fitness State
  const [stats, setStats] = useState<UserStats>({
    steps: 8432,
    calories: 1240,
    activeMinutes: 45,
    heartRate: 72,
    weight: 75,
  });

  const [activities, setActivities] = useState<Activity[]>([
    {
      id: "1",
      type: "running",
      duration: 1800,
      distance: 5.2,
      calories: 450,
      date: new Date(Date.now() - 86400000),
    },
    {
      id: "2",
      type: "cycling",
      duration: 3600,
      distance: 12.5,
      calories: 600,
      date: new Date(Date.now() - 172800000),
    },
  ]);

  const [isDarkMode, setIsDarkMode] = useState(false);
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Auth Functions
  const login = (email: string) => {
    const mockUser: User = {
      id: "u1",
      name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      email: email,
    };
    setIsAuthenticated(true);
    setUser(mockUser);
    localStorage.setItem("fitPulse_isAuth", "true");
    localStorage.setItem("fitPulse_user", JSON.stringify(mockUser));
    toast.success("Welcome back to FitPulse!");
  };

  const register = (name: string, email: string) => {
    const mockUser: User = {
      id: Math.random().toString(36).substring(2, 9),
      name: name,
      email: email,
    };
    setIsAuthenticated(true);
    setUser(mockUser);
    localStorage.setItem("fitPulse_isAuth", "true");
    localStorage.setItem("fitPulse_user", JSON.stringify(mockUser));
    toast.success("Account created! Welcome to FitPulse.");
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("fitPulse_isAuth");
    localStorage.removeItem("fitPulse_user");
    toast.info("You've been signed out.");
  };

  const addActivity = (activity: Omit<Activity, "id" | "date">) => {
    const newActivity: Activity = {
      ...activity,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date(),
    };
    setActivities((prev) => [newActivity, ...prev]);
    
    // Update today's stats
    setStats((prev) => ({
      ...prev,
      calories: prev.calories + activity.calories,
      activeMinutes: prev.activeMinutes + Math.floor(activity.duration / 60),
    }));
    
    toast.success("Activity saved successfully!");
  };

  const updateStats = (newStats: Partial<UserStats>) => {
    setStats((prev) => ({ ...prev, ...newStats }));
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <FitnessContext.Provider
      value={{
        isAuthenticated,
        user,
        login,
        register,
        logout,
        stats,
        activities,
        addActivity,
        updateStats,
        isDarkMode,
        toggleDarkMode,
        unit,
        setUnit,
      }}
    >
      {children}
    </FitnessContext.Provider>
  );
};

export const useFitness = () => {
  const context = useContext(FitnessContext);
  if (context === undefined) {
    throw new Error("useFitness must be used within a FitnessProvider");
  }
  return context;
};