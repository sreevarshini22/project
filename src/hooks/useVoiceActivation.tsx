import { useState, useEffect, useRef } from 'react';
import { toast } from '@/hooks/use-toast';

interface VoiceActivationOptions {
  onTrigger: () => void;
  triggerPhrase?: string;
}

export const useVoiceActivation = ({ onTrigger, triggerPhrase = 'help help' }: VoiceActivationOptions) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (SpeechRecognition) {
      setIsSupported(true);
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event: any) => {
        const transcript = Array.from(event.results)
          .map((result: any) => result[0].transcript)
          .join('')
          .toLowerCase();

        console.log('Transcript:', transcript);

        if (transcript.includes(triggerPhrase.toLowerCase())) {
          toast({
            title: "Emergency Activated!",
            description: "Sahasi has detected your emergency command.",
            variant: "destructive",
          });
          onTrigger();
        }
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
          return;
        }
        toast({
          title: "Voice Recognition Error",
          description: "Please check your microphone permissions.",
          variant: "destructive",
        });
      };

      recognitionRef.current.onend = () => {
        if (isListening) {
          recognitionRef.current.start();
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [onTrigger, triggerPhrase]);

  const startListening = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      recognitionRef.current?.start();
      setIsListening(true);
      toast({
        title: "Voice Activation Enabled",
        description: `Say "${triggerPhrase}" to activate emergency alert.`,
      });
    } catch (error) {
      toast({
        title: "Microphone Access Denied",
        description: "Please allow microphone access to use voice activation.",
        variant: "destructive",
      });
    }
  };

  const stopListening = () => {
    recognitionRef.current?.stop();
    setIsListening(false);
    toast({
      title: "Voice Activation Disabled",
      description: "Voice recognition has been turned off.",
    });
  };

  return {
    isListening,
    isSupported,
    startListening,
    stopListening,
  };
};
