import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Info, Shield, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => navigate('/')}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Settings & Info</h1>
            <p className="text-muted-foreground">About Sahasi App</p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              About Sahasi
            </CardTitle>
            <CardDescription>Women Safety Application</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm">
              Sahasi is a women's safety application designed to provide quick emergency assistance 
              through voice activation and instant alerts to trusted contacts.
            </p>
            <div className="space-y-2">
              <h4 className="font-semibold">Key Features:</h4>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>Voice-activated emergency alerts ("help help")</li>
                <li>One-touch SOS button</li>
                <li>Automatic location sharing</li>
                <li>Live photo capture and sharing</li>
                <li>Up to 5 emergency contacts</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smartphone className="h-5 w-5" />
              Technical Implementation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Web Technologies Used:</h4>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>React + TypeScript</li>
                <li>Web Speech API for voice recognition</li>
                <li>Geolocation API for location tracking</li>
                <li>MediaDevices API for camera access</li>
                <li>LocalStorage for contact management</li>
                <li>Tailwind CSS for responsive design</li>
              </ul>
            </div>
            
            <div className="bg-muted/50 p-4 rounded-lg">
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Info className="h-4 w-4" />
                Native Mobile App Requirements:
              </h4>
              <p className="text-sm text-muted-foreground mb-2">
                For full functionality including offline SMS and emergency calls without balance, 
                a native mobile app would need:
              </p>
              <ul className="text-sm space-y-1 list-disc list-inside text-muted-foreground">
                <li>Android Studio (Java/Kotlin) or iOS development</li>
                <li>React Native or Flutter for cross-platform</li>
                <li>Background service for voice detection</li>
                <li>SMS Manager API for direct SMS</li>
                <li>Telephony API for emergency calls</li>
                <li>Background location services</li>
                <li>Foreground service for camera access</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="border-primary/20 bg-primary/5">
          <CardHeader>
            <CardTitle>Hackathon Demo</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm">
              This is a Progressive Web App (PWA) demo created for a 24-hour hackathon. 
              It demonstrates the core concept and user experience. In a production mobile app, 
              additional permissions and native APIs would enable SMS sending, emergency calls 
              without balance, and true offline functionality.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Settings;
