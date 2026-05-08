import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { Toaster } from "@/components/ui/toaster";
import { Menu, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface AIIncubatorLayoutProps {
  children: React.ReactNode;
  activeTab?: string;
  onTabChange?: (tab: string) => void;
}

const AIIncubatorLayout = ({ children, activeTab = "home", onTabChange }: AIIncubatorLayoutProps) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { toast } = useToast();

  const handleLogout = () => {
    logout();
    toast({ title: "Logged out successfully" });
    navigate("/signin", { replace: true });
  };

  return (
    <div className="min-h-screen bg-white font-poppins text-slate-900 overflow-x-hidden">
      {/* Minimal Header */}
      <header className="border-b-2 border-slate-100 sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
        <div className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-logo-gold/20 to-transparent" />
        <div className="max-w-4xl mx-auto px-4 h-12 sm:h-16 flex items-center justify-between relative">
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2Ff76c6c8b714542afbf5bc12dc5d88cb4%2F6e1e4f352eb7470183aed315ed8a7ccb?format=webp&width=800&height=1200"
              alt="SkillGo"
              className="h-8 sm:h-10 object-contain"
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => onTabChange?.("home")}
              className={`pb-2 px-2 font-semibold transition-colors text-sm ${
                activeTab === "home"
                  ? "text-logo-gold border-b-2 border-logo-gold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onTabChange?.("curriculum")}
              className={`pb-2 px-2 font-semibold transition-colors text-sm ${
                activeTab === "curriculum"
                  ? "text-logo-gold border-b-2 border-logo-gold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              SkillGo Curriculum
            </button>
            <button
              onClick={() => onTabChange?.("incubation")}
              className={`pb-2 px-2 font-semibold transition-colors text-sm ${
                activeTab === "incubation"
                  ? "text-logo-gold border-b-2 border-logo-gold"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Incubation Room
            </button>
          </div>

          <div className="flex items-center gap-4 sm:gap-12">
            <div className="hidden sm:flex flex-col items-center gap-2 -mt-2 group relative">
              <button
                type="button"
                className="w-10 h-10 rounded-full bg-logo-gold flex items-center justify-center font-bold text-sm text-white shadow-sm ring-2 ring-white transition-transform duration-200 group-hover:scale-105 group-focus-within:scale-105"
                aria-label={user?.name || "User"}
              >
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </button>

              <div className="absolute top-full right-0 mt-2 opacity-0 pointer-events-none translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 z-50">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleLogout}
                  className="h-8 rounded-full border-logo-gold/30 px-4 text-xs font-semibold !bg-logo-gold !text-white shadow-md hover:!bg-logo-blue hover:shadow-logo-gold/20 whitespace-nowrap"
                >
                  Logout
                </Button>
              </div>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-b-2 border-slate-100 animate-in slide-in-from-top duration-200">
            <nav className="max-w-4xl mx-auto flex flex-col p-3 space-y-1 px-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-sm font-semibold transition-colors py-2 px-3 rounded-lg text-logo-gold bg-logo-gold/10"
                >
                  {link.name}
                </Link>
              ))}

              {/* Divider */}
              <div className="h-px bg-slate-100 my-1"></div>

              {/* User Profile Section */}
              <div className="flex items-center px-2 py-2 bg-slate-50 rounded-lg w-full">
                <div className="w-8 h-8 rounded-full bg-logo-gold flex items-center justify-center font-bold text-xs text-white flex-shrink-0">
                  {user?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <span className="text-xs font-semibold text-slate-900 ml-1 flex-1 truncate">{user?.name || "User"}</span>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="w-full rounded-lg border-logo-gold/30 !bg-logo-gold !text-white hover:!bg-logo-blue hover:shadow-logo-gold/20"
              >
                Logout
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-4 sm:py-6">
        {children}
      </main>

      <Toaster />
    </div>
  );
};

export default AIIncubatorLayout;
