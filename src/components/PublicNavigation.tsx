import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Home,
  Building2,
  HelpCircle,
  Mail,
  Menu,
  LogIn,
  BookOpen,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useState, useEffect, useRef } from "react";

interface PublicNavigationProps {
  onToggleSidebar?: () => void;
}

const PublicNavigation = ({ onToggleSidebar }: PublicNavigationProps) => {
  const location = useLocation();
  const { user } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const isActive = (href: string) => location.pathname === href;

  useEffect(() => {
    if (!dropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [dropdownOpen]);

  const publicNavItems = [
    { name: "Home", href: "/home", icon: Home },
    { name: "Our Programs", href: "/short-courses", icon: BookOpen },
    { name: "About", href: "/about", icon: Building2 },
    { name: "FAQs", href: "/faqs", icon: HelpCircle },
    { name: "Contact", href: "/contact", icon: Mail },
  ];

  return (
    <nav className="sticky top-0 z-30 w-full border-b bg-background/95 backdrop-blur-md">
      <div className="w-full px-4 sm:px-6">
        <div className="flex h-14 sm:h-16 items-center justify-between">
          {/* Mobile Sidebar Toggle - Integrated into Nav */}
          <div className="md:hidden flex items-center pr-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggleSidebar}
              className="text-logo-blue hover:bg-logo-blue/5"
              aria-label="Toggle menu"
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>

          {/* Logo Section */}
          <Link to="/home" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <img
              src="https://cdn.builder.io/api/v1/image/assets%2F3672792b5c5d4f6cb4dfdbfd3f2237f2%2F7e7e4e3f0f7f420d9731a88be9d19462?format=webp&width=800&height=1200"
              alt="SkillGo"
              className="h-32 sm:h-40 object-contain"
            />
          </Link>

          {/* Desktop Navigation Items */}
          <div className="hidden md:flex items-center gap-1 lg:gap-4 mx-4">
            {publicNavItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              // Special handling for "Our Programs" with dropdown
              if (item.name === "Our Programs") {
                return (
                  <div
                    key={item.name}
                    className="relative"
                    ref={dropdownRef}
                    onMouseEnter={() => setDropdownOpen(true)}
                  >
                    <button
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                        active || dropdownOpen
                          ? "bg-logo-blue/10 text-logo-blue font-bold"
                          : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="text-sm font-medium">{item.name}</span>
                      <ChevronDown className={`h-4 w-4 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
                    </button>

                    {/* Dropdown Menu */}
                    {dropdownOpen && (
                      <div className="absolute top-full left-0 mt-1 w-48 bg-white border border-slate-200 rounded-lg shadow-lg z-50">
                        <Link
                          to="/short-courses"
                          className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-logo-blue/5 border-b border-slate-100"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Short courses
                        </Link>
                        <Link
                          to="/upcoming-events"
                          className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-logo-gold/5 border-b border-slate-100"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Upcoming events
                        </Link>
                        <Link
                          to="/blog"
                          className="block px-4 py-3 text-sm font-medium text-foreground hover:bg-logo-gold/5"
                          onClick={() => setDropdownOpen(false)}
                        >
                          Blog
                        </Link>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all duration-200 ${
                    active
                      ? "bg-logo-blue/10 text-logo-blue font-bold"
                      : "text-foreground/70 hover:text-foreground hover:bg-muted/50"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex-1 md:hidden" />

          <div className="flex items-center gap-1.5 sm:gap-3">
            {user ? (
              <div className="px-3 sm:px-4 py-2 text-[12px] sm:text-sm font-bold text-logo-blue">
                {user.email}
              </div>
            ) : (
              <Button
                asChild
                size="sm"
                variant="ghost"
                className="text-[12px] sm:text-sm px-3 sm:px-4 font-bold h-9 sm:h-10 text-logo-blue hover:bg-logo-blue/5 hover:text-logo-blue"
              >
                <Link to="/signin">
                  <LogIn className="h-4 w-4" />
                  <span>Sign in</span>
                </Link>
              </Button>
            )}


          </div>
        </div>
      </div>
    </nav>
  );
};

export default PublicNavigation;
