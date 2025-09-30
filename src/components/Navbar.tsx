import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { NavLink, useNavigate } from "react-router-dom";
import { 
  Home, 
  LayoutDashboard, 
  Building2, 
  Shield,
  Info,
  Globe,
  Menu,
  X
} from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  userRole?: 'learner' | 'employer' | 'admin' | null;
  language?: 'en' | 'hi';
  onLanguageChange?: (lang: 'en' | 'hi') => void;
}

export default function Navbar({ userRole, language = 'en', onLanguageChange }: NavbarProps) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { 
      to: "/", 
      label: language === 'hi' ? 'होम' : 'Home', 
      icon: Home 
    },
    ...(userRole ? [{
      to: "/dashboard",
      label: language === 'hi' ? 'डैशबोर्ड' : 'Dashboard',
      icon: LayoutDashboard
    }] : []),
    {
      to: "/employers",
      label: language === 'hi' ? 'नियोक्ता' : 'Employers',
      icon: Building2
    },
    ...(userRole === 'admin' ? [{
      to: "/admin",
      label: language === 'hi' ? 'एनसीवीईटी' : 'NCVET Admin',
      icon: Shield
    }] : []),
    {
      to: "/about",
      label: language === 'hi' ? 'के बारे में' : 'About',
      icon: Info
    }
  ];

  const handleAuth = (type: 'login' | 'signup') => {
    navigate(`/auth?type=${type}`);
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/90 backdrop-blur-md">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-primary glow-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">SC</span>
            </div>
            <span className="text-xl font-bold text-gradient-primary">
              SkillChain
            </span>
          </NavLink>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-primary/20 text-primary glow-primary'
                        : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                    }`
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </div>

          {/* Language & Auth */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Language Switcher */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onLanguageChange?.(language === 'en' ? 'hi' : 'en')}
              className="h-8"
            >
              <Globe className="h-4 w-4 mr-1" />
              {language === 'en' ? 'हिं' : 'EN'}
            </Button>

            {!userRole ? (
              <div className="flex space-x-2">
                <Button
                  variant="outline" 
                  size="sm"
                  onClick={() => handleAuth('login')}
                >
                  {language === 'hi' ? 'लॉग इन' : 'Login'}
                </Button>
                <Button 
                  variant="default"
                  size="sm"
                  onClick={() => handleAuth('signup')}
                  className="glow-primary"
                >
                  {language === 'hi' ? 'साइन अप' : 'Sign Up'}
                </Button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="capitalize">
                  {userRole}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => navigate('/logout')}
                >
                  {language === 'hi' ? 'लॉग आउट' : 'Logout'}
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border py-4">
            <div className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setIsMenuOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-primary/20 text-primary'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      }`
                    }
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
              
              <div className="flex items-center space-x-2 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onLanguageChange?.(language === 'en' ? 'hi' : 'en')}
                  className="flex-1"
                >
                  <Globe className="h-4 w-4 mr-1" />
                  {language === 'en' ? 'हिं' : 'EN'}
                </Button>
                
                {!userRole ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleAuth('login')}
                      className="flex-1"
                    >
                      {language === 'hi' ? 'लॉग इन' : 'Login'}
                    </Button>
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => handleAuth('signup')}
                      className="flex-1"
                    >
                      {language === 'hi' ? 'साइन अप' : 'Sign Up'}
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => navigate('/logout')}
                    className="flex-1"
                  >
                    {language === 'hi' ? 'लॉग आउट' : 'Logout'}
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}