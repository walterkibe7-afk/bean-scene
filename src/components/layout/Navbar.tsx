import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { 
  LayoutDashboard, 
  Activity as ActivityIcon, 
  Flame, 
  TrendingUp, 
  User as UserIcon, 
  Settings, 
  Menu, 
  X,
  Target,
  LogOut,
  LogIn
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useFitness } from "@/context/FitnessContext";

const navItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Activity", path: "/activity", icon: ActivityIcon },
  { name: "Workouts", path: "/workouts", icon: Flame },
  { name: "Progress", path: "/progress", icon: TrendingUp },
  { name: "Profile", path: "/profile", icon: UserIcon },
  { name: "Settings", path: "/settings", icon: Settings },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout } = useFitness();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSignOut = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/");
  };

  const isLanding = location.pathname === "/";
  const authRoutes = ["/signin", "/signup"];
  const isAuthPage = authRoutes.includes(location.pathname);

  // Determine if text should be white (on landing hero) or dark
  const isDarkText = isScrolled || !isLanding || isAuthPage;

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isDarkText
          ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-md shadow-sm py-3" 
          : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform">
            <Target size={24} />
          </div>
          <span className={`text-xl font-bold tracking-tight ${
            !isDarkText ? "text-white" : "text-slate-900 dark:text-white"
          }`}>
            FitPulse
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {isAuthenticated ? (
            <>
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                const Icon = item.icon;
                return (
                  <Link 
                    key={item.path} 
                    to={item.path}
                    className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
                      isActive 
                        ? "bg-blue-600 text-white shadow-md" 
                        : !isDarkText
                          ? "text-white/80 hover:text-white hover:bg-white/10"
                          : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                    }`}
                  >
                    <Icon size={18} />
                    <span className="font-medium">{item.name}</span>
                  </Link>
                );
              })}
              <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2" />
              <Button 
                variant="ghost" 
                size="sm" 
                onClick={handleSignOut}
                className={`flex items-center gap-2 ${
                  !isDarkText ? "text-white hover:bg-white/10" : "text-slate-600 dark:text-slate-300"
                }`}
              >
                <LogOut size={18} />
                <span>Sign Out</span>
              </Button>
            </>
          ) : (
            <div className="flex items-center gap-4">
              <Link to="/signin">
                <Button 
                  variant="ghost" 
                  className={!isDarkText ? "text-white hover:bg-white/10" : "text-slate-600 dark:text-slate-300"}
                >
                  Sign In
                </Button>
              </Link>
              <Link to="/signup">
                <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6">
                  Get Started
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className={`md:hidden p-2 rounded-lg ${
            !isDarkText ? "text-white" : "text-slate-900 dark:text-white"
          }`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white dark:bg-slate-900 shadow-xl border-t border-slate-100 dark:border-slate-800 md:hidden overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              {isAuthenticated ? (
                <>
                  <div className="px-4 py-3 mb-2 bg-slate-50 dark:bg-slate-800 rounded-2xl flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center font-bold">
                      {user?.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-white leading-none">{user?.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{user?.email}</p>
                    </div>
                  </div>
                  {navItems.map((item) => {
                    const isActive = location.pathname === item.path;
                    const Icon = item.icon;
                    return (
                      <Link 
                        key={item.path} 
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`p-4 rounded-xl flex items-center gap-4 transition-all ${
                          isActive 
                            ? "bg-blue-600 text-white" 
                            : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
                        }`}
                      >
                        <Icon size={22} />
                        <span className="text-lg font-medium">{item.name}</span>
                      </Link>
                    );
                  })}
                  <Button 
                    variant="destructive" 
                    className="mt-4 w-full justify-center py-6 text-lg rounded-2xl"
                    onClick={handleSignOut}
                  >
                    <LogOut className="mr-2" size={20} />
                    Sign Out
                  </Button>
                </>
              ) : (
                <div className="grid grid-cols-1 gap-3 p-2">
                  <Link to="/signin" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button variant="outline" className="w-full py-6 text-lg rounded-2xl">
                      <LogIn className="mr-2" size={20} />
                      Sign In
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full py-6 text-lg bg-blue-600 hover:bg-blue-700 rounded-2xl">
                      Create Account
                    </Button>
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;