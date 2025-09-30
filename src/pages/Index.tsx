import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Award, 
  Users, 
  Building2,
  CheckCircle,
  Globe,
  Zap,
  ArrowRight,
  Star,
  TrendingUp,
  User,
  Upload
} from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

interface IndexProps {
  language?: 'en' | 'hi';
  onUserRoleChange?: (role: 'learner' | 'employer' | 'admin' | null) => void;
}

export default function Index({ language = 'en', onUserRoleChange }: IndexProps) {
  const features = [
    {
      icon: Shield,
      title: language === 'hi' ? 'ब्लॉकचेन सत्यापन' : 'Blockchain Verification',
      description: language === 'hi' 
        ? 'पॉलीगॉन ब्लॉकचेन पर सुरक्षित क्रेडेंशियल संग्रहण'
        : 'Secure credential storage on Polygon blockchain'
    },
    {
      icon: Award,
      title: language === 'hi' ? 'एनएसक्यूएफ मैपिंग' : 'NSQF Mapping',
      description: language === 'hi'
        ? 'स्वचालित राष्ट्रीय कौशल स्तर मैपिंग'
        : 'Automatic National Skills Qualifications mapping'
    },
    {
      icon: Users,
      title: language === 'hi' ? 'नियोक्ता पहुंच' : 'Employer Access',
      description: language === 'hi'
        ? 'सत्यापित प्रतिभा खोज और प्रोफाइल डाउनलोड'
        : 'Verified talent search and profile downloads'
    },
    {
      icon: Globe,
      title: language === 'hi' ? 'बहुभाषी' : 'Multilingual',
      description: language === 'hi'
        ? 'अंग्रेजी और हिंदी समर्थन'
        : 'English and Hindi support'
    }
  ];

  const stats = [
    { 
      number: "10,000+", 
      label: language === 'hi' ? 'लक्षित शिक्षार्थी' : 'Target Learners',
      icon: Users
    },
    { 
      number: "500+", 
      label: language === 'hi' ? 'भागीदार संस्थान' : 'Partner Institutions',
      icon: Building2
    },
    { 
      number: "50+", 
      label: language === 'hi' ? 'कौशल श्रेणियां' : 'Skill Categories',
      icon: Award
    },
    { 
      number: "99.9%", 
      label: language === 'hi' ? 'सुरक्षा दर' : 'Security Rate',
      icon: Shield
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-20"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 hero-gradient" />
        
        <div className="relative container mx-auto px-4 py-24">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 glow-primary animate-pulse-slow">
              SIH 2025 • Problem Statement ID: 25202
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="text-gradient-primary">SkillChain</span>
              <br />
              <span className="text-2xl md:text-3xl font-normal text-muted-foreground">
                {language === 'hi' 
                  ? 'आपका डिजिटल स्किल पासपोर्ट'
                  : 'Your Digital Skill Passport'
                }
              </span>
            </h1>
            
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {language === 'hi'
                ? 'सभी माइक्रो-क्रेडेंशियल को एकत्रित, सत्यापित और प्रदर्शित करने के लिए एक एकीकृत प्लेटफॉर्म। NCVET के साथ साझेदारी में।'
                : 'A unified platform to collect, verify, and showcase all your micro-credentials securely. In partnership with NCVET.'
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="glow-primary animate-float"
                onClick={() => {
                  onUserRoleChange?.('learner');
                  window.location.href = '/dashboard';
                }}
              >
                <User className="mr-2 h-5 w-5" />
                {language === 'hi' ? 'शिक्षार्थी के रूप में शुरू करें' : 'Get Started as Learner'}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="glow-secondary"
                onClick={() => window.location.href = '/employers'}
              >
                <Building2 className="mr-2 h-5 w-5" />
                {language === 'hi' ? 'नियोक्ता पोर्टल' : 'Employer Portal'}
              </Button>
            </div>
            
            <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span>{language === 'hi' ? 'ब्लॉकचेन सुरक्षा' : 'Blockchain Security'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span>{language === 'hi' ? 'NCVET सत्यापन' : 'NCVET Verification'}</span>
              </div>
              <div className="flex items-center space-x-2">
                <CheckCircle className="h-4 w-4 text-success" />
                <span>{language === 'hi' ? 'तत्काल पहुंच' : 'Instant Access'}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-3xl font-bold text-gradient-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {language === 'hi' ? 'क्यों चुनें SkillChain?' : 'Why Choose SkillChain?'}
            </h2>
            <p className="text-xl text-muted-foreground">
              {language === 'hi'
                ? 'आधुनिक तकनीक और उद्यमी दृष्टिकोण के साथ आपके कौशल को प्रमाणित करें'
                : 'Certify your skills with modern technology and innovative approach'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-border/50 hover:border-primary/50 transition-all hover:glow-primary">
                  <CardContent className="p-6 text-center">
                    <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-6">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              {language === 'hi' ? 'यह कैसे काम करता है' : 'How It Works'}
            </h2>
            <p className="text-xl text-muted-foreground">
              {language === 'hi'
                ? 'सिर्फ तीन आसान चरणों में अपना डिजिटल स्किल पासपोर्ट बनाएं'
                : 'Create your digital skill passport in just three simple steps'
              }
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: language === 'hi' ? 'अपलोड करें' : 'Upload',
                description: language === 'hi' 
                  ? 'अपने सर्टिफिकेट और क्रेडेंशियल अपलोड करें या प्लेटफॉर्म से लिंक करें'
                  : 'Upload your certificates and credentials or link from platforms',
                icon: Upload
              },
              {
                step: "02", 
                title: language === 'hi' ? 'सत्यापन' : 'Verify',
                description: language === 'hi'
                  ? 'NCVET द्वारा प्रमाणीकरण और ब्लॉकचेन पर सुरक्षित संग्रहण'
                  : 'Authentication by NCVET and secure storage on blockchain',
                icon: Shield
              },
              {
                step: "03",
                title: language === 'hi' ? 'साझा करें' : 'Share',
                description: language === 'hi'
                  ? 'नियोक्ताओं के साथ अपना सत्यापित स्किल प्रोफाइल साझा करें'
                  : 'Share your verified skill profile with employers',
                icon: Users
              }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <div key={index} className="text-center relative">
                  <div className="mx-auto w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-6 relative">
                    <Icon className="h-10 w-10 text-primary" />
                    <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center text-sm font-bold">
                      {item.step}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-muted-foreground">{item.description}</p>
                  {index < 2 && (
                    <div className="hidden md:block absolute top-10 left-full w-8 border-t-2 border-dashed border-primary/30" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="border-primary/20 glow-primary card-gradient">
            <CardContent className="p-12 text-center">
              <div className="max-w-2xl mx-auto">
                <div className="flex justify-center mb-6">
                  <div className="flex items-center space-x-2">
                    <Star className="h-6 w-6 text-primary animate-pulse" />
                    <Star className="h-8 w-8 text-primary animate-pulse" style={{ animationDelay: '0.2s' }} />
                    <Star className="h-6 w-6 text-primary animate-pulse" style={{ animationDelay: '0.4s' }} />
                  </div>
                </div>
                
                <h2 className="text-4xl font-bold mb-4">
                  {language === 'hi' 
                    ? 'आज ही अपना डिजिटल स्किल जर्नी शुरू करें'
                    : 'Start Your Digital Skill Journey Today'
                  }
                </h2>
                
                <p className="text-xl text-muted-foreground mb-8">
                  {language === 'hi'
                    ? 'हजारों शिक्षार्थी और सैकड़ों नियोक्ता पहले से ही SkillChain पर भरोसा कर रहे हैं'
                    : 'Thousands of learners and hundreds of employers already trust SkillChain'
                  }
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    size="lg" 
                    className="glow-primary"
                    onClick={() => {
                      onUserRoleChange?.('learner');
                      window.location.href = '/dashboard';
                    }}
                  >
                    <TrendingUp className="mr-2 h-5 w-5" />
                    {language === 'hi' ? 'अभी शुरू करें' : 'Get Started Now'}
                  </Button>
                  <Button size="lg" variant="outline">
                    <Zap className="mr-2 h-5 w-5" />
                    {language === 'hi' ? 'डेमो देखें' : 'Watch Demo'}
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
