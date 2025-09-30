import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Download, 
  Eye, 
  Mail,
  Award,
  CheckCircle,
  Building2,
  Users
} from "lucide-react";
import { mockLearners, nsqfLevels, type Learner } from "@/data/mockData";

interface EmployerPortalProps {
  language?: 'en' | 'hi';
  onUserRoleChange?: (role: 'learner' | 'employer' | 'admin' | null) => void;
}

export default function EmployerPortal({ language = 'en', onUserRoleChange }: EmployerPortalProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLearner, setSelectedLearner] = useState<Learner | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const filteredLearners = mockLearners.filter(learner =>
    learner.publicProfile && (
      learner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      learner.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      learner.credentials.some(cred => 
        cred.skills.some(skill => 
          skill.toLowerCase().includes(searchTerm.toLowerCase())
        )
      )
    )
  );

  const handleEmployerLogin = () => {
    setIsLoggedIn(true);
    onUserRoleChange?.('employer');
  };

  const downloadProfile = (learner: Learner) => {
    // Simulate PDF download
    const blob = new Blob([`Profile: ${learner.name}\nCredentials: ${learner.verifiedCredentials}`], 
      { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${learner.name}_profile.pdf`;
    a.click();
  };

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <Card className="border-primary/20 glow-primary">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Building2 className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl text-gradient-primary">
                {language === 'hi' ? 'नियोक्ता पोर्टल' : 'Employer Portal'}
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'सत्यापित कुशल पेशेवरों तक पहुंचें'
                  : 'Access verified skilled professionals'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input 
                placeholder={language === 'hi' ? 'कंपनी ईमेल' : 'Company Email'} 
                type="email"
              />
              <Input 
                placeholder={language === 'hi' ? 'पासवर्ड' : 'Password'} 
                type="password"
              />
              <Button 
                className="w-full glow-primary" 
                onClick={handleEmployerLogin}
              >
                {language === 'hi' ? 'नियोक्ता के रूप में लॉगिन करें' : 'Login as Employer'}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                {language === 'hi' 
                  ? 'डेमो के लिए किसी भी क्रेडेंशियल का उपयोग करें'
                  : 'Use any credentials for demo'
                }
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gradient-primary mb-2">
          {language === 'hi' ? 'नियोक्ता पोर्टल' : 'Employer Portal'}
        </h1>
        <p className="text-muted-foreground">
          {language === 'hi' 
            ? 'सत्यापित कौशल प्रोफाइल खोजें और देखें'
            : 'Search and view verified skill profiles'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Search & Filters */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-5 w-5 text-primary" />
                <span>
                  {language === 'hi' ? 'प्रतिभा खोजें' : 'Search Talent'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="relative">
                <Input
                  placeholder={
                    language === 'hi' 
                      ? 'नाम, ईमेल या कौशल खोजें...'
                      : 'Search by name, email, or skills...'
                  }
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
              
              <div className="space-y-2">
                <p className="text-sm font-medium">
                  {language === 'hi' ? 'एनएसक्यूएफ स्तर' : 'NSQF Levels'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {[5, 6, 7, 8].map(level => (
                    <Button key={level} variant="outline" size="sm" className="text-xs">
                      Level {level}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">
                  {language === 'hi' ? 'लोकप्रिय कौशल' : 'Popular Skills'}
                </p>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Python', 'Java', 'Machine Learning', 'Cloud Computing'].map(skill => (
                    <Button key={skill} variant="outline" size="sm" className="text-xs">
                      {skill}
                    </Button>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Column - Search Results */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>
                  {language === 'hi' ? 'खोज परिणाम' : 'Search Results'}
                </span>
                <Badge variant="outline">
                  {filteredLearners.length} {language === 'hi' ? 'पाए गए' : 'found'}
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              {filteredLearners.map((learner) => (
                <div 
                  key={learner.id} 
                  className={`border border-border rounded-lg p-4 cursor-pointer transition-all hover:border-primary/50 ${
                    selectedLearner?.id === learner.id ? 'bg-primary/5 border-primary' : ''
                  }`}
                  onClick={() => setSelectedLearner(learner)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">{learner.name}</h4>
                    <div className="nsqf-badge text-xs">
                      L{learner.nsqfLevel}
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-2">{learner.email}</p>
                  
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground mb-3">
                    <div className="flex items-center space-x-1">
                      <Award className="h-3 w-3" />
                      <span>{learner.totalCredentials} {language === 'hi' ? 'क्रेडेंशियल' : 'credentials'}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <CheckCircle className="h-3 w-3 text-success" />
                      <span>{learner.verifiedCredentials} {language === 'hi' ? 'सत्यापित' : 'verified'}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {learner.credentials
                      .filter(c => c.status === 'verified')
                      .flatMap(c => c.skills)
                      .slice(0, 3)
                      .map((skill, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Profile Details */}
        <div className="lg:col-span-1">
          {selectedLearner ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{selectedLearner.name}</span>
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      {language === 'hi' ? 'संपर्क' : 'Contact'}
                    </Button>
                    <Button 
                      size="sm" 
                      onClick={() => downloadProfile(selectedLearner)}
                      className="glow-secondary"
                    >
                      <Download className="h-4 w-4 mr-2" />
                      {language === 'hi' ? 'पीडीएफ' : 'PDF'}
                    </Button>
                  </div>
                </CardTitle>
                <CardDescription>{selectedLearner.email}</CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Stats */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 rounded-lg bg-primary/10">
                    <div className="text-2xl font-bold text-primary">
                      {selectedLearner.totalCredentials}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {language === 'hi' ? 'कुल क्रेडेंशियल' : 'Total Credentials'}
                    </div>
                  </div>
                  <div className="text-center p-3 rounded-lg bg-success/10">
                    <div className="text-2xl font-bold text-success">
                      {selectedLearner.verifiedCredentials}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {language === 'hi' ? 'सत्यापित' : 'Verified'}
                    </div>
                  </div>
                </div>

                {/* NSQF Level */}
                <div className="text-center p-3 rounded-lg bg-secondary/10">
                  <div className="text-lg font-bold text-secondary mb-1">
                    NSQF Level {selectedLearner.nsqfLevel}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {nsqfLevels[selectedLearner.nsqfLevel as keyof typeof nsqfLevels]?.title}
                  </div>
                </div>

                {/* Verified Credentials */}
                <div>
                  <h4 className="font-medium mb-3">
                    {language === 'hi' ? 'सत्यापित क्रेडेंशियल' : 'Verified Credentials'}
                  </h4>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {selectedLearner.credentials
                      .filter(c => c.status === 'verified')
                      .map((credential) => (
                        <div key={credential.id} className="border border-border rounded-lg p-3">
                          <h5 className="font-medium text-sm mb-1">{credential.title}</h5>
                          <p className="text-xs text-muted-foreground mb-2">{credential.issuer}</p>
                          <div className="flex items-center justify-between">
                            <div className="nsqf-badge text-xs">
                              NSQF {credential.nsqfLevel}
                            </div>
                            <Badge variant="outline" className="text-xs status-verified">
                              {language === 'hi' ? 'सत्यापित' : 'Verified'}
                            </Badge>
                          </div>
                          <div className="flex flex-wrap gap-1 mt-2">
                            {credential.skills.slice(0, 3).map((skill, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {skill}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">
                  {language === 'hi' 
                    ? 'विस्तृत प्रोफाइल देखने के लिए एक शिक्षार्थी चुनें'
                    : 'Select a learner to view detailed profile'
                  }
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}