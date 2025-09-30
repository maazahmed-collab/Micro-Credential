import { Badge } from "@/components/ui/badge";

interface FooterProps {
  language?: 'en' | 'hi';
}

export default function Footer({ language = 'en' }: FooterProps) {
  return (
    <footer className="border-t border-border bg-card/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          {/* Team Info */}
          <div className="text-center md:text-left">
            <p className="text-sm text-muted-foreground">
              {language === 'hi' 
                ? 'टीम एस्ट्रा स्किल्स द्वारा निर्मित' 
                : 'Made by Team Astra Skills'
              }
            </p>
            <Badge variant="outline" className="mt-1">
              SIH 2025
            </Badge>
          </div>

          {/* SIH Info */}
          <div className="text-center">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span className="text-gradient-primary font-semibold">
                Smart India Hackathon 2025
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {language === 'hi' 
                ? 'समस्या कथन आईडी: 25202'
                : 'Problem Statement ID: 25202'
              }
            </p>
          </div>

          {/* NCVET */}
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              {language === 'hi' 
                ? 'एनसीवीईटी के साथ साझेदारी में'
                : 'In partnership with'
              }
            </p>
            <Badge variant="secondary" className="mt-1">
              NCVET
            </Badge>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-6 pt-6 border-t border-border text-center">
          <p className="text-xs text-muted-foreground">
            © 2024 SkillChain. {language === 'hi' 
              ? 'सभी अधिकार सुरक्षित।'
              : 'All rights reserved.'
            }
          </p>
          <p className="text-xs text-primary font-medium mt-1">
            Made by Team Astra Skills – SIH 2025
          </p>
        </div>
      </div>
    </footer>
  );
}