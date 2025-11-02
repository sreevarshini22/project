import { Mic, MicOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface VoiceIndicatorProps {
  isListening: boolean;
  onToggle: () => void;
  isSupported: boolean;
}

export const VoiceIndicator = ({ isListening, onToggle, isSupported }: VoiceIndicatorProps) => {
  if (!isSupported) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <MicOff className="h-4 w-4" />
        <span>Voice activation not supported</span>
      </div>
    );
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={onToggle}
      className={cn(
        "gap-2",
        isListening && "bg-primary text-primary-foreground"
      )}
    >
      {isListening ? (
        <>
          <Mic className="h-4 w-4 animate-pulse" />
          <span>Listening...</span>
        </>
      ) : (
        <>
          <MicOff className="h-4 w-4" />
          <span>Start Voice</span>
        </>
      )}
    </Button>
  );
};
