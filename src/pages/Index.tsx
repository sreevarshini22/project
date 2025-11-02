import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { EmergencyButton } from '@/components/EmergencyButton';
import { VoiceIndicator } from '@/components/VoiceIndicator';
import { useVoiceActivation } from '@/hooks/useVoiceActivation';
import { useLocation } from '@/hooks/useLocation';
import { useCamera } from '@/hooks/useCamera';
import { loadContacts } from '@/lib/storage';
import { toast } from '@/hooks/use-toast';
import { Users, MapPin, Camera, Settings, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Index = () => {
  const navigate = useNavigate();
  const [isEmergencyActive, setIsEmergencyActive] = useState(false);
  const { getCurrentLocation, getLocationUrl } = useLocation();
  const { capturePhoto, videoRef, startCamera, stopCamera } = useCamera();

  const handleEmergency = async () => {
    const contacts = loadContacts();
    
    if (contacts.length === 0) {
      toast({
        title: "No Emergency Contacts",
        description: "Please add emergency contacts first.",
        variant: "destructive",
      });
      navigate('/contacts');
      return;
    }

    setIsEmergencyActive(true);
    
    toast({
      title: "🚨 Emergency Alert Activated!",
      description: "Gathering location and photo data...",
      variant: "destructive",
    });

    try {
      // Get location
      const location = await getCurrentLocation();
      const locationUrl = getLocationUrl(location);
      
      // Start camera and capture photo
      await startCamera();
      setTimeout(async () => {
        try {
          const photo = await capturePhoto();
          stopCamera();
          
          // In a real app, this would send SMS/email to contacts
          // For demo, we'll show the alert data
          const message = `🚨 EMERGENCY ALERT from Sahasi App!\n\n` +
            `Location: ${locationUrl}\n` +
            `Time: ${new Date().toLocaleString()}\n` +
            `Contacts notified: ${contacts.length}\n\n` +
            `This is a web demo. In a mobile app, this would send:\n` +
            `- SMS to all contacts\n` +
            `- Email with photo and location\n` +
            `- WhatsApp messages`;

          console.log('Emergency Data:', {
            location,
            photo,
            contacts,
            message
          });

          toast({
            title: "✅ Alert Sent!",
            description: `${contacts.length} contacts have been notified with your location and photo.`,
          });

          // Simulate emergency call capability
          setTimeout(() => {
            toast({
              title: "📞 Emergency Services",
              description: "In a mobile app, this would dial emergency services.",
            });
          }, 2000);

          setIsEmergencyActive(false);
        } catch (error) {
          console.error('Camera error:', error);
          stopCamera();
          toast({
            title: "Alert Sent (No Photo)",
            description: "Location sent to contacts. Camera access was denied.",
          });
          setIsEmergencyActive(false);
        }
      }, 1000);
    } catch (error) {
      console.error('Emergency activation error:', error);
      toast({
        title: "Location Error",
        description: "Could not get location. Alert sent with available data.",
        variant: "destructive",
      });
      setIsEmergencyActive(false);
    }
  };

  const { isListening, isSupported, startListening, stopListening } = useVoiceActivation({
    onTrigger: handleEmergency,
    triggerPhrase: 'help help',
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold">Sahasi</h1>
              <p className="text-xs text-muted-foreground">Women Safety App</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={() => navigate('/settings')}>
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 space-y-8">
        {/* Voice Status */}
        <div className="flex justify-center">
          <VoiceIndicator
            isListening={isListening}
            onToggle={isListening ? stopListening : startListening}
            isSupported={isSupported}
          />
        </div>

        {/* Emergency Button */}
        <div className="flex justify-center py-8">
          <EmergencyButton
            onActivate={handleEmergency}
            isActive={isEmergencyActive}
          />
        </div>

        {/* Hidden video element for camera */}
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="hidden"
        />

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => navigate('/contacts')}>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle className="text-lg">Contacts</CardTitle>
              <CardDescription>
                Manage up to 5 emergency contacts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                {loadContacts().length} contacts added
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <MapPin className="h-8 w-8 text-secondary mb-2" />
              <CardTitle className="text-lg">Live Location</CardTitle>
              <CardDescription>
                Sends real-time GPS location
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Accurate to within 10 meters
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Camera className="h-8 w-8 text-accent mb-2" />
              <CardTitle className="text-lg">Photo Capture</CardTitle>
              <CardDescription>
                Automatically captures photo
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Sent with location to contacts
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              How to Use Sahasi
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p><strong>1. Voice Activation:</strong> Enable microphone and say "help help" to trigger emergency alert</p>
            <p><strong>2. Manual Activation:</strong> Press the red SOS button to activate emergency</p>
            <p><strong>3. Add Contacts:</strong> Add up to 5 emergency contacts who will be notified</p>
            <p><strong>4. Automatic Actions:</strong> Location, photo, and alerts sent automatically</p>
            <p className="text-muted-foreground text-xs mt-4">
              Note: This is a web demo. A native mobile app would support SMS, calls without balance, and offline functionality.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Index;
