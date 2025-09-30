import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Award, 
  Shield, 
  Globe, 
  Users, 
  CheckCircle,
  Zap,
  Target,
  Heart
} from "lucide-react";

interface AboutProps {
  language?: 'en' | 'hi';
}

export default function About({ language = 'en' }: AboutProps) {
  const features = [
    {
      icon: Shield,
      title: language === 'hi' ? 'ब्लॉकचेन सत्यापन' : 'Blockchain Verification',
      description: language === 'hi' 
        ? 'सभी क्रेडेंशियल पॉलीगॉन ब्लॉकचेन पर सुरक्षित रूप से संग्रहीत हैं'
        : 'All credentials are securely stored on Polygon blockchain'
    },
    {
      icon: Award,
      title: language === 'hi' ? 'एनएसक्यूएफ मैपिंग' : 'NSQF Mapping',
      description: language === 'hi'
        ? 'राष्ट्रीय कौशल योग्यता फ्रेमवर्क के साथ स्वचालित स्तर मैपिंग'
        : 'Automatic level mapping with National Skills Qualifications Framework'
    },
    {
      icon: Globe,
      title: language === 'hi' ? 'बहुभाषी समर्थन' : 'Multilingual Support',
      description: language === 'hi'
        ? 'अंग्रेजी और हिंदी में उपलब्ध सुविधाजनक पहुंच के लिए'
        : 'Available in English and Hindi for convenient access'
    },
    {
      icon: Users,
      title: language === 'hi' ? 'नियोक्ता पोर्टल' : 'Employer Portal',
      description: language === 'hi'
        ? 'नियोक्ता सत्यापित कौशल प्रोफाइल खोज और डाउनलोड कर सकते हैं'
        : 'Employers can search and download verified skill profiles'
    }
  ];

  const team = [
    { name: "Priya Sharma", role: "Full Stack Developer" },
    { name: "Rahul Kumar", role: "Blockchain Developer" },
    { name: "Anita Patel", role: "UI/UX Designer" },
    { name: "Vikash Singh", role: "Backend Developer" },
    { name: "Neha Gupta", role: "Project Manager" }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gradient-primary mb-4">
          {language === 'hi' ? 'SkillChain के बारे में' : 'About SkillChain'}
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
          {language === 'hi'
            ? 'भारत का पहला एकीकृत माइक्रो-क्रेडेंशियल एग्रीगेटर प्लेटफॉर्म, स्मार्ट इंडिया हैकथॉन 2025 के लिए विकसित'
            : "India's first unified micro-credential aggregator platform, developed for Smart India Hackathon 2025"
          }
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Badge className="glow-primary">SIH 2025</Badge>
          <Badge variant="outline">Problem ID: 25202</Badge>
          <Badge variant="secondary">NCVET Partnership</Badge>
        </div>
      </div>

      {/* Problem Statement */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Target className="h-6 w-6 text-primary" />
            <span>
              {language === 'hi' ? 'समस्या कथन' : 'Problem Statement'}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="prose max-w-none">
          <p className="text-muted-foreground mb-4">
            {language === 'hi'
              ? 'आज के डिजिटल युग में, शिक्षार्थी विभिन्न ऑनलाइन प्लेटफॉर्म से अनगिनत माइक्रो-क्रेडेंशियल प्राप्त करते हैं। हालांकि, इन क्रेडेंशियल को एक केंद्रीकृत स्थान पर एकत्रित करना, उनकी प्रामाणिकता सत्यापित करना, और नियोक्ताओं के साथ साझा करना एक बड़ी चुनौती है।'
              : "In today's digital age, learners acquire countless micro-credentials from various online platforms. However, aggregating these credentials in one centralized location, verifying their authenticity, and sharing them with employers remains a significant challenge."
            }
          </p>
          <p className="text-muted-foreground">
            {language === 'hi'
              ? 'SkillChain इस समस्या को हल करने के लिए एक एकीकृत प्लेटफॉर्म प्रदान करता है, जो NCVET के साथ साझेदारी में ब्लॉकचेन तकनीक का उपयोग करके सभी माइक्रो-क्रेडेंशियल को सुरक्षित रूप से संग्रहीत और सत्यापित करता है।'
              : "SkillChain provides a unified platform to solve this problem, using blockchain technology in partnership with NCVET to securely store and verify all micro-credentials."
            }
          </p>
        </CardContent>
      </Card>

      {/* Features */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">
          {language === 'hi' ? 'मुख्य विशेषताएं' : 'Key Features'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center hover:border-primary/50 transition-all">
                <CardContent className="p-6">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Technology Stack */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Zap className="h-6 w-6 text-secondary" />
            <span>
              {language === 'hi' ? 'तकनीकी स्टैक' : 'Technology Stack'}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'React + TypeScript',
              'Tailwind CSS',
              'Node.js + Express',
              'Polygon Blockchain',
              'Supabase',
              'Web3 Integration',
              'Progressive Web App',
              'Multi-language Support'
            ].map((tech, index) => (
              <div key={index} className="flex items-center space-x-2 p-3 rounded-lg bg-card border border-border">
                <CheckCircle className="h-4 w-4 text-success" />
                <span className="text-sm font-medium">{tech}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Team */}
      <div className="mb-12">
        <h2 className="text-3xl font-bold text-center mb-8">
          {language === 'hi' ? 'टीम एस्ट्रा स्किल्स' : 'Team Astra Skills'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {team.map((member, index) => (
            <Card key={index} className="text-center">
              <CardContent className="p-6">
                <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                  <span className="text-2xl font-bold text-primary">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <h3 className="font-semibold mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Impact */}
      <Card className="border-secondary/20 glow-secondary">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2 text-2xl"> <Heart className="h-6 w-6 text-secondary" />
            <span className="text-gradient-secondary">
              {language === 'hi' ? 'हमारा प्रभाव' : 'Our Impact'}
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-primary mb-2">10,000+</div>
              <div className="text-sm text-muted-foreground">
                {language === 'hi' ? 'लक्षित शिक्षार्थी' : 'Target Learners'}
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-secondary mb-2">500+</div>
              <div className="text-sm text-muted-foreground">
                {language === 'hi' ? 'भागीदार संस्थान' : 'Partner Institutions'}
              </div>
            </div>
            <div>
              <div className="text-3xl font-bold text-success mb-2">100+</div>
              <div className="text-sm text-muted-foreground">
                {language === 'hi' ? 'नियोक्ता भागीदार' : 'Employer Partners'}
              </div>
            </div>
          </div>
          <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
            {language === 'hi'
              ? 'SkillChain का लक्ष्य भारत में डिजिटल कौशल पारिस्थितिकी तंत्र को क्रांतिकारी बनाना है, जिससे शिक्षार्थियों को बेहतर रोजगार के अवसर मिल सकें और नियोक्ताओं को सही प्रतिभा खोजने में आसानी हो।'
              : "SkillChain aims to revolutionize India's digital skills ecosystem, empowering learners with better employment opportunities and helping employers find the right talent."
            }
          </p>
        </CardContent>
      </Card>
    </div>
  );
}