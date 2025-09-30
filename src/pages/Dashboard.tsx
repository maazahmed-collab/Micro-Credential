import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Upload, 
  Link2, 
  CheckCircle, 
  Clock, 
  XCircle, 
  Shield,
  Download,
  Plus,
  Award,
  TrendingUp,
  Eye
} from "lucide-react";
import { mockLearners, platformIntegrations, nsqfLevels, type Credential } from "@/data/mockData";

interface DashboardProps {
  userRole?: 'learner' | 'employer' | 'admin' | null;
  language?: 'en' | 'hi';
}

export default function Dashboard({ userRole = 'learner', language = 'en' }: DashboardProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedCredentials, setUploadedCredentials] = useState<Credential[]>([]);
  
  // For demo, use first learner's data
  const learnerData = mockLearners[0];
  const allCredentials = [...learnerData.credentials, ...uploadedCredentials];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      // Simulate credential upload
      const newCredential: Credential = {
        id: `C${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        issuer: "Uploaded Certificate",
        issueDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        nsqfLevel: 5,
        skills: ["To be verified"]
      };
      setUploadedCredentials(prev => [...prev, newCredential]);
      setSelectedFile(null);
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'verified': return <CheckCircle className="h-4 w-4 text-success" />;
      case 'pending': return <Clock className="h-4 w-4 text-warning" />;
      case 'rejected': return <XCircle className="h-4 w-4 text-destructive" />;
      default: return null;
    }
  };

  const getStatusBadge = (status: string) => {
    const baseClasses = "text-xs font-medium px-2 py-1 rounded-full";
    switch (status) {
      case 'verified': return `${baseClasses} status-verified`;
      case 'pending': return `${baseClasses} status-pending`;
      case 'rejected': return `${baseClasses} status-rejected`;
      default: return baseClasses;
    }
  };

  if (userRole !== 'learner') {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground">
              {language === 'hi' 
                ? 'यह डैशबोर्ड केवल शिक्षार्थियों के लिए है।'
                : 'This dashboard is only available for learners.'
              }
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gradient-primary mb-2">
          {language === 'hi' ? 'शिक्षार्थी डैशबोर्ड' : 'Learner Dashboard'}
        </h1>
        <p className="text-muted-foreground">
          {language === 'hi' 
            ? 'अपनी डिजिटल स्किल पासपोर्ट का प्रबंधन करें'
            : 'Manage your digital skill passport'
          }
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Profile & Stats */}
        <div className="lg:col-span-1 space-y-6">
          {/* Profile Card */}
          <Card className="card-gradient border-primary/20 glow-primary">
            <CardHeader className="text-center">
              <div className="mx-auto w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Award className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="text-xl">{learnerData.name}</CardTitle>
              <CardDescription>{learnerData.email}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {language === 'hi' ? 'कुल क्रेडेंशियल' : 'Total Credentials'}
                </span>
                <Badge variant="secondary">{allCredentials.length}</Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {language === 'hi' ? 'सत्यापित' : 'Verified'}
                </span>
                <Badge variant="default" className="bg-success text-success-foreground">
                  {allCredentials.filter(c => c.status === 'verified').length}
                </Badge>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">
                  {language === 'hi' ? 'एनएसक्यूएफ स्तर' : 'NSQF Level'}
                </span>
                <div className="nsqf-badge">
                  Level {learnerData.nsqfLevel}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Progress Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span>
                  {language === 'hi' ? 'सीखने की प्रगति' : 'Learning Progress'}
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span>{language === 'hi' ? 'वर्तमान स्तर' : 'Current Level'}</span>
                  <span>Level {learnerData.nsqfLevel}/10</span>
                </div>
                <Progress value={(learnerData.nsqfLevel / 10) * 100} className="h-2" />
              </div>
              <div className="text-xs text-muted-foreground">
                {nsqfLevels[learnerData.nsqfLevel as keyof typeof nsqfLevels]?.description}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Middle Column - Upload & Integrations */}
        <div className="lg:col-span-1 space-y-6">
          {/* Upload Credentials */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Upload className="h-5 w-5 text-primary" />
                <span>
                  {language === 'hi' ? 'क्रेडेंशियल अपलोड करें' : 'Upload Credentials'}
                </span>
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'पीडीएफ या इमेज फॉर्मेट में सर्टिफिकेट अपलोड करें'
                  : 'Upload certificates in PDF or image format'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center">
                <Input
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="file-upload"
                />
                <Label htmlFor="file-upload" className="cursor-pointer">
                  <div className="space-y-2">
                    <Upload className="h-8 w-8 text-muted-foreground mx-auto" />
                    <p className="text-sm text-muted-foreground">
                      {language === 'hi' 
                        ? 'फाइल चुनने के लिए क्लिक करें'
                        : 'Click to select files'
                      }
                    </p>
                  </div>
                </Label>
              </div>
            </CardContent>
          </Card>

          {/* Platform Integrations */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Link2 className="h-5 w-5 text-secondary" />
                <span>
                  {language === 'hi' ? 'प्लेटफॉर्म एकीकरण' : 'Platform Integration'}
                </span>
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'सीधे प्लेटफॉर्म से क्रेडेंशियल लिंक करें'
                  : 'Connect platforms to sync credentials'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🇮🇳</span>
                  <div>
                    <p className="font-medium text-sm">SWAYAM</p>
                    <p className="text-xs text-muted-foreground">
                      2 {language === 'hi' ? 'क्रेडेंशियल' : 'credentials'}
                    </p>
                  </div>
                </div>
                <Button size="sm" variant="outline" className="text-success border-success">
                  <CheckCircle className="h-4 w-4 mr-2" />
                  {language === 'hi' ? 'कनेक्टेड' : 'Connected'}
                </Button>
              </div>
              
              <div className="flex items-center justify-between p-3 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🎓</span>
                  <div>
                    <p className="font-medium text-sm">Coursera</p>
                    <p className="text-xs text-muted-foreground">
                      0 {language === 'hi' ? 'क्रेडेंशियल' : 'credentials'}
                    </p>
                  </div>
                </div>
                <Button size="sm" className="glow-secondary">
                  <Plus className="h-4 w-4 mr-2" />
                  {language === 'hi' ? 'कनेक्ट करें' : 'Connect'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column - Credentials List */}
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>
                  {language === 'hi' ? 'मेरे क्रेडेंशियल' : 'My Credentials'}
                </span>
                <Button size="sm" variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  {language === 'hi' ? 'पीडीएफ' : 'PDF'}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-96 overflow-y-auto">
              {allCredentials.map((credential) => (
                <div key={credential.id} className="border border-border rounded-lg p-4 space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{credential.title}</h4>
                      <p className="text-xs text-muted-foreground">{credential.issuer}</p>
                      <p className="text-xs text-muted-foreground">
                        {language === 'hi' ? 'जारी तिथि' : 'Issue Date'}: {credential.issueDate}
                      </p>
                    </div>
                    <div className="flex flex-col items-end space-y-1">
                      {getStatusIcon(credential.status)}
                      <span className={getStatusBadge(credential.status)}>
                        {language === 'hi' ? (
                          credential.status === 'verified' ? 'सत्यापित' :
                          credential.status === 'pending' ? 'लंबित' : 'अस्वीकृत'
                        ) : credential.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="nsqf-badge text-xs">
                      NSQF Level {credential.nsqfLevel}
                    </div>
                    {credential.blockchainHash && (
                      <div className="flex items-center space-x-1 text-xs text-success">
                        <Shield className="h-3 w-3" />
                        <span className="font-mono text-xs">
                          {credential.blockchainHash}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="flex flex-wrap gap-1 mb-3">
                    {credential.skills.slice(0, 4).map((skill, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                    {credential.skills.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{credential.skills.length - 4} more
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="flex-1">
                      <Eye className="h-3 w-3 mr-1" />
                      {language === 'hi' ? 'विवरण देखें' : 'View Details'}
                    </Button>
                    <Button size="sm" variant="secondary" className="flex-1">
                      <Download className="h-3 w-3 mr-1" />
                      {language === 'hi' ? 'प्रोफाइल साझा करें' : 'Share Profile'}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}