import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  CheckCircle, 
  XCircle, 
  Clock,
  Eye,
  FileText,
  BarChart3,
  Users,
  Award
} from "lucide-react";
import { mockLearners, type Credential } from "@/data/mockData";

interface AdminPanelProps {
  language?: 'en' | 'hi';
  onUserRoleChange?: (role: 'learner' | 'employer' | 'admin' | null) => void;
}

export default function AdminPanel({ language = 'en', onUserRoleChange }: AdminPanelProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState<Credential[]>(() => {
    return mockLearners.flatMap(learner => learner.credentials);
  });

  const pendingCredentials = credentials.filter(c => c.status === 'pending');
  const verifiedCredentials = credentials.filter(c => c.status === 'verified');
  const rejectedCredentials = credentials.filter(c => c.status === 'rejected');

  const handleLogin = () => {
    setIsLoggedIn(true);
    onUserRoleChange?.('admin');
  };

  const handleCredentialAction = (credentialId: string, action: 'approve' | 'reject') => {
    setCredentials(prev => 
      prev.map(cred => 
        cred.id === credentialId 
          ? { 
              ...cred, 
              status: action === 'approve' ? 'verified' : 'rejected',
              blockchainHash: action === 'approve' ? `0x${Math.random().toString(16).substring(2)}...` : undefined
            }
          : cred
      )
    );
  };

  if (!isLoggedIn) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto">
          <Card className="border-primary/20 glow-primary">
            <CardHeader className="text-center">
              <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl text-gradient-primary">
                {language === 'hi' ? 'एनसीवीईटी एडमिन' : 'NCVET Admin'}
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'क्रेडेंशियल सत्यापन प्रणाली'
                  : 'Credential Verification System'
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button 
                className="w-full glow-primary" 
                onClick={handleLogin}
              >
                {language === 'hi' ? 'एडमिन के रूप में लॉगिन करें' : 'Login as Admin'}
              </Button>
              <p className="text-xs text-center text-muted-foreground">
                {language === 'hi' 
                  ? 'डेमो के लिए क्लिक करें'
                  : 'Click for demo access'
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
          {language === 'hi' ? 'एनसीवीईटी एडमिन पैनल' : 'NCVET Admin Panel'}
        </h1>
        <p className="text-muted-foreground">
          {language === 'hi' 
            ? 'माइक्रो-क्रेडेंशियल सत्यापन प्रबंधन'
            : 'Micro-credential verification management'
          }
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-warning/20 mx-auto mb-2">
              <Clock className="h-6 w-6 text-warning" />
            </div>
            <div className="text-2xl font-bold text-warning">{pendingCredentials.length}</div>
            <div className="text-sm text-muted-foreground">
              {language === 'hi' ? 'लंबित समीक्षा' : 'Pending Review'}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-success/20 mx-auto mb-2">
              <CheckCircle className="h-6 w-6 text-success" />
            </div>
            <div className="text-2xl font-bold text-success">{verifiedCredentials.length}</div>
            <div className="text-sm text-muted-foreground">
              {language === 'hi' ? 'सत्यापित' : 'Verified'}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-destructive/20 mx-auto mb-2">
              <XCircle className="h-6 w-6 text-destructive" />
            </div>
            <div className="text-2xl font-bold text-destructive">{rejectedCredentials.length}</div>
            <div className="text-sm text-muted-foreground">
              {language === 'hi' ? 'अस्वीकृत' : 'Rejected'}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/20 mx-auto mb-2">
              <Users className="h-6 w-6 text-primary" />
            </div>
            <div className="text-2xl font-bold text-primary">{mockLearners.length}</div>
            <div className="text-sm text-muted-foreground">
              {language === 'hi' ? 'कुल शिक्षार्थी' : 'Total Learners'}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="pending" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pending" className="flex items-center space-x-2">
            <Clock className="h-4 w-4" />
            <span>{language === 'hi' ? 'लंबित' : 'Pending'}</span>
          </TabsTrigger>
          <TabsTrigger value="verified" className="flex items-center space-x-2">
            <CheckCircle className="h-4 w-4" />
            <span>{language === 'hi' ? 'सत्यापित' : 'Verified'}</span>
          </TabsTrigger>
          <TabsTrigger value="rejected" className="flex items-center space-x-2">
            <XCircle className="h-4 w-4" />
            <span>{language === 'hi' ? 'अस्वीकृत' : 'Rejected'}</span>
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center space-x-2">
            <BarChart3 className="h-4 w-4" />
            <span>{language === 'hi' ? 'एनालिटिक्स' : 'Analytics'}</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'hi' ? 'सत्यापन के लिए लंबित क्रेडेंशियल' : 'Credentials Pending Verification'}
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'नए अपलोड किए गए क्रेडेंशियल की समीक्षा और सत्यापन करें'
                  : 'Review and verify newly uploaded credentials'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingCredentials.map((credential) => (
                  <div key={credential.id} className="border border-border rounded-lg p-4">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{credential.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{credential.issuer}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
                          <span>{language === 'hi' ? 'जारी तिथि' : 'Issue Date'}: {credential.issueDate}</span>
                          <span>NSQF Level: {credential.nsqfLevel}</span>
                        </div>
                        <div className="flex flex-wrap gap-1 mb-3">
                          {credential.skills.map((skill, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2 ml-4">
                        <Button size="sm" variant="outline">
                          <Eye className="h-4 w-4 mr-2" />
                          {language === 'hi' ? 'देखें' : 'View'}
                        </Button>
                        <Button 
                          size="sm" 
                          onClick={() => handleCredentialAction(credential.id, 'approve')}
                          className="bg-success hover:bg-success/90 text-success-foreground"
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          {language === 'hi' ? 'स्वीकृत' : 'Approve'}
                        </Button>
                        <Button 
                          size="sm" 
                          variant="destructive"
                          onClick={() => handleCredentialAction(credential.id, 'reject')}
                        >
                          <XCircle className="h-4 w-4 mr-2" />
                          {language === 'hi' ? 'अस्वीकार' : 'Reject'}
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
                
                {pendingCredentials.length === 0 && (
                  <div className="text-center py-8">
                    <Clock className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      {language === 'hi' 
                        ? 'कोई लंबित क्रेडेंशियल नहीं'
                        : 'No pending credentials'
                      }
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verified">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'hi' ? 'सत्यापित क्रेडेंशियल' : 'Verified Credentials'}
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'सफलतापूर्वक सत्यापित क्रेडेंशियल'
                  : 'Successfully verified credentials'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {verifiedCredentials.map((credential) => (
                  <div key={credential.id} className="border border-success/20 rounded-lg p-4 bg-success/5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{credential.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{credential.issuer}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                          <span>{language === 'hi' ? 'जारी तिथि' : 'Issue Date'}: {credential.issueDate}</span>
                          <span>NSQF Level: {credential.nsqfLevel}</span>
                        </div>
                        {credential.blockchainHash && (
                          <div className="flex items-center space-x-2 text-xs text-success mb-2">
                            <Shield className="h-3 w-3" />
                            <span>{language === 'hi' ? 'ब्लॉकचेन' : 'Blockchain'}: {credential.blockchainHash}</span>
                          </div>
                        )}
                      </div>
                      <Badge className="bg-success text-success-foreground">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        {language === 'hi' ? 'सत्यापित' : 'Verified'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rejected">
          <Card>
            <CardHeader>
              <CardTitle>
                {language === 'hi' ? 'अस्वीकृत क्रेडेंशियल' : 'Rejected Credentials'}
              </CardTitle>
              <CardDescription>
                {language === 'hi' 
                  ? 'सत्यापन में असफल क्रेडेंशियल'
                  : 'Credentials that failed verification'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {rejectedCredentials.map((credential) => (
                  <div key={credential.id} className="border border-destructive/20 rounded-lg p-4 bg-destructive/5">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium mb-1">{credential.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{credential.issuer}</p>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>{language === 'hi' ? 'जारी तिथि' : 'Issue Date'}: {credential.issueDate}</span>
                          <span>NSQF Level: {credential.nsqfLevel}</span>
                        </div>
                      </div>
                      <Badge variant="destructive">
                        <XCircle className="h-3 w-3 mr-1" />
                        {language === 'hi' ? 'अस्वीकृत' : 'Rejected'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'hi' ? 'सत्यापन दर' : 'Verification Rate'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">{language === 'hi' ? 'स्वीकृति दर' : 'Approval Rate'}</span>
                    <span className="font-bold text-success">
                      {Math.round((verifiedCredentials.length / credentials.length) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">{language === 'hi' ? 'अस्वीकृति दर' : 'Rejection Rate'}</span>
                    <span className="font-bold text-destructive">
                      {Math.round((rejectedCredentials.length / credentials.length) * 100)}%
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">{language === 'hi' ? 'लंबित दर' : 'Pending Rate'}</span>
                    <span className="font-bold text-warning">
                      {Math.round((pendingCredentials.length / credentials.length) * 100)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>
                  {language === 'hi' ? 'लोकप्रिय क्रेडेंशियल' : 'Popular Credentials'}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {['Full Stack Web Development', 'Machine Learning', 'Cloud Computing', 'Data Science'].map((title, index) => (
                    <div key={title} className="flex justify-between items-center">
                      <span className="text-sm">{title}</span>
                      <Badge variant="outline">{4 - index}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}