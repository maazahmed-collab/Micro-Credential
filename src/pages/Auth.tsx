import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Building2, 
  Shield,
  Mail,
  Lock,
  Eye,
  EyeOff
} from "lucide-react";

interface AuthProps {
  language?: 'en' | 'hi';
  onUserRoleChange?: (role: 'learner' | 'employer' | 'admin' | null) => void;
}

export default function Auth({ language = 'en', onUserRoleChange }: AuthProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const initialType = searchParams.get('type') || 'login';
  
  const [authType, setAuthType] = useState<'login' | 'signup'>(initialType as 'login' | 'signup');
  const [userType, setUserType] = useState<'learner' | 'employer' | 'admin'>('learner');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    company: ''
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate authentication
    onUserRoleChange?.(userType);
    
    // Navigate based on user type
    switch (userType) {
      case 'learner':
        navigate('/dashboard');
        break;
      case 'employer':
        navigate('/employers');
        break;
      case 'admin':
        navigate('/admin');
        break;
      default:
        navigate('/');
    }
  };

  const userTypes = [
    {
      id: 'learner',
      icon: User,
      title: language === 'hi' ? 'शिक्षार्थी' : 'Learner',
      description: language === 'hi' 
        ? 'अपने क्रेडेंशियल अपलोड और प्रबंधित करें'
        : 'Upload and manage your credentials'
    },
    {
      id: 'employer',
      icon: Building2,
      title: language === 'hi' ? 'नियोक्ता' : 'Employer',
      description: language === 'hi'
        ? 'सत्यापित प्रतिभा खोजें और हायर करें'
        : 'Search and hire verified talent'
    },
    {
      id: 'admin',
      icon: Shield,
      title: language === 'hi' ? 'एनसीवीईटी एडमिन' : 'NCVET Admin',
      description: language === 'hi'
        ? 'क्रेडेंशियल सत्यापन प्रबंधन'
        : 'Manage credential verification'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-lg mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gradient-primary mb-2">
            {authType === 'login' 
              ? (language === 'hi' ? 'SkillChain में लॉगिन करें' : 'Login to SkillChain')
              : (language === 'hi' ? 'SkillChain में साइन अप करें' : 'Sign up for SkillChain')
            }
          </h1>
          <p className="text-muted-foreground">
            {language === 'hi' 
              ? 'अपने डिजिटल स्किल पासपोर्ट तक पहुंचें'
              : 'Access your digital skill passport'
            }
          </p>
        </div>

        <Card className="border-primary/20 glow-primary">
          <CardHeader>
            <Tabs value={authType} onValueChange={(value) => setAuthType(value as 'login' | 'signup')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">
                  {language === 'hi' ? 'लॉगिन' : 'Login'}
                </TabsTrigger>
                <TabsTrigger value="signup">
                  {language === 'hi' ? 'साइन अप' : 'Sign Up'}
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </CardHeader>

          <CardContent>
            {/* User Type Selection */}
            <div className="mb-6">
              <Label className="text-sm font-medium mb-3 block">
                {language === 'hi' ? 'उपयोगकर्ता प्रकार चुनें' : 'Select User Type'}
              </Label>
              <div className="grid grid-cols-1 gap-3">
                {userTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <div
                      key={type.id}
                      className={`p-3 rounded-lg border cursor-pointer transition-all ${
                        userType === type.id
                          ? 'border-primary bg-primary/10 glow-primary'
                          : 'border-border hover:border-primary/50'
                      }`}
                      onClick={() => setUserType(type.id as 'learner' | 'employer' | 'admin')}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-5 w-5 ${userType === type.id ? 'text-primary' : 'text-muted-foreground'}`} />
                        <div className="flex-1">
                          <div className="font-medium text-sm">{type.title}</div>
                          <div className="text-xs text-muted-foreground">{type.description}</div>
                        </div>
                        {userType === type.id && (
                          <Badge variant="default" className="text-xs">
                            {language === 'hi' ? 'चयनित' : 'Selected'}
                          </Badge>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {authType === 'signup' && (
                <div className="space-y-2">
                  <Label htmlFor="name">
                    {language === 'hi' ? 'पूरा नाम' : 'Full Name'}
                  </Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={language === 'hi' ? 'अपना नाम दर्ज करें' : 'Enter your name'}
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    required
                  />
                </div>
              )}

              {authType === 'signup' && userType === 'employer' && (
                <div className="space-y-2">
                  <Label htmlFor="company">
                    {language === 'hi' ? 'कंपनी का नाम' : 'Company Name'}
                  </Label>
                  <Input
                    id="company"
                    type="text"
                    placeholder={language === 'hi' ? 'कंपनी का नाम दर्ज करें' : 'Enter company name'}
                    value={formData.company}
                    onChange={(e) => handleInputChange('company', e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">
                  {language === 'hi' ? 'ईमेल पता' : 'Email Address'}
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    type="email"
                    placeholder={language === 'hi' ? 'ईमेल दर्ज करें' : 'Enter your email'}
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    className="pl-10"
                    required
                  />
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">
                  {language === 'hi' ? 'पासवर्ड' : 'Password'}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={language === 'hi' ? 'पासवर्ड दर्ज करें' : 'Enter your password'}
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    className="pl-10 pr-10"
                    required
                  />
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 h-6 w-6 p-0"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full glow-primary">
                {authType === 'login'
                  ? (language === 'hi' ? 'लॉगिन करें' : 'Login')
                  : (language === 'hi' ? 'खाता बनाएं' : 'Create Account')
                }
              </Button>
            </form>

            {/* Demo Notice */}
            <div className="mt-6 p-3 rounded-lg bg-muted/50 border border-border/50">
              <p className="text-xs text-center text-muted-foreground">
                {language === 'hi' 
                  ? '🎯 यह एक डेमो है - कोई भी क्रेडेंशियल का उपयोग करें'
                  : '🎯 This is a demo - use any credentials'
                }
              </p>
            </div>

            {/* Toggle Auth Type */}
            <div className="mt-4 text-center">
              <p className="text-sm text-muted-foreground">
                {authType === 'login' 
                  ? (language === 'hi' ? 'कोई खाता नहीं है?' : "Don't have an account?")
                  : (language === 'hi' ? 'पहले से खाता है?' : 'Already have an account?')
                }
                <Button
                  variant="link"
                  className="ml-1 p-0 h-auto text-primary"
                  onClick={() => setAuthType(authType === 'login' ? 'signup' : 'login')}
                >
                  {authType === 'login'
                    ? (language === 'hi' ? 'साइन अप करें' : 'Sign up')
                    : (language === 'hi' ? 'लॉगिन करें' : 'Login')
                  }
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}